import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Check, Loader } from 'lucide-react';
import './LoadingScreen.css';

const bootSteps = [
  { label: 'INITIALIZING YUVATECH-AI MONITORING NETWORK', duration: 1100 },
  { label: 'CONNECTING NATIONAL DATA', duration: 1000 },
  { label: 'ACTIVATING AI RISK ENGINE', duration: 1100 },
  { label: 'SYSTEM READY', duration: 600 },
];

export default function LoadingScreen({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let timeout;
    const advance = (step) => {
      if (step < bootSteps.length) {
        timeout = setTimeout(() => {
          setCurrentStep(step + 1);
          advance(step + 1);
        }, bootSteps[step].duration);
      } else {
        timeout = setTimeout(() => {
          setIsVisible(false);
          setTimeout(() => onComplete?.(), 500);
        }, 400);
      }
    };

    const initial = setTimeout(() => advance(0), 300);
    return () => {
      clearTimeout(initial);
      clearTimeout(timeout);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="loading-screen"
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            className="loading-logo"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="loading-logo-ring" />
            <Cpu size={28} />
          </motion.div>

          <motion.div
            className="loading-title"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            YUVATECH-AI Platform
          </motion.div>

          <div className="loading-steps">
            {bootSteps.map((step, idx) => {
              const status = idx < currentStep ? 'completed' : idx === currentStep ? 'active' : '';
              return (
                <motion.div
                  key={idx}
                  className={`loading-step ${status}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + idx * 0.1, duration: 0.4 }}
                >
                  <div className="loading-step-indicator">
                    {status === 'completed' ? (
                      <Check size={14} />
                    ) : status === 'active' ? (
                      <Loader size={14} style={{ animation: 'spin 1s linear infinite' }} />
                    ) : (
                      <span>{idx + 1}</span>
                    )}
                  </div>
                  <div className="loading-step-content">
                    <div className="loading-step-label">{step.label}</div>
                    <div className="loading-step-bar">
                      <div className="loading-step-bar-fill" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            className="loading-version"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            YUVATECH-AI v2.0 • MPLADS Monitoring & Accountability
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
