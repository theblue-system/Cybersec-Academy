import { useState, useEffect, useRef } from "react";

// ─── Utility ────────────────────────────────────────────────────────────────
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ─── Data ───────────────────────────────────────────────────────────────────
const SLIDES = {
  attackDefend: [
    {
      id: 0,
      title: "What is Cyber Attack?",
      icon: "⚔️",
      color: "#e05c5c",
      content:
        "A cyber attack is a deliberate exploitation of computer systems, networks or technology-dependent enterprises. Attackers use malicious code to alter computer code, logic or data, resulting in disruptive consequences.",
      visual: "attack",
      points: [
        "Unauthorized system access",
        "Data theft & exfiltration",
        "Service disruption (DoS/DDoS)",
        "Malware injection",
      ],
    },
    {
      id: 1,
      title: "SQL Injection",
      icon: "💉",
      color: "#e07a5c",
      content:
        "SQL Injection allows attackers to interfere with database queries. By injecting malicious SQL code into input fields, attackers can read, modify, or delete database contents.",
      visual: "sql",
      code: `-- Malicious input:\n' OR '1'='1\n\n-- Resulting query:\nSELECT * FROM users\nWHERE user='' OR '1'='1'\nAND pass='' OR '1'='1';`,
      points: [
        "Classic: ' OR 1=1 --",
        "Blind SQL Injection",
        "Time-based attacks",
        "Out-of-band extraction",
      ],
    },
    {
      id: 2,
      title: "Defense Strategies",
      icon: "🛡️",
      color: "#5c9ee0",
      content:
        "Cyber defense involves protecting systems through multiple security layers. A robust defense strategy combines technical controls, monitoring, and incident response procedures.",
      visual: "defense",
      points: [
        "Firewalls & IDS/IPS",
        "Input validation & sanitization",
        "Least privilege principle",
        "Regular security audits",
      ],
    },
    {
      id: 3,
      title: "Man-in-the-Middle",
      icon: "🕵️",
      color: "#9e5ce0",
      content:
        "MITM attacks occur when an attacker secretly intercepts and relays messages between two parties. The victims believe they are communicating directly with each other.",
      visual: "mitm",
      points: [
        "ARP Spoofing",
        "SSL Stripping",
        "Session Hijacking",
        "DNS Spoofing",
      ],
    },
  ],
  users: [
    {
      id: 0,
      title: "User Account Fundamentals",
      icon: "👤",
      color: "#5ce07a",
      content:
        "User accounts are the foundation of system security. Each account has unique credentials and permissions that define what resources a user can access.",
      visual: "user",
      points: [
        "Unique user identifiers (UID)",
        "Group memberships",
        "Home directory assignment",
        "Shell configuration",
      ],
    },
    {
      id: 1,
      title: "Linux User Management",
      icon: "🐧",
      color: "#5ce0c0",
      content:
        "Linux manages users through system files like /etc/passwd and /etc/shadow. User administration commands provide granular control over account creation and management.",
      visual: "linux",
      code: `# Add new user\nuseradd -m -s /bin/bash alice\n\n# Set password\npasswd alice\n\n# Add to sudo group\nusermod -aG sudo alice\n\n# View user info\nid alice\ncat /etc/passwd | grep alice`,
      points: [
        "useradd / adduser",
        "usermod for modifications",
        "userdel for removal",
        "groups & id commands",
      ],
    },
    {
      id: 2,
      title: "Privilege Escalation",
      icon: "⬆️",
      color: "#e0c45c",
      content:
        "Privilege escalation occurs when a user gains elevated access beyond what was intended. Understanding this helps defenders protect against unauthorized root access.",
      visual: "privesc",
      code: `# Check sudo permissions\nsudo -l\n\n# SUID binaries (attack vector)\nfind / -perm -4000 2>/dev/null\n\n# Writable cron jobs\ncat /etc/crontab\n\n# Kernel exploit check\nuname -a`,
      points: [
        "Vertical: user → root",
        "Horizontal: user → user",
        "SUID/GUID exploitation",
        "Weak sudo configuration",
      ],
    },
    {
      id: 3,
      title: "Access Control Models",
      icon: "🔐",
      color: "#5c7ee0",
      content:
        "Access control models define how users interact with system resources. Understanding DAC, MAC, and RBAC helps design secure systems.",
      visual: "acl",
      points: [
        "DAC - Discretionary Access Control",
        "MAC - Mandatory Access Control",
        "RBAC - Role-Based Access Control",
        "ABAC - Attribute-Based Access Control",
      ],
    },
  ],
  passwords: [
    {
      id: 0,
      title: "Password Hashing",
      icon: "🔒",
      color: "#5ce0a0",
      content:
        "Password hashing transforms plaintext passwords into fixed-length strings using one-way cryptographic functions. Properly hashed passwords cannot be reversed to reveal the original.",
      visual: "hash",
      code: `import hashlib, bcrypt\n\n# MD5 (weak - don't use!)\nhash = hashlib.md5(b'password').hexdigest()\n# 5f4dcc3b5aa765d61d8327deb882cf99\n\n# SHA-256 (better)\nhash = hashlib.sha256(b'password').hexdigest()\n\n# bcrypt (recommended)\nhashed = bcrypt.hashpw(\n  b'password', bcrypt.gensalt(12)\n)`,
      points: [
        "MD5: 128-bit (broken)",
        "SHA-256: 256-bit (good)",
        "bcrypt: adaptive (best)",
        "Argon2: memory-hard (best)",
      ],
    },
    {
      id: 1,
      title: "Salting Passwords",
      icon: "🧂",
      color: "#e05ca0",
      content:
        "A salt is random data added to a password before hashing. Salting prevents rainbow table attacks and ensures identical passwords produce different hashes.",
      visual: "salt",
      code: `import bcrypt\n\n# Same password, different salts\np = b'hunter2'\n\nhash1 = bcrypt.hashpw(p, bcrypt.gensalt())\nhash2 = bcrypt.hashpw(p, bcrypt.gensalt())\n\nprint(hash1 != hash2)  # True!\n\n# Verify\nbcrypt.checkpw(p, hash1)  # True\nbcrypt.checkpw(p, hash2)  # True`,
      points: [
        "Random unique salt per user",
        "Stored alongside hash",
        "Defeats rainbow tables",
        "Bcrypt auto-handles salting",
      ],
    },
    {
      id: 2,
      title: "Password Cracking",
      icon: "🔓",
      color: "#e0855c",
      content:
        "Password cracking is the process of recovering passwords from stored hashes. Understanding cracking techniques helps build stronger password policies.",
      visual: "crack",
      code: `# Dictionary attack with hashcat\nhashcat -m 0 hash.txt wordlist.txt\n\n# Brute force\nhashcat -m 0 -a 3 hash.txt ?a?a?a?a?a?a\n\n# Rule-based\nhashcat -m 0 -r rules/best64.rule \\\n  hash.txt wordlist.txt\n\n# John the Ripper\njohn --wordlist=rockyou.txt shadow.txt`,
      points: [
        "Dictionary attacks",
        "Brute force enumeration",
        "Rainbow table lookups",
        "Rule-based mutations",
      ],
    },
    {
      id: 3,
      title: "Secure Password Policy",
      icon: "✅",
      color: "#5ce07a",
      content:
        "A strong password policy combines length, complexity, uniqueness, and modern hashing algorithms to create a robust defense against credential attacks.",
      visual: "policy",
      points: [
        "Minimum 12 characters",
        "Use password managers",
        "Multi-factor authentication",
        "Regular rotation for sensitive accounts",
      ],
    },
  ],
};

// ─── Visual Components ───────────────────────────────────────────────────────
function AttackVisual() {
  return (
    <div style={{ position: "relative", width: "100%", height: 140 }}>
      <style>{`
        @keyframes pulseBad { 0%,100%{box-shadow:0 0 0 0 rgba(224,92,92,0.6)} 50%{box-shadow:0 0 0 16px rgba(224,92,92,0)} }
        @keyframes scanLine { 0%{top:0} 100%{top:100%} }
        @keyframes floatPacket { 0%{left:18%;opacity:0;transform:scale(0.5)} 20%{opacity:1;transform:scale(1)} 80%{opacity:1} 100%{left:74%;opacity:0;transform:scale(0.5)} }
      `}</style>
      <div style={{ position: "absolute", left: "10%", top: "50%", transform: "translateY(-50%)", width: 60, height: 60, borderRadius: 8, background: "linear-gradient(135deg,#e05c5c,#c03030)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, animation: "pulseBad 2s infinite" }}>💻</div>
      <div style={{ position: "absolute", left: "18%", top: "50%", transform: "translateY(-50%)", animation: "floatPacket 2.5s infinite" }}>
        <div style={{ background: "#e05c5c", borderRadius: 4, padding: "3px 8px", fontSize: 11, color: "#fff", fontFamily: "monospace" }}>SQL INJECT</div>
      </div>
      <div style={{ position: "absolute", left: "70%", top: "50%", transform: "translateY(-50%)", width: 60, height: 60, borderRadius: 8, background: "linear-gradient(135deg,#2a2d3e,#1a1d2e)", border: "2px solid #5c9ee0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>🖥️</div>
      <div style={{ position: "absolute", left: "10%", right: "10%", top: "85%", height: 2, background: "repeating-linear-gradient(90deg,#e05c5c,#e05c5c 8px,transparent 8px,transparent 16px)", opacity: 0.5 }} />
    </div>
  );
}

function DefenseVisual() {
  return (
    <div style={{ position: "relative", width: "100%", height: 140 }}>
      <style>{`
        @keyframes shieldPulse { 0%,100%{transform:translateY(-50%) scale(1)} 50%{transform:translateY(-50%) scale(1.08)} }
        @keyframes blockedPacket { 0%{left:18%;opacity:0} 30%{opacity:1;left:50%} 60%{opacity:1;left:50%} 100%{opacity:0;left:50%;transform:scale(0)} }
      `}</style>
      <div style={{ position: "absolute", left: "10%", top: "50%", transform: "translateY(-50%)", width: 60, height: 60, borderRadius: 8, background: "linear-gradient(135deg,#e05c5c,#c03030)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>👾</div>
      <div style={{ position: "absolute", left: "60%", top: "50%", animation: "shieldPulse 2s infinite", fontSize: 40 }}>🛡️</div>
      <div style={{ position: "absolute", left: "72%", top: "50%", transform: "translateY(-50%)", width: 60, height: 60, borderRadius: 8, background: "linear-gradient(135deg,#2a4a6e,#1a2d4e)", border: "2px solid #5ce07a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>💻</div>
      <div style={{ position: "absolute", left: "18%", top: "50%", transform: "translateY(-50%)", animation: "blockedPacket 2.5s infinite" }}>
        <div style={{ background: "#e0855c", borderRadius: 4, padding: "3px 8px", fontSize: 11, color: "#fff", fontFamily: "monospace" }}>BLOCKED ✗</div>
      </div>
    </div>
  );
}

function HashVisual() {
  const [step, setStep] = useState(0);
  useEffect(() => { const t = setInterval(() => setStep(s => (s + 1) % 4), 1200); return () => clearInterval(t); }, []);
  const steps = [
    { label: "plaintext", value: "hunter2", color: "#e0855c" },
    { label: "add salt", value: "hunter2$xK9#", color: "#e0c45c" },
    { label: "hash fn", value: "SHA-256()", color: "#5c9ee0" },
    { label: "hash", value: "8b2d9f3a...", color: "#5ce07a" },
  ];
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
      {steps.map((s, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ background: step === i ? s.color + "33" : "rgba(255,255,255,0.05)", border: `1px solid ${step === i ? s.color : "rgba(255,255,255,0.1)"}`, borderRadius: 8, padding: "8px 14px", transition: "all 0.4s", transform: step === i ? "scale(1.08)" : "scale(1)" }}>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", marginBottom: 2 }}>{s.label}</div>
            <div style={{ fontFamily: "monospace", fontSize: 12, color: step === i ? s.color : "rgba(255,255,255,0.6)" }}>{s.value}</div>
          </div>
          {i < steps.length - 1 && <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 18 }}>→</span>}
        </div>
      ))}
    </div>
  );
}

function SqlVisual() {
  return (
    <div style={{ background: "rgba(0,0,0,0.3)", borderRadius: 10, padding: 14, border: "1px solid rgba(224,122,92,0.3)" }}>
      <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}`}</style>
      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginBottom: 6 }}>LOGIN FORM</div>
      <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 6, padding: "6px 10px", marginBottom: 6, fontFamily: "monospace", fontSize: 12 }}>
        Username: <span style={{ color: "#e07a5c" }}>' OR '1'='1</span><span style={{ animation: "blink 1s infinite" }}>|</span>
      </div>
      <div style={{ fontFamily: "monospace", fontSize: 11, color: "#5ce07a" }}>⚠ Bypasses authentication!</div>
    </div>
  );
}

function UserVisual() {
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      {["root (0)", "alice (1001)", "bob (1002)", "www-data (33)"].map((u, i) => (
        <div key={i} style={{ background: i === 0 ? "rgba(224,92,92,0.2)" : "rgba(92,160,224,0.15)", border: `1px solid ${i === 0 ? "#e05c5c55" : "#5c9ee055"}`, borderRadius: 8, padding: "8px 14px", fontFamily: "monospace", fontSize: 12, color: i === 0 ? "#e05c5c" : "#5c9ee0" }}>
          {u}
        </div>
      ))}
    </div>
  );
}

function getVisual(v) {
  switch (v) {
    case "attack": return <AttackVisual />;
    case "defense": return <DefenseVisual />;
    case "sql": return <SqlVisual />;
    case "hash": return <HashVisual />;
    case "user": return <UserVisual />;
    default: return null;
  }
}

// ─── Slide Deck ──────────────────────────────────────────────────────────────
function SlideDeck({ slides, title }) {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const slide = slides[current];

  const go = async (dir) => {
    if (animating) return;
    setAnimating(true);
    await sleep(100);
    setCurrent((c) => Math.max(0, Math.min(slides.length - 1, c + dir)));
    setAnimating(false);
  };

  return (
    <div style={{ width: "100%", maxWidth: 780, margin: "0 auto" }}>
      <style>{`
        @keyframes slideIn { from{opacity:0;transform:translateX(30px)} to{opacity:1;transform:translateX(0)} }
        @keyframes dotPop { from{transform:scale(0)} to{transform:scale(1)} }
      `}</style>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: "#fff", marginBottom: 20, fontFamily: "'Syne', sans-serif", letterSpacing: -0.5 }}>
        {title}
      </h2>
      <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 18, border: "1px solid rgba(255,255,255,0.09)", overflow: "hidden", animation: "slideIn 0.4s ease" }} key={current}>
        {/* Header */}
        <div style={{ padding: "20px 28px 0", display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontSize: 36 }}>{slide.icon}</span>
          <div>
            <h3 style={{ fontSize: 20, fontWeight: 700, color: slide.color, margin: 0, fontFamily: "'Syne', sans-serif" }}>{slide.title}</h3>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>Slide {current + 1} of {slides.length}</span>
          </div>
        </div>
        {/* Visual */}
        <div style={{ padding: "18px 28px 0" }}>
          {getVisual(slide.visual)}
        </div>
        {/* Body */}
        <div style={{ padding: "18px 28px" }}>
          <p style={{ color: "rgba(255,255,255,0.75)", lineHeight: 1.7, fontSize: 14, marginBottom: 16 }}>{slide.content}</p>
          {slide.code && (
            <pre style={{ background: "rgba(0,0,0,0.35)", borderRadius: 10, padding: 14, fontSize: 12, overflowX: "auto", color: "#a8ffb0", border: "1px solid rgba(92,224,122,0.2)", margin: "0 0 16px" }}>
              <code>{slide.code}</code>
            </pre>
          )}
          {slide.points && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {slide.points.map((p, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.04)", borderRadius: 8, padding: "8px 12px" }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: slide.color, flexShrink: 0 }} />
                  <span style={{ fontSize: 13, color: "rgba(255,255,255,0.7)" }}>{p}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        {/* Navigation */}
        <div style={{ padding: "14px 28px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <button onClick={() => go(-1)} disabled={current === 0} style={{ background: current === 0 ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.1)", border: "none", color: current === 0 ? "rgba(255,255,255,0.2)" : "#fff", padding: "8px 18px", borderRadius: 8, cursor: current === 0 ? "not-allowed" : "pointer", fontSize: 13, fontWeight: 600 }}>← Prev</button>
          <div style={{ display: "flex", gap: 8 }}>
            {slides.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)} style={{ width: i === current ? 24 : 8, height: 8, borderRadius: 4, background: i === current ? slide.color : "rgba(255,255,255,0.2)", border: "none", cursor: "pointer", transition: "all 0.3s", padding: 0 }} />
            ))}
          </div>
          <button onClick={() => go(1)} disabled={current === slides.length - 1} style={{ background: current === slides.length - 1 ? "rgba(255,255,255,0.05)" : slide.color + "cc", border: "none", color: current === slides.length - 1 ? "rgba(255,255,255,0.2)" : "#fff", padding: "8px 18px", borderRadius: 8, cursor: current === slides.length - 1 ? "not-allowed" : "pointer", fontSize: 13, fontWeight: 600 }}>Next →</button>
        </div>
      </div>
    </div>
  );
}

// ─── Attack/Defense Lab ──────────────────────────────────────────────────────
function AttackAnimation({ active, onComplete }) {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    if (!active) return;
    const run = async () => {
      setPhase(1); await sleep(800);
      setPhase(2); await sleep(1200);
      setPhase(3); await sleep(1000);
      onComplete?.();
    };
    run();
  }, [active]);

  return (
    <div style={{ position: "relative", width: "100%", height: 180, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 40px" }}>
      <style>{`
        @keyframes hackGlow { 0%,100%{box-shadow:0 0 0 0 rgba(224,92,92,0)} 50%{box-shadow:0 0 24px 8px rgba(224,92,92,0.5)} }
        @keyframes injectFly { from{left:22%;opacity:0;transform:translateY(-50%) scale(0.5)} to{left:70%;opacity:1;transform:translateY(-50%) scale(1)} }
        @keyframes explodeTarget { 0%{transform:scale(1)} 30%{transform:scale(1.2)} 60%{transform:scale(0.9)} 100%{transform:scale(1)} }
        @keyframes dataLeak { from{top:30%;opacity:0} to{top:0%;opacity:1} }
        @keyframes zap { 0%,100%{opacity:0} 50%{opacity:1} }
      `}</style>
      {/* Attacker (My PC) */}
      <div style={{ textAlign: "center", zIndex: 2 }}>
        <div style={{ width: 80, height: 80, borderRadius: 12, background: phase >= 1 ? "linear-gradient(135deg,#e05c5c,#800)" : "linear-gradient(135deg,#3a3d5e,#2a2d4e)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, animation: phase === 1 ? "hackGlow 0.8s infinite" : "none", transition: "background 0.5s", border: `2px solid ${phase >= 1 ? "#e05c5c" : "#5c7ee0"}` }}>💻</div>
        <div style={{ marginTop: 8, fontSize: 12, color: phase >= 1 ? "#e05c5c" : "rgba(255,255,255,0.5)" }}>{phase >= 1 ? "⚡ ATTACKING" : "My System"}</div>
      </div>

      {/* Injection Packet */}
      {phase === 2 && (
        <div style={{ position: "absolute", top: "50%", left: "22%", animation: "injectFly 1.2s ease forwards", zIndex: 10 }}>
          <div style={{ background: "linear-gradient(90deg,#e05c5c,#e0855c)", borderRadius: 6, padding: "6px 14px", color: "#fff", fontSize: 12, fontFamily: "monospace", fontWeight: 700, boxShadow: "0 0 20px rgba(224,92,92,0.8)", whiteSpace: "nowrap" }}>
            💉 SQL INJECTION
          </div>
        </div>
      )}

      {/* Network Line */}
      <div style={{ flex: 1, height: 2, background: phase >= 2 ? "linear-gradient(90deg,#e05c5c,#e0855c,#e05c5c)" : "rgba(255,255,255,0.1)", margin: "0 16px", position: "relative", transition: "background 0.5s" }}>
        {phase >= 2 && <div style={{ position: "absolute", top: -8, left: "40%", animation: "zap 0.4s infinite", color: "#ffe082", fontSize: 18 }}>⚡</div>}
      </div>

      {/* Target */}
      <div style={{ textAlign: "center", zIndex: 2 }}>
        <div style={{ width: 80, height: 80, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, animation: phase === 3 ? "explodeTarget 0.6s ease" : "none", background: phase === 3 ? "linear-gradient(135deg,#4a1010,#2a0808)" : "linear-gradient(135deg,#2a3d5e,#1a2d4e)", border: `2px solid ${phase === 3 ? "#e05c5c" : "#5c9ee0"}`, transition: "all 0.3s" }}>🖥️</div>
        <div style={{ marginTop: 8, fontSize: 12, color: phase === 3 ? "#e05c5c" : "rgba(255,255,255,0.5)" }}>{phase === 3 ? "💀 BREACHED" : "Target"}</div>
        {phase === 3 && <div style={{ fontSize: 10, color: "#e07a5c", animation: "dataLeak 0.5s ease", marginTop: 4 }}>⚠ DB COMPROMISED</div>}
      </div>
    </div>
  );
}

function DefenseAnimation({ active, shieldUp, onComplete }) {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    if (!active) { setPhase(0); return; }
    const run = async () => { setPhase(1); };
    run();
  }, [active]);

  useEffect(() => {
    if (!shieldUp) return;
    const run = async () => { setPhase(2); await sleep(600); setPhase(3); await sleep(800); onComplete?.(); };
    run();
  }, [shieldUp]);

  return (
    <div style={{ position: "relative", width: "100%", height: 180, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 40px" }}>
      <style>{`
        @keyframes attackerApproach { 0%,100%{transform:translateX(0)} 50%{transform:translateX(12px)} }
        @keyframes shieldExpand { from{transform:translateY(-50%) scale(0)} to{transform:translateY(-50%) scale(1)} }
        @keyframes shieldGlow { 0%,100%{box-shadow:0 0 0 0 rgba(92,224,122,0)} 50%{box-shadow:0 0 30px 10px rgba(92,224,122,0.4)} }
        @keyframes packetBlock { 0%{left:20%;opacity:1} 60%{left:56%;opacity:1} 100%{left:56%;opacity:0;transform:translateY(-50%) scale(0)} }
        @keyframes defenderSafe { 0%,100%{transform:scale(1)} 50%{transform:scale(1.05)} }
      `}</style>

      {/* Attacker */}
      <div style={{ textAlign: "center", zIndex: 2 }}>
        <div style={{ width: 80, height: 80, borderRadius: 12, background: "linear-gradient(135deg,#5e1a1a,#3a0808)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, animation: phase === 1 ? "attackerApproach 1s infinite" : "none", border: "2px solid #e05c5c" }}>👾</div>
        <div style={{ marginTop: 8, fontSize: 12, color: "#e05c5c" }}>{phase >= 3 ? "🚫 BLOCKED" : "⚡ ATTACKING"}</div>
      </div>

      {/* Attack Packet */}
      {phase === 1 && (
        <div style={{ position: "absolute", top: "50%", animation: "packetBlock 2s ease infinite", zIndex: 10 }}>
          <div style={{ background: "#e05c5c", borderRadius: 6, padding: "5px 12px", color: "#fff", fontSize: 11, fontFamily: "monospace", fontWeight: 700 }}>💥 ATTACK</div>
        </div>
      )}

      {/* Network line */}
      <div style={{ flex: 1, height: 2, background: "rgba(255,255,255,0.1)", margin: "0 16px", position: "relative" }}>
        {phase >= 2 && <div style={{ position: "absolute", left: "40%", top: "50%", transform: "translateY(-50%)", fontSize: 30, animation: "shieldExpand 0.5s ease forwards" }}>🛡️</div>}
      </div>

      {/* Defender (My PC) */}
      <div style={{ textAlign: "center", zIndex: 2 }}>
        <div style={{ width: 80, height: 80, borderRadius: 12, background: phase >= 2 ? "linear-gradient(135deg,#1a4a2e,#0a2a18)" : "linear-gradient(135deg,#2a3d5e,#1a2d4e)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, animation: phase >= 2 ? "defenderSafe 1.5s infinite, shieldGlow 1.5s infinite" : "none", border: `2px solid ${phase >= 2 ? "#5ce07a" : "#5c9ee0"}`, transition: "all 0.5s" }}>💻</div>
        <div style={{ marginTop: 8, fontSize: 12, color: phase >= 2 ? "#5ce07a" : "rgba(255,255,255,0.5)" }}>{phase >= 2 ? "🛡️ PROTECTED" : "My System"}</div>
      </div>
    </div>
  );
}

function Terminal({ onCommand, placeholder, label }) {
  const [lines, setLines] = useState([{ text: `CyberSec Terminal — ${label}`, type: "system" }, { text: 'Type a command and press Enter...', type: "info" }]);
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const handleKey = (e) => {
    if (e.key === "Enter" && input.trim()) {
      const cmd = input.trim().toLowerCase();
      setLines(l => [...l, { text: `> ${input.trim()}`, type: "cmd" }]);
      setInput("");
      const result = onCommand(cmd);
      setTimeout(() => {
        setLines(l => [...l, { text: result.msg, type: result.ok ? "success" : "error" }]);
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 200);
    }
  };

  return (
    <div style={{ background: "rgba(0,0,0,0.5)", borderRadius: 12, border: "1px solid rgba(92,224,122,0.3)", overflow: "hidden" }}>
      <div style={{ background: "rgba(0,0,0,0.3)", padding: "8px 14px", display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#e05c5c", display: "inline-block" }} />
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#e0c45c", display: "inline-block" }} />
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#5ce07a", display: "inline-block" }} />
        <span style={{ marginLeft: 8, fontSize: 12, color: "rgba(255,255,255,0.4)", fontFamily: "monospace" }}>terminal@cybersec</span>
      </div>
      <div style={{ padding: 14, height: 160, overflowY: "auto", fontFamily: "monospace", fontSize: 12 }}>
        {lines.map((l, i) => (
          <div key={i} style={{ marginBottom: 4, color: l.type === "system" ? "#5c9ee0" : l.type === "cmd" ? "#fff" : l.type === "success" ? "#5ce07a" : l.type === "error" ? "#e05c5c" : "rgba(255,255,255,0.5)" }}>
            {l.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <div style={{ borderTop: "1px solid rgba(92,224,122,0.2)", padding: "8px 14px", display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ color: "#5ce07a", fontFamily: "monospace", fontSize: 13 }}>$</span>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder={placeholder}
          style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: "#fff", fontFamily: "monospace", fontSize: 13 }}
        />
      </div>
    </div>
  );
}

function AttackDefenseLab() {
  const [mode, setMode] = useState(null);
  const [attackActive, setAttackActive] = useState(false);
  const [defenseActive, setDefenseActive] = useState(false);
  const [shieldUp, setShieldUp] = useState(false);
  const [result, setResult] = useState(null);

  const reset = () => { setAttackActive(false); setDefenseActive(false); setShieldUp(false); setResult(null); };

  const handleAttackCmd = (cmd) => {
    if (cmd === "attack") {
      setAttackActive(true);
      return { ok: true, msg: "⚡ Launching SQL injection attack..." };
    }
    return { ok: false, msg: `Command not recognized. Try 'attack'` };
  };

  const handleDefenseCmd = (cmd) => {
    if (cmd === "defend") {
      setShieldUp(true);
      return { ok: true, msg: "🛡️ Firewall activated! Shield raised!" };
    }
    return { ok: false, msg: `Unknown command. Type 'defend' to protect your system!` };
  };

  return (
    <div style={{ width: "100%", maxWidth: 780, margin: "0 auto" }}>
<h2 style={{ fontSize: 22, fontWeight: 700, color: "#fff", marginBottom: 6, fontFamily: "'Syne', sans-serif" }}>⚔️ Attack & Defense Lab</h2>
      <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, marginBottom: 20 }}>Choose a mode and use the terminal to interact</p>

      {/* Mode Selector */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
        {[
          { id: "attack", label: "Attack Mode", icon: "⚔️", desc: "Launch SQL injection attack via terminal", color: "#e05c5c" },
          { id: "defense", label: "Defense Mode", icon: "🛡️", desc: "Defend your system from incoming attacks", color: "#5ce07a" },
        ].map((m) => (
          <button key={m.id} onClick={() => { setMode(m.id); reset(); }} style={{ background: mode === m.id ? m.color + "22" : "rgba(255,255,255,0.04)", border: `2px solid ${mode === m.id ? m.color : "rgba(255,255,255,0.1)"}`, borderRadius: 14, padding: "16px 20px", cursor: "pointer", textAlign: "left", transition: "all 0.3s" }}>
            <div style={{ fontSize: 28, marginBottom: 6 }}>{m.icon}</div>
            <div style={{ fontWeight: 700, color: mode === m.id ? m.color : "#fff", fontSize: 15, marginBottom: 4 }}>{m.label}</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>{m.desc}</div>
          </button>
        ))}
      </div>

      {mode === "attack" && (
        <div style={{ background: "rgba(224,92,92,0.05)", borderRadius: 16, border: "1px solid rgba(224,92,92,0.2)", padding: 20, marginBottom: 16 }}>
          <div style={{ fontSize: 12, color: "#e05c5c", marginBottom: 12, fontFamily: "monospace" }}>MODE: ATTACK — Type 'attack' in terminal to launch</div>
          <AttackAnimation active={attackActive} onComplete={() => setResult("success")} />
          <Terminal onCommand={handleAttackCmd} placeholder="Type 'attack' to launch..." label="ATTACK MODE" />
          {result === "success" && <div style={{ marginTop: 12, background: "rgba(224,92,92,0.15)", borderRadius: 10, padding: 12, color: "#e07a5c", fontSize: 13, textAlign: "center" }}>✅ Attack successful! Target database compromised. Always use parameterized queries to prevent this!</div>}
        </div>
      )}

      {mode === "defense" && (
        <div style={{ background: "rgba(92,224,122,0.05)", borderRadius: 16, border: "1px solid rgba(92,224,122,0.2)", padding: 20, marginBottom: 16 }}>
          <div style={{ fontSize: 12, color: "#5ce07a", marginBottom: 12, fontFamily: "monospace" }}>MODE: DEFENSE — You are being attacked! Type 'defend' to protect</div>
          <DefenseAnimation active={true} shieldUp={shieldUp} onComplete={() => setResult("defended")} />
          <Terminal onCommand={handleDefenseCmd} placeholder="Type 'defend' to raise shield..." label="DEFENSE MODE" />
          {result === "defended" && <div style={{ marginTop: 12, background: "rgba(92,224,122,0.15)", borderRadius: 10, padding: 12, color: "#5ce07a", fontSize: 13, textAlign: "center" }}>✅ Attack blocked! Your firewall successfully neutralized the threat!</div>}
        </div>
      )}
    </div>
  );
}

// ─── Password Cracker Demo ────────────────────────────────────────────────────
function PasswordCrackerDemo() {
  const [target, setTarget] = useState("");
  const [cracking, setCracking] = useState(false);
  const [progress, setProgress] = useState(0);
  const [found, setFound] = useState(null);
  const [hash, setHash] = useState("");

  const weakPasswords = { "password": "5f4dcc3b5aa765d61d8327deb882cf99", "123456": "e10adc3949ba59abbe56e057f20f883e", "abc123": "e99a18c428cb38d5f260853678922e03", "letmein": "0d107d09f5bbe40cade3de5c71e9e9b7", "hello": "5d41402abc4b2a76b9719d911017c592" };

  const simHash = (p) => {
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
      await sleep(280);
      setProgress(Math.round(((i + 1) / dict.length) * 100));
      if (dict[i] === target) {
        setFound(dict[i]);
        setCracking(false);
        return;
      }
    }
    setCracking(false);
    setFound(null);
  };

  return (
    <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 16, border: "1px solid rgba(255,255,255,0.08)", padding: 24, marginTop: 20 }}>
      <h3 style={{ fontSize: 16, fontWeight: 700, color: "#e0855c", marginBottom: 16, fontFamily: "'Syne', sans-serif" }}>🔓 Interactive Password Cracker Demo</h3>
      <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, marginBottom: 16 }}>Try: <code style={{ color: "#e0c45c" }}>password</code>, <code style={{ color: "#e0c45c" }}>123456</code>, <code style={{ color: "#e0c45c" }}>abc123</code>, <code style={{ color: "#e0c45c" }}>letmein</code></p>
      <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        <input value={target} onChange={e => setTarget(e.target.value)} onKeyDown={e => e.key === "Enter" && startCrack()} placeholder="Enter a weak password to test..." style={{ flex: 1, background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 8, padding: "10px 14px", color: "#fff", fontSize: 14, outline: "none", fontFamily: "monospace" }} />
        <button onClick={startCrack} disabled={cracking || !target} style={{ background: cracking ? "rgba(224,133,92,0.3)" : "#e0855c", border: "none", borderRadius: 8, padding: "10px 20px", color: "#fff", fontWeight: 700, cursor: cracking ? "not-allowed" : "pointer", fontSize: 14 }}>{cracking ? "..." : "Crack"}</button>
      </div>
      {hash && <div style={{ background: "rgba(0,0,0,0.3)", borderRadius: 8, padding: 10, marginBottom: 12, fontFamily: "monospace", fontSize: 12, color: "rgba(255,255,255,0.5)" }}>MD5: <span style={{ color: "#e0c45c" }}>{hash}</span></div>}
      {cracking && (
        <div style={{ marginBottom: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>Dictionary attack in progress...</span>
            <span style={{ fontSize: 12, color: "#e0855c" }}>{progress}%</span>
          </div>
          <div style={{ height: 6, background: "rgba(255,255,255,0.1)", borderRadius: 3, overflow: "hidden" }}>
            <div style={{ width: `${progress}%`, height: "100%", background: "linear-gradient(90deg,#e05c5c,#e0855c)", transition: "width 0.3s", borderRadius: 3 }} />
          </div>
        </div>
      )}
      {found && <div style={{ background: "rgba(224,133,92,0.15)", borderRadius: 10, padding: 12, color: "#e0855c", fontSize: 13, border: "1px solid rgba(224,133,92,0.3)" }}>⚠️ Password cracked: <strong style={{ color: "#e0c45c" }}>"{found}"</strong> — This is why weak passwords are dangerous!</div>}
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [activeLesson, setActiveLesson] = useState("attackDefend");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nav = [
    { id: "home", label: "Home" },
    { id: "learn", label: "Learn" },
    { id: "assess", label: "Assessment" },
  ];

  const lessons = [
    { id: "attackDefend", label: "Attack & Defense", icon: "⚔️" },
    { id: "users", label: "User Management", icon: "👤" },
    { id: "passwords", label: "Passwords & Hashing", icon: "🔐" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#0d0f1a", color: "#fff", fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=JetBrains+Mono:wght@400;600&family=Inter:wght@400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #0d0f1a; } ::-webkit-scrollbar-thumb { background: #2a2d4e; border-radius: 3px; }
        @keyframes heroFloat { 0%,100%{transform:translateY(0) rotate(-2deg)} 50%{transform:translateY(-14px) rotate(2deg)} }
        @keyframes bgOrb { 0%{transform:translate(0,0)} 50%{transform:translate(40px,-30px)} 100%{transform:translate(0,0)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes scanGrid { 0%{background-position:0 0} 100%{background-position:0 60px} }
        @keyframes typewriter { from{width:0} to{width:100%} }
        @keyframes blink2 { 0%,100%{opacity:1} 50%{opacity:0} }
        .fade-up { animation: fadeUp 0.7s ease forwards; }
        .nav-link:hover { color: #fff !important; }
      `}</style>

      {/* Background */}
      <div style={{ position: "fixed", inset: 0, zIndex: 0, overflow: "hidden", pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: -200, left: -200, width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle,rgba(92,94,224,0.18) 0%,transparent 70%)", animation: "bgOrb 12s ease-in-out infinite" }} />
        <div style={{ position: "absolute", bottom: -100, right: -100, width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle,rgba(92,160,224,0.12) 0%,transparent 70%)", animation: "bgOrb 15s ease-in-out infinite reverse" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 59px,rgba(255,255,255,0.02) 60px),repeating-linear-gradient(90deg,transparent,transparent 59px,rgba(255,255,255,0.02) 60px)", backgroundSize: "60px 60px" }} />
      </div>

      {/* Navbar */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: "14px 0", borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent", backdropFilter: scrolled ? "blur(20px)" : "none", background: scrolled ? "rgba(13,15,26,0.85)" : "transparent", transition: "all 0.4s" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 28px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 8, background: "linear-gradient(135deg,#5c5ee0,#5c9ee0)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🔒</div>
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 18 }}>
              <span style={{ color: "#5c9ee0" }}>Cyber</span>
              <span style={{ color: "rgba(255,255,255,0.9)" }}>Sec</span>
              <span style={{ color: "rgba(255,255,255,0.4)", fontWeight: 400 }}> Academy</span>
            </span>
          </div>
          <div style={{ display: "flex", gap: 4 }}>
            {nav.map((n) => (
              <button key={n.id} onClick={() => setActiveSection(n.id)} className="nav-link" style={{ background: activeSection === n.id ? "rgba(92,94,224,0.2)" : "transparent", border: "none", color: activeSection === n.id ? "#7c7ee0" : "rgba(255,255,255,0.55)", padding: "8px 18px", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: activeSection === n.id ? 600 : 400, transition: "all 0.2s" }}>
                {n.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <div style={{ position: "relative", zIndex: 1, paddingTop: 72 }}>
        {/* ─── HOME ─── */}
        {activeSection === "home" && (
          <div style={{ maxWidth: 1100, margin: "0 auto", padding: "60px 28px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center", minHeight: "calc(100vh - 200px)" }}>
              {/* Left */}
              <div className="fade-up">
                <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(92,94,224,0.15)", border: "1px solid rgba(92,94,224,0.3)", borderRadius: 20, padding: "6px 14px", marginBottom: 24 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#5ce07a", display: "inline-block", boxShadow: "0 0 8px #5ce07a" }} />
                  <span style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Interactive Cybersecurity Learning</span>
                </div>
                <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(32px,4vw,52px)", fontWeight: 800, lineHeight: 1.1, marginBottom: 20, letterSpacing: -1 }}>
                  Learn to <span style={{ color: "#e05c5c" }}>Attack</span>
                  <br />& <span style={{ color: "#5ce07a" }}>Defend</span> Systems
                </h1>
                <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.8, fontSize: 16, marginBottom: 32 }}>
                  Master cybersecurity through interactive simulations. Learn offensive and defensive techniques with hands-on terminal exercises and animated demonstrations.
                </p>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <button onClick={() => setActiveSection("learn")} style={{ background: "linear-gradient(135deg,#5c5ee0,#5c9ee0)", border: "none", borderRadius: 10, padding: "13px 28px", color: "#fff", fontWeight: 700, fontSize: 15, cursor: "pointer", boxShadow: "0 8px 24px rgba(92,94,224,0.4)" }}>
                    Start Learning →
                  </button>
                  <button onClick={() => setActiveSection("assess")} style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 10, padding: "13px 28px", color: "#fff", fontWeight: 600, fontSize: 15, cursor: "pointer" }}>
                    Try Simulations
                  </button>
                </div>
              </div>
              {/* Right - Stats */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {[
                  { icon: "⚔️", label: "Attack Techniques", count: "12+", color: "#e05c5c" },
                  { icon: "🛡️", label: "Defense Strategies", count: "8+", color: "#5c9ee0" },
                  { icon: "🔐", label: "Hash Algorithms", count: "6+", color: "#5ce0a0" },
                  { icon: "🎯", label: "Interactive Labs", count: "3", color: "#e0c45c" },
                ].map((s, i) => (
                  <div key={i} className="fade-up" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: 24, animationDelay: `${i * 0.1}s` }}>
                    <div style={{ fontSize: 32, marginBottom: 10 }}>{s.icon}</div>
                    <div style={{ fontSize: 28, fontWeight: 800, color: s.color, fontFamily: "'Syne', sans-serif", marginBottom: 4 }}>{s.count}</div>
                    <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Feature cards */}
            <div style={{ marginTop: 60, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
              {[
                { icon: "⚔️", title: "Attack & Defense", desc: "Understand both sides of cybersecurity through animated simulations and real examples.", color: "#e05c5c", section: "learn", lesson: "attackDefend" },
                { icon: "👤", title: "User Management", desc: "Learn how user accounts, privileges, and access controls work in Linux systems.", color: "#5c9ee0", section: "learn", lesson: "users" },
                { icon: "🔐", title: "Password Security", desc: "Explore hashing algorithms, salting, and see live password cracking demos.", color: "#5ce0a0", section: "learn", lesson: "passwords" },
              ].map((f, i) => (
                <div key={i} onClick={() => { setActiveSection(f.section); setActiveLesson(f.lesson); }} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: 24, cursor: "pointer", transition: "all 0.3s" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.borderColor = f.color + "55"; e.currentTarget.style.transform = "translateY(-4px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.03)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.transform = "translateY(0)"; }}>
                  <div style={{ fontSize: 36, marginBottom: 12 }}>{f.icon}</div>
                  <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 700, color: f.color, marginBottom: 8 }}>{f.title}</h3>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>{f.desc}</p>
                  <div style={{ marginTop: 16, fontSize: 13, color: f.color, fontWeight: 600 }}>Explore →</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── LEARN ─── */}
        {activeSection === "learn" && (
          <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 28px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 28 }}>
              {/* Sidebar */}
              <div>
                <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 14, border: "1px solid rgba(255,255,255,0.08)", padding: 14, position: "sticky", top: 90 }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 12, padding: "0 6px" }}>Modules</div>
                  {lessons.map((l) => (
                    <button key={l.id} onClick={() => setActiveLesson(l.id)} style={{ width: "100%", background: activeLesson === l.id ? "rgba(92,94,224,0.2)" : "transparent", border: activeLesson === l.id ? "1px solid rgba(92,94,224,0.3)" : "1px solid transparent", borderRadius: 10, padding: "10px 12px", color: activeLesson === l.id ? "#a0a4ff" : "rgba(255,255,255,0.6)", cursor: "pointer", textAlign: "left", fontSize: 13, fontWeight: activeLesson === l.id ? 600 : 400, marginBottom: 4, display: "flex", alignItems: "center", gap: 8, transition: "all 0.2s" }}>
                      <span>{l.icon}</span> {l.label}
                    </button>
                  ))}
                  <div style={{ marginTop: 20, padding: "0 6px" }}>
                    <button onClick={() => setActiveSection("assess")} style={{ width: "100%", background: "linear-gradient(135deg,rgba(92,94,224,0.3),rgba(92,158,224,0.3))", border: "1px solid rgba(92,94,224,0.4)", borderRadius: 10, padding: "10px 12px", color: "#a0a4ff", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
                      → Go to Assessment
                    </button>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div>
                {activeLesson === "attackDefend" && <SlideDeck slides={SLIDES.attackDefend} title="⚔️ Attack & Defense Techniques" />}
                {activeLesson === "users" && <SlideDeck slides={SLIDES.users} title="👤 User Management & Access Control" />}
                {activeLesson === "passwords" && (
                  <div>
                    <SlideDeck slides={SLIDES.passwords} title="🔐 Password Hashing & Security" />
                    <div style={{ marginTop: 24 }}>
                      <PasswordCrackerDemo />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ─── ASSESSMENT ─── */}
        {activeSection === "assess" && (
          <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 28px" }}>
            <div style={{ marginBottom: 32 }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(92,224,122,0.1)", border: "1px solid rgba(92,224,122,0.25)", borderRadius: 20, padding: "6px 14px", marginBottom: 14 }}>
                <span style={{ fontSize: 12, color: "#5ce07a" }}>🎯 Hands-on Lab</span>
              </div>
              <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 32, fontWeight: 800, letterSpacing: -0.5 }}>Interactive Simulations</h1>
              <p style={{ color: "rgba(255,255,255,0.5)", marginTop: 8 }}>Use the terminal to interact with cybersecurity scenarios in real-time</p>
            </div>

            <AttackDefenseLab />

            {/* Quick reference */}
            <div style={{ maxWidth: 780, margin: "32px auto 0" }}>
              <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 16, border: "1px solid rgba(255,255,255,0.08)", padding: 24 }}>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 700, marginBottom: 16 }}>📋 Quick Reference</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  {[
                    { cmd: "attack", desc: "Launch SQL injection attack on target", mode: "⚔️ Attack Mode", color: "#e05c5c" },
                    { cmd: "defend", desc: "Raise firewall shield against attackers", mode: "🛡️ Defense Mode", color: "#5ce07a" },
                  ].map((c) => (
                    <div key={c.cmd} style={{ background: "rgba(0,0,0,0.2)", borderRadius: 10, padding: 14, border: `1px solid ${c.color}22` }}>
                      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 6 }}>{c.mode}</div>
                      <code style={{ background: c.color + "22", color: c.color, borderRadius: 4, padding: "3px 8px", fontSize: 13, fontFamily: "'JetBrains Mono', monospace", fontWeight: 600 }}>{c.cmd}</code>
                      <p style={{ marginTop: 8, fontSize: 12, color: "rgba(255,255,255,0.5)" }}>{c.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", marginTop: 80, padding: "28px", textAlign: "center" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 8 }}>
            <span style={{ fontSize: 16 }}>🔒</span>
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15 }}><span style={{ color: "#5c9ee0" }}>Cyber</span>Sec Academy</span>
          </div>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.25)" }}>Educational platform for cybersecurity learning — For educational purposes only</p>
        </footer>
      </div>
    </div>
  );
}