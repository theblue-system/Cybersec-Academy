import { useState, useEffect, useRef } from "react";

interface TerminalLine {
  text: string;
  type: "system" | "cmd" | "success" | "error" | "info";
}

interface TerminalProps {
  onCommand: (cmd: string) => { ok: boolean; msg: string };
  placeholder: string;
  label: string;
}

export function Terminal({ onCommand, placeholder, label }: TerminalProps) {
  const [lines, setLines] = useState<TerminalLine[]>([
    { text: `CyberSec Terminal — ${label}`, type: "system" },
    { text: "Type a command and press Enter...", type: "info" },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "auto" });
  }, [lines]);

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && input.trim()) {
      const cmd = input.trim().toLowerCase();
      setLines((l) => [...l, { text: `> ${input.trim()}`, type: "cmd" }]);
      setInput("");
      const result = onCommand(cmd);
      setTimeout(() => {
        setLines((l) => [...l, { text: result.msg, type: result.ok ? "success" : "error" }]);
      }, 200);
    }
  };

  const getLineColor = (type: string) => {
    switch (type) {
      case "system": return "text-blue-400";
      case "cmd": return "text-white";
      case "success": return "text-green-400";
      case "error": return "text-red-400";
      case "info": return "text-white/50";
      default: return "text-white/50";
    }
  };

  return (
    <div className="bg-black/50 rounded-xl border border-green-500/30 overflow-hidden">
      <div className="bg-black/30 px-4 py-2 flex items-center gap-2">
        <span className="w-3 h-3 rounded-full bg-red-500" />
        <span className="w-3 h-3 rounded-full bg-yellow-500" />
        <span className="w-3 h-3 rounded-full bg-green-500" />
        <span className="ml-2 text-xs text-white/40 font-mono">terminal@cybersec</span>
      </div>

      <div className="p-4 h-40 overflow-y-auto font-mono text-sm">
        {lines.map((l, i) => (
          <div key={i} className={`mb-1 ${getLineColor(l.type)}`}>
            {l.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="border-t border-green-500/20 px-4 py-2 flex items-center gap-2">
        <span className="text-green-400 font-mono">$</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder={placeholder}
          className="flex-1 bg-transparent border-none outline-none text-white font-mono text-sm placeholder:text-white/30"
        />
      </div>
    </div>
  );
}
