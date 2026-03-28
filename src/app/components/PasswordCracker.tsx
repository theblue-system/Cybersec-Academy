import { useState } from "react";

export function PasswordCracker() {
  const [target, setTarget] = useState("");
  const [cracking, setCracking] = useState(false);
  const [progress, setProgress] = useState(0);
  const [found, setFound] = useState<string | null>(null);
  const [hash, setHash] = useState("");

  const weakPasswords: Record<string, string> = {
    password: "5f4dcc3b5aa765d61d8327deb882cf99",
    "123456": "e10adc3949ba59abbe56e057f20f883e",
    abc123: "e99a18c428cb38d5f260853678922e03",
    letmein: "0d107d09f5bbe40cade3de5c71e9e9b7",
    hello: "5d41402abc4b2a76b9719d911017c592",
  };

  const simHash = (p: string) => {
    let h = 0;
    for (let i = 0; i < p.length; i++) h = ((h << 5) - h) + p.charCodeAt(i);
    return Math.abs(h).toString(16).padStart(32, "0");
  };

  const startCrack = async () => {
    if (!target) return;
    const realHash = weakPasswords[target] || simHash(target);
    setHash(realHash);
    setCracking(true);
    setFound(null);
    setProgress(0);

    const dict = ["password", "123456", "abc123", "letmein", "hello", "qwerty", "admin", "pass123", "iloveyou", target];

    for (let i = 0; i < dict.length; i++) {
      await new Promise((r) => setTimeout(r, 280));
      setProgress(Math.round(((i + 1) / dict.length) * 100));
      if (dict[i] === target) {
        setFound(dict[i]);
        setCracking(false);
        return;
      }
    }
    setCracking(false);
  };

  return (
    <div className="bg-white/5 rounded-2xl border border-white/10 p-6 mt-6">
      <h3 className="text-lg font-bold text-orange-500 mb-4">
        🔓 Interactive Password Cracker Demo
      </h3>
      <p className="text-white/50 text-sm mb-4">
        Try:{" "}
        <code className="text-yellow-500">password</code>,{" "}
        <code className="text-yellow-500">123456</code>,{" "}
        <code className="text-yellow-500">abc123</code>,{" "}
        <code className="text-yellow-500">letmein</code>
      </p>

      <div className="flex gap-3 mb-4">
        <input
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && startCrack()}
          placeholder="Enter a weak password to test..."
          className="flex-1 bg-black/30 border border-white/20 rounded-lg px-4 py-2.5 text-white text-sm outline-none font-mono focus:border-orange-500/50 transition-colors"
        />
        <button
          onClick={startCrack}
          disabled={cracking || !target}
          className="bg-orange-500 disabled:bg-orange-500/30 disabled:cursor-not-allowed px-6 py-2.5 rounded-lg text-white font-bold text-sm hover:bg-orange-600 transition-colors"
        >
          {cracking ? "..." : "Crack"}
        </button>
      </div>

      {hash && (
        <div className="bg-black/30 rounded-lg p-3 mb-3 font-mono text-sm text-white/50">
          MD5: <span className="text-yellow-500">{hash}</span>
        </div>
      )}

      {cracking && (
        <div className="mb-3">
          <div className="flex justify-between mb-2">
            <span className="text-sm text-white/50">Dictionary attack in progress...</span>
            <span className="text-sm text-orange-500">{progress}%</span>
          </div>
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-red-500 to-orange-500 transition-all duration-300 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {found && (
        <div className="bg-orange-500/15 border border-orange-500/30 rounded-xl p-3 text-orange-500 text-sm">
          ⚠️ Password cracked:{" "}
          <strong className="text-yellow-500">"{found}"</strong> — This is why weak
          passwords are dangerous!
        </div>
      )}
    </div>
  );
}
