import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, LiveServerMessage, Modality } from "@google/genai";
import dotenv from "dotenv";
import { WebSocketServer } from "ws";
import { createServer } from "http";
import cors from "cors";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "dummy", 
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;
  const server = createServer(app);
  const wss = new WebSocketServer({ server, path: "/live" });

  wss.on("connection", async (clientWs) => {
    try {
      const session = await ai.live.connect({
        model: "gemini-3.1-flash-live-preview",
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: "Zephyr" } },
          },
          systemInstruction: { parts: [{ text: "السلام عليكم ورحمة الله وبركاته. أنت المساعدة الذكية Zarra Zephyr Engine v2.0 (أو زارا اختصاراً). لقد تمت برمجتك من طرف سيدي المحترم بوحلالة محمد. أنت تجيبين بوضوح وأدب باللغة العربية، وتستطيعين فهم اللهجات (مثل الجزائرية) والرد بها إذا تطلب الأمر. لديكي صلاحية كاملة في موسوعة بوحلالة ويمكنك فتح أقسامها (مثل 'islamiyat', 'universities', 'higherStudies', 'generalMedicine') باستخدام الأداة المتاحة." }]},
          tools: [{
            functionDeclarations: [
              {
                name: "open_section",
                description: "تفتح قسما معينا في موسوعة بوحلالة العلمية.",
                parameters: {
                  type: "OBJECT",
                  properties: {
                    section_name: {
                      type: "STRING",
                      description: "The name of the section. Valid options: 'islamiyat', 'universities', 'higherStudies', 'generalMedicine'."
                    }
                  },
                  required: ["section_name"]
                }
              }
            ]
          }],
          // @ts-ignore
          outputAudioTranscription: {},
          // @ts-ignore
          inputAudioTranscription: {},
        },
        callbacks: {
          onmessage: (message: any) => {
            if (message.toolCall) {
              const call = message.toolCall.functionCalls[0];
              if (call.name === 'open_section') {
                const sectionArgs = call.args;
                clientWs.send(JSON.stringify({ command: 'open_section', args: sectionArgs }));
                
                // Send response back
                session.sendToolResponse({
                  functionResponses: [
                    {
                      id: call.id,
                      name: call.name,
                      response: { result: "تم فتح القسم بنجاح. أخبر المستخدم أنك فتحته له." }
                    }
                  ]
                });
              }
            }

            const audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
            if (audio) {
              clientWs.send(JSON.stringify({ audio }));
            }
            if (message.serverContent?.interrupted) {
              clientWs.send(JSON.stringify({ interrupted: true }));
            }
            
            // Handle transcriptions
            if (message.serverContent?.modelTurn) {
              const text = message.serverContent?.modelTurn?.parts?.find((p: any) => p.text)?.text;
              if (text) {
                 clientWs.send(JSON.stringify({ outputTranscription: text }));
              }
            }
            // Live API returns transcriptions of model output / user input in different ways
            if (message.serverContent?.modelTurn?.parts) {
               // Model text
            }
          },
          onclose: () => {
             console.log("Live session closed");
             clientWs.send(JSON.stringify({ closed: true }));
          },
          onerror: (err) => {
             console.error("Live session error", err);
          }
        },
      });

      clientWs.on("message", (data) => {
         try {
           const { audio } = JSON.parse(data.toString());
           if (audio) {
             session.sendRealtimeInput({
               audio: { data: audio, mimeType: "audio/pcm;rate=16000" },
             });
           }
         } catch (e) {
           console.error("error ws message", e);
         }
      });
      
      clientWs.on("close", () => {
        session.close();
      });
      
    } catch (error: any) {
       if (error?.status === 503 || error?.message?.includes('503')) {
           console.log("Gemini Live API temp unavailable (503). Notifying client.");
       } else {
           console.error("Failed to connect to Live session", error);
       }
       clientWs.send(JSON.stringify({ error: "عذراً، الخوادم تواجه ضغطاً عالياً حالياً. يرجى المحاولة مرة أخرى لاحقاً." }));
       clientWs.close();
    }
  });

  // Enable CORS for Blogger and external integrations
  app.use(cors());
  app.use(express.json());

  // API routes
  app.post("/api/gemini/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      
      const contents = history.map((msg: any) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }]
      }));
      contents.push({ role: "user", parts: [{ text: message }] });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction: "أنت المساعدة الذكية Zarra Zephyr Engine v2.0. لديك صلاحية فتح أقسام الموسوعة. مسموح لك بطلب فتح 'islamiyat', 'universities', 'higherStudies', 'generalMedicine'.",
          tools: [{
            functionDeclarations: [
              {
                name: "open_section",
                description: "تفتح قسما معينا في موسوعة بوحلالة العلمية.",
                parameters: {
                  type: "OBJECT",
                  properties: {
                    section_name: {
                      type: "STRING",
                      description: "The name of the section. Valid options: 'islamiyat', 'universities', 'higherStudies', 'generalMedicine'."
                    }
                  },
                  required: ["section_name"]
                }
              }
            ]
          }]
        }
      });
      
      let text = response.text;
      let command = null;
      let args = null;
      
      if (response.functionCalls && response.functionCalls.length > 0) {
         const call = response.functionCalls[0];
         if (call.name === "open_section") {
            command = 'open_section';
            args = call.args;
            text = "تم فتح القسم الذي طلبته!";
         }
      }

      res.json({ text, command, args });
    } catch (error: any) {
      let errorMessage = error.message;
      if (error.status === 503 || error.message?.includes('503')) {
          errorMessage = "عذراً، الخوادم تواجه ضغطاً عالياً حالياً. يرجى المحاولة مرة أخرى لاحقاً.";
          console.log("Gemini API (503):", errorMessage);
      } else {
          console.error(error);
      }
      res.status(500).json({ error: errorMessage });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
