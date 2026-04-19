import { useState, useEffect, useCallback, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, Terminal, RefreshCw, XCircle, ShieldAlert } from 'lucide-react';

type AppStep = 'landing' | 'warning' | 'terminal' | 'final';

interface Action {
  id: string;
  label: string;
  outcome: 'failure' | 'partial' | 'dependency' | 'longterm';
  messageHeadline: string;
  messageDetails: string;
}

const ACTIONS: Action[] = [
  {
    id: 'species',
    label: 'Undo Species Extinction',
    outcome: 'failure',
    messageHeadline: 'CRITICAL FAILURE.',
    messageDetails: 'Extinction is permanent at the biological level. Genetic information may be partially reconstructed in limited cases, but ecological roles cannot be restored.'
  },
  {
    id: 'deforestation',
    label: 'Undo Deforestation',
    outcome: 'partial',
    messageHeadline: 'PARTIAL RESTORATION POSSIBLE.',
    messageDetails: 'Forest regrowth can occur over time, but biodiversity, soil composition, and ecosystem structure require decades to centuries to recover fully.'

  },
  {
    id: 'emissions',
    label: 'Undo Fossil Fuel Emissions',
    outcome: 'dependency',
    messageHeadline: 'SYSTEM DEPENDENCY DETECTED.',
    messageDetails: 'Energy, transport, and industrial systems are structurally dependent on fossil fuel infrastructure. Atmospheric CO₂ persists for centuries at elevated levels.'

  },
  {
    id: 'plastic',
    label: 'Undo Plastic Pollution',
    outcome: 'longterm',
    messageHeadline: 'MATERIAL PERSISTENCE DETECTED.',
    messageDetails: 'Plastics do not fully disappear. They fragment into microplastics that persist across oceans, soils, and food chains for hundreds of years.'

  },
  {
    id: 'ocean',
    label: 'Undo Ocean Acidification',
    outcome: 'dependency',
    messageHeadline: 'THERMODYNAMIC LIMIT REACHED.',
    messageDetails: 'Ocean pH changes are driven by excess atmospheric CO₂ absorption. Reversal requires long-term atmospheric stabilization and carbon drawdown.'
  }
];

const pageVariants = {
  initial: { opacity: 0, scale: 0.98, y: 10 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 1.02, y: -10 }
};

const pageTransition = {
  duration: 1.2,
  ease: [0.4, 0, 0.2, 1] // Custom smooth-in-out easing
};

export default function App() {
  const [step, setStep] = useState<AppStep>('landing');
  const [actionsTaken, setActionsTaken] = useState<string[]>([]);
  const [currentAction, setCurrentAction] = useState<Action | null>(null);
  const [processing, setProcessing] = useState(false);
  const [showOutcome, setShowOutcome] = useState(false);
  const [displayText, setDisplayText] = useState('');
  const [showCriticalWarning, setShowCriticalWarning] = useState(false);
  
  // Typewriter effect
  const typeText = useCallback(async (text: string, speed = 30) => {
    let current = '';
    for (let i = 0; i < text.length; i++) {
      current += text[i];
      setDisplayText(current);
      await new Promise(r => setTimeout(r, speed));
    }
  }, []);

  const handleAction = async (action: Action) => {
    if (processing || showCriticalWarning) return;
    
    setProcessing(true);
    setShowOutcome(false);
    setCurrentAction(action);
    setDisplayText('');
    
    await typeText('Processing request...', 20);
    await new Promise(r => setTimeout(r, 800));
    await typeText('Analyzing environmental dependencies...', 20);
    await new Promise(r => setTimeout(r, 800));
    await typeText('Attempting reversal...', 20);
    await new Promise(r => setTimeout(r, 1200));
    
    setShowOutcome(true);
    setProcessing(false);
    
    const newActions = [...actionsTaken, action.id];
    setActionsTaken(newActions);
    
    if (newActions.length === 3) {
      await new Promise(r => setTimeout(r, 3000));
      setShowCriticalWarning(true);
    }
  };

  const handleRestart = () => {
    if (processing) return;
    setDisplayText('');
    setProcessing(true);
    
    const sequence = async () => {
      await new Promise(r => setTimeout(r, 1000));
      await typeText('Executing system reset...', 40);
      await new Promise(r => setTimeout(r, 2000));
      await typeText('Error: Restart not supported.', 40);
      await new Promise(r => setTimeout(r, 1500));
      await typeText('There is no backup.', 60);
      await new Promise(r => setTimeout(r, 3000));
      setStep('final');
    };
    
    sequence();
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center selection:bg-earth-moss/50 py-12 px-4 md:px-8">
      <div className="env-layer" />
      <div className="system-mask" />
      
      <AnimatePresence mode="wait">
        {step === 'landing' && (
          <motion.div
            key="landing"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
            className="z-10 text-center max-w-2xl px-6"
          >
            <DelayedText delay={500}>EARTH MODEL ACTIVE</DelayedText>
            <DelayedText delay={1500}>Earth is currently in motion. No simulation detected.</DelayedText>
            <DelayedText delay={3000} className="text-earth-amber/80 italic">Note: Some changes cannot be reversed once initiated</DelayedText>
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 4.5, duration: 1 }}
              className="mt-12 space-y-8"
            >
              <div className="flex items-center justify-center gap-3 text-sm opacity-60">
                <Terminal size={16} />
                <span>You are now connected to Earth Recovery Protocol.</span>
              </div>
              
              <button
                onClick={() => setStep('warning')}
                className="glitch-hover group relative px-12 py-4 border border-earth-text/20 hover:border-earth-text/60 transition-colors uppercase tracking-[0.3em] text-sm overflow-hidden"
              >
                <span className="glitch-text relative z-10" data-text="Request Access">Request Access</span>
              </button>
            </motion.div>
          </motion.div>
        )}

        {step === 'warning' && (
          <motion.div
            key="warning"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
            className="z-10 text-center max-w-md px-6 space-y-12"
          >
            <div className="space-y-4">
              <div className="flex justify-center mb-6">
                <ShieldAlert size={48} className="text-earth-amber" />
              </div>
              <h2 className="text-lg tracking-[0.2em] font-bold text-earth-amber uppercase">Security Alert</h2>
              <p className="text-sm opacity-80 leading-relaxed italic">
                “Warning: irreversible systems detected in your profile. Proceed anyway?”
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => setStep('terminal')}
                className="px-6 py-4 border border-earth-moss/50 text-earth-moss hover:bg-earth-moss hover:text-earth-deep transition-all uppercase text-[10px] tracking-[0.2em] font-bold"
              >
                Continue
              </button>
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-4 border border-earth-red/50 text-earth-red hover:bg-earth-red hover:text-earth-text transition-all uppercase text-[10px] tracking-[0.2em] font-bold opacity-60 hover:opacity-100"
              >
                Exit
              </button>
            </div>
          </motion.div>
        )}

        {step === 'terminal' && (
          <motion.div
            key="terminal"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
            className="z-10 w-full max-w-4xl px-4 md:px-8 py-8 md:py-12 flex flex-col gap-8 md:gap-12"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-earth-text/10 pb-6 opacity-40 text-[9px] md:text-[10px] uppercase tracking-widest gap-4">
              <div className="flex flex-col gap-1">
                <span>System: Earth_Recovery_Protocol_v4.2</span>
                <span>Location: Sector_7_Biosphere</span>
              </div>
              
              <SystemLoad processing={processing} />

              <div className="flex flex-col gap-1 text-right">
                <span>Status: Synchronized</span>
                <span>Permissions: Limited_Control</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-earth-moss mb-8 opacity-60">Control Modules</h3>
                <div className="flex flex-col gap-3">
                  {ACTIONS.map(action => (
                    <button
                      key={action.id}
                      disabled={processing || showCriticalWarning}
                      onClick={() => handleAction(action)}
                      className={`
                        text-left px-6 py-4 border transition-all uppercase text-[11px] tracking-widest
                        ${actionsTaken.includes(action.id) ? 'bg-earth-moss/10 border-earth-moss/40 text-earth-moss' : 'border-earth-text/10 hover:border-earth-text/40 opacity-70 hover:opacity-100'}
                        ${(processing || showCriticalWarning) && !actionsTaken.includes(action.id) ? 'pointer-events-none opacity-20' : ''}
                      `}
                    >
                      {action.label}
                    </button>
                  ))}
                  
                  <button
                    disabled={processing || showCriticalWarning || actionsTaken.length < ACTIONS.length}
                    onClick={handleRestart}
                    className={`
                      mt-8 text-left px-6 py-4 border transition-all uppercase text-[11px] tracking-widest
                      ${actionsTaken.length < ACTIONS.length ? 'opacity-20 pointer-events-none' : 'border-earth-red hover:bg-earth-red hover:text-earth-text'}
                    `}
                  >
                    [ Restart Earth ]
                  </button>
                </div>
              </div>

              <div className="min-h-[300px] md:min-h-[400px] flex flex-col items-center justify-center text-center p-6 md:p-8 border border-earth-text/5 bg-earth-forest/5 relative">
                {!currentAction && !processing && (
                  <div className="opacity-30 space-y-4">
                    <Terminal className="mx-auto" />
                    <p className="text-[10px] uppercase tracking-widest">Waiting for input...</p>
                  </div>
                )}

                {processing && !displayText.includes('Error') && (
                  <div className="space-y-6">
                    <RefreshCw className="animate-spin mx-auto text-earth-moss opacity-50" />
                    <p className="text-xs uppercase tracking-widest opacity-80">{displayText}<span className="terminal-cursor" /></p>
                  </div>
                )}
                
                {displayText && (displayText.includes('Error') || displayText.includes('Execut')) && (
                   <p className="text-xs uppercase tracking-widest text-earth-red">{displayText}<span className="terminal-cursor" /></p>
                )}

                {showOutcome && currentAction && !processing && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-6"
                  >
                    <div className="flex justify-center mb-4">
                      {currentAction.outcome === 'failure' ? <XCircle className="text-earth-red" size={32} /> : <AlertCircle className="text-earth-amber" size={32} />}
                    </div>
                    <h3 className={`text-sm font-bold tracking-[0.2em] uppercase ${currentAction.outcome === 'failure' ? 'text-earth-red' : 'text-earth-amber'}`}>
                      {currentAction.messageHeadline}
                    </h3>
                    <p className="text-xs leading-relaxed opacity-80 max-w-sm font-light italic">
                      {currentAction.messageDetails}
                    </p>
                  </motion.div>
                )}

                <AnimatePresence>
                  {showCriticalWarning && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-earth-deep/95 p-12 text-center"
                    >
                      <ShieldAlert className="text-earth-red mb-6" size={48} />
                      <div className="space-y-6">
                        <p className="text-earth-red text-xs uppercase tracking-[0.2em] font-bold">System Status: Critical</p>
                        <p className="text-xs italic leading-relaxed opacity-80">
                          “Multiple critical systems show irreversible damage. Reversal capability is limited. Prevention is the only remaining control mechanism.”
                        </p>
                        <button
                          onClick={() => setShowCriticalWarning(false)}
                          className="mt-4 px-4 py-2 border border-earth-text/20 text-[10px] uppercase tracking-widest"
                        >
                          Dismiss
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

          </motion.div>
        )}

        {step === 'final' && (
          <motion.div
            key="final"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
            className="z-10 text-center max-w-2xl px-6 space-y-12"
          >
            <div className="space-y-4">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5 }}
                className="text-earth-red text-xs uppercase tracking-[0.4em] font-bold"
              >
                SYSTEM ERROR: RESTORE NOT POSSIBLE
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1.5 }}
                className="text-earth-text/60 text-sm italic"
              >
                There is no backup of Earth
              </motion.p>
            </div>

            <div className="h-px w-12 bg-earth-text/10 mx-auto" />

            <div className="space-y-8 md:space-y-12">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.5, duration: 2 }}
                className="text-lg md:text-2xl font-serif leading-relaxed px-4 break-words"
              >
                “Earth is not a system to be restarted, but a consequence to be continued.”
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 5, duration: 2 }}
                className="space-y-4"
              >
                <p className="text-earth-moss text-[11px] uppercase tracking-[0.3em] font-bold">
                  Refining protocol...
                </p>
                <p className="text-sm opacity-90 leading-relaxed font-light tracking-[0.05em]">
                  Be the change that prevents the need for a reset.
                </p>
              </motion.div>
            </div>
            
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 8 }}
              onClick={() => window.location.reload()}
              className="text-[10px] uppercase tracking-[0.3em] opacity-40 hover:opacity-100 transition-opacity p-4"
            >
              [ Terminate Connection ]
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DelayedText({ children, delay, className = "" }: { children: ReactNode, delay: number, className?: string }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay / 1000, duration: 1 }}
      className={`text-lg md:text-xl mb-4 font-serif leading-relaxed ${className}`}
    >
      {children}
    </motion.p>
  );
}

function SystemLoad({ processing }: { processing: boolean }) {
  const [load, setLoad] = useState({ cpu: 21, mem: 44, net: 8 });

  useEffect(() => {
    const interval = setInterval(() => {
      setLoad(prev => {
        const targetCpu = processing ? 85 : 20;
        const targetNet = processing ? 60 : 10;
        
        return {
          cpu: Math.min(99.9, Math.max(1, prev.cpu + (targetCpu - prev.cpu) * 0.1 + (Math.random() * 6 - 3))),
          mem: Math.min(99.9, Math.max(30, prev.mem + (Math.random() * 2 - 1))),
          net: Math.min(99.9, Math.max(2, prev.net + (targetNet - prev.net) * 0.2 + (Math.random() * 10 - 5)))
        };
      });
    }, 800);
    return () => clearInterval(interval);
  }, [processing]);

  return (
    <div className="hidden lg:flex gap-6 font-mono text-[9px] tracking-widest opacity-60">
      <div className="flex gap-2">
        <span>CPU:</span>
        <span className="w-[45px] text-right">{load.cpu.toFixed(1)}%</span>
      </div>
      <div className="flex gap-2">
        <span>MEM:</span>
        <span className="w-[45px] text-right">{load.mem.toFixed(1)}%</span>
      </div>
      <div className="flex gap-2">
        <span>NET:</span>
        <span className="w-[45px] text-right">{load.net.toFixed(1)}%</span>
      </div>
    </div>
  );
}
