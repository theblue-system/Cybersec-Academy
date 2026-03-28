export function AttackVisual() {
  return (
    <div className="relative w-full h-36">
      <div className="absolute left-[10%] top-1/2 -translate-y-1/2 w-16 h-16 rounded-xl bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-3xl animate-[pulseBad_2s_infinite]">
        💻
      </div>
      <div className="absolute left-[18%] top-1/2 -translate-y-1/2 animate-[floatPacket_2.5s_infinite]">
        <div className="bg-red-500 rounded px-2 py-1 text-xs text-white font-mono">
          SQL INJECT
        </div>
      </div>
      <div className="absolute left-[70%] top-1/2 -translate-y-1/2 w-16 h-16 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-blue-500 flex items-center justify-center text-3xl">
        🖥️
      </div>
      <div className="absolute left-[10%] right-[10%] top-[85%] h-0.5 bg-gradient-to-r from-red-500 via-transparent to-red-500 opacity-50" />
      <style>{`
        @keyframes pulseBad {
          0%, 100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.6); }
          50% { box-shadow: 0 0 0 16px rgba(239, 68, 68, 0); }
        }
        @keyframes floatPacket {
          0% { left: 18%; opacity: 0; transform: translateY(-50%) scale(0.5); }
          20% { opacity: 1; transform: translateY(-50%) scale(1); }
          80% { opacity: 1; }
          100% { left: 74%; opacity: 0; transform: translateY(-50%) scale(0.5); }
        }
      `}</style>
    </div>
  );
}

export function DefenseVisual() {
  return (
    <div className="relative w-full h-36">
      <div className="absolute left-[10%] top-1/2 -translate-y-1/2 w-16 h-16 rounded-xl bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-3xl">
        👾
      </div>
      <div className="absolute left-[60%] top-1/2 -translate-y-1/2 text-4xl animate-[shieldPulse_2s_infinite]">
        🛡️
      </div>
      <div className="absolute left-[72%] top-1/2 -translate-y-1/2 w-16 h-16 rounded-xl bg-gradient-to-br from-blue-900 to-blue-950 border-2 border-green-500 flex items-center justify-center text-3xl">
        💻
      </div>
      <div className="absolute left-[18%] top-1/2 -translate-y-1/2 animate-[blockedPacket_2.5s_infinite]">
        <div className="bg-orange-500 rounded px-2 py-1 text-xs text-white font-mono">
          BLOCKED ✗
        </div>
      </div>
      <style jsx>{`
        @keyframes shieldPulse {
          0%, 100% { transform: translateY(-50%) scale(1); }
          50% { transform: translateY(-50%) scale(1.08); }
        }
        @keyframes blockedPacket {
          0% { left: 18%; opacity: 0; }
          30% { opacity: 1; left: 50%; }
          60% { opacity: 1; left: 50%; }
          100% { opacity: 0; left: 50%; transform: translateY(-50%) scale(0); }
        }
      `}</style>
    </div>
  );
}

export function SqlVisual() {
  return (
    <div className="bg-black/30 rounded-xl p-4 border border-orange-600/30">
      <div className="text-xs text-white/40 mb-2">LOGIN FORM</div>
      <div className="bg-white/5 rounded-lg px-3 py-2 mb-2 font-mono text-sm">
        Username: <span className="text-orange-500">' OR '1'='1</span>
        <span className="animate-[blink_1s_infinite]">|</span>
      </div>
      <div className="font-mono text-xs text-green-500">⚠ Bypasses authentication!</div>
      <style jsx>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}

export function HashVisual() {
  const steps = [
    { label: "plaintext", value: "hunter2", color: "text-orange-500" },
    { label: "add salt", value: "hunter2$xK9#", color: "text-yellow-500" },
    { label: "hash fn", value: "SHA-256()", color: "text-blue-500" },
    { label: "hash", value: "8b2d9f3a...", color: "text-green-500" },
  ];

  return (
    <div className="flex items-center gap-2 flex-wrap justify-center">
      {steps.map((s, i) => (
        <div key={i} className="flex items-center gap-2">
          <div className="bg-white/5 border border-white/10 rounded-lg px-4 py-2">
            <div className="text-[10px] text-white/40 mb-0.5">{s.label}</div>
            <div className={`font-mono text-xs ${s.color}`}>{s.value}</div>
          </div>
          {i < steps.length - 1 && <span className="text-white/30 text-lg">→</span>}
        </div>
      ))}
    </div>
  );
}

export function UserVisual() {
  const users = [
    { name: "root (0)", isRoot: true },
    { name: "alice (1001)", isRoot: false },
    { name: "bob (1002)", isRoot: false },
    { name: "www-data (33)", isRoot: false },
  ];

  return (
    <div className="flex gap-3 flex-wrap">
      {users.map((u, i) => (
        <div
          key={i}
          className={`${
            u.isRoot
              ? 'bg-red-500/20 border-red-500/30 text-red-500'
              : 'bg-blue-500/15 border-blue-500/30 text-blue-500'
          } border rounded-lg px-4 py-2 font-mono text-sm`}
        >
          {u.name}
        </div>
      ))}
    </div>
  );
}

export function getVisual(type: string) {
  switch (type) {
    case "attack":
      return <AttackVisual />;
    case "defense":
      return <DefenseVisual />;
    case "sql":
      return <SqlVisual />;
    case "hash":
      return <HashVisual />;
    case "user":
      return <UserVisual />;
    default:
      return null;
  }
}
