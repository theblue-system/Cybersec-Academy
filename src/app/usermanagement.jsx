import { useState, useRef, useEffect } from "react";

const AVENGERS_HEROES = {
  "ironman": {
    name: "Iron Man",
    role: "root user",
    power: "Arc Reactor (Full System Control)",
    color: "#ef4444",
    emoji: "🦾",
    privilege: "root",
    gif: "https://media.giphy.com/media/l0MYtGWwCUYFOG6X2/giphy.gif",
  },
  "captainamerica": {
    name: "Captain America", 
    role: "sudo user",
    power: "Vibranium Shield (Elevated Privileges)",
    color: "#1e40af",
    emoji: "🛡️",
    privilege: "sudo",
    gif: "https://media.giphy.com/media/146ZT3hPLtqcgw/giphy.gif",
  },
  "blackpanther": {
    name: "Black Panther",
    role: "network admin",
    power: "Vibranium Suit (Firewall)",
    color: "#7c3aed",
    emoji: "🐾",
    privilege: "netadmin",
    gif: "https://media.giphy.com/media/Ju7l5y9osyymQ/giphy.gif",
  },
  "thor": {
    name: "Thor",
    role: "security analyst",
    power: "Mjolnir (Encryption)",
    color: "#dc2626",
    emoji: "🔨",
    privilege: "secanalyst",
    gif: "https://media.giphy.com/media/26ufnwz3wDUli7GU0/giphy.gif",
  },
  "hulk": {
    name: "Hulk",
    role: "DBA",
    power: "Gamma Smash (Database Defense)",
    color: "#16a34a",
    emoji: "💚",
    privilege: "dba",
    gif: "https://media.giphy.com/media/vFKqnCdLPNOKc/giphy.gif",
  },
  "blackwidow": {
    name: "Black Widow",
    role: "auditor",
    power: "Widow's Bite (Log Analysis)",
    color: "#d97706",
    emoji: "🕷️",
    privilege: "auditor",
    gif: "https://media.giphy.com/media/11ISwbgCxEzMyY/giphy.gif",
  },
  "hawkeye": {
    name: "Hawkeye",
    role: "dev user",
    power: "Arrow Precision (API Security)",
    color: "#dc2626",
    emoji: "🏹",
    privilege: "devuser",
    gif: "https://media.giphy.com/media/3og0INyCmHlNylks9O/giphy.gif",
  },
  "falcon": {
    name: "Falcon",
    role: "cryptographer",
    power: "Redwing Drone (Cryptography)",
    color: "#0891b2",
    emoji: "🦅",
    privilege: "crypto",
    gif: "https://media.giphy.com/media/l0HlRnAWXZn0M27S8/giphy.gif",
  },
};

const THANOS_TEAM = [
  { name: "Thanos", power: "Infinity Gauntlet (System Takeover)", color: "#7c3aed", emoji: "💜" },
  { name: "Ebony Maw", power: "Telekinesis (Phishing)", color: "#1e3a5f", emoji: "🧠" },
  { name: "Proxima Midnight", power: "Spear Throw (Data Corruption)", color: "#374151", emoji: "🎯" },
  { name: "Corvus Glaive", power: "Glaive Strike (DDoS Attack)", color: "#7f1d1d", emoji: "⚔️" },
  { name: "Cull Obsidian", power: "Hammer Smash (Zero-Day Exploit)", color: "#1e1b4b", emoji: "🔨" },
];

const LESSONS = [
  {
    id: 1,
    title: "What is User Management?",
    icon: "👤",
    theory: `User management is the process of controlling who has access to a system and what they can do. Like assembling the Avengers team, the root user (Iron Man) decides who joins and what role they play.

In Linux/Unix systems, the root user has ultimate control — similar to how Iron Man leads the Avengers Initiative with full system privileges.`,
    commands: [
      { cmd: "useradd <username>", desc: "Add a new user to the system" },
      { cmd: "userdel <username>", desc: "Remove a user from the system" },
      { cmd: "passwd <username>", desc: "Set/change user password" },
      { cmd: "id <username>", desc: "Display user identity info" },
    ],
    gif: "https://media.giphy.com/media/077i6AULCXc0FKTj9s/giphy.gif",
    color: "#ef4444",
  },
  {
    id: 2,
    title: "The Root User (Superuser)",
    icon: "🔑",
    theory: `The root user (UID 0) has unrestricted access to ALL system resources. This is Iron Man with the full Iron Man suit — unstoppable.

With great power comes great responsibility. Running as root unnecessarily is a security risk. Best practice: use sudo for elevated tasks, just like Iron Man delegates tasks to his Avengers team.`,
    commands: [
      { cmd: "sudo <command>", desc: "Execute as superuser temporarily" },
      { cmd: "su -", desc: "Switch to root shell completely" },
      { cmd: "whoami", desc: "Display current user identity" },
      { cmd: "sudo -l", desc: "List sudo privileges for current user" },
    ],
    gif: "https://media.giphy.com/media/l0MYGb1LuZ3n7dRnO/giphy.gif",
    color: "#f59e0b",
  },
  {
    id: 3,
    title: "User Permissions & Privileges",
    icon: "🔒",
    theory: `Not all Avengers have the same powers — and not all users should have the same permissions. Linux uses the principle of least privilege: give users only what they need.

File permissions (rwx) and groups control access. Think of groups as Avenger teams — Gamma Team (Hulk) has access to radiation data; other users don't need it.`,
    commands: [
      { cmd: "chmod 755 <file>", desc: "Set file permissions (rwxr-xr-x)" },
      { cmd: "chown user:group <file>", desc: "Change file owner and group" },
      { cmd: "usermod -aG sudo <user>", desc: "Add user to sudo group" },
      { cmd: "groups <username>", desc: "Show groups user belongs to" },
    ],
    gif: "https://media.giphy.com/media/3oEjHWXGHZ7hqIPHII/giphy.gif",
    color: "#10b981",
  },
  {
    id: 4,
    title: "User Groups",
    icon: "👥",
    theory: `Groups allow you to assign permissions to multiple users at once. S.H.I.E.L.D. clearance levels work the same way — some Avengers have Level 7 clearance; others have limited access.

Creating groups and assigning users to them is efficient user management — instead of setting permissions per user, set them per group and add users accordingly.`,
    commands: [
      { cmd: "groupadd <groupname>", desc: "Create a new group" },
      { cmd: "groupdel <groupname>", desc: "Delete an existing group" },
      { cmd: "gpasswd -a <user> <group>", desc: "Add user to a group" },
      { cmd: "cat /etc/group", desc: "View all system groups" },
    ],
    gif: "https://media.giphy.com/media/l0ErFafpUCQTQFMSk/giphy.gif",
    color: "#3b82f6",
  },
  {
    id: 5,
    title: "The /etc/passwd File",
    icon: "📄",
    theory: `The /etc/passwd file stores essential user account information. Each line represents a user with: username, password placeholder, UID, GID, comment, home directory, and shell.

Think of it as S.H.I.E.L.D.'s personnel database — every Avenger's profile is stored here. The /etc/shadow file stores encrypted passwords separately for security.`,
    commands: [
      { cmd: "cat /etc/passwd", desc: "View all user accounts" },
      { cmd: "cat /etc/shadow", desc: "View encrypted password hashes" },
      { cmd: "cat /etc/group", desc: "View group membership info" },
      { cmd: "getent passwd <user>", desc: "Get user entry from database" },
    ],
    gif: "https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif",
    color: "#8b5cf6",
  },
];

const QUESTIONS = [
  {
    q: "Which command adds a new user in Linux?",
    options: ["adduser", "useradd", "newuser", "mkuser"],
    answer: 1,
    explanation: "useradd creates a new user. adduser is a higher-level wrapper in some distros.",
  },
  {
    q: "What UID does the root user have?",
    options: ["1", "100", "0", "999"],
    answer: 2,
    explanation: "Root always has UID 0, giving it unrestricted system access.",
  },
  {
    q: "Which file stores encrypted user passwords?",
    options: ["/etc/passwd", "/etc/users", "/etc/shadow", "/etc/secure"],
    answer: 2,
    explanation: "/etc/shadow stores hashed passwords, readable only by root.",
  },
  {
    q: "What does 'chmod 755' mean?",
    options: [
      "Owner: all, Group: read+execute, Others: read+execute",
      "Owner: read only, Group: write, Others: execute",
      "All users have full access",
      "No permissions set",
    ],
    answer: 0,
    explanation: "755 = rwxr-xr-x: owner gets full access; group and others get read+execute.",
  },
  {
    q: "Which command temporarily elevates privileges?",
    options: ["su -", "sudo", "root", "elevate"],
    answer: 1,
    explanation: "sudo runs a single command with elevated privileges without fully switching to root.",
  },
  {
    q: "What is the principle of least privilege?",
    options: [
      "Give all users root access",
      "Give users only the minimum permissions needed",
      "Disable all user accounts",
      "Share passwords between users",
    ],
    answer: 1,
    explanation: "Least privilege limits damage from breaches by restricting what each account can do.",
  },
  {
    q: "Which command shows what groups a user belongs to?",
    options: ["usergroups", "groups <user>", "id -g", "listgroups"],
    answer: 1,
    explanation: "The 'groups' command lists all groups the specified user is a member of.",
  },
  {
    q: "To add a user to the sudo group, you use:",
    options: [
      "usermod -aG sudo <user>",
      "adduser sudo <user>",
      "chmod sudo <user>",
      "grantroot <user>",
    ],
    answer: 0,
    explanation: "usermod -aG sudo <user> appends the user to the sudo group without removing from others.",
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("lesson");
  const [activeLesson, setActiveLesson] = useState(0);
  const [addedUsers, setAddedUsers] = useState([]);
  const [terminalHistory, setTerminalHistory] = useState([
    { type: "system", text: "⚙️  STARK INDUSTRIES TERMINAL v3.0" },
    { type: "system", text: "🔴 Logged in as: iron_man (root)" },
    { type: "system", text: "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" },
    { type: "system", text: "📋 Available Avengers:" },
...Object.values(AVENGERS_HEROES).map((a) => ({
      type: "info",
      text: `   ${a.emoji} ${a.name} → Role: ${a.role}`,
    })),
    { type: "system", text: "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" },
    { type: "hint", text: "💡 Type: Add <AvengerName> (max 5 users)" },
    { type: "hint", text: '💡 Example: Add Thor' },
  ]);
  const [terminalInput, setTerminalInput] = useState("");
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState([]);
  const [quizComplete, setQuizComplete] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [battleStarted, setBattleStarted] = useState(false);
  const [battleLog, setBattleLog] = useState([]);
  const [lessonAnimated, setLessonAnimated] = useState(false);
  const terminalEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [terminalHistory]);

  useEffect(() => {
    setLessonAnimated(false);
    const t = setTimeout(() => setLessonAnimated(true), 50);
    return () => clearTimeout(t);
  }, [activeLesson]);

  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    const input = terminalInput.trim();
    setTerminalHistory((h) => [...h, { type: "input", text: `iron_man@stark:~# ${input}` }]);
    setTerminalInput("");

    const lower = input.toLowerCase();
    if (lower.startsWith("add ")) {
      const name = input.slice(4).trim().toLowerCase();
if (!AVENGERS_HEROES[name]) {
        setTerminalHistory((h) => [
          ...h,
        { type: "error", text: `❌ Error: '${input.slice(4).trim()}' is not a recognized Avenger.` },
          { type: "hint", text: "💡 Check the available heroes list above (ironman, captainamerica, thor, etc.)." },
        ]);
        return;
      }
      if (addedUsers.find((u) => u.key === name)) {
        setTerminalHistory((h) => [
          ...h,
          { type: "warning", text: `⚠️  User '${AVENGERS_HEROES[name].name}' already exists in the system.` },
        ]);
        return;
      }
      if (addedUsers.length >= 5) {
        setTerminalHistory((h) => [
          ...h,
          { type: "error", text: "❌ Error: Maximum user limit (5) reached. The team is full!" },
          { type: "hint", text: "🛑 useradd: cannot add more users — quota exceeded" },
        ]);
        return;
      }
const hero = AVENGERS_HEROES[name];
      const newUser = { ...hero, key: name };
      setAddedUsers((u) => [...u, newUser]);
      setTerminalHistory((h) => [
        ...h,
        { type: "success", text: `✅ useradd ${name.replace(" ", "_")} --role=${hero.privilege}` },
        { type: "success", text: `🎉 ${hero.name} has joined the Avengers! Role: ${hero.role}` },
        { type: "info", text: `   ${hero.emoji} Power: ${hero.power}` },
        {
          type: "info",
          text: `   📊 Users: ${addedUsers.length + 1}/5 slots filled`,
        },
      ]);
    } else if (lower === "ls users" || lower === "cat /etc/passwd") {
      setTerminalHistory((h) => [
        ...h,
        { type: "system", text: "📋 /etc/passwd (Avengers roster):" },
        { type: "info", text: "iron_man:x:0:0:Tony Stark:/root:/bin/bash  ← ROOT" },
        ...addedUsers.map((u) => ({
          type: "info",
          text: `${u.name.toLowerCase().replace(" ", "_")}:x:${1000 + addedUsers.indexOf(u)}:1001:${u.name}:/home/${u.name.toLowerCase().replace(" ", "_")}:/bin/bash`,
        })),
        addedUsers.length === 0 ? { type: "warning", text: "   (no additional users added yet)" } : null,
      ].filter(Boolean));
    } else if (lower === "whoami") {
      setTerminalHistory((h) => [...h, { type: "success", text: "iron_man (uid=0 gid=0 groups=0(root))" }]);
    } else if (lower === "help") {
      setTerminalHistory((h) => [
        ...h,
        { type: "system", text: "📖 Available Commands:" },
        { type: "info", text: "  Add <name>       → Add an Avenger as a system user" },
        { type: "info", text: "  ls users          → List all current users" },
        { type: "info", text: "  cat /etc/passwd   → View user database" },
        { type: "info", text: "  whoami            → Show current user" },
        { type: "info", text: "  battle            → Launch attack on Thanos" },
        { type: "info", text: "  clear             → Clear terminal" },
      ]);
    } else if (lower === "clear") {
      setTerminalHistory([
        { type: "system", text: "⚙️  STARK INDUSTRIES TERMINAL v3.0" },
        { type: "system", text: "🔴 Logged in as: iron_man (root)" },
        { type: "hint", text: "💡 Type 'help' for commands" },
      ]);
    } else if (lower === "battle") {
      if (addedUsers.length < 2) {
        setTerminalHistory((h) => [
          ...h,
          { type: "error", text: "❌ Need at least 2 Avengers to battle Thanos!" },
          { type: "hint", text: "💡 Add more users first with: Add <name>" },
        ]);
      } else {
        setTerminalHistory((h) => [
          ...h,
          { type: "success", text: `⚔️  Initiating battle with ${addedUsers.length + 1} Avengers!` },
          { type: "warning", text: "🌌 Switching to Battle Mode..." },
        ]);
        setTimeout(() => {
          setActiveTab("game");
          setBattleStarted(true);
          startBattle();
        }, 1000);
      }
    } else {
      setTerminalHistory((h) => [
        ...h,
        { type: "error", text: `bash: ${input.split(" ")[0]}: command not found` },
        { type: "hint", text: "💡 Type 'help' to see available commands" },
      ]);
    }
  };

  const startBattle = () => {
    const team = ["Iron Man", ...addedUsers.map((u) => u.name)];
    const logs = [];
    THANOS_TEAM.slice(0, Math.min(addedUsers.length + 1, 5)).forEach((enemy, i) => {
      const hero = team[i % team.length];
      logs.push({ hero, enemy: enemy.name, win: Math.random() > 0.25, power: enemy.power });
    });
    setBattleLog(logs);
    setBattleStarted(true);
  };

  const handleAnswer = (idx) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(idx);
    setShowExplanation(true);
    setQuizAnswers((a) => [...a, { q: quizIndex, selected: idx, correct: QUESTIONS[quizIndex].answer === idx }]);
  };

  const nextQuestion = () => {
    if (quizIndex + 1 >= QUESTIONS.length) {
      setQuizComplete(true);
    } else {
      setQuizIndex((i) => i + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  };

  const restartQuiz = () => {
    setQuizIndex(0);
    setQuizAnswers([]);
    setQuizComplete(false);
    setSelectedAnswer(null);
    setShowExplanation(false);
  };

  const score = quizAnswers.filter((a) => a.correct).length;
  const lesson = LESSONS[activeLesson];

  return (
    <div style={{ fontFamily: "'Rajdhani', sans-serif", background: "#050a18", minHeight: "100vh", color: "#e2e8f0" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@300;400;500;600;700&family=Orbitron:wght@400;700;900&family=Share+Tech+Mono&display=swap');
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0a0f1e; }
        ::-webkit-scrollbar-thumb { background: #ef4444; border-radius: 3px; }
        * { box-sizing: border-box; }
        body { margin: 0; }
        .glow-red { box-shadow: 0 0 20px rgba(239,68,68,0.4); }
        .glow-gold { box-shadow: 0 0 20px rgba(245,158,11,0.4); }
        .nav-tab { transition: all 0.3s; cursor: pointer; }
        .nav-tab:hover { background: rgba(239,68,68,0.15); }
        .nav-tab.active { background: rgba(239,68,68,0.25); border-bottom: 3px solid #ef4444; }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 10px rgba(239,68,68,0.3); }
          50% { box-shadow: 0 0 30px rgba(239,68,68,0.8), 0 0 60px rgba(239,68,68,0.4); }
        }
        @keyframes slideIn {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scanline {
          from { transform: translateY(-100%); }
          to { transform: translateY(100vh); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes battle-shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        @keyframes type-cursor {
          0%, 100% { border-color: #ef4444; }
          50% { border-color: transparent; }
        }
        .animate-slide { animation: slideIn 0.6s ease forwards; }
        .animate-fade { animation: fadeIn 0.4s ease forwards; }
        .cursor-blink { animation: blink 1s infinite; }
        .float-anim { animation: float 3s ease-in-out infinite; }
        .ironman-pulse { animation: pulse-glow 2s infinite; }
        .battle-anim { animation: battle-shake 0.3s infinite; }
        .card-hover { transition: all 0.3s; }
        .card-hover:hover { transform: translateY(-4px); box-shadow: 0 12px 40px rgba(239,68,68,0.3); }
        .lesson-card { transition: all 0.3s; cursor: pointer; }
        .lesson-card:hover { transform: translateX(4px); background: rgba(239,68,68,0.1) !important; }
        .terminal-line { animation: fadeIn 0.3s ease; }
        .hex-bg {
          background-image: radial-gradient(circle, rgba(239,68,68,0.08) 1px, transparent 1px);
          background-size: 30px 30px;
        }
        .quiz-option { transition: all 0.2s; cursor: pointer; }
        .quiz-option:hover:not(.disabled) { transform: translateX(6px); background: rgba(239,68,68,0.15) !important; }
        .disabled { pointer-events: none; }
        .progress-bar-fill { transition: width 1s ease; }
        .gradient-title {
          background: linear-gradient(135deg, #ef4444, #f59e0b, #ef4444);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: gradient-shift 3s linear infinite;
        }
        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        .arc-reactor {
          background: radial-gradient(circle, #60a5fa, #1d4ed8, #0f172a);
          border-radius: 50%;
          box-shadow: 0 0 20px #60a5fa, 0 0 40px #3b82f6, inset 0 0 15px rgba(96,165,250,0.5);
          animation: pulse-reactor 1.5s ease-in-out infinite;
        }
        @keyframes pulse-reactor {
          0%, 100% { box-shadow: 0 0 20px #60a5fa, 0 0 40px #3b82f6; }
          50% { box-shadow: 0 0 40px #60a5fa, 0 0 80px #3b82f6, 0 0 120px #1d4ed8; }
        }
        .scanline-overlay {
          position: fixed; top: 0; left: 0; width: 100%; height: 100%;
          background: repeating-linear-gradient(
            0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px
          );
          pointer-events: none; z-index: 9999;
        }
        .theory-text { animation: slideIn 0.8s ease forwards; }
        .cmd-card { animation: slideIn 0.6s ease forwards; }
        img.lesson-gif { border-radius: 12px; border: 2px solid rgba(239,68,68,0.3); }
        @keyframes star-twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        .star { animation: star-twinkle var(--dur) ease-in-out infinite; animation-delay: var(--delay); }
      `}</style>

      <div className="scanline-overlay" />

      {/* Stars background */}
      <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
        {Array.from({ length: 60 }).map((_, i) => (
          <div
            key={i}
            className="star"
            style={{
              position: "absolute",
              width: Math.random() * 3 + 1 + "px",
              height: Math.random() * 3 + 1 + "px",
              borderRadius: "50%",
              background: "#fff",
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
              "--dur": Math.random() * 3 + 2 + "s",
              "--delay": Math.random() * 3 + "s",
            }}
          />
        ))}
      </div>

      {/* Header */}
      <header style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(5,10,24,0.95)",
        borderBottom: "1px solid rgba(239,68,68,0.3)",
        backdropFilter: "blur(12px)",
      }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 20px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 0" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div className="arc-reactor" style={{ width: "42px", height: "42px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>
                🟠
              </div>
              <div>
                <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "18px", fontWeight: 900, color: "#ef4444", letterSpacing: "2px" }}>
                  AVENGERS CYBER ACADEMY
                </div>
                <div style={{ fontSize: "11px", color: "#94a3b8", letterSpacing: "3px", fontFamily: "'Share Tech Mono', monospace" }}>
                  USER MANAGEMENT • AVENGERS PROTOCOL
                </div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.4)", borderRadius: "8px", padding: "6px 14px", fontSize: "13px", fontFamily: "'Share Tech Mono', monospace" }}>
                🔴 iron_man@root
              </div>
              <div style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.4)", borderRadius: "8px", padding: "6px 14px", fontSize: "13px", fontFamily: "'Share Tech Mono', monospace", color: "#f59e0b" }}>
                👥 {addedUsers.length}/5 users
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav style={{ display: "flex", gap: "4px", borderTop: "1px solid rgba(239,68,68,0.15)" }}>
            {[
              { id: "lesson", label: "📚 Lessons", sub: "Theory" },
              { id: "terminal", label: "⌨️ Terminal", sub: "Add Users" },
              { id: "game", label: "⚔️ Battle", sub: "Fight Thanos" },
{ id: "quiz", label: "🎯 Quiz", sub: "Test Skills" },
            ].map((tab) => (
              <button
                key={tab.id}
                className={`nav-tab ${activeTab === tab.id ? "active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  background: "transparent",
                  border: "none",
                  color: activeTab === tab.id ? "#ef4444" : "#94a3b8",
                  padding: "12px 20px",
                  fontFamily: "'Orbitron', monospace",
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "1px",
                  cursor: "pointer",
                  borderBottom: activeTab === tab.id ? "3px solid #ef4444" : "3px solid transparent",
                  transition: "all 0.3s",
                }}
              >
                <span>{tab.label}</span>
                <div style={{ fontSize: "9px", color: "#64748b", letterSpacing: "2px", marginTop: "2px" }}>{tab.sub}</div>
              </button>
            ))}
          </nav>
            <button
              onClick={() => window.open('test.html', '_blank')}
              style={{
                background: "rgba(34,197,94,0.2)",
                border: "1px solid rgba(34,197,94,0.4)",
                color: "#10b981",
                padding: "12px 20px",
                fontFamily: "'Orbitron', monospace",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "1px",
                cursor: "pointer",
                borderBottom: "3px solid rgba(34,197,94,0.6)",
                borderRadius: "4px",
                transition: "all 0.3s",
              }}
              className="nav-tab hover:bg-green-500/20"
            >
              <span>🎮 Play Game</span> 
            </button>
        </div>
      </header>

      <main style={{ maxWidth: "1400px", margin: "0 auto", padding: "30px 20px", position: "relative", zIndex: 1 }}>

        {/* ===================== LESSONS TAB ===================== */}
        {activeTab === "lesson" && (
          <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: "24px", alignItems: "start" }}>
            {/* Sidebar */}
            <div style={{ background: "rgba(10,15,30,0.9)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: "16px", padding: "20px", position: "sticky", top: "130px" }}>
              <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "13px", color: "#ef4444", letterSpacing: "2px", marginBottom: "16px", paddingBottom: "12px", borderBottom: "1px solid rgba(239,68,68,0.2)" }}>
                📋 LESSON MODULES
              </div>
              {LESSONS.map((l, i) => (
                <div
                  key={l.id}
                  className="lesson-card"
                  onClick={() => setActiveLesson(i)}
                  style={{
                    padding: "14px",
                    borderRadius: "10px",
                    marginBottom: "8px",
                    background: activeLesson === i ? "rgba(239,68,68,0.15)" : "rgba(255,255,255,0.03)",
                    border: `1px solid ${activeLesson === i ? "rgba(239,68,68,0.5)" : "rgba(255,255,255,0.06)"}`,
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <div style={{ fontSize: "22px" }}>{l.icon}</div>
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: 600, color: activeLesson === i ? "#ef4444" : "#e2e8f0", lineHeight: "1.3" }}>{l.title}</div>
                    <div style={{ fontSize: "11px", color: "#64748b", fontFamily: "'Share Tech Mono', monospace" }}>Module {l.id}</div>
                  </div>
                  {activeLesson === i && <div style={{ marginLeft: "auto", color: "#ef4444" }}>▶</div>}
                </div>
              ))}
              <div style={{ marginTop: "16px", padding: "14px", background: "rgba(239,68,68,0.05)", borderRadius: "10px", border: "1px solid rgba(239,68,68,0.15)" }}>
                <div style={{ fontSize: "11px", color: "#94a3b8", lineHeight: "1.6" }}>
                  <div style={{ fontFamily: "'Orbitron', monospace", color: "#ef4444", marginBottom: "6px", fontSize: "10px" }}>PROGRESS</div>
                  <div style={{ background: "rgba(239,68,68,0.1)", borderRadius: "4px", height: "6px", overflow: "hidden" }}>
                    <div className="progress-bar-fill" style={{ height: "100%", background: "linear-gradient(90deg, #ef4444, #f59e0b)", width: `${((activeLesson + 1) / LESSONS.length) * 100}%`, borderRadius: "4px" }} />
                  </div>
                  <div style={{ marginTop: "6px", textAlign: "right", fontSize: "10px", color: "#ef4444" }}>{activeLesson + 1}/{LESSONS.length} modules</div>
                </div>
              </div>
            </div>

            {/* Main lesson content */}
            <div key={activeLesson} className="animate-slide">
              {/* Header */}
              <div style={{
                background: `linear-gradient(135deg, rgba(10,15,30,0.95), rgba(${lesson.color.slice(1).match(/../g).map(x => parseInt(x, 16)).join(",")},0.15))`,
                border: `1px solid ${lesson.color}40`,
                borderRadius: "20px",
                padding: "36px",
                marginBottom: "24px",
                position: "relative",
                overflow: "hidden",
              }}>
                <div style={{ position: "absolute", top: 0, right: 0, width: "200px", height: "200px", background: `radial-gradient(circle, ${lesson.color}20, transparent)`, borderRadius: "50%", transform: "translate(50%, -50%)" }} />
                <div style={{ position: "absolute", top: "10px", right: "10px", fontFamily: "'Orbitron', monospace", fontSize: "11px", color: "#64748b", letterSpacing: "2px" }}>MODULE 0{lesson.id}</div>
                <div style={{ fontSize: "48px", marginBottom: "12px" }}>{lesson.icon}</div>
                <h1 style={{ fontFamily: "'Orbitron', monospace", fontSize: "28px", fontWeight: 900, color: "#fff", margin: "0 0 8px", letterSpacing: "1px" }} className="gradient-title">
                  {lesson.title}
                </h1>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <span style={{ background: `${lesson.color}25`, border: `1px solid ${lesson.color}50`, color: lesson.color, padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontFamily: "'Share Tech Mono', monospace" }}>
                    Cybersecurity
                  </span>
                  <span style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.3)", color: "#f59e0b", padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontFamily: "'Share Tech Mono', monospace" }}>
                    User Management
                  </span>
                </div>
              </div>

              {/* Theory + GIF */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: "24px", marginBottom: "24px", alignItems: "start" }}>
                <div style={{
                  background: "rgba(10,15,30,0.9)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "16px",
                  padding: "30px",
                }}>
                  <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "12px", color: "#ef4444", letterSpacing: "2px", marginBottom: "18px", display: "flex", alignItems: "center", gap: "8px" }}>
                    <div style={{ width: "8px", height: "8px", background: "#ef4444", borderRadius: "50%", animation: "pulse-glow 1.5s infinite" }} />
                    THEORY
                  </div>
                  <div className="theory-text" style={{ lineHeight: "1.85", color: "#cbd5e1", fontSize: "15px" }}>
                    {lesson.theory.split("\n\n").map((para, i) => (
                      <p key={i} style={{
                        margin: "0 0 16px",
                        padding: "16px",
                        background: i % 2 === 0 ? "rgba(239,68,68,0.04)" : "rgba(245,158,11,0.04)",
                        borderLeft: `3px solid ${i % 2 === 0 ? "#ef4444" : "#f59e0b"}`,
                        borderRadius: "0 8px 8px 0",
                        animation: `slideIn 0.6s ease ${i * 0.15}s forwards`,
                        opacity: 0,
                        animationFillMode: "forwards",
                      }}>
                        {para}
                      </p>
                    ))}
                  </div>
                </div>

                <div>
                  <div style={{
                    background: "rgba(10,15,30,0.9)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "16px",
                    overflow: "hidden",
                    marginBottom: "16px",
                  }}>
                    <div style={{ padding: "12px 16px", borderBottom: "1px solid rgba(255,255,255,0.06)", fontFamily: "'Orbitron', monospace", fontSize: "10px", color: "#64748b", letterSpacing: "2px" }}>
                      🎬 VISUAL DEMO
                    </div>
                    <img
                      src={lesson.gif}
                      alt="Lesson GIF"
                      className="lesson-gif"
                      style={{ width: "100%", display: "block", borderRadius: "0 0 16px 16px" }}
                      onError={(e) => {
                        e.target.src = "https://media.giphy.com/media/3o7TKGMZHi73yzCumQ/giphy.gif";
                      }}
                    />
                  </div>
                  <div style={{ background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: "12px", padding: "16px" }}>
                    <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "10px", color: "#ef4444", letterSpacing: "2px", marginBottom: "10px" }}>🦾 AVENGER ANALOGY</div>
                    <div style={{ fontSize: "13px", color: "#94a3b8", lineHeight: "1.6" }}>
                      Just like Iron Man assembles his team with specific roles, system admins assign users specific permissions — no more, no less.
                    </div>
                  </div>
                </div>
              </div>

              {/* Commands */}
              <div style={{ background: "rgba(5,10,18,0.95)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: "16px", padding: "28px", marginBottom: "24px" }}>
                <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "13px", color: "#f59e0b", letterSpacing: "2px", marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <span>⌨️</span> KEY COMMANDS
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "12px" }}>
                  {lesson.commands.map((c, i) => (
                    <div
                      key={i}
                      className="cmd-card"
                      style={{
                        background: "rgba(239,68,68,0.06)",
                        border: "1px solid rgba(239,68,68,0.15)",
                        borderRadius: "10px",
                        padding: "14px",
                        animationDelay: `${i * 0.1}s`,
                        opacity: 0,
                        animationFillMode: "forwards",
                      }}
                    >
                      <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "13px", color: "#ef4444", marginBottom: "6px" }}>
                        $ {c.cmd}
                      </div>
                      <div style={{ fontSize: "12px", color: "#64748b" }}>{c.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation */}
              <div style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
                <button
                  onClick={() => setActiveLesson(Math.max(0, activeLesson - 1))}
                  disabled={activeLesson === 0}
                  style={{
                    background: activeLesson === 0 ? "rgba(255,255,255,0.04)" : "rgba(239,68,68,0.15)",
                    border: "1px solid rgba(239,68,68,0.3)",
                    color: activeLesson === 0 ? "#374151" : "#ef4444",
                    padding: "12px 28px",
                    borderRadius: "10px",
                    fontFamily: "'Orbitron', monospace",
                    fontSize: "12px",
                    cursor: activeLesson === 0 ? "not-allowed" : "pointer",
                    transition: "all 0.2s",
                  }}
                >
                  ← PREVIOUS
                </button>
                {activeLesson < LESSONS.length - 1 ? (
                  <button
                    onClick={() => setActiveLesson(activeLesson + 1)}
                    style={{
                      background: "linear-gradient(135deg, #ef4444, #dc2626)",
                      border: "none",
                      color: "#fff",
                      padding: "12px 28px",
                      borderRadius: "10px",
                      fontFamily: "'Orbitron', monospace",
                      fontSize: "12px",
                      cursor: "pointer",
                      fontWeight: 700,
                      boxShadow: "0 4px 20px rgba(239,68,68,0.4)",
                    }}
                  >
                    NEXT MODULE →
                  </button>
                ) : (
                  <button
                    onClick={() => setActiveTab("terminal")}
                    style={{
                      background: "linear-gradient(135deg, #f59e0b, #d97706)",
                      border: "none",
                      color: "#000",
                      padding: "12px 28px",
                      borderRadius: "10px",
                      fontFamily: "'Orbitron', monospace",
                      fontSize: "12px",
                      cursor: "pointer",
                      fontWeight: 700,
                      boxShadow: "0 4px 20px rgba(245,158,11,0.4)",
                    }}
                  >
                    🎮 START GAME →
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ===================== TERMINAL TAB ===================== */}
        {activeTab === "terminal" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "24px", alignItems: "start" }}>
            {/* Terminal */}
            <div>
              <div style={{ marginBottom: "16px" }}>
                <h2 style={{ fontFamily: "'Orbitron', monospace", fontSize: "22px", fontWeight: 900, color: "#fff", margin: "0 0 6px" }}>
<span className="gradient-title">STARK INDUSTRIES TERMINAL</span>
                </h2>
                <p style={{ color: "#64748b", fontSize: "13px", margin: 0, fontFamily: "'Share Tech Mono', monospace" }}>
                  As Iron Man (root user), add Avengers to your team using Linux commands
                </p>
              </div>

              <div
                style={{
                  background: "#010408",
                  border: "1px solid rgba(239,68,68,0.4)",
                  borderRadius: "16px",
                  overflow: "hidden",
                  boxShadow: "0 0 40px rgba(239,68,68,0.15)",
                }}
              >
                {/* Terminal title bar */}
                <div style={{ background: "rgba(239,68,68,0.1)", padding: "12px 16px", display: "flex", alignItems: "center", gap: "8px", borderBottom: "1px solid rgba(239,68,68,0.2)" }}>
                  <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#ef4444" }} />
                  <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#f59e0b" }} />
                  <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#10b981" }} />
                  <span style={{ marginLeft: "12px", fontFamily: "'Share Tech Mono', monospace", fontSize: "12px", color: "#64748b" }}>
                    bash — stark-terminal — 120×35
                  </span>
                </div>

                {/* Output */}
                <div style={{ padding: "20px", height: "420px", overflowY: "auto", fontFamily: "'Share Tech Mono', monospace", fontSize: "13px", lineHeight: "1.7" }} onClick={() => inputRef.current?.focus()}>
                  {terminalHistory.map((line, i) => (
                    <div key={i} className="terminal-line" style={{
                      color:
                        line.type === "error" ? "#ef4444" :
                        line.type === "success" ? "#10b981" :
                        line.type === "warning" ? "#f59e0b" :
                        line.type === "input" ? "#60a5fa" :
                        line.type === "hint" ? "#8b5cf6" :
                        line.type === "info" ? "#94a3b8" :
                        "#e2e8f0",
                    }}>
                      {line.text}
                    </div>
                  ))}
                  <div ref={terminalEndRef} />
                </div>

                {/* Input */}
                <form onSubmit={handleTerminalSubmit} style={{ borderTop: "1px solid rgba(239,68,68,0.2)", padding: "12px 20px", display: "flex", alignItems: "center", gap: "10px", background: "rgba(239,68,68,0.04)" }}>
                  <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "13px", color: "#ef4444", whiteSpace: "nowrap" }}>
                    iron_man@stark:~#
                  </span>
                  <input
                    ref={inputRef}
                    value={terminalInput}
                    onChange={(e) => setTerminalInput(e.target.value)}
                    style={{
                      flex: 1,
                      background: "transparent",
                      border: "none",
                      outline: "none",
                      color: "#60a5fa",
                      fontFamily: "'Share Tech Mono', monospace",
                      fontSize: "13px",
                      caretColor: "#ef4444",
                    }}
                    placeholder="Type a command..."
                    autoFocus
                  />
                  <span className="cursor-blink" style={{ color: "#ef4444", fontFamily: "'Share Tech Mono', monospace" }}>█</span>
                </form>
              </div>

              {/* Quick command buttons */}
              <div style={{ marginTop: "16px", display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {["whoami", "ls users", "cat /etc/passwd", "help"].map((cmd) => (
                  <button
                    key={cmd}
                    onClick={() => { setTerminalInput(cmd); inputRef.current?.focus(); }}
                    style={{
                      background: "rgba(96,165,250,0.1)",
                      border: "1px solid rgba(96,165,250,0.3)",
                      color: "#60a5fa",
                      padding: "6px 14px",
                      borderRadius: "6px",
                      fontFamily: "'Share Tech Mono', monospace",
                      fontSize: "12px",
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                  >
                    {cmd}
                  </button>
                ))}
                <button
                  onClick={() => { setTerminalInput("battle"); inputRef.current?.focus(); }}
                  style={{
                    background: "rgba(239,68,68,0.15)",
                    border: "1px solid rgba(239,68,68,0.4)",
                    color: "#ef4444",
                    padding: "6px 14px",
                    borderRadius: "6px",
                    fontFamily: "'Share Tech Mono', monospace",
                    fontSize: "12px",
                    cursor: "pointer",
                    fontWeight: 700,
                  }}
                >
                  ⚔️ battle
                </button>
              </div>
            </div>

            {/* Right panel */}
            <div>
              {/* Iron Man Card */}
              <div style={{
                background: "linear-gradient(135deg, rgba(239,68,68,0.12), rgba(245,158,11,0.08))",
                border: "1px solid rgba(239,68,68,0.3)",
                borderRadius: "16px",
                padding: "24px",
                marginBottom: "16px",
                textAlign: "center",
              }}>
                <div className="float-anim" style={{ fontSize: "64px", marginBottom: "12px" }}>🦾</div>
                <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "18px", color: "#ef4444", fontWeight: 900 }}>IRON MAN</div>
                <div style={{ fontSize: "12px", color: "#94a3b8", fontFamily: "'Share Tech Mono', monospace", marginBottom: "12px" }}>uid=0 · gid=0 · ROOT USER</div>
                <div className="arc-reactor" style={{ width: "40px", height: "40px", margin: "0 auto 12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: "16px", height: "16px", borderRadius: "50%", background: "#60a5fa" }} />
                </div>
                <div style={{ fontSize: "13px", color: "#64748b" }}>
                  Full system access • Can add/remove all users • Cannot be restricted
                </div>
              </div>

              {/* Team Roster */}
              <div style={{ background: "rgba(10,15,30,0.9)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "16px", padding: "20px" }}>
                <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "12px", color: "#f59e0b", letterSpacing: "2px", marginBottom: "16px" }}>
                  👥 AVENGERS ROSTER ({addedUsers.length}/5)
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {/* Iron Man always shown */}
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 14px", background: "rgba(239,68,68,0.1)", borderRadius: "10px", border: "1px solid rgba(239,68,68,0.3)" }}>
                    <span style={{ fontSize: "22px" }}>🦾</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "13px", fontWeight: 600, color: "#ef4444" }}>Iron Man</div>
                      <div style={{ fontSize: "10px", color: "#64748b", fontFamily: "'Share Tech Mono', monospace" }}>root · uid=0</div>
                    </div>
                    <span style={{ fontSize: "10px", background: "rgba(239,68,68,0.2)", color: "#ef4444", padding: "2px 8px", borderRadius: "4px", fontFamily: "'Share Tech Mono', monospace" }}>ROOT</span>
                  </div>
                  {addedUsers.map((u, i) => (
                    <div key={i} className="animate-fade" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 14px", background: "rgba(255,255,255,0.04)", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.08)" }}>
                      <span style={{ fontSize: "22px" }}>{u.emoji}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: "13px", fontWeight: 600, color: "#e2e8f0" }}>{u.name}</div>
                        <div style={{ fontSize: "10px", color: "#64748b", fontFamily: "'Share Tech Mono', monospace" }}>{u.privilege} · uid={1000 + i}</div>
                      </div>
                      <span style={{ fontSize: "10px", background: "rgba(16,185,129,0.15)", color: "#10b981", padding: "2px 8px", borderRadius: "4px", fontFamily: "'Share Tech Mono', monospace" }}>ACTIVE</span>
                    </div>
                  ))}
                  {Array.from({ length: Math.max(0, 5 - addedUsers.length) }).map((_, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 14px", background: "rgba(255,255,255,0.01)", borderRadius: "10px", border: "1px dashed rgba(255,255,255,0.06)" }}>
                      <span style={{ fontSize: "22px", opacity: 0.2 }}>👤</span>
                      <div style={{ fontSize: "12px", color: "#374151", fontFamily: "'Share Tech Mono', monospace" }}>[ empty slot ]</div>
                    </div>
                  ))}
                </div>
                {addedUsers.length >= 2 && (
                  <button
                    onClick={() => { setBattleStarted(true); startBattle(); setActiveTab("game"); }}
                    style={{
                      marginTop: "16px",
                      width: "100%",
                      background: "linear-gradient(135deg, #ef4444, #dc2626)",
                      border: "none",
                      color: "#fff",
                      padding: "12px",
                      borderRadius: "10px",
                      fontFamily: "'Orbitron', monospace",
                      fontSize: "12px",
                      cursor: "pointer",
                      fontWeight: 700,
                      letterSpacing: "2px",
                      boxShadow: "0 4px 20px rgba(239,68,68,0.4)",
                    }}
                  >
                    ⚔️ BATTLE THANOS
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ===================== GAME/BATTLE TAB ===================== */}
        {activeTab === "game" && (
          <div>
            <div style={{ textAlign: "center", marginBottom: "32px" }}>
              <h2 style={{ fontFamily: "'Orbitron', monospace", fontSize: "32px", fontWeight: 900, margin: "0 0 8px" }}>
                <span className="gradient-title">INFINITY WAR: USER MANAGEMENT BATTLE</span>
              </h2>
              <p style={{ color: "#64748b", fontSize: "14px", fontFamily: "'Share Tech Mono', monospace" }}>
                Each Avenger's cybersecurity role defends against Thanos's cyber attacks
              </p>
            </div>

            {!battleStarted ? (
              <div style={{ textAlign: "center", padding: "60px 20px" }}>
                <div style={{ fontSize: "80px", marginBottom: "20px" }} className="float-anim">💜</div>
                <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "24px", color: "#7c3aed", marginBottom: "16px" }}>
                  THANOS IS COMING...
                </div>
                <div style={{ fontSize: "15px", color: "#94a3b8", marginBottom: "32px" }}>
                  Add Avengers in the Terminal tab, then launch the battle!
                </div>
                <button
                  onClick={() => setActiveTab("terminal")}
                  style={{
                    background: "linear-gradient(135deg, #ef4444, #dc2626)",
                    border: "none",
                    color: "#fff",
                    padding: "14px 36px",
                    borderRadius: "12px",
                    fontFamily: "'Orbitron', monospace",
                    fontSize: "14px",
                    cursor: "pointer",
                    fontWeight: 700,
                    boxShadow: "0 4px 24px rgba(239,68,68,0.5)",
                  }}
                >
                  GO TO TERMINAL →
                </button>
              </div>
            ) : (
              <div>
                {/* Battle Arena */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: "24px", alignItems: "start", marginBottom: "32px" }}>
                  {/* Heroes */}
                  <div>
                    <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "13px", color: "#ef4444", letterSpacing: "2px", marginBottom: "16px", textAlign: "center" }}>
                      ⚡ AVENGERS TEAM
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                      {[
                        { name: "Iron Man", emoji: "🦾", role: "root user", power: "Full System Control", color: "#ef4444" },
                        ...addedUsers.map((u) => ({ name: u.name, emoji: u.emoji, role: u.role, power: u.power, color: u.color })),
                      ].map((hero, i) => (
                        <div
                          key={i}
                          className="card-hover"
                          style={{
                            background: `linear-gradient(135deg, rgba(10,15,30,0.95), ${hero.color}18)`,
                            border: `1px solid ${hero.color}40`,
                            borderRadius: "12px",
                            padding: "14px 18px",
                            display: "flex",
                            alignItems: "center",
                            gap: "14px",
                            animation: `slideIn 0.5s ease ${i * 0.1}s forwards`,
                            opacity: 0,
                            animationFillMode: "forwards",
                          }}
                        >
                          <div style={{ fontSize: "32px" }}>{hero.emoji}</div>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "13px", color: "#fff", fontWeight: 700 }}>{hero.name}</div>
                            <div style={{ fontSize: "11px", color: hero.color, fontFamily: "'Share Tech Mono', monospace" }}>{hero.role}</div>
                            <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px" }}>{hero.power}</div>
                          </div>
                          <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: `${hero.color}20`, border: `2px solid ${hero.color}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <div style={{ width: "16px", height: "4px", background: hero.color, borderRadius: "2px" }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* VS */}
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "10px" }}>
                    <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "28px", color: "#f59e0b", fontWeight: 900, textShadow: "0 0 20px rgba(245,158,11,0.5)" }}>VS</div>
                    <div style={{ width: "2px", height: "200px", background: "linear-gradient(to bottom, #ef4444, #7c3aed)" }} />
                  </div>

                  {/* Thanos */}
                  <div>
                    <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "13px", color: "#7c3aed", letterSpacing: "2px", marginBottom: "16px", textAlign: "center" }}>
                      💜 BLACK ORDER
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                      {THANOS_MEMBERS.map((enemy, i) => (
                        <div
                          key={i}
                          style={{
                            background: `linear-gradient(135deg, rgba(10,15,30,0.95), ${enemy.color}18)`,
                            border: `1px solid ${enemy.color}50`,
                            borderRadius: "12px",
                            padding: "14px 18px",
                            display: "flex",
                            alignItems: "center",
                            gap: "14px",
                            animation: `slideIn 0.5s ease ${i * 0.1}s forwards`,
                            opacity: 0,
                            animationFillMode: "forwards",
                          }}
                        >
                          <div style={{ fontSize: "32px" }}>{enemy.emoji}</div>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "13px", color: "#fff", fontWeight: 700 }}>{enemy.name}</div>
                            <div style={{ fontSize: "11px", color: "#7c3aed", fontFamily: "'Share Tech Mono', monospace" }}>{enemy.power}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Battle Log */}
                {battleLog.length > 0 && (
                  <div style={{ background: "rgba(5,10,18,0.95)", border: "1px solid rgba(245,158,11,0.2)", borderRadius: "16px", padding: "28px", marginBottom: "24px" }}>
                    <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "14px", color: "#f59e0b", letterSpacing: "2px", marginBottom: "20px", textAlign: "center" }}>
                      ⚔️ BATTLE RESULTS
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                      {battleLog.map((log, i) => (
                        <div
                          key={i}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "16px",
                            padding: "16px 20px",
                            background: log.win ? "rgba(16,185,129,0.08)" : "rgba(239,68,68,0.08)",
                            border: `1px solid ${log.win ? "rgba(16,185,129,0.3)" : "rgba(239,68,68,0.3)"}`,
                            borderRadius: "10px",
                            animation: `slideIn 0.5s ease ${i * 0.15}s forwards`,
                            opacity: 0,
                            animationFillMode: "forwards",
                          }}
                        >
                          <span style={{ fontSize: "20px" }}>{log.win ? "✅" : "❌"}</span>
                          <div style={{ flex: 1 }}>
                            <span style={{ color: "#ef4444", fontWeight: 700 }}>{log.hero}</span>
                            <span style={{ color: "#64748b", margin: "0 10px" }}>vs</span>
                            <span style={{ color: "#7c3aed", fontWeight: 700 }}>{log.enemy}</span>
                          </div>
                          <div style={{ fontSize: "12px", color: "#64748b", fontFamily: "'Share Tech Mono', monospace" }}>{log.power}</div>
                          <div style={{
                            fontFamily: "'Orbitron', monospace",
                            fontSize: "11px",
                            color: log.win ? "#10b981" : "#ef4444",
                            background: log.win ? "rgba(16,185,129,0.15)" : "rgba(239,68,68,0.15)",
                            padding: "4px 12px",
                            borderRadius: "6px",
                            fontWeight: 700,
                          }}>
                            {log.win ? "DEFENDED" : "BREACHED"}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Final verdict */}
                    <div style={{
                      marginTop: "24px",
                      textAlign: "center",
                      padding: "24px",
                      background: battleLog.filter(l => l.win).length > battleLog.length / 2
                        ? "rgba(16,185,129,0.08)"
                        : "rgba(239,68,68,0.08)",
                      borderRadius: "12px",
                      border: `1px solid ${battleLog.filter(l => l.win).length > battleLog.length / 2 ? "rgba(16,185,129,0.3)" : "rgba(239,68,68,0.3)"}`,
                    }}>
                      <div style={{ fontSize: "48px", marginBottom: "12px" }}>
                        {battleLog.filter(l => l.win).length > battleLog.length / 2 ? "🏆" : "💀"}
                      </div>
                      <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "20px", fontWeight: 900, color: battleLog.filter(l => l.win).length > battleLog.length / 2 ? "#10b981" : "#ef4444" }}>
                        {battleLog.filter(l => l.win).length > battleLog.length / 2
                          ? "AVENGERS TRIUMPH!"
                          : "THANOS WINS... FOR NOW"}
                      </div>
                      <div style={{ color: "#94a3b8", fontSize: "14px", marginTop: "8px" }}>
                        {battleLog.filter(l => l.win).length}/{battleLog.length} attacks defended •{" "}
                        {battleLog.filter(l => l.win).length > battleLog.length / 2
                          ? "Proper user management saved the universe!"
                          : "Add more users with specific roles to strengthen defenses!"}
                      </div>
                      <button
                        onClick={() => { setBattleLog([]); startBattle(); }}
                        style={{
                          marginTop: "16px",
                          background: "linear-gradient(135deg, #ef4444, #dc2626)",
                          border: "none",
                          color: "#fff",
                          padding: "10px 28px",
                          borderRadius: "8px",
                          fontFamily: "'Orbitron', monospace",
                          fontSize: "12px",
                          cursor: "pointer",
                          fontWeight: 700,
                        }}
                      >
                        ⚔️ BATTLE AGAIN
                      </button>
                    </div>
                  </div>
                )}

                {/* Cyber lesson connection */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "14px" }}>
                  {[
                    { title: "Root User = Iron Man", desc: "Full system control, must be used responsibly", icon: "🦾", color: "#ef4444" },
                    { title: "sudo = Delegation", desc: "Grant limited elevated access to trusted users only", icon: "🔑", color: "#f59e0b" },
                    { title: "Groups = Teams", desc: "Assign permissions to roles, not individuals", icon: "👥", color: "#3b82f6" },
                    { title: "Least Privilege", desc: "Each Avenger only has the power they need", icon: "🔒", color: "#10b981" },
                  ].map((tip, i) => (
                    <div
                      key={i}
                      style={{
                        background: `linear-gradient(135deg, rgba(10,15,30,0.9), ${tip.color}12)`,
                        border: `1px solid ${tip.color}30`,
                        borderRadius: "12px",
                        padding: "18px",
                        animation: `slideIn 0.5s ease ${i * 0.1}s forwards`,
                        opacity: 0,
                        animationFillMode: "forwards",
                      }}
                    >
                      <div style={{ fontSize: "28px", marginBottom: "8px" }}>{tip.icon}</div>
                      <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "12px", color: tip.color, marginBottom: "6px" }}>{tip.title}</div>
                      <div style={{ fontSize: "12px", color: "#94a3b8" }}>{tip.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ===================== QUIZ TAB ===================== */}
        {activeTab === "quiz" && (
          <div style={{ maxWidth: "820px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "36px" }}>
              <h2 style={{ fontFamily: "'Orbitron', monospace", fontSize: "26px", fontWeight: 900, margin: "0 0 8px" }}>
                <span className="gradient-title">CYBERSECURITY QUIZ</span>
              </h2>
              <p style={{ color: "#64748b", fontSize: "13px", fontFamily: "'Share Tech Mono', monospace" }}>
                Test your user management knowledge — prove you're worthy of the Arc Reactor
              </p>
            </div>

            {!quizComplete ? (
              <div>
                {/* Progress */}
                <div style={{ background: "rgba(10,15,30,0.9)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", padding: "16px 20px", marginBottom: "24px", display: "flex", alignItems: "center", gap: "16px" }}>
                  <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "13px", color: "#ef4444" }}>
                    Q{quizIndex + 1}/{QUESTIONS.length}
                  </div>
                  <div style={{ flex: 1, background: "rgba(239,68,68,0.1)", borderRadius: "6px", height: "8px", overflow: "hidden" }}>
                    <div className="progress-bar-fill" style={{ height: "100%", background: "linear-gradient(90deg, #ef4444, #f59e0b)", width: `${((quizIndex) / QUESTIONS.length) * 100}%`, borderRadius: "6px" }} />
                  </div>
                  <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "12px", color: "#10b981" }}>
                    {quizAnswers.filter(a => a.correct).length} correct
                  </div>
                </div>

                <div key={quizIndex} className="animate-slide" style={{ background: "rgba(10,15,30,0.9)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: "20px", padding: "36px", marginBottom: "20px" }}>
                  <div style={{ display: "flex", gap: "16px", marginBottom: "28px", alignItems: "flex-start" }}>
                    <div style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)", width: "44px", height: "44px", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Orbitron', monospace", fontSize: "16px", color: "#ef4444", fontWeight: 900, flexShrink: 0 }}>
                      {quizIndex + 1}
                    </div>
                    <div style={{ fontSize: "18px", fontWeight: 600, color: "#e2e8f0", lineHeight: "1.5" }}>
                      {QUESTIONS[quizIndex].q}
                    </div>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {QUESTIONS[quizIndex].options.map((opt, i) => {
                      const isSelected = selectedAnswer === i;
                      const isCorrect = QUESTIONS[quizIndex].answer === i;
                      const showResult = selectedAnswer !== null;
                      return (
                        <div
                          key={i}
                          className={`quiz-option ${showResult ? "disabled" : ""}`}
                          onClick={() => handleAnswer(i)}
                          style={{
                            padding: "16px 20px",
                            borderRadius: "12px",
                            border: showResult
                              ? isCorrect
                                ? "1px solid rgba(16,185,129,0.7)"
                                : isSelected
                                ? "1px solid rgba(239,68,68,0.7)"
                                : "1px solid rgba(255,255,255,0.06)"
                              : "1px solid rgba(255,255,255,0.08)",
                            background: showResult
                              ? isCorrect
                                ? "rgba(16,185,129,0.12)"
                                : isSelected
                                ? "rgba(239,68,68,0.12)"
                                : "rgba(255,255,255,0.02)"
                              : "rgba(255,255,255,0.04)",
                            display: "flex",
                            alignItems: "center",
                            gap: "14px",
                            cursor: showResult ? "default" : "pointer",
                          }}
                        >
                          <div style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "8px",
                            background: showResult
                              ? isCorrect ? "rgba(16,185,129,0.2)" : isSelected ? "rgba(239,68,68,0.2)" : "rgba(255,255,255,0.05)"
                              : "rgba(255,255,255,0.06)",
                            border: showResult
                              ? isCorrect ? "1px solid #10b981" : isSelected ? "1px solid #ef4444" : "1px solid rgba(255,255,255,0.1)"
                              : "1px solid rgba(255,255,255,0.1)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: "'Orbitron', monospace",
                            fontSize: "12px",
                            color: showResult ? (isCorrect ? "#10b981" : isSelected ? "#ef4444" : "#64748b") : "#94a3b8",
                            flexShrink: 0,
                          }}>
                            {showResult ? (isCorrect ? "✓" : isSelected ? "✗" : String.fromCharCode(65 + i)) : String.fromCharCode(65 + i)}
                          </div>
                          <span style={{ fontSize: "14px", color: showResult ? (isCorrect ? "#10b981" : isSelected ? "#ef4444" : "#64748b") : "#e2e8f0" }}>
                            {opt}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {showExplanation && (
                    <div className="animate-fade" style={{ marginTop: "20px", padding: "16px 20px", background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.3)", borderRadius: "12px", display: "flex", gap: "12px" }}>
                      <span style={{ fontSize: "20px", flexShrink: 0 }}>💡</span>
                      <div>
                        <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "11px", color: "#f59e0b", marginBottom: "6px", letterSpacing: "1px" }}>EXPLANATION</div>
                        <div style={{ fontSize: "13px", color: "#cbd5e1", lineHeight: "1.6" }}>{QUESTIONS[quizIndex].explanation}</div>
                      </div>
                    </div>
                  )}
                </div>

                {selectedAnswer !== null && (
                  <div className="animate-fade" style={{ textAlign: "center" }}>
                    <button
                      onClick={nextQuestion}
                      style={{
                        background: "linear-gradient(135deg, #ef4444, #dc2626)",
                        border: "none",
                        color: "#fff",
                        padding: "14px 40px",
                        borderRadius: "12px",
                        fontFamily: "'Orbitron', monospace",
                        fontSize: "13px",
                        cursor: "pointer",
                        fontWeight: 700,
                        boxShadow: "0 4px 20px rgba(239,68,68,0.4)",
                        letterSpacing: "1px",
                      }}
                    >
                      {quizIndex + 1 >= QUESTIONS.length ? "VIEW RESULTS →" : "NEXT QUESTION →"}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="animate-slide" style={{ textAlign: "center" }}>
                <div style={{
                  background: "rgba(10,15,30,0.9)",
                  border: "1px solid rgba(239,68,68,0.3)",
                  borderRadius: "24px",
                  padding: "48px",
                  marginBottom: "24px",
                }}>
                  <div style={{ fontSize: "72px", marginBottom: "20px" }}>
                    {score >= 7 ? "🏆" : score >= 5 ? "🦾" : "📚"}
                  </div>
                  <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "36px", fontWeight: 900, marginBottom: "8px" }}>
                    <span className="gradient-title">{score}/{QUESTIONS.length}</span>
                  </div>
                  <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "18px", color: score >= 7 ? "#10b981" : score >= 5 ? "#f59e0b" : "#ef4444", marginBottom: "16px" }}>
                    {score >= 7 ? "STARK-LEVEL GENIUS" : score >= 5 ? "AVENGER QUALIFIED" : "NEEDS MORE TRAINING"}
                  </div>
                  <div style={{ fontSize: "15px", color: "#94a3b8", marginBottom: "32px", lineHeight: "1.7" }}>
                    {score >= 7
                      ? "Exceptional! You understand user management like Tony Stark understands the Iron Man suit. You're ready to defend the universe!"
                      : score >= 5
                      ? "Good work, Avenger! You've got the basics down. Review a few more lessons to sharpen your defenses."
                      : "Keep studying! Every great Avenger started as a trainee. Review the lessons and try again."}
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", marginBottom: "32px" }}>
                    {[
                      { label: "Score", value: `${score}/${QUESTIONS.length}`, color: "#ef4444" },
                      { label: "Accuracy", value: `${Math.round((score / QUESTIONS.length) * 100)}%`, color: "#f59e0b" },
                      { label: "Correct", value: score, color: "#10b981" },
                      { label: "Wrong", value: QUESTIONS.length - score, color: "#7c3aed" },
                    ].map((stat, i) => (
                      <div key={i} style={{ background: `${stat.color}10`, border: `1px solid ${stat.color}30`, borderRadius: "12px", padding: "16px" }}>
                        <div style={{ fontSize: "24px", fontFamily: "'Orbitron', monospace", fontWeight: 900, color: stat.color }}>{stat.value}</div>
                        <div style={{ fontSize: "11px", color: "#64748b", marginTop: "4px", letterSpacing: "1px" }}>{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
                    <button
                      onClick={restartQuiz}
                      style={{
                        background: "linear-gradient(135deg, #ef4444, #dc2626)",
                        border: "none",
                        color: "#fff",
                        padding: "12px 32px",
                        borderRadius: "10px",
                        fontFamily: "'Orbitron', monospace",
                        fontSize: "12px",
                        cursor: "pointer",
                        fontWeight: 700,
                        boxShadow: "0 4px 20px rgba(239,68,68,0.4)",
                      }}
                    >
                      🔄 RETRY QUIZ
                    </button>
                    <button
                      onClick={() => setActiveTab("lesson")}
                      style={{
                        background: "rgba(245,158,11,0.15)",
                        border: "1px solid rgba(245,158,11,0.4)",
                        color: "#f59e0b",
                        padding: "12px 32px",
                        borderRadius: "10px",
                        fontFamily: "'Orbitron', monospace",
                        fontSize: "12px",
                        cursor: "pointer",
                        fontWeight: 700,
                      }}
                    >
                      📚 REVIEW LESSONS
                    </button>
                  </div>
                </div>

                {/* Answer review */}
                <div style={{ background: "rgba(10,15,30,0.9)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "16px", padding: "24px", textAlign: "left" }}>
                  <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "12px", color: "#94a3b8", letterSpacing: "2px", marginBottom: "16px" }}>ANSWER REVIEW</div>
                  {quizAnswers.map((a, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 14px", borderRadius: "8px", marginBottom: "6px", background: a.correct ? "rgba(16,185,129,0.06)" : "rgba(239,68,68,0.06)", border: `1px solid ${a.correct ? "rgba(16,185,129,0.2)" : "rgba(239,68,68,0.2)"}` }}>
                      <span style={{ fontSize: "16px" }}>{a.correct ? "✅" : "❌"}</span>
                      <div style={{ flex: 1, fontSize: "13px", color: "#94a3b8" }}>
                        Q{i + 1}: {QUESTIONS[i].q.slice(0, 50)}...
                      </div>
                      <span style={{ fontSize: "11px", fontFamily: "'Share Tech Mono', monospace", color: a.correct ? "#10b981" : "#ef4444" }}>
                        {a.correct ? "CORRECT" : `Got: ${QUESTIONS[i].options[a.selected].slice(0, 20)}`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid rgba(239,68,68,0.15)", padding: "20px", textAlign: "center", color: "#374151", fontFamily: "'Share Tech Mono', monospace", fontSize: "11px", letterSpacing: "2px", position: "relative", zIndex: 1 }}>
        STARK CYBER ACADEMY • INFINITY PROTOCOL • USER MANAGEMENT TRAINING SYSTEM
      </footer>
    </div>
  );
}