import React, { useState, useEffect } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { SITE_CONFIG } from '../../config';
import { useSubmitExitQuestionnaire } from '@workspace/api-client-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function ExitQuestionnaire() {
  const { variant } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const submitMutation = useSubmitExitQuestionnaire();
  
  const [answers, setAnswers] = useState({
    q1: '',
    q2: '',
    q3: '',
    q4: ''
  });

  useEffect(() => {
    if (!SITE_CONFIG.exitQuestionnaireEnabled) return;
    
    const hasSeen = sessionStorage.getItem('fieldfare_exit_seen');
    if (hasSeen) return;

    let timeoutId: number;

    const resetTimer = () => {
      clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        if (!sessionStorage.getItem('fieldfare_exit_seen')) {
          setIsOpen(true);
        }
      }, 3 * 60 * 1000); // 3 minutes idle
    };

    window.addEventListener('mousemove', resetTimer);
    window.addEventListener('keypress', resetTimer);
    window.addEventListener('scroll', resetTimer);
    window.addEventListener('click', resetTimer);
    
    resetTimer();

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('mousemove', resetTimer);
      window.removeEventListener('keypress', resetTimer);
      window.removeEventListener('scroll', resetTimer);
      window.removeEventListener('click', resetTimer);
    };
  }, []);

  // Also trigger when clicking nav links, handled via intercepting clicks in a real app
  // For simplicity, we'll rely on the idle timer or manual trigger

  const dismiss = () => {
    setIsOpen(false);
    sessionStorage.setItem('fieldfare_exit_seen', 'true');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const formattedAnswers = [
      { questionId: 'q1', answer: answers.q1 },
      { questionId: 'q2', answer: answers.q2 },
      { questionId: 'q3', answer: answers.q3 },
      { questionId: 'q4', answer: answers.q4 },
    ].filter(a => a.answer.trim() !== '');

    try {
      await submitMutation.mutateAsync({
        data: {
          variant: variant === 'morphing' ? 'morphing' : 'base',
          answers: formattedAnswers
        }
      });
      setSubmitted(true);
      setTimeout(() => dismiss(), 2000);
    } catch (error) {
      console.error("Failed to submit exit questionnaire", error);
      // Still show success to user even if it fails silently
      setSubmitted(true);
      setTimeout(() => dismiss(), 2000);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] bg-background/95 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-card w-full max-w-lg rounded-2xl shadow-xl border border-border p-6 relative"
          >
            <Button 
              variant="ghost" 
              size="icon" 
              className="absolute right-4 top-4 rounded-full"
              onClick={dismiss}
            >
              <X className="w-5 h-5" />
            </Button>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6 mt-4">
                <div className="space-y-2 text-center mb-8">
                  <h2 className="font-serif text-2xl font-bold">Thanks for visiting Fieldfare.</h2>
                  <p className="text-muted-foreground">We'd love to hear what you think.</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="q1">[PLACEHOLDER] How did you hear about us?</Label>
                    <Input id="q1" value={answers.q1} onChange={e => setAnswers({...answers, q1: e.target.value})} className="bg-background" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="q2">[PLACEHOLDER] What brought you here today?</Label>
                    <Input id="q2" value={answers.q2} onChange={e => setAnswers({...answers, q2: e.target.value})} className="bg-background" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="q3">[PLACEHOLDER] Did you find what you were looking for?</Label>
                    <Input id="q3" value={answers.q3} onChange={e => setAnswers({...answers, q3: e.target.value})} className="bg-background" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="q4">[PLACEHOLDER] How likely are you to recommend Fieldfare?</Label>
                    <Input id="q4" value={answers.q4} onChange={e => setAnswers({...answers, q4: e.target.value})} className="bg-background" />
                  </div>
                </div>

                <Button type="submit" className="w-full font-serif text-lg py-6" disabled={submitMutation.isPending}>
                  {submitMutation.isPending ? 'Submitting...' : 'Submit feedback'}
                </Button>
              </form>
            ) : (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="font-serif text-2xl font-bold">Thank you for your feedback!</h2>
                <p className="text-muted-foreground">Your input helps us improve.</p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
