import { useState, useEffect } from "react";
import { AttackAnimation } from "./AttackAnimation";
import { DefenseAnimation } from "./DefenseAnimation";
import { Terminal } from "./Terminal";
import { useSounds } from "./SoundPlayer";
import confetti from "canvas-confetti";


export function AttackDefenseLab() {
  const { playSound } = useSounds();
  const [mode, setMode] = useState<string | null>(null);
  const [attackActive, setAttackActive] = useState(false);

  const [defenseActive, setDefenseActive] = useState(false);
  const [shieldUp, setShieldUp] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [attackPoints, setAttackPoints] = useState(0);
  const [defensePoints, setDefensePoints] = useState(0);
  const [celebrated, setCelebrated] = useState(false);

  const totalPoints = attackPoints + defensePoints;
  const isComplete = attackPoints >= 10 && defensePoints >= 10;

  const reset = () => {
    setAttackActive(false);
    setDefenseActive(false);
    setShieldUp(false);
    setResult(null);
    setCelebrated(false);
  };

  const handleAttackCmd = (cmd: string) => {
    if (cmd === "attack") {
      setAttackActive(true);
      setAttackPoints((prev) => prev + 10);
      setResult("attack_success");
      playSound('attack');
      return { ok: true, msg: "⚡ Launching SQL injection attack... +10 Attack Points! 🎯" };
    }
    return { ok: false, msg: "Command not recognized. Try 'attack'" };
  };


  const handleDefenseCmd = (cmd: string) => {
    if (cmd === "defend") {
      setShieldUp(true);
      setDefensePoints((prev) => prev + 10);
      setResult("defense_success");
      playSound('defend');
      return { ok: true, msg: "🛡️ Firewall activated! Shield raised! +10 Defense Points! 🛡️" };
    }
    return { ok: false, msg: "Unknown command. Type 'defend' to protect your system!" };
  };


  const modes = [
    {
      id: "attack",
      label: "Attack Mode",
      icon: "⚔️",
      desc: "Launch SQL injection attack via terminal",
      color: "red",
    },
    {
      id: "defense",
      label: "Defense Mode",
      icon: "🛡️",
      desc: "Defend your system from incoming attacks",
      color: "green",
    },
  ];

  useEffect(() => {
    if (isComplete && !celebrated) {
      playSound('victory');
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']
      });
      setCelebrated(true);
    }
  }, [isComplete, celebrated]);


  return (
    <div className="pt-4 w-full max-w-3xl mx-auto">
      <div className="mb-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className={`text-2xl font-bold mb-1 transition-all ${isComplete ? 'text-yellow-400 drop-shadow-[0_0_10px_rgba(234,179,8,0.8)] animate-pulse' : 'text-white'}`}>⚔️ Attack & Defense Lab</h2>
          <p className="text-white/50 text-sm">Choose a mode and use the terminal to interact</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 text-sm">
          <div className={`bg-gradient-to-r from-red-500/20 to-red-600/20 border rounded-lg px-4 py-2 font-mono ${isComplete ? 'border-red-400/50 shadow-[0_0_15px_rgba(239,68,68,0.5)] animate-pulse' : 'border-red-500/30'}`}>
            Attack: <span className={`font-bold ${isComplete ? 'text-red-300 animate-pulse' : 'text-red-400'}`}>{attackPoints}</span>
          </div>
          <div className={`bg-gradient-to-r from-green-500/20 to-green-600/20 rounded-lg px-4 py-2 font-mono border ${isComplete ? 'border-green-400/50 shadow-[0_0_15px_rgba(34,197,94,0.5)] animate-pulse' : 'border-green-500/30'}`}>
            Defense: <span className={`font-bold ${isComplete ? 'text-green-300 animate-pulse' : 'text-green-400'}`}>{defensePoints}</span>
          </div>
          <div className={`bg-gradient-to-r from-blue-500/20 to-blue-600/20 border rounded-lg px-4 py-2 font-mono font-bold ${isComplete ? 'border-blue-400/50 shadow-[0_0_15px_rgba(59,130,246,0.5)] animate-pulse text-blue-300' : 'border-blue-500/30 text-blue-400'}`}>
            Total: {totalPoints}
          </div>
        </div>
        <button
          onClick={() => {
            playSound('ui');
            setAttackPoints(0);
            setDefensePoints(0);
            reset();
          }}
          className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white hover:bg-white/20 transition-all text-sm"
        >
          Reset Points
        </button>

      </div>
      {isComplete && (
        <div className="mt-4 p-4 bg-gradient-to-r from-yellow-500/20 via-emerald-500/20 to-purple-500/20 border-2 border-gradient-to-r from-yellow-500 to-emerald-500 rounded-2xl text-center animate-bounce shadow-2xl shadow-yellow-500/25 mb-6">
          <div className="text-3xl mb-2">🎉 CONGRATULATIONS!</div>
          <div className="text-2xl font-bold text-yellow-400 mb-2">Total Score: <span className="text-3xl">{totalPoints}</span> pts</div>
          <div className="text-lg font-semibold text-emerald-400 mb-1">Mastered Attack & Defense!</div>
          <div className="text-sm text-white/80">Excellent job learning both offensive and defensive techniques! 🔒⚔️</div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 mb-6">
        {modes.map((m) => (
          <button
            key={m.id}
            onClick={() => {
              playSound('ui');
              setMode(m.id);
              reset();
            }}
            className={`${mode === m.id
                ? m.color === "red"
                  ? 'bg-red-500/20 border-red-500 ring-2 ring-red-500/30'
                  : 'bg-green-500/20 border-green-500 ring-2 ring-green-500/30'
                : 'bg-white/5 border-white/10 hover:bg-white/10'
            } border-2 rounded-2xl p-5 text-left transition-all hover:scale-[1.02]`}
          >

            <div className="text-3xl mb-2">{m.icon}</div>
            <div
              className={`font-bold text-base mb-1 ${
                mode === m.id ? (m.color === "red" ? 'text-red-400' : 'text-green-400') : 'text-white'
              }`}
            >
              {m.label}
            </div>
            <div className="text-sm text-white/50">{m.desc}</div>
          </button>
        ))}
      </div>

      {mode === "attack" && (
        <div className="bg-gradient-to-br from-red-900/30 to-red-950/50 backdrop-blur-sm rounded-2xl border border-red-500/30 p-6 mb-4 shadow-xl">
          <div className="text-sm text-red-400 mb-3 font-mono font-bold tracking-wider">
            MODE: OFFENSE ⚔️ — Type 'attack' to launch payload
          </div>
          <AttackAnimation active={attackActive} onComplete={() => setResult("attack_success")} />
          <Terminal
            onCommand={handleAttackCmd}
            placeholder="Type 'attack' to compromise target..."
            label="OFFENSE TERMINAL"
          />
          {result === "attack_success" && (
            <div className="mt-4 p-4 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-xl border-2 border-orange-500/40 shadow-lg">
              <div className="text-xl font-bold text-orange-400 mb-2 flex items-center justify-center gap-2">
                🎯 SUCCESSFUL BREACH!
              </div>
              <div className="text-green-400 font-mono text-sm mb-1">+10 Attack Points Earned!</div>
              <div className="text-white/70 text-xs">
                Target database compromised! Use parameterized queries to prevent SQLi.
              </div>
            </div>
          )}
        </div>
      )}

      {mode === "defense" && (
        <div className="bg-gradient-to-br from-green-900/30 to-emerald-950/50 backdrop-blur-sm rounded-2xl border border-green-500/30 p-6 mb-4 shadow-xl">
          <div className="text-sm text-green-400 mb-3 font-mono font-bold tracking-wider">
            MODE: DEFENSE 🛡️ — Type 'defend' to activate protection
          </div>
          <DefenseAnimation active={true} shieldUp={shieldUp} onComplete={() => setResult("defense_success")} />
          <Terminal
            onCommand={handleDefenseCmd}
            placeholder="Type 'defend' to block incoming attack..."
            label="DEFENSE TERMINAL"
          />
          {result === "defense_success" && (
            <div className="mt-4 p-4 bg-gradient-to-r from-emerald-500/20 to-green-500/20 rounded-xl border-2 border-emerald-500/40 shadow-lg animate-bounce">
              <div className="text-xl font-bold text-emerald-400 mb-2 flex items-center justify-center gap-2">
                🛡️ ATTACK BLOCKED!
              </div>
              <div className="text-green-400 font-mono text-sm mb-1">+10 Defense Points Earned!</div>
              <div className="text-white/70 text-xs">
                Firewall neutralized the threat. Always keep defenses active!
              </div>
            </div>
          )}
        </div>
      )}

      <div className="max-w-3xl mx-auto mt-8">
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 shadow-xl">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
            📋 Quick Reference <span className="text-blue-400 text-sm">(Educational Commands)</span>
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              {
                cmd: "attack",
                desc: "Launch SQL injection attack on target",
                mode: "⚔️ Attack Mode",
                color: "red",
              },
              {
                cmd: "defend",
                desc: "Raise firewall shield against attackers",
                mode: "🛡️ Defense Mode",
                color: "green",
              },
            ].map((c) => (
              <div
                key={c.cmd}
                className={`group bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl p-5 border-2 hover:border-white/20 transition-all hover:scale-[1.02] hover:shadow-[0_10px_30px_rgba(255,255,255,0.1)] ${c.color === 'red' ? 'border-red-500/20' : 'border-green-500/20'}`}
              >
                <div className="text-xs text-white/40 uppercase tracking-wide mb-3 font-bold group-hover:text-white/70">{c.mode}</div>
                <div className="flex items-center gap-3 mb-3">
                  <code className={`px-3 py-1.5 rounded-lg font-mono font-bold text-sm shadow-lg ${c.color === 'red' ? 'bg-red-500/20 text-red-400 border border-red-500/40' : 'bg-green-500/20 text-green-400 border border-green-500/40'}`}>
                    {c.cmd}
                  </code>
                </div>
                <p className="text-sm text-white/80 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

