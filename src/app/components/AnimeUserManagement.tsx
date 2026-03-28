import { useState, useEffect } from "react";
import { Terminal } from "./Terminal";
import confetti from "canvas-confetti";

export function AnimeUserManagement() {
  const zfighters = [
    "goku",
    "vegeta", 
    "gohan",
    "piccolo", 
    "trunks", 
    "krillin"
  ];
  const friezaForce = ["frieza", "cell", "buu", "broly"];

  const [team, setTeam] = useState(["goku"]); // Start with Goku (root)
  const [points, setPoints] = useState(0);
  const [battleResult, setBattleResult] = useState("");
  const [showWin, setShowWin] = useState(false);
  const [battleLog, setBattleLog] = useState([]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.toLowerCase().trim();
    
    if (trimmed === "team") {
      return {
        ok: true,
        msg: `Current Z-Fighters Team (${team.length}/6): ${team.join(", ")}`
      };
    }

    if (trimmed.startsWith("add ")) {
      const name = trimmed.slice(4).trim();
      if (team.length >= 6) {
        return { ok: false, msg: "Team full! Max 6 Z-Fighters. Use 'fight' or 'reset'." };
      }
      if (!zfighters.includes(name)) {
        return { ok: false, msg: `Unknown Z-Fighter: ${name}. Available: ${zfighters.slice(0,3).join(", ")}... (type 'team' for status)` };
      }
      if (team.includes(name)) {
        return { ok: false, msg: `${name.toUpperCase()} already recruited!` };
      }
      const newTeam = [...team, name];
      setTeam(newTeam);
      setPoints(p => p + 20);
      return { 
        ok: true, 
        msg: `✅ Goku recruited ${name.toUpperCase()}! Team strength +20 pts (Total: ${newTeam.length}/6)` 
      };
    }

    if (trimmed === "fight") {
      if (team.length < 3) {
        setBattleResult("❌ Too few Z-Fighters! Recruit at least 3 to fight Frieza. Use 'add name'.");
        return { ok: false, msg: "Need 3+ team members! Recruit more Z-Fighters first." };
      }
      
      // Generate battle log
      const numBattles = Math.min(team.length, friezaForce.length);
      const newLog = [];
      let wins = 0;
      for (let i = 0; i < numBattles; i++) {
        const fighter = team[i];
        const villain = friezaForce[i];
        const fighterWinChance = 0.4 + (team.length * 0.08) + Math.random() * 0.3;
        const fighterWin = Math.random() < fighterWinChance;
        newLog.push({ fighter, villain, fighterWin });
        if (fighterWin) wins++;
      }
      
      setBattleLog(newLog);
      
      const totalBattles = newLog.length;
      const winRate = (wins / totalBattles) * 100;
      
      if (winRate > 60) {
        setBattleResult(`🏆 VICTORY! Z-Fighters won ${wins}/${totalBattles} battles (${winRate.toFixed(0)}%). Cyber system secured!`);
        setShowWin(true);
        confetti({
          particleCount: 150,
          spread: 60,
          origin: { y: 0.5 }
        });
      } else if (winRate > 40) {
        setBattleResult(`⚔️ DRAW! Z-Fighters ${wins}/${totalBattles} battles (${winRate.toFixed(0)}%). Fight again!`);
      } else {
        setBattleResult(`💥 DEFEAT! Frieza won ${totalBattles - wins}/${totalBattles} battles. Train more users!`);
      }
      
      return { ok: true, msg: `Battle complete! Check results above.` };
    }

    if (trimmed === "reset") {
      setTeam(["goku"]);
      setPoints(0);
      setBattleResult("");
      setBattleLog([]);
      setShowWin(false);
      return { ok: true, msg: "Team reset. Goku ready to recruit again!" };
    }

    return { ok: false, msg: "Commands: 'add fighter', 'team', 'fight', 'reset'. Examples: goku, vegeta, gohan" };
  };

  return (
    <div className="pt-4 mt-8">
      <div className="bg-gradient-to-br from-orange-900/30 to-purple-900/30 border-2 border-gradient-to-r from-orange-400/40 to-blue-400/40 rounded-2xl p-8 mb-6 backdrop-blur-md shadow-2xl">
        <h3 className="text-2xl font-bold text-orange-400 mb-3 flex items-center gap-3">
          🟠 GOKU USER MANAGEMENT SIM
        </h3>
        <p className="text-white/80 mb-4 leading-relaxed">
         Frieza Force is trying to hack our system. You as root (Goku), assemble Z-Fighters (users) to fight Frieza and save the universe! Max 6 members.
          Available: goku, vegeta, gohan, piccolo, trunks, krillin
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
          {team.map((member, i) => (
            <div key={i} className="bg-white/5 border border-orange-500/30 rounded-xl p-3 text-center group hover:scale-105 transition-all hover:border-orange-400/50">
              <div className="text-xl font-bold text-orange-400 mb-1 capitalize">{member.replace(/([A-Z])/g, ' $1')}</div>
              <div className="text-xs text-white/60">Member #{i+1}</div>
            </div>
          ))}
        </div>
        <div className="flex gap-4 mb-4">
          <div className="bg-orange-500/20 border border-orange-400/30 rounded-lg px-4 py-2">
            <span className="font-bold text-orange-400">Team: {team.length}/6</span>
          </div>
          <div className="bg-emerald-500/20 border border-emerald-400/30 rounded-lg px-4 py-2">
            <span className="font-bold text-emerald-400">Points: {points}</span>
          </div>
        </div>
        {battleResult && (
          <div className={`p-4 rounded-xl mb-4 font-mono text-lg font-bold text-center ${battleResult.includes('VICTORY') ? 'bg-emerald-500/20 border-2 border-emerald-500 animate-bounce shadow-emerald-500/25 shadow-orange-500/10' : 'bg-red-500/20 border-2 border-red-500 shadow-red-500/25'}`}>
            {battleResult}
          </div>
        )}
        {battleLog.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-bold text-orange-400 text-sm uppercase tracking-wide mb-2">Battle Log</h4>
            {battleLog.map((fight, i) => (
              <div key={i} className={`p-3 rounded-lg text-sm ${fight.fighterWin ? 'bg-emerald-500/20 border border-emerald-500/50' : 'bg-red-500/20 border border-red-500/50'}`}>
                <span className="font-bold text-white">{fight.fighter.toUpperCase()}</span> vs <span className="font-bold text-purple-400">{fight.villain.toUpperCase()}</span>
                <span className={`ml-2 px-2 py-1 rounded text-xs ${fight.fighterWin ? 'bg-emerald-500 text-emerald-900' : 'bg-red-500 text-red-900'}`}>
                  {fight.fighterWin ? 'WIN' : 'LOSS'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <Terminal 
        onCommand={handleCommand}
        placeholder="Goku> add vegeta | team | fight | reset"
        label="ROOT TERMINAL (Goku)"
      />

      <div className="mt-6 p-4 bg-white/5 border border-white/10 rounded-2xl backdrop-blur">
        <h4 className="font-bold text-lg mb-3 flex items-center gap-2 text-orange-400">
          🎮 Game Rules (Cybersecurity = Team Strength)
        </h4>
        <ul className="text-sm text-white/70 space-y-2 list-disc list-inside">
          <li><strong>add name</strong> - Recruit user (max 6 total)</li>
          <li><strong>team</strong> - View current Z-Fighters team</li>
          <li><strong>fight</strong> - Battle Frieza Force (individual matchups, randomized)</li>
          <li><strong>reset</strong> - Start over</li>
          <li>Lesson: Like root adding users to fight cyber threats!</li>
        </ul>
      </div>
    </div>
  );
}
