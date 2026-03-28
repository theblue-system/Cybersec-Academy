import { useState, useEffect, useCallback } from "react";
import { Terminal } from "./Terminal";
import { useSounds } from "./SoundPlayer";
import confetti from "canvas-confetti";

import type { SoundType } from "./SoundPlayer";


export function AvengersUserManagement() {
  const { playSound } = useSounds();
  const avengers = [
    "captainamerica",
    "thor", 
    "hulk",
    "blackwidow",
    "hawkeye", 
    "blackpanther"
  ];
  const thanosTeam = ["thanos", "ebony", "proxima", "corvus"];


  const [team, setTeam] = useState(["ironman"]); // Start with Iron Man (root)
  const [points, setPoints] = useState(0);
  const [battleResult, setBattleResult] = useState("");
  const [showWin, setShowWin] = useState(false);
  interface BattleFight {
    avenger: string;
    villain: string;
    avengerWin: boolean;
  }
  const [battleLog, setBattleLog] = useState<BattleFight[]>([]);


  const handleCommand = (cmd: string) => {
    const trimmed = cmd.toLowerCase().trim();
    
    if (trimmed === "team") {
      return {
        ok: true,
        msg: `Current Avengers Team (${team.length}/6): ${team.join(", ")}`
      };
    }

    if (trimmed.startsWith("add ")) {
      const name = trimmed.slice(4).trim();
      if (team.length >= 6) {
        return { ok: false, msg: "Team full! Max 6 Avengers. Use 'fight' or 'reset'." };
      }
      if (!avengers.includes(name)) {
        return { ok: false, msg: `Unknown Avenger: ${name}. Available: ${avengers.slice(0,3).join(", ")}... (type 'team' for status)` };
      }
      if (team.includes(name)) {
        return { ok: false, msg: `${name.toUpperCase()} already recruited!` };
      }
      const newTeam = [...team, name];
      setTeam(newTeam);
      setPoints(p => p + 20);
      playSound('recruit');
      return { 
        ok: true, 
        msg: `✅ Iron Man recruited ${name.toUpperCase()}! Team strength +20 pts (Total: ${newTeam.length}/6)` 
      };

    }

    if (trimmed === "fight") {
      if (team.length < 3) {
        setBattleResult("❌ Too few Avengers! Recruit at least 3 to fight Thanos. Use 'add name'.");
        return { ok: false, msg: "Need 3+ team members! Recruit more Avengers first." };
      }
      
      playSound('fight');
      // Generate battle log
      const numBattles = Math.min(team.length, thanosTeam.length);

      const newLog = [];
      let wins = 0;
      for (let i = 0; i < numBattles; i++) {
        const avenger = team[i];
        const villain = thanosTeam[i];
        const avengerWinChance = 0.4 + (team.length * 0.08) + Math.random() * 0.3;
        const avengerWin = Math.random() < avengerWinChance;
        newLog.push({ avenger, villain, avengerWin });
        if (avengerWin) wins++;
      }
      
      setBattleLog(newLog);
      
      const totalBattles = newLog.length;
      const winRate = (wins / totalBattles) * 100;
      
      if (winRate > 60) {
        setBattleResult(`🏆 VICTORY! Avengers won ${wins}/${totalBattles} battles (${winRate.toFixed(0)}%). Cyber system secured!`);
        setShowWin(true);
        playSound('victory');
        confetti({
          particleCount: 150,
          spread: 60,
          origin: { y: 0.5 }
        });
      } else if (winRate > 40) {
        setBattleResult(`⚔️ DRAW! Avengers ${wins}/${totalBattles} battles (${winRate.toFixed(0)}%). Fight again!`);
        playSound('ui');
      } else {
        setBattleResult(`💥 DEFEAT! Thanos won ${totalBattles - wins}/${totalBattles} battles. Train more users!`);
        playSound('error');
      }

      
      return { ok: true, msg: `Battle complete! Check results above.` };
    }

    if (trimmed === "reset") {
      setTeam(["ironman"]);
      setPoints(0);
      setBattleResult("");
      setBattleLog([]);
      setShowWin(false);
      return { ok: true, msg: "Team reset. Iron Man ready to recruit again!" };
    }

    return { ok: false, msg: "Commands: 'add avenger', 'team', 'fight', 'reset'. Examples: captainamerica, thor, hulk" };
  };

  return (
    <div className="pt-4 mt-8">
      <div className="flex justify-between items-center mb-4">
        <a
          href="./test.html"
          className="bg-green-500/20 hover:bg-green-500/30 border border-green-500/40 text-green-400 px-4 py-2 rounded-lg font-bold text-sm transition-all hover:scale-105 shadow-lg hover:shadow-green-500/25 inline-flex items-center justify-center no-underline cursor-pointer"
          onClick={() => playSound('ui')}
        >
          🎮 Play Game
        </a>
      </div>

      <div className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 border-2 border-gradient-to-r from-blue-400/40 to-cyan-400/40 rounded-2xl p-8 mb-6 backdrop-blur-md shadow-2xl">
        <h3 className="text-2xl font-bold text-blue-400 mb-3 flex items-center gap-3">
          🦾 IRON MAN USER MANAGEMENT SIM
        </h3>
        <p className="text-white/80 mb-4 leading-relaxed">
         Thanos and his crew are trying to hack our system to take over the world. You as root (Iron Man), assemble the Avengers (users) to fight Thanos and his hackers and save the world hackers! Max 6 members. 
          Available: captainamerica, thor, hulk, blackwidow, hawkeye, blackpanther
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
          {team.map((member, i) => (
            <div key={i} className="bg-white/5 border border-blue-500/30 rounded-xl p-3 text-center group hover:scale-105 transition-all hover:border-blue-400/50">
              <div className="text-xl font-bold text-blue-400 mb-1 capitalize">{member.replace(/([A-Z])/g, ' $1')}</div>
              <div className="text-xs text-white/60">Member #{i+1}</div>
            </div>
          ))}
        </div>
        <div className="flex gap-4 mb-4">
          <div className="bg-blue-500/20 border border-blue-400/30 rounded-lg px-4 py-2">
            <span className="font-bold text-blue-400">Team: {team.length}/6</span>
          </div>
          <div className="bg-emerald-500/20 border border-emerald-400/30 rounded-lg px-4 py-2">
            <span className="font-bold text-emerald-400">Points: {points}</span>
          </div>
        </div>
        {battleResult && (
          <div className={`p-4 rounded-xl mb-4 font-mono text-lg font-bold text-center ${battleResult.includes('VICTORY') ? 'bg-emerald-500/20 border-2 border-emerald-500 animate-bounce shadow-emerald-500/25 shadow-blue-500/10' : 'bg-red-500/20 border-2 border-red-500 shadow-red-500/25'}`}>
            {battleResult}
          </div>
        )}
        {battleLog.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-bold text-blue-400 text-sm uppercase tracking-wide mb-2">Battle Log</h4>
            {battleLog.map((fight, i) => (
              <div key={i} className={`p-3 rounded-lg text-sm ${fight.avengerWin ? 'bg-emerald-500/20 border border-emerald-500/50' : 'bg-red-500/20 border border-red-500/50'}`}>
                <span className="font-bold text-white">{fight.avenger.toUpperCase()}</span> vs <span className="font-bold text-purple-400">{fight.villain.toUpperCase()}</span>
                <span className={`ml-2 px-2 py-1 rounded text-xs ${fight.avengerWin ? 'bg-emerald-500 text-emerald-900' : 'bg-red-500 text-red-900'}`}>
                  {fight.avengerWin ? 'WIN' : 'LOSS'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <Terminal 
        onCommand={handleCommand}
        placeholder="Iron Man> add captainamerica | team | fight | reset"
        label="ROOT TERMINAL (Iron Man)"
      />

      <div className="mt-6 p-4 bg-white/5 border border-white/10 rounded-2xl backdrop-blur">
        <h4 className="font-bold text-lg mb-3 flex items-center gap-2 text-blue-400">
          🎮 Game Rules (Cybersecurity = Team Strength)
        </h4>
        <ul className="text-sm text-white/70 space-y-2 list-disc list-inside">
          <li><strong>add name</strong> - Recruit user (max 6 total)</li>
          <li><strong>team</strong> - View current Avengers team</li>
          <li><strong>fight</strong> - Battle Thanos hackers (individual matchups, randomized)</li>
          <li><strong>reset</strong> - Start over</li>
          <li>Lesson: Like root adding users to fight threats!</li>
        </ul>
      </div>
    </div>
  );
}
