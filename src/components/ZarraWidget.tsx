import { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, User, Sparkles, Loader2, ArrowUp, Mic, MicOff, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
};

const SUGGESTIONS = [
  "كيف أنظم وقتي في دراسة الطب؟",
  "أريد مراجع في علم التشريح",
  "ما هي أفضل الجامعات الإسلامية؟",
  "لخص لي مقالاً علمياً"
];

export default function ZarraWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'السلام عليكم ورحمة الله وبركاته. أنا Zarra، مساعدتك الذكية. لقد تمت برمجتي من طرف سيدي المحترم بوحلالة محمد. أنا في خدمتكم، تفضل أنا أسمعك.'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const inputAudioCtxRef = useRef<AudioContext | null>(null);
  const outputAudioCtxRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const nextStartTimeRef = useRef(0);

  // الدوال المسؤولة عن تحديد مسار الخادم (الـ API و الـ WebSocket)
  const getApiUrl = () => {
    // @ts-ignore
    if (typeof window !== 'undefined' && window.ZARRA_API_URL) return window.ZARRA_API_URL;
    return import.meta.env.VITE_API_URL || '';
  };

  const getWsUrl = () => {
    // @ts-ignore
    if (typeof window !== 'undefined' && window.ZARRA_WS_URL) return window.ZARRA_WS_URL;
    if (import.meta.env.VITE_WS_URL) return import.meta.env.VITE_WS_URL;
    
    const apiUrl = getApiUrl();
    if (apiUrl) {
       try {
           const url = new URL(apiUrl, window.location.href);
           const wsProtocol = url.protocol === 'https:' ? 'wss:' : 'ws:';
           return `${wsProtocol}//${url.host}/live`;
       } catch (e) {}
    }
    
    const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    return `${wsProtocol}//${window.location.host}/live`;
  };
  
  useEffect(() => {
    if (window.location.pathname === '/widget') {
      setIsOpen(true);
      return;
    }
    const savedState = localStorage.getItem('zarra-widget-open');
    if (savedState === 'true') {
      setIsOpen(true);
    }
    
    const handleToggle = () => toggleWidget();
    window.addEventListener('toggle-zarra', handleToggle);
    return () => window.removeEventListener('toggle-zarra', handleToggle);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ar-SA';
      utterance.rate = 1.0;
      utterance.pitch = 1.1;
      window.speechSynthesis.speak(utterance);
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isOpen]);

  const toggleWidget = () => {
    if (window.location.pathname === '/widget') {
       window.parent.postMessage('close-zarra', '*');
       return;
    }
    setIsOpen((prev) => {
      const newState = !prev;
      localStorage.setItem('zarra-widget-open', String(newState));
      if (newState && messages.length === 1) {
         // Optionally you could start talking here
      }
      return newState;
    });
  };

  // Clean up function for Live API
  const stopLiveAudio = () => {
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }
    if (sourceRef.current) {
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }
    if (inputAudioCtxRef.current) {
      inputAudioCtxRef.current.close();
      inputAudioCtxRef.current = null;
    }
    if (outputAudioCtxRef.current) {
      outputAudioCtxRef.current.close();
      outputAudioCtxRef.current = null;
    }
    setIsListening(false);
    setIsConnecting(false);
  };

  const pcmToBase64 = (buffer: Float32Array) => {
    let l = buffer.length;
    let buf = new Int16Array(l);
    while (l--) {
        buf[l] = Math.min(1, buffer[l]) * 0x7fff;
    }
    const bytes = new Uint8Array(buf.buffer);
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  };

  const playAudioChunk = (base64Audio: string) => {
    if (!outputAudioCtxRef.current) return;
    const ctx = outputAudioCtxRef.current;
    
    // Decode base64 to array buffer
    const binaryString = atob(base64Audio);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }
    
    // Convert 16-bit PCM to Float32
    const int16Array = new Int16Array(bytes.buffer);
    const float32Array = new Float32Array(int16Array.length);
    for (let i = 0; i < int16Array.length; i++) {
        float32Array[i] = int16Array[i] / 32768.0;
    }
    
    const audioBuffer = ctx.createBuffer(1, float32Array.length, 24000);
    audioBuffer.getChannelData(0).set(float32Array);
    
    const source = ctx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(ctx.destination);
    
    const currentTime = ctx.currentTime;
    if (nextStartTimeRef.current < currentTime) {
      nextStartTimeRef.current = currentTime;
    }
    
    source.start(nextStartTimeRef.current);
    nextStartTimeRef.current += audioBuffer.duration;
  };

  const startListening = async () => {
    if (isListening) {
      stopLiveAudio();
      return;
    }

    setIsConnecting(true);

    try {
      const wsUrl = getWsUrl();
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = async () => {
        const inputAudioCtx = new AudioContext({ sampleRate: 16000 });
        inputAudioCtxRef.current = inputAudioCtx;
        
        const outputAudioCtx = new AudioContext({ sampleRate: 24000 });
        outputAudioCtxRef.current = outputAudioCtx;
        nextStartTimeRef.current = outputAudioCtx.currentTime;

        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          mediaStreamRef.current = stream;
          
          const source = inputAudioCtx.createMediaStreamSource(stream);
          sourceRef.current = source;
          
          const processor = inputAudioCtx.createScriptProcessor(4096, 1, 1);
          processorRef.current = processor;
          
          source.connect(processor);
          processor.connect(inputAudioCtx.destination);

          processor.onaudioprocess = (e) => {
            const base64 = pcmToBase64(e.inputBuffer.getChannelData(0));
            if (ws.readyState === WebSocket.OPEN) {
              ws.send(JSON.stringify({ audio: base64 }));
            }
          };
          
          setIsListening(true);
          setIsConnecting(false);
          
        } catch (err) {
          console.error("Microphone access denied:", err);
          stopLiveAudio();
          alert("الرجاء السماح بالوصول إلى الميكروفون.");
        }
      };

      ws.onmessage = (event) => {
        const msg = JSON.parse(event.data);
        
        if (msg.error) {
           stopLiveAudio();
           setMessages(prev => [...prev, {
             id: Date.now().toString(),
             role: 'assistant',
             content: msg.error
           }]);
           return;
        }

        if (msg.command === 'open_section') {
           const section = msg.args?.section_name;
           window.dispatchEvent(new CustomEvent('open-modal', { detail: { modalType: section } }));
        }
        
        if (msg.audio) {
          playAudioChunk(msg.audio);
        }
        if (msg.interrupted) {
          nextStartTimeRef.current = outputAudioCtxRef.current?.currentTime || 0;
        }
        if (msg.outputTranscription) {
           setMessages(prev => {
             // Append or update the last message if it's from assistant
             const newMsgs = [...prev];
             if (newMsgs.length > 0 && newMsgs[newMsgs.length - 1].role === 'assistant') {
               newMsgs[newMsgs.length - 1].content = msg.outputTranscription;
             } else {
               newMsgs.push({ id: Date.now().toString(), role: 'assistant', content: msg.outputTranscription });
             }
             return newMsgs;
           });
        }
      };

      ws.onclose = () => {
        stopLiveAudio();
      };
      
    } catch (error) {
      console.error("Failed to start Live API session", error);
      stopLiveAudio();
    }
  };

  // We keep standard chat to function too
  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const newUserMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text
    };

    const newMessages = [...messages, newUserMessage];
    setMessages(newMessages);
    setInputValue('');
    setIsTyping(true);

    try {
      const response = await fetch(`${getApiUrl()}/api/gemini/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history: messages.map(m => ({ role: m.role, content: m.content })) }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'فشل في الاتصال بالمساعد الذكي');
      }

      if (data.command === 'open_section') {
         window.dispatchEvent(new CustomEvent('open-modal', { detail: { modalType: data.args?.section_name } }));
      }

      const newAiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.text || 'عذراً، لم أتمكن من معالجة طلبك.'
      };
      
      setMessages(prev => [...prev, newAiMessage]);
      speakText(newAiMessage.content);
      
    } catch (error: any) {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: error.message || 'عذراً، حدث خطأ في الاتصال بالخادم. يرجى التأكد من إعداد مفتاح API.'
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      {/* نافذة زارا */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className={window.location.pathname === '/widget' ? "w-full h-full bg-white dark:bg-slate-900 flex flex-col" : "fixed bottom-[90px] right-5 w-[calc(100%-40px)] sm:w-[420px] h-[600px] max-h-[80vh] bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl z-[10000] border border-slate-200 dark:border-slate-800 flex flex-col"}
            dir="rtl"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 flex justify-between items-center text-white shadow-md relative z-10 shrink-0">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-2 rounded-full backdrop-blur-md relative">
                  <Bot className="w-5 h-5" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 border-2 border-indigo-600 rounded-full"></span>
                </div>
                <div>
                  <h3 className="font-bold text-lg leading-none flex items-center gap-2">
                    ZARRA
                    <Sparkles className="w-3.5 h-3.5 text-blue-200" />
                  </h3>
                  <p className="text-[11px] text-blue-100 font-medium mt-1 opacity-90">رفيقك الذكي للمعرفة والتعلم</p>
                </div>
              </div>
              <button
                onClick={toggleWidget}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors text-white border-none cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 bg-slate-50 dark:bg-slate-950 flex flex-col gap-4 custom-scrollbar">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'mr-auto flex-row-reverse' : 'ml-auto'}`}>
                  <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400' : 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-sm'}`}>
                    {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>
                  <div className={`p-3.5 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tl-sm' : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-100 dark:border-slate-700 shadow-sm rounded-tr-sm'}`}>
                    {msg.content.split('\n').map((line, i) => (
                      <span key={i} className="block">{line}</span>
                    ))}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-3 max-w-[85%] ml-auto">
                  <div className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-sm">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="p-4 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm rounded-2xl rounded-tr-sm flex items-center gap-1.5">
                    <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                    <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                    <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions & Input Area */}
            <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 shrink-0">
              {messages.length === 1 && !isTyping && (
                <div className="flex overflow-x-auto gap-2 pb-3 custom-scrollbar -mx-1 px-1">
                  {SUGGESTIONS.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(suggestion)}
                      className="shrink-0 bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-900/30 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputValue); }}
                className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 p-1.5 rounded-full border border-slate-200 dark:border-slate-700 focus-within:border-blue-500 dark:focus-within:border-blue-500 transition-colors"
              >
                <button
                  type="button"
                  onClick={startListening}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors shrink-0 cursor-pointer border-none ${isListening ? 'bg-red-500 text-white animate-pulse shadow-sm shadow-red-500/50' : 'bg-transparent hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400'}`}
                  title="تحدث"
                  disabled={isConnecting}
                >
                  {isConnecting ? <Loader2 className="w-5 h-5 animate-spin" /> : isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                </button>
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={isListening ? "جاري الاستماع..." : "اسأل زارا أي شيء..."}
                  className="flex-1 bg-transparent border-none outline-none px-2 text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400"
                  disabled={isListening}
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isTyping || isListening}
                  className="w-9 h-9 rounded-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 flex items-center justify-center text-white transition-colors cursor-pointer disabled:cursor-not-allowed shrink-0"
                >
                  <ArrowUp className="w-5 h-5" />
                </button>
              </form>
              <div className="text-center mt-2">
                <span className="text-[10px] text-slate-400">موسوعة بوحلالة العلمية | بوابتك إلى المعرفة</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </>
  );
}
