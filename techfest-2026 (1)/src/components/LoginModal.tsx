import React, { useState, useEffect } from "react";
import { 
  X, 
  Lock, 
  Mail, 
  Cpu, 
  Terminal, 
  ShieldCheck, 
  Zap, 
  Activity, 
  Sparkles,
  RefreshCw
} from "lucide-react";
import { UserSession } from "../types";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: UserSession) => void;
}

export default function LoginModal({ isOpen, onClose, onLoginSuccess }: LoginModalProps) {
  // Custom form credentials
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [passcode, setPasscode] = useState("");
  
  // Terminal activity banner telemetry
  const [telemetry, setTelemetry] = useState<string>("SYSTEM READY // AWAITING SIGN IN KEYCODES");

  // Global unlocking overlay states
  const [unlockPhase, setUnlockPhase] = useState<"form" | "decrypting" | "granted">("form");
  const [decryptProgress, setDecryptProgress] = useState(0);
  const [decryptMsg, setDecryptMsg] = useState("");

  useEffect(() => {
    if (!isOpen) {
      // reset states on close
      setUsername("");
      setEmail("");
      setPasscode("");
      setTelemetry("SYSTEM READY // AWAITING SIGN IN KEYCODES");
      setUnlockPhase("form");
      setDecryptProgress(0);
      setDecryptMsg("");
    }
  }, [isOpen]);

  // Handle standard login
  const handleStandardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !username) {
      setTelemetry("ERROR: CREDENTIAL FIELDS CANNOT BE EMPTY");
      return;
    }
    triggerDecryptionSequence(username || "Guest Operator", email);
  };

  // Decryption step trigger before final grant
  const triggerDecryptionSequence = (usr: string, mail: string) => {
    setUnlockPhase("decrypting");
    setDecryptProgress(0);
    setDecryptMsg("INTIALIZING SECURITY ENVELOPE...");

    const steps = [
      { progress: 20, msg: "ESTABLISHING QUANTUM COUPLING TUNNEL..." },
      { progress: 45, msg: "HARVESTING ENTROPY FROM IIT BOMBAY PHYSICAL CLUSTER..." },
      { progress: 70, msg: "SOLIDIFYING CRYPTO-LEDGER STATE ON ETH LOGS..." },
      { progress: 90, msg: "RETRIEVING LEADERBOARD PRIORITY LEVEL COORDINATES..." },
      { progress: 100, msg: "ACCESS GRANTED // SESSION STABILIZED" }
    ];

    let stepIdx = 0;
    const interval = setInterval(() => {
      stepIdx++;
      if (stepIdx < steps.length) {
        setDecryptProgress(steps[stepIdx].progress);
        setDecryptMsg(steps[stepIdx].msg);
      } else {
        clearInterval(interval);
        setUnlockPhase("granted");
        
        // Construct session payload
        const userPayload: UserSession = {
          username: usr,
          email: mail,
          role: usr.toLowerCase().includes("admin") || usr.toLowerCase().includes("tactician") ? "Squad Leader" : "Junior Developer",
          level: Math.floor(Math.random() * 5) + 3, // Level between 3 and 7
          joinedAt: new Date().toISOString()
        };

        // Persist to state and storage
        localStorage.setItem("techfest_user", JSON.stringify(userPayload));

        // Delay closing to let success sparkle anim be seen
        setTimeout(() => {
          onLoginSuccess(userPayload);
          onClose();
        }, 1600);
      }
    }, 600);
  };

  // Quick helper to fill in simulation account
  const handleQuickBypass = () => {
    setUsername("Cyber Alchemist");
    setEmail("alchemist@iitb.ac.in");
    setPasscode("30TH_ANNIV_COSMOS");
    setTelemetry("STANDARD BYPASS KEYCODES LOADED");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/85 backdrop-blur-md animate-fadeIn">
      {/* Immersive Cyber Frame */}
      <div className="relative w-full max-w-lg rounded-2xl bg-[#09090e] border border-cyan-800/30 shadow-2xl overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.15)] flex flex-col">
        
        {/* Absolute Glowing Lines and Wireframes */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-cyan-400 m-2 pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-purple-500 m-2 pointer-events-none"></div>
        
        {/* Title / Close Bar */}
        <div className="p-4.5 border-b border-gray-900 bg-gray-950/80 flex items-center justify-between shrink-0 relative z-10">
          <div className="flex items-center gap-2">
            <Cpu className="h-5 w-5 text-cyan-400 animate-pulse" />
            <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase font-black">
              SECURE SIGN IN // COGNITIVE DECRYPTOR
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 px-2 text-gray-500 hover:text-white transition-colors cursor-pointer border border-gray-900 rounded bg-gray-950 hover:bg-gray-900 text-xs font-mono font-bold"
          >
            DISCONNECT [✖]
          </button>
        </div>

        {/* Dynamic Display Screens based on active phase */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 flex flex-col gap-6 relative min-h-[420px] justify-center">          {/* PHASE 1: FORM OR SCAN SELECTION SCREEN */}
          {unlockPhase === "form" && (
            <div className="space-y-6">
              
              <form onSubmit={handleStandardSubmit} className="space-y-4">
                
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest flex items-center justify-between">
                    <span>1. REGISTERED COGNITIVE USERNAME *</span>
                    <button 
                      type="button"
                      onClick={handleQuickBypass}
                      className="text-[9px] text-purple-400 hover:underline normal-case"
                    >
                      [⚡ Load Demo Key]
                    </button>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      placeholder="Bruce Banner"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full bg-gray-950 border border-gray-850 focus:border-cyan-500 rounded-lg p-3 text-xs text-white placeholder-gray-600 outline-none transition-all pl-9"
                    />
                    <Terminal className="absolute left-3 top-3.5 h-4 w-4 text-cyan-500/60" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-purple-400 uppercase tracking-widest block">2. FREQUENCY RETURN EMAIL *</label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      placeholder="banner@avengers.org"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-gray-950 border border-gray-850 focus:border-purple-500 rounded-lg p-3 text-xs text-white placeholder-gray-600 outline-none transition-all pl-9"
                    />
                    <Mail className="absolute left-3 top-3.5 h-4 w-4 text-purple-500/60" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">3. SECURE PHRASE / PASSCODE</label>
                  <div className="relative">
                    <input
                      type="password"
                      placeholder="••••••••••••••••••••"
                      value={passcode}
                      onChange={(e) => setPasscode(e.target.value)}
                      className="w-full bg-gray-950 border border-gray-850 focus:border-cyan-800 rounded-lg p-3 text-xs text-white placeholder-gray-700 outline-none transition-all pl-9"
                    />
                    <Lock className="absolute left-3 top-3.5 h-4 w-4 text-gray-700" />
                  </div>
                </div>

                {/* Telemetry output logs screen */}
                <div className="w-full p-3 rounded-lg bg-gray-950 border border-gray-900 text-left font-mono text-[10.5px] mt-4">
                  <div className="flex items-center gap-1.5 text-gray-500 border-b border-gray-900 pb-1.5 mb-1.5">
                    <Activity className="h-3.5 w-3.5 text-purple-400 animate-pulse" />
                    <span>TELEMETRY STUNNEL STATUS</span>
                  </div>
                  <span className="block uppercase text-cyan-400">
                    &gt; {telemetry}
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-cyan-500 to-purple-600 text-gray-950 font-bold font-mono text-xs uppercase tracking-widest rounded-lg cursor-pointer hover:opacity-95 shadow-md flex items-center justify-center gap-2 mt-6"
                >
                  Transmit Authentication Key
                  <Zap className="h-4 w-4 fill-gray-950" />
                </button>

                <p className="text-[10px] font-mono text-gray-600 text-center uppercase tracking-wide">
                  By submitting credentials, you secure live portal benefits including continuous high score tracks.
                </p>

              </form>

            </div>
          )}

          {/* PHASE 2: DECRYPTING SEQUENCE PROGRESS HOVER */}
          {unlockPhase === "decrypting" && (
            <div className="flex flex-col gap-6 text-center py-6 animate-fadeIn items-center">
              
              <div className="relative h-24 w-24 flex items-center justify-center">
                <RefreshCw className="h-16 w-16 text-cyan-400 animate-spin absolute" style={{ animationDuration: '3s' }} />
                <Activity className="h-6 w-6 text-purple-400 animate-pulse absolute" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block font-bold">
                  DECRYPTION SEQUENCE // PENDING REG
                </span>
                <p className="text-sm font-display text-white font-extrabold tracking-wide uppercase">
                  {decryptMsg}
                </p>
              </div>

              {/* Secure Progress bar meter */}
              <div className="w-full max-w-md bg-gray-950 border border-gray-900 rounded-full h-4 relative overflow-hidden flex items-center pr-2">
                <div 
                  className="bg-gradient-to-r from-cyan-500 via-sky-500 to-purple-600 h-full rounded-full transition-all duration-300"
                  style={{ width: `${decryptProgress}%` }}
                ></div>
                <span className="absolute right-3 font-mono text-[9px] text-gray-500 font-bold">
                  {decryptProgress}% SECURE
                </span>
              </div>

              <div className="text-[10px] font-mono text-gray-600 uppercase max-w-xs leading-relaxed">
                Sync node active. Committing certificate identifiers to Powai central ledger safely.
              </div>

            </div>
          )}

          {/* PHASE 3: ACCESS GRANTED SPARKLING SUCCESS SCREEN */}
          {unlockPhase === "granted" && (
            <div className="flex flex-col gap-6 items-center text-center py-6 animate-fadeIn">
              
              <div className="h-16 w-16 rounded-full bg-emerald-950/20 border border-emerald-500 flex items-center justify-center text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.3)] animate-pulse">
                <ShieldCheck className="h-10 w-10 stroke-[2.5px]" />
              </div>

              <div className="space-y-1">
                <h4 className="text-lg font-black font-display text-white tracking-widest uppercase">
                  IDENTITY RECOGNIZED
                </h4>
                <p className="text-xs font-mono text-emerald-400 uppercase tracking-widest font-bold">
                  PORTAL SECURE CHANNEL: ACTIVE
                </p>
              </div>

              {/* Sparkle decorative telemetry coupon or card */}
              <div className="p-4 rounded-xl bg-gray-950 border border-gray-900 font-mono text-xs text-cyan-400 max-w-sm flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-purple-400 shrink-0 animate-spin" style={{ animationDuration: '5s' }} />
                <span>COGNITIVE KEYCHAIN EXPANDED. SQUAD CARD LEVEL LOCK ESTABLISHED.</span>
              </div>

              <p className="text-[10.5px] font-sans text-gray-550 leading-relaxed max-w-xs">
                Welcome back to Techfest 2026. Handshake confirmed. Your active operator telemetry is now persisted across routes.
              </p>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
