import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface SessionTimerProps {}

export const SessionTimer: React.FC<SessionTimerProps> = () => {
  const totalSeconds = 3600; // 60 minutes
  const [remainingSeconds, setRemainingSeconds] = useState(3600);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const IDEATION_DURATION = 15 * 60; // 15 minutes in seconds

  useEffect(() => {
    if (isRunning && remainingSeconds > 0) {
      intervalRef.current = window.setInterval(() => {
        setRemainingSeconds(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, remainingSeconds]);

  const startTimer = () => {
    setIsRunning(true);
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const getCurrentPhase = (): string => {
    const elapsed = totalSeconds - remainingSeconds;
    if (elapsed < IDEATION_DURATION) {
      return 'Ideation Phase';
    }
    return 'Building Phase';
  };

  const isIdeationPhase = () => {
    const elapsed = totalSeconds - remainingSeconds;
    return elapsed < IDEATION_DURATION;
  };

  return (
    <div className="h-full flex flex-col texture-stone medieval-border-thick rounded-sm">
      {/* Panel Header */}
      <div className="bg-gradient-to-b from-[#3d322b] to-[#2a2422] border-b-2 border-[#8b6914] px-6 py-4">
        <h2 className="text-xl font-bold text-[#b8933c] uppercase tracking-wider text-center engraved">
          Session Chronicle
        </h2>
        {isRunning && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-[#9a7d2f] mt-2 tracking-wide text-center"
          >
            {getCurrentPhase()}
          </motion.p>
        )}
      </div>

      {/* Timer Display */}
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        {remainingSeconds > 0 ? (
          <motion.div
            key="timer-active"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center"
          >
            <div 
              className={`
                text-8xl font-bold tracking-wider mb-8
                transition-colors duration-500
                ${isIdeationPhase() && isRunning ? 'text-[#b8933c]' : 'text-[#9a7d2f]'}
              `}
              style={{
                textShadow: `
                  0 2px 4px rgba(0, 0, 0, 0.8),
                  0 -1px 0 rgba(255, 255, 255, 0.1)
                `,
                fontVariantNumeric: 'tabular-nums'
              }}
            >
              {formatTime(remainingSeconds)}
            </div>

            {!isRunning && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startTimer}
                className="button-medieval"
              >
                Begin Forging
              </motion.button>
            )}

            {isRunning && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[#9a7d2f] text-lg tracking-wider uppercase"
              >
                The forge burns...
              </motion.div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="timer-complete"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <div className="text-5xl font-bold text-[#6a8b9d] mb-8 tracking-wider engraved">
              The Forge has cooled.
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setRemainingSeconds(totalSeconds);
                setIsRunning(false);
              }}
              className="button-medieval"
            >
              Reignite the Forge
            </motion.button>
          </motion.div>
        )}
      </div>

      {/* Phase Progress Indicator */}
      {isRunning && remainingSeconds > 0 && (
        <div className="px-6 py-4 border-t-2 border-[#8b6914]">
          <div className="w-full h-3 bg-[#1a1410] rounded-sm border border-[#8b6914] overflow-hidden">
            <motion.div
              className={`h-full transition-colors duration-500 ${
                isIdeationPhase() ? 'bg-[#b8933c]' : 'bg-[#9a7d2f]'
              }`}
              initial={{ width: '0%' }}
              animate={{ 
                width: `${((totalSeconds - remainingSeconds) / totalSeconds) * 100}%` 
              }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <div className="flex justify-between text-xs text-[#9a7d2f] mt-2 uppercase tracking-wide">
            <span>Inception</span>
            <span>Completion</span>
          </div>
        </div>
      )}
    </div>
  );
};
