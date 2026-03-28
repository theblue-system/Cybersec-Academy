import { useGame } from '../context/GameContext';
import { Shield, Star, Trophy, Zap } from 'lucide-react';
import { useState } from 'react';

interface BadgeProps {
  name: string;
  icon: string;
  unlocked: boolean;
}

function Badge({ name, icon, unlocked }: BadgeProps) {
  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold shadow-lg transition-all ${
      unlocked 
        ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black shadow-yellow-500/50 animate-pulse' 
        : 'bg-white/10 text-white/50'
    }`}>
      <span>{icon}</span>
      <span>{name}</span>
    </div>
  );
}

export function GameHud() {
  const { state } = useGame();
  const [showAchievements, setShowAchievements] = useState(false);

  const unlockedCount = state.achievements.filter(a => a.unlocked).length;

  return (
    <div className="fixed top-20 right-4 z-40 bg-black/80 backdrop-blur-xl border border-white/20 rounded-2xl p-4 shadow-2xl shadow-blue-500/25 w-72 max-w-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Shield className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="font-bold text-white text-sm">{state.playerName}</div>
            <div className="text-xs text-white/60">Level 1 Agent</div>
          </div>
        </div>
        <button
          onClick={() => setShowAchievements(!showAchievements)}
          className="p-1 hover:bg-white/10 rounded-lg transition-all"
        >
          <Trophy className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-xs text-white/50">
          <span>Total XP</span>
          <span className="font-mono">{state.totalScore.toLocaleString()}</span>
        </div>
        <div className="w-full bg-white/10 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-blue-400 to-purple-500 h-2 rounded-full shadow-lg transition-all"
            style={{ width: Math.min((state.totalScore / 1000) * 100, 100) + '%' }}
          />
        </div>
        <div className="flex justify-between text-xs text-white/50">
          <span>Streak</span>
          <span className="font-bold text-emerald-400">{state.streak} 🔥</span>
        </div>
      </div>

      {showAchievements && (
        <div className="max-h-32 overflow-y-auto space-y-1">
          <div className="text-xs font-bold text-yellow-400 uppercase tracking-wider mb-1">Achievements ({unlockedCount}/6)</div>
          {state.achievements.slice(0, 6).map((a) => (
            <Badge
              key={a.id}
              name={a.name}
              icon={a.icon}
              unlocked={a.unlocked}
            />
          ))}
        </div>
      )}

      <div className="flex gap-1 pt-2 border-t border-white/10">
        <div className="flex-1 text-center p-1 text-xs bg-blue-500/20 rounded text-blue-300 font-mono">Attack Lab: {state.labProgress.attackDefend || 0}</div>
        <div className="flex-1 text-center p-1 text-xs bg-emerald-500/20 rounded text-emerald-300 font-mono">Pw Lab: {state.labProgress.passwords || 0}</div>
      </div>
    </div>
  );
}

