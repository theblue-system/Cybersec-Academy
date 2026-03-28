import { useState, useEffect } from "react";

interface AttackAnimationProps {
  active: boolean;
  onComplete?: () => void;
}

export function AttackAnimation({ active, onComplete }: AttackAnimationProps) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!active) return;
    const run = async () => {
      setPhase(1);
      await new Promise((r) => setTimeout(r, 800));
      setPhase(2);
      await new Promise((r) => setTimeout(r, 1200));
      setPhase(3);
      await new Promise((r) => setTimeout(r, 1000));
      onComplete?.();
    };
    run();
  }, [active, onComplete]);

  return (
    <div className="relative w-full h-48 flex items-center justify-between px-10 mb-6">
      <div className="text-center z-10">
        <div
          className={`w-20 h-20 rounded-xl flex items-center justify-center text-4xl transition-all duration-500 border-2 ${
            phase >= 1
              ? 'bg-gradient-to-br from-red-500 to-red-800 border-red-500 animate-[hackGlow_0.8s_infinite]'
              : 'bg-gradient-to-br from-slate-700 to-slate-800 border-blue-500'
          }`}
        >
          💻
        </div>
        <div className={`mt-2 text-sm ${phase >= 1 ? 'text-red-500' : 'text-white/50'}`}>
          {phase >= 1 ? '⚡ ATTACKING' : 'My System'}
        </div>
      </div>

      {phase === 2 && (
        <div className="absolute top-1/2 left-[22%] animate-[injectFly_1.2s_ease_forwards] z-20">
          <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-lg px-4 py-1.5 text-white text-sm font-mono font-bold shadow-[0_0_20px_rgba(239,68,68,0.8)] whitespace-nowrap">
            💉 SQL INJECTION
          </div>
        </div>
      )}

      <div
        className={`flex-1 h-0.5 mx-4 relative transition-all duration-500 ${
          phase >= 2 ? 'bg-gradient-to-r from-red-500 via-orange-500 to-red-500' : 'bg-white/10'
        }`}
      >
        {phase >= 2 && (
          <div className="absolute -top-2 left-[40%] text-xl text-yellow-300 animate-[zap_0.4s_infinite]">
            ⚡
          </div>
        )}
      </div>

      <div className="text-center z-10">
        <div
          className={`w-20 h-20 rounded-xl flex items-center justify-center text-4xl transition-all duration-300 border-2 ${
            phase === 3
              ? 'bg-gradient-to-br from-red-950 to-red-950 border-red-500 animate-[explodeTarget_0.6s_ease]'
              : 'bg-gradient-to-br from-slate-800 to-slate-900 border-blue-500'
          }`}
        >
          🖥️
        </div>
        <div className={`mt-2 text-sm ${phase === 3 ? 'text-red-500' : 'text-white/50'}`}>
          {phase === 3 ? '💀 BREACHED' : 'Target'}
        </div>
        {phase === 3 && (
          <div className="text-xs text-orange-500 mt-1 animate-[dataLeak_0.5s_ease]">
            ⚠ DB COMPROMISED
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes hackGlow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
          50% { box-shadow: 0 0 24px 8px rgba(239, 68, 68, 0.5); }
        }
        @keyframes injectFly {
          from { left: 22%; opacity: 0; transform: translateY(-50%) scale(0.5); }
          to { left: 70%; opacity: 1; transform: translateY(-50%) scale(1); }
        }
        @keyframes explodeTarget {
          0% { transform: scale(1); }
          30% { transform: scale(1.2); }
          60% { transform: scale(0.9); }
          100% { transform: scale(1); }
        }
        @keyframes dataLeak {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes zap {
          0%, 100% { opacity: 0; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
