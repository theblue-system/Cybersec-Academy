import { useState, useEffect } from "react";
import { Shield, Sword, Lock } from "lucide-react";
import { SlideDeck } from "./components/SlideDeck";
import { AttackDefenseLab } from "./components/AttackDefenseLab-fixed";
import { PasswordCracker } from "./components/PasswordCracker";
import { AvengersUserManagement } from "./components/AvengersUserManagement";
import { SLIDES } from "./data/slides";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [activeLesson, setActiveLesson] = useState("attackDefend");
  const [activeAssessment, setActiveAssessment] = useState("attackDefend");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nav = [
    { id: "home", label: "Home" },
    { id: "learn", label: "Learn" },
{ id: "lab", label: "Labs" },
  ];

  const lessons = [
    { id: "attackDefend", label: "Attack & Defense", icon: "⚔️" },
    { id: "users", label: "User Management", icon: "👤" },
    { id: "passwords", label: "Passwords & Hashing", icon: "🔐" },
  ];

  const assessments = [
    { id: "attackDefend", label: "Attack & Defense Lab", icon: "⚔️" },
    { id: "users", label: "User Management Lab", icon: "👤" },
    { id: "passwords", label: "Password Cracking Lab", icon: "🔐" },
  ];

  return (
    <div className="min-h-screen bg-[#0d0f1a] text-white">
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-48 -left-48 w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-3xl animate-[bgOrb_12s_ease-in-out_infinite]" />
        <div className="absolute -bottom-24 -right-24 w-[500px] h-[500px] rounded-full bg-blue-500/8 blur-3xl animate-[bgOrb_15s_ease-in-out_infinite_reverse]" />
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_59px,rgba(255,255,255,0.02)_60px),repeating-linear-gradient(90deg,transparent,transparent_59px,rgba(255,255,255,0.02)_60px)] bg-[length:60px_60px]" />
      </div>

      <nav
        className={`fixed top-0 left-0 right-0 z-50 py-4 transition-all duration-400 ${
          scrolled
            ? 'border-b border-white/10 backdrop-blur-xl bg-[#0d0f1a]/85'
            : 'border-b border-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-7 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 to-blue-500 flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold">
              <span className="text-blue-400">Cyber</span>
              <span className="text-white/90">Sec</span>
              <span className="text-white/40 font-normal"> Academy</span>
            </span>
          </div>
          <div className="flex gap-1">
            {nav.map((n) => (
              <button
                key={n.id}
                onClick={() => setActiveSection(n.id)}
                className={`${
                  activeSection === n.id
                    ? 'bg-blue-600/20 text-blue-400 font-semibold'
                    : 'bg-transparent text-white/55 hover:text-white'
                } px-5 py-2 rounded-lg text-sm transition-all`}
              >
                {n.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <div className="relative z-10 pt-20">
        {activeSection === "home" && (
          <div className="max-w-6xl mx-auto px-7 py-16">
            <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[calc(100vh-200px)]">
              <div className="animate-[fadeUp_0.7s_ease_forwards]">
                <div className="inline-flex items-center gap-2 bg-blue-600/15 border border-blue-600/30 rounded-full px-4 py-2 mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,1)]" />
                  <span className="text-sm text-white/60">Interactive Cybersecurity Learning</span>
                </div>
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6 tracking-tight">
                  Learn to <span className="text-red-500">Attack</span>
                  <br />& <span className="text-green-500">Defend</span> Systems
                </h1>
                <p className="text-white/60 leading-relaxed text-lg mb-8">
                  Master cybersecurity through interactive simulations. Learn offensive and
                  defensive techniques with hands-on terminal exercises and animated
                  demonstrations.
                </p>
                <div className="flex gap-3 flex-wrap">
                  <button
                    onClick={() => setActiveSection("learn")}
                    className="bg-gradient-to-r from-blue-600 to-blue-500 px-7 py-3.5 rounded-xl text-white font-bold shadow-[0_8px_24px_rgba(37,99,235,0.4)] hover:shadow-[0_8px_32px_rgba(37,99,235,0.6)] transition-all"
                  >
                    Start Learning →
                  </button>
                  <button
onClick={() => setActiveSection("lab")}
                    className="bg-white/10 border border-white/20 px-7 py-3.5 rounded-xl text-white font-semibold hover:bg-white/15 transition-all"
                  >
                    Try Simulations
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: <Sword className="w-8 h-8" />, label: "Attack Techniques", count: "12+", color: "text-red-500" },
                  { icon: <Shield className="w-8 h-8" />, label: "Defense Strategies", count: "8+", color: "text-blue-500" },
                  { icon: <Lock className="w-8 h-8" />, label: "Hash Algorithms", count: "6+", color: "text-emerald-500" },
                  { icon: "🎯", label: "Interactive Labs", count: "3", color: "text-yellow-500" },
                ].map((s, i) => (
                  <div
                    key={i}
                    className="bg-white/5 border border-white/10 rounded-2xl p-6 animate-[fadeUp_0.7s_ease_forwards]"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    <div className={`text-4xl mb-3 ${s.color}`}>
                      {typeof s.icon === 'string' ? s.icon : s.icon}
                    </div>
                    <div className={`text-3xl font-bold ${s.color} mb-1`}>{s.count}</div>
                    <div className="text-sm text-white/50">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-16 grid md:grid-cols-3 gap-4">
              {[
                {
                  icon: "⚔️",
                  title: "Attack & Defense",
                  desc: "Understand both sides of cybersecurity through animated simulations and real examples.",
                  color: "red",
                  lesson: "attackDefend",
                },
                {
                  icon: "👤",
                  title: "User Management",
                  desc: "Learn how user accounts, privileges, and access controls work in Linux systems.",
                  color: "blue",
                  lesson: "users",
                },
                {
                  icon: "🔐",
                  title: "Password Security",
                  desc: "Explore hashing algorithms, salting, and see live password cracking demos.",
                  color: "emerald",
                  lesson: "passwords",
                },
              ].map((f, i) => (
                <div
                  key={i}
                  onClick={() => {
                    setActiveSection("learn");
                    setActiveLesson(f.lesson);
                  }}
                  className="bg-white/5 border border-white/10 rounded-2xl p-6 cursor-pointer transition-all hover:bg-white/10 hover:-translate-y-1 group"
                >
                  <div className="text-4xl mb-3">{f.icon}</div>
                  <h3
                    className={`font-bold text-lg mb-2 text-${f.color}-500`}
                  >
                    {f.title}
                  </h3>
                  <p className="text-sm text-white/50 leading-relaxed mb-4">{f.desc}</p>
                  <div className={`text-sm text-${f.color}-500 font-semibold`}>
                    Explore →
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSection === "learn" && (
          <div className="max-w-6xl mx-auto px-7 py-10">
            <div className="grid lg:grid-cols-[220px_1fr] gap-7">
              <div>
                <div className="bg-white/5 rounded-2xl border border-white/10 p-4 sticky top-24">
                  <div className="text-xs font-semibold text-white/30 uppercase tracking-wider mb-3 px-2">
                    Modules
                  </div>
                  {lessons.map((l) => (
                    <button
                      key={l.id}
                      onClick={() => setActiveLesson(l.id)}
                      className={`w-full ${
                        activeLesson === l.id
                          ? 'bg-blue-600/20 border-blue-600/30 text-blue-400 font-semibold'
                          : 'bg-transparent border-transparent text-white/60 hover:text-white'
                      } border rounded-xl px-3 py-2.5 text-left text-sm mb-1 flex items-center gap-2 transition-all`}
                    >
                      <span>{l.icon}</span> {l.label}
                    </button>
                  ))}
                  <div className="mt-5 px-2">
                    <button
onClick={() => setActiveSection("lab")}
                      className="w-full bg-gradient-to-r from-blue-600/30 to-blue-500/30 border border-blue-600/40 rounded-xl px-3 py-2.5 text-blue-400 text-sm font-semibold hover:from-blue-600/40 hover:to-blue-500/40 transition-all"
                    >
                      → Go to Assessment
                    </button>
                  </div>
                </div>
              </div>

              <div>
                {activeLesson === "attackDefend" && (
                  <SlideDeck slides={SLIDES.attackDefend} title="⚔️ Attack & Defense Techniques" />
                )}
{activeLesson === "users" && (
                  <SlideDeck slides={SLIDES.users} title="👤 User Management & Access Control" />
                )}
                {activeLesson === "passwords" && (
                  <div>
                    <SlideDeck slides={SLIDES.passwords} title="🔐 Password Hashing & Security" />
                    <PasswordCracker />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeSection === "lab" && (
          <div className="max-w-6xl mx-auto px-7 py-10">
            <div className="grid lg:grid-cols-[220px_1fr] gap-7">
              <div>
                <div className="bg-white/5 rounded-2xl border border-white/10 p-4 sticky top-24">
                  <div className="text-xs font-semibold text-white/30 uppercase tracking-wider mb-3 px-2">
                    Labs
                  </div>
                  {assessments.map((l) => (
                    <button
                      key={l.id}
                      onClick={() => setActiveAssessment(l.id)}
                      className={`w-full ${
                        activeAssessment === l.id
                          ? 'bg-blue-600/20 border-blue-600/30 text-blue-400 font-semibold'
                          : 'bg-transparent border-transparent text-white/60 hover:text-white'
                      } border rounded-xl px-3 py-2.5 text-left text-sm mb-1 flex items-center gap-2 transition-all`}
                    >
                      <span>{l.icon}</span> {l.label}
                    </button>
                  ))}
                  <div className="mt-5 px-2">
                    <button
                      onClick={() => setActiveSection("learn")}
                      className="w-full bg-gradient-to-r from-blue-600/30 to-blue-500/30 border border-blue-600/40 rounded-xl px-3 py-2.5 text-blue-400 text-sm font-semibold hover:from-blue-600/40 hover:to-blue-500/40 transition-all"
                    >
                      ← Back to Learn
                    </button>
                  </div>
                </div>
              </div>

              <div>
                {activeAssessment === "attackDefend" && <AttackDefenseLab />}
{activeAssessment === "users" && <AvengersUserManagement />}
                {activeAssessment === "passwords" && <PasswordCracker />}
              </div>
            </div>
          </div>
        )}

        <footer className="border-t border-white/10 mt-20 py-7 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Shield className="w-4 h-4 text-blue-400" />
            <span className="font-bold text-base">
              <span className="text-blue-400">Cyber</span>Sec Academy
            </span>
          </div>
          <p className="text-sm text-white/25">
            Educational platform for cybersecurity learning — For educational purposes only
          </p>
        </footer>
      </div>

      <style>{`
        @keyframes bgOrb {
          0% { transform: translate(0, 0); }
          50% { transform: translate(40px, -30px); }
          100% { transform: translate(0, 0); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
