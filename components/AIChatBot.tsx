import React, { useState, useRef, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Appointment } from '../types';

interface AIChatBotProps {
  appointments: Appointment[];
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function AIChatBot({ appointments }: AIChatBotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg-welcome',
      role: 'assistant',
      content: "Hello! Welcome to **City Care Hospital**. I am **Ask City Care Hospital**, your 24/7 AI Clinical Assistant. \n\nI have real-time access to our dynamic client booking rosters. You can ask me details about any client appointment by patient name or consult ID, or ask about our 20 specialized departments, doctors, and clinical facilities.",
      timestamp: new Date()
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    if (endOfMessagesRef.current) {
      endOfMessagesRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading]);

  // Quick suggestion queries
  const suggestions = [
    { label: "Show Sunita's knee visit", query: "Can you look up Sunita Phadke's checkup details?" },
    { label: "Any Cardiology bookings?", query: "Are there any appointments booked under Cardiology?" },
    { label: "Dr. Rajesh Nair's timing", query: "What is Dr. Rajesh Nair's qualification and working hours?" },
    { label: "24/7 Trauma Service ext.", query: "What is the extension and hours of the Emergency department?" }
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    setErrorMsg(null);
    const userMsgId = `user-${Date.now()}`;
    const newMsg: Message = {
      id: userMsgId,
      role: 'user',
      content: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMsg]);
    setInputVal('');
    setLoading(true);

    try {
      // Map message history to schema expected by server
      // Server will reconstruct roles for @google/genai (user -> 'user', assistant -> 'model')
      const chatHistory = [...messages, newMsg].map(m => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: chatHistory,
          appointments: appointments
        })
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `HTTP error ${res.status}`);
      }

      const data = await res.json();
      
      setMessages(prev => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          role: 'assistant',
          content: data.text || "I was unable to retrieve a response. Please try again.",
          timestamp: new Date()
        }
      ]);
    } catch (err: any) {
      console.error("AI chatbot sync error:", err);
      setErrorMsg(err.message || "Failed to establish a connection with Ask City Care Hospital.");
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputVal);
  };

  // Helper function to render formatted text (substituting bold markdown and list markers nicely)
  const formatMessageText = (text: string) => {
    return text.split('\n').map((line, lineIndex) => {
      // Bullet points
      let renderedLine = line;
      const isBullet = line.trim().startsWith('- ') || line.trim().startsWith('* ');
      if (isBullet) {
        renderedLine = line.trim().substring(2);
      }

      // Simple bold string parser: replace **text** with standard <strong> styles
      const boldRegex = /\*\*(.*?)\*\*/g;
      const parts = [];
      let lastIndex = 0;
      let match;

      while ((match = boldRegex.exec(renderedLine)) !== null) {
        if (match.index > lastIndex) {
          parts.push(renderedLine.substring(lastIndex, match.index));
        }
        parts.push(
          <strong key={match.index} className="font-extrabold text-primary select-text">
            {match[1]}
          </strong>
        );
        lastIndex = boldRegex.lastIndex;
      }

      if (lastIndex < renderedLine.length) {
        parts.push(renderedLine.substring(lastIndex));
      }

      const lineContent = parts.length > 0 ? parts : renderedLine;

      if (isBullet) {
        return (
          <li key={lineIndex} className="ml-4 list-disc pl-1 text-slate-700 leading-relaxed mb-1">
            {lineContent}
          </li>
        );
      }

      return (
        <p key={lineIndex} className="leading-relaxed text-slate-700 min-h-[1rem] my-1 text-sm select-text">
          {lineContent}
        </p>
      );
    });
  };

  return (
    <>
      {/* 1. FLOATING CHAT BUTTON */}
      <div className="fixed bottom-24 right-6 z-50 flex flex-col items-end">
        <AnimatePresence>
          {!isOpen && (
            <motion.button
              onClick={() => setIsOpen(true)}
              id="ai-bot-toggle-btn"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="relative group bg-gradient-to-tr from-primary to-accent text-white p-4 rounded-2xl shadow-xl flex items-center justify-center cursor-pointer border border-white/10"
              aria-label="Ask City Care Hospital"
            >
              {/* Dynamic Notification Badge with Synced Client count */}
              <span className="absolute -top-1.5 -right-1.5 bg-emerald-500 text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1 text-white border-2 border-white shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                <span>Ask AI</span>
              </span>

              {/* Pulsing Backlight Ring */}
              <span className="absolute inset-0 rounded-2xl bg-accent opacity-20 group-hover:scale-125 transition-transform duration-500 animate-ping"></span>

              <Icons.Bot className="w-6 h-6 z-10" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* 2. CHAT PANEL DIALOG WINDOW */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="ask-city-care-hospital-sidebar"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="fixed bottom-24 right-6 z-50 w-[92vw] sm:w-[420px] h-[550px] bg-white rounded-2xl border border-slate-150 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header Panel */}
            <div className="bg-gradient-to-r from-primary to-primary-dark p-4 text-white flex items-center justify-between shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-accent">
                  <Icons.Bot className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold tracking-tight">Ask City Care Hospital</h4>
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-200 font-semibold uppercase mt-0.5 tracking-wider">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
                    <span> Roster Sync Online ({appointments.length} Client Records)</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => {
                    setMessages([
                      {
                        id: 'msg-welcome',
                        role: 'assistant',
                        content: "Hello! Welcome to **City Care Hospital**. I am **Ask City Care Hospital**, your 24/7 AI Clinical Assistant. \n\nI have real-time access to our dynamic client booking rosters. You can ask me details about any client appointment by patient name or consult ID, or ask about our 20 specialized departments, doctors, and clinical facilities.",
                        timestamp: new Date()
                      }
                    ]);
                    setErrorMsg(null);
                  }}
                  title="Clear Conversation"
                  className="p-1.5 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition cursor-pointer"
                >
                  <Icons.RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition cursor-pointer"
                  aria-label="Close Chat"
                >
                  <Icons.X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Chat Messages Feed Container */}
            <div className="flex-1 p-4 overflow-y-auto bg-slate-50 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 max-w-[85%] ${
                    msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''
                  }`}
                >
                  {/* Avatar */}
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-white ${
                      msg.role === 'user'
                        ? 'bg-accent shadow-sm'
                        : 'bg-primary shadow-sm'
                    }`}
                  >
                    {msg.role === 'user' ? (
                      <Icons.User className="w-4 h-4" />
                    ) : (
                      <Icons.Bot className="w-4 h-4" />
                    )}
                  </div>

                  {/* Bubble Content */}
                  <div className="space-y-1">
                    <div
                      className={`p-3 rounded-2xl text-xs shadow-sm ${
                        msg.role === 'user'
                          ? 'bg-accent text-white rounded-tr-none'
                          : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'
                      }`}
                    >
                      {msg.role === 'user' ? (
                        <p className="leading-relaxed text-sm select-text whitespace-pre-wrap">{msg.content}</p>
                      ) : (
                        <div className="space-y-1">
                          {formatMessageText(msg.content)}
                        </div>
                      )}
                    </div>
                    <span className="block text-[9px] text-slate-400 font-medium px-1">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}

              {/* Loader Typing State */}
              {loading && (
                <div className="flex gap-2.5 max-w-[85%]">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-primary shadow-sm text-white text-xs">
                    <Icons.Bot className="w-4 h-4" />
                  </div>
                  <div className="bg-white border border-slate-100 p-3.5 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </div>
              )}

              {/* Persistent Error Banner */}
              {errorMsg && (
                <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl text-rose-700 text-xs flex items-start gap-2">
                  <Icons.AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5 text-rose-500" />
                  <div>
                    <span className="font-bold">Sync Error:</span> {errorMsg}
                    <button
                      onClick={() => handleSendMessage(messages[messages.length - 1].content)}
                      className="block underline mt-1 font-bold text-rose-800 hover:text-rose-900"
                    >
                      Retry Connection
                    </button>
                  </div>
                </div>
              )}

              <div ref={endOfMessagesRef} />
            </div>

            {/* Suggestions Quick Buttons */}
            {messages.length === 1 && !loading && (
              <div className="p-3 bg-white border-t border-slate-100 overflow-x-auto whitespace-nowrap flex gap-2 scrollbar-none">
                {suggestions.map((sug, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(sug.query)}
                    className="inline-flex items-center gap-1 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 font-medium text-[11px] px-2.5 py-1.5 rounded-full cursor-pointer transition flex-shrink-0"
                  >
                    <Icons.Sparkles className="w-3 h-3 text-accent" />
                    <span>{sug.label}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Input Form area */}
            <div className="p-3 bg-white border-t border-slate-100">
              <form onSubmit={handleFormSubmit} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ask about clients, bookings, departments..."
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-accent focus:bg-white transition"
                  disabled={loading}
                />
                <button
                  type="submit"
                  disabled={!inputVal.trim() || loading}
                  className="bg-primary hover:bg-primary-dark disabled:opacity-50 text-white p-2 px-3 rounded-xl flex items-center justify-center transition cursor-pointer shadow-md"
                >
                  <Icons.Send className="w-4 h-4" />
                </button>
              </form>
              <div className="text-[10px] text-center text-slate-400 mt-2 font-medium">
                Live patient scheduling and general clinical consulting synced active
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
