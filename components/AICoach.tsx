import React, { useState, useEffect } from 'react';
import { Sparkles, X, Send, Lock } from 'lucide-react';
import { getFitnessTip } from '../services/geminiService';

export const AICoach: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [goal, setGoal] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [needsApiKey, setNeedsApiKey] = useState(false);

  // Proactively check for API key when the modal is opened
  useEffect(() => {
    if (isOpen && window.aistudio) {
      window.aistudio.hasSelectedApiKey().then((hasKey) => {
        // Only set to true if we know for sure it's missing.
        // If hasKey is true, we set needsApiKey to false.
        setNeedsApiKey(!hasKey);
      });
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!goal.trim()) return;

    setLoading(true);
    setResponse('');
    
    try {
      const tip = await getFitnessTip(goal);
      setResponse(tip);
      setNeedsApiKey(false);
    } catch (error: any) {
      if (error.message === 'API_KEY_MISSING') {
        setNeedsApiKey(true);
      } else {
        setResponse("Stay consistent and trust the process. (Service unavailable)");
      }
    }
    setLoading(false);
  };

  const handleConnect = async () => {
    if (window.aistudio && window.aistudio.openSelectKey) {
      try {
        await window.aistudio.openSelectKey();
        // Per instructions: Assume success to avoid race conditions and proceed.
        setNeedsApiKey(false);
        // If the user had already typed a goal, we could optionally auto-submit here,
        // but letting them click "Get Tip" again is safer UI behavior.
      } catch (e) {
        console.error("Failed to select key", e);
      }
    } else {
      alert("API Key selection is not available in this environment.");
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-lg transition-transform hover:scale-110 flex items-center justify-center"
        style={{ backgroundColor: 'var(--ksb-gold)', color: 'var(--ksb-black)' }}
        aria-label="Ask AI Coach"
      >
        <Sparkles size={24} />
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div 
            className="w-full max-w-md rounded-xl shadow-2xl overflow-hidden animate-fade-in-up"
            style={{ backgroundColor: 'var(--ksb-bg-secondary)', border: '1px solid var(--ksb-border-soft)' }}
          >
            {/* Header */}
            <div className="p-4 flex justify-between items-center border-b" style={{ borderColor: 'var(--ksb-border-soft)' }}>
              <div className="flex items-center gap-2">
                <Sparkles className="text-[var(--ksb-gold)]" size={20} />
                <h3 className="font-bold text-lg text-white">Gorgeous AI Coach</h3>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-[var(--ksb-text-secondary)] hover:text-white">
                <X size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              {needsApiKey ? (
                <div className="text-center space-y-4">
                   <div className="bg-[var(--ksb-bg-tertiary)] p-4 rounded-lg border border-[var(--ksb-border-soft)]">
                      <Lock className="mx-auto mb-2 text-[var(--ksb-text-muted)]" />
                      <p className="text-white mb-2">Access Required</p>
                      <p className="text-sm text-[var(--ksb-text-secondary)]">
                        Please connect your Google Account to unlock the AI fitness coach.
                      </p>
                   </div>
                   <button
                    onClick={handleConnect}
                    className="w-full py-3 rounded-lg font-bold transition-colors"
                    style={{ backgroundColor: 'var(--ksb-gold)', color: 'black' }}
                   >
                     Connect Google AI
                   </button>
                   <p className="text-xs text-[var(--ksb-text-muted)]">
                     <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
                       Billing Information
                     </a>
                   </p>
                </div>
              ) : !response ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <p className="text-[var(--ksb-text-secondary)] text-sm">
                    Tell us your fitness goal, and get a quick confidence booster.
                  </p>
                  <div className="relative">
                    <input
                      type="text"
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      placeholder="e.g., I want to run my first 5k..."
                      className="w-full p-3 rounded-lg outline-none focus:ring-2"
                      style={{ 
                        backgroundColor: 'var(--ksb-bg-tertiary)', 
                        color: 'white',
                        border: '1px solid var(--ksb-border-soft)',
                        '--tw-ring-color': 'var(--ksb-red)'
                      } as React.CSSProperties}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading || !goal.trim()}
                    className="w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors"
                    style={{ 
                      backgroundColor: 'var(--ksb-red)', 
                      color: 'white',
                      opacity: loading ? 0.7 : 1
                    }}
                  >
                    {loading ? 'Thinking...' : 'Get Tip'} 
                    {!loading && <Send size={16} />}
                  </button>
                </form>
              ) : (
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-[var(--ksb-bg-tertiary)] border border-[var(--ksb-gold)]">
                    <p className="text-white italic">"{response}"</p>
                  </div>
                  <button
                    onClick={() => { setResponse(''); setGoal(''); }}
                    className="w-full py-2 rounded-lg font-semibold text-sm border"
                    style={{ 
                      borderColor: 'var(--ksb-border-strong)',
                      color: 'var(--ksb-text-secondary)'
                    }}
                  >
                    Ask Another
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};