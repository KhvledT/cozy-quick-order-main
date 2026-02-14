import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface LivePrepTimerProps {
  totalMinutes: number;
  onComplete?: () => void;
}

export function LivePrepTimer({ totalMinutes = 8, onComplete }: LivePrepTimerProps) {
  const [secondsRemaining, setSecondsRemaining] = useState(totalMinutes * 60);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (secondsRemaining <= 0) {
      setIsComplete(true);
      onComplete?.();
      return;
    }

    const interval = setInterval(() => {
      setSecondsRemaining((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [secondsRemaining, onComplete]);

  const progress = 1 - secondsRemaining / (totalMinutes * 60);
  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;

  const stages = [
    { name: 'Order Received', threshold: 0 },
    { name: 'Preparing', threshold: 0.25 },
    { name: 'Almost Ready', threshold: 0.75 },
    { name: 'Ready!', threshold: 1 },
  ];

  const currentStage = stages.reduce(
    (acc, stage) => (progress >= stage.threshold ? stage : acc),
    stages[0]
  );

  return (
    <div className="card-cafe space-y-6">
      <div className="text-center">
        <h3 className="font-display font-semibold text-lg text-foreground mb-1">
          {isComplete ? '🎉 Ready for Pickup!' : currentStage.name}
        </h3>
        <p className="text-sm text-muted-foreground">
          {isComplete
            ? 'Your order is waiting at the counter'
            : 'Estimated time remaining'}
        </p>
      </div>

      {/* Timer Display */}
      <div className="flex justify-center">
        <motion.div
          className="relative w-32 h-32"
          animate={isComplete ? { scale: [1, 1.05, 1] } : {}}
          transition={{ duration: 0.5, repeat: isComplete ? Infinity : 0, repeatDelay: 1 }}
        >
          {/* Background Circle */}
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="hsl(var(--secondary))"
              strokeWidth="8"
              fill="none"
            />
            <motion.circle
              cx="64"
              cy="64"
              r="56"
              stroke="hsl(var(--accent))"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: progress }}
              transition={{ duration: 0.5 }}
              style={{
                strokeDasharray: '352',
                strokeDashoffset: 352 * (1 - progress),
              }}
            />
          </svg>
          
          {/* Time Display */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            {isComplete ? (
              <span className="text-3xl">✓</span>
            ) : (
              <>
                <span className="font-display font-bold text-2xl text-foreground">
                  {minutes}:{seconds.toString().padStart(2, '0')}
                </span>
                <span className="text-xs text-muted-foreground">min</span>
              </>
            )}
          </div>
        </motion.div>
      </div>

      {/* Progress Steps */}
      <div className="flex justify-between">
        {stages.map((stage, index) => (
          <div
            key={stage.name}
            className={`flex flex-col items-center ${
              index === stages.length - 1 ? '' : 'flex-1'
            }`}
          >
            <motion.div
              className={`w-3 h-3 rounded-full mb-1 ${
                progress >= stage.threshold ? 'bg-accent' : 'bg-secondary'
              }`}
              animate={
                progress >= stage.threshold && progress < (stages[index + 1]?.threshold || 2)
                  ? { scale: [1, 1.2, 1] }
                  : {}
              }
              transition={{ duration: 1, repeat: Infinity }}
            />
            <span className="text-xs text-muted-foreground text-center hidden sm:block">
              {stage.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
