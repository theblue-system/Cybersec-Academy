import { useState, useEffect } from "react";

interface DefenseAnimationProps {
  active: boolean;
  shieldUp: boolean;
  onComplete?: () => void;
}

export function DefenseAnimation({ active, shieldUp, onComplete }: DefenseAnimationProps) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!active) {
      setPhase(0);
      return;
    }
    setPhase(1);
  }, [active]);

  useEffect(() => {
    if (!shieldUp) return;
    const run = async () => {
      setPhase(2);
      await new Promise((r) => setTimeout(r, 600));
      setPhase(3);
      await new Promise((r) => setTimeout(r, 800));
      onComplete?.();
    };
    run();
  }, [shieldUp, onComplete]);

  return (
    <div className="relative w-full h-48 flex items-center justify-between px-10 mb-6">
      <div className="text-center z-10">
        <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-red-900 to-red-950 border-2 border-red-500 flex items-center justify-center text-4xl">
          {phase === 1 ? (
            <div className="animate-[attackerApproach_1s_infinite]">👾</div>
          ) : (
            '👾'
          )}
        </div>
        <div className="mt-2 text-sm text-red-500">
          {phase >= 3 ? '🚫 BLOCKED' : '⚡ ATTACKING'}
        </div>
      </div>

      {phase === 1 && (
        <div className="absolute top-1/2 -translate-y-1/2 animate-[packetBlock_2s_ease_infinite] z-20">
          <div className="bg-red-500 rounded-lg px-3 py-1 text-white text-xs font-mono font-bold">
            💥 ATTACK
          </div>
        </div>
      )}

      <div className="flex-1 h-0.5 bg-white/10 mx-4 relative">
        {phase >= 2 && (
          <div className="absolute left-[40%] top-1/2 -translate-y-1/2 text-3xl animate-[shieldExpand_0.5s_ease_forwards]">
            🛡️
          </div>
        )}
      </div>

      <div className="text-center z-10">
        <div
          className={`w-20 h-20 rounded-xl flex items-center justify-center text-4xl transition-all duration-500 border-2 ${
            phase >= 2
              ? 'bg-gradient-to-br from-green-950 to-green-950 border-green-500 animate-[defenderSafe_1.5s_infinite,shieldGlow_1.5s_infinite]'
              : 'bg-gradient-to-br from-slate-800 to-slate-900 border-blue-500'
          }`}
        >
          💻
        </div>
        <div className={`mt-2 text-sm ${phase >= 2 ? 'text-green-500' : 'text-white/50'}`}>
          {phase >= 2 ? '🛡️ PROTECTED' : 'My System'}
        </div>
      </div>

      <style jsx>{`
        @keyframes attackerApproach {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(12px); }
        }
        @keyframes packetBlock {
          0% { left: 20%; opacity: 1; }
          60% { left: 56%; opacity: 1; }
          100% { left: 56%; opacity: 0; transform: translateY(-50%) scale(0); }
        }
        @keyframes shieldExpand {
          from { transform: translateY(-50%) scale(0); }
          to { transform: translateY(-50%) scale(1); }
        }
        @keyframes shieldGlow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
          50% { box-shadow: 0 0 30px 10px rgba(34, 197, 94, 0.4); }
        }
        @keyframes defenderSafe {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>
    </div>
  );
}
