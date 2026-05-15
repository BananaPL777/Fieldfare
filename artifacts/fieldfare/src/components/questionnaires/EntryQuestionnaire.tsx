import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { SITE_CONFIG } from '../../config';
import { useSendChat } from '@workspace/api-client-react';
import { ChatMessage, PersonaResult } from '@workspace/api-client-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { motion, AnimatePresence } from 'framer-motion';

export function EntryQuestionnaire() {
  const { variant, setPersonaTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [result, setResult] = useState<PersonaResult | null>(null);
  
  const sendChat = useSendChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (variant === 'morphing' && SITE_CONFIG.entryQuestionnaireEnabled) {
      const hasSeen = sessionStorage.getItem('fieldfare_entry_seen');
      if (!hasSeen) {
        setIsOpen(true);
        // Start the chat by sending an empty user message or waiting for the assistant
        // Since we want the assistant to start, we can simulate an initial API call
        handleSend([], true);
      }
    }
  }, [variant]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, result]);

  const handleSend = async (currentMessages: ChatMessage[], isInitial = false) => {
    if (!isInitial && !inputValue.trim()) return;

    let newMessages = [...currentMessages];
    
    if (!isInitial) {
      newMessages.push({ role: 'user', content: inputValue });
      setMessages(newMessages);
      setInputValue('');
    }

    setIsTyping(true);

    try {
      const response = await sendChat.mutateAsync({ data: { messages: newMessages } });
      
      setIsTyping(false);
      
      setMessages(prev => [...prev, { role: 'assistant', content: response.message }]);
      
      if (response.isDone && response.persona) {
        setResult(response.persona);
        setPersonaTheme(response.persona);
      }
    } catch (error) {
      console.error("Chat error:", error);
      setIsTyping(false);
      dismiss();
    }
  };

  const dismiss = () => {
    setIsOpen(false);
    sessionStorage.setItem('fieldfare_entry_seen', 'true');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-background flex flex-col">
      <div className="flex-grow overflow-y-auto p-4 md:p-8 flex flex-col max-w-3xl mx-auto w-full">
        
        {!result ? (
          <>
            <div className="flex-grow flex flex-col justify-end space-y-4 mb-4">
              <AnimatePresence>
                {messages.map((msg, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                      msg.role === 'user' 
                        ? 'bg-primary text-primary-foreground self-end rounded-br-sm' 
                        : 'bg-muted text-muted-foreground self-start rounded-bl-sm'
                    }`}
                  >
                    {msg.content}
                  </motion.div>
                ))}
                {isTyping && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-muted text-muted-foreground self-start rounded-2xl rounded-bl-sm px-4 py-4 max-w-[80%]"
                  >
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-current rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                      <div className="w-2 h-2 bg-current rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                      <div className="w-2 h-2 bg-current rounded-full animate-bounce"></div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>

            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(messages); }}
              className="flex gap-2 bg-background p-2 border-t md:border md:rounded-full"
            >
              <Input 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your answer..."
                className="rounded-full border-none shadow-none focus-visible:ring-0"
                autoFocus
              />
              <Button type="submit" disabled={!inputValue.trim() || isTyping} className="rounded-full px-6">
                Send
              </Button>
            </form>
          </>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="m-auto text-center space-y-6 p-8 bg-card border border-border rounded-2xl shadow-sm"
          >
            <h2 className="font-serif text-3xl font-bold">You sound like a {result.personaName}</h2>
            <p className="text-lg text-muted-foreground max-w-md mx-auto">
              Based on what you told us, we'd suggest: {result.recommendation}
            </p>
            <Button size="lg" onClick={dismiss} className="font-serif mt-8">
              Explore Fieldfare
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
