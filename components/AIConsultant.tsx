import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Send, Loader2 } from 'lucide-react';
import { AIChatMessage } from '../types';
import { getGeminiSuggestion } from '../services/geminiService';

const AIConsultant: React.FC = () => {
  const [messages, setMessages] = useState<AIChatMessage[]>([
    { role: 'model', text: "Bonjour! I am Dalia's digital spirit. Tell me about your occasion or craving, and I shall suggest the perfect Djerbian sweet treat." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: AIChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const responseText = await getGeminiSuggestion(input);
    
    setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    setIsLoading(false);
  };

  return (
    <section id="concierge" className="py-24 bg-gradient-to-b from-white to-rose-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
         <div className="absolute -top-24 -left-24 w-96 h-96 bg-rose-300 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
         <div className="absolute top-0 -right-4 w-96 h-96 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <motion.div
             initial={{ scale: 0.9, opacity: 0 }}
             whileInView={{ scale: 1, opacity: 1 }}
             viewport={{ once: true }}
          >
            <div className="inline-flex items-center justify-center p-3 bg-rose-100 rounded-full text-rose-600 mb-4">
              <Sparkles size={24} />
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-gray-900 mb-4">Dalia's AI Concierge</h2>
            <p className="font-sans text-gray-600 max-w-xl mx-auto">
              Unsure what to order? Ask our intelligent assistant for a recommendation tailored to your mood, from traditional Kaak to creamy Bûches.
            </p>
          </motion.div>
        </div>

        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white overflow-hidden flex flex-col h-[500px]">
          {/* Chat Window */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] p-4 rounded-2xl ${
                  msg.role === 'user' 
                    ? 'bg-rose-900 text-white rounded-br-none' 
                    : 'bg-rose-50 text-gray-800 rounded-bl-none border border-rose-100'
                }`}>
                  <p className="font-sans text-sm md:text-base leading-relaxed">{msg.text}</p>
                </div>
              </motion.div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-rose-50 p-4 rounded-2xl rounded-bl-none flex items-center gap-2">
                  <Loader2 className="animate-spin text-rose-500" size={18} />
                  <span className="text-xs text-rose-500 font-medium">Consulting the chef...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-rose-100">
            <div className="flex items-center gap-2 bg-gray-50 rounded-full px-4 py-2 border border-gray-200 focus-within:border-rose-300 focus-within:ring-2 focus-within:ring-rose-100 transition-all">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Suggest a cake for a romantic evening..."
                className="flex-1 bg-transparent border-none outline-none text-gray-700 placeholder-gray-400 font-sans"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="p-2 bg-rose-500 text-white rounded-full hover:bg-rose-600 transition-colors disabled:opacity-50"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIConsultant;