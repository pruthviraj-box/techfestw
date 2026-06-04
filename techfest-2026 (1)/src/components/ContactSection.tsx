import React, { useState } from "react";
import { FAQ_DATA } from "../data";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  CheckCircle2, 
  HelpCircle,
  ChevronDown,
  Compass,
  Sparkles
} from "lucide-react";
import { ContactMessage } from "../types";

export default function ContactSection() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  
  // FAQs collapse toggle state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Form states
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [formSuccess, setFormSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !subject || !message) return;

    const newMessage: ContactMessage = {
      id: "msg-" + Math.floor(Math.random() * 10000),
      name: fullName,
      email,
      subject,
      message,
      timestamp: new Date().toISOString()
    };

    setMessages((prev) => [newMessage, ...prev]);
    setFormSuccess(true);
    
    // Reset fields
    setFullName("");
    setEmail("");
    setSubject("");
    setMessage("");

    setTimeout(() => {
      setFormSuccess(false);
    }, 4500);
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="py-8 relative animate-fadeIn">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Page title */}
        <div className="border-b border-gray-900 pb-6 mb-12 text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl font-black font-display text-white tracking-tight flex items-center justify-center md:justify-start gap-2">
            <Mail className="h-6 w-6 text-purple-400" />
            CONTACT EXECUTIVE BOARD & FAQS
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-sans mt-2">
            Connect directly with coordinator squads at IIT Bombay, submit developer query requests, or review immediate general answers.
          </p>
        </div>

        {/* Contact/Map Grid and coordinator layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 items-start">
          
          {/* Main Form (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="p-1 rounded-2xl bg-gradient-to-tr from-gray-900 to-purple-950/20 border border-gray-900 shadow-xl">
              <div className="bg-gray-950 p-6 sm:p-8 rounded-[14px]">
                
                <h3 className="text-lg font-bold font-display text-white flex items-center gap-2 mb-2">
                  <Send className="h-5 w-5 text-cyan-400" />
                  Sovereign Transmission Terminal
                </h3>
                <p className="text-xs text-gray-450 font-sans mb-6">
                  Submit a persistent notification message to our operational dashboards. We retrieve and answer queries within 24 standard business hours.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Full Human Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Bruce Banner"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="bg-gray-950 border border-gray-800 focus:border-cyan-500 rounded-lg p-2.5 text-xs text-white placeholder-gray-600 outline-none transition-all"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Return Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="banner@avengers.org"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-gray-950 border border-gray-800 focus:border-cyan-500 rounded-lg p-2.5 text-xs text-white placeholder-gray-600 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Inquiry Subject *</label>
                    <input
                      type="text"
                      required
                      placeholder="Heavyweight Battles slot booking inquiry"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="bg-gray-950 border border-gray-800 focus:border-cyan-500 rounded-lg p-2.5 text-xs text-white placeholder-gray-600 outline-none transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Executive Message Contents *</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Describe the technical details of your request of assistance..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="bg-gray-950 border border-gray-800 focus:border-cyan-500 rounded-lg p-2.5 text-xs text-white placeholder-gray-600 outline-none transition-all resize-none"
                    ></textarea>
                  </div>

                  <button
                    id="contact-submit-btn"
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-cyan-500 to-purple-650 text-gray-950 font-bold font-mono text-xs uppercase tracking-widest cursor-pointer rounded-lg hover:opacity-95 transition-all"
                  >
                    Transmit Information Key
                  </button>
                </form>

                {formSuccess && (
                  <div className="p-4 bg-emerald-950/20 border border-emerald-900/40 text-emerald-400 rounded-lg text-xs font-mono text-center flex items-center justify-center gap-2 mt-4 animate-fadeIn">
                    <CheckCircle2 className="h-4.5 w-4.5" />
                    <span>✓ SECURE MESSAGE BROKED ACTIVE! ID logged.</span>
                  </div>
                )}
              </div>
            </div>

            {/* Persistent Sent Dashboard messages */}
            {messages.length > 0 && (
              <div className="p-5 rounded-xl bg-gray-950 border border-gray-900 flex flex-col gap-4">
                <h4 className="text-xs font-mono text-gray-400 uppercase tracking-widest border-b border-gray-900 pb-2">Logged Transmissions during session ({messages.length})</h4>
                <div className="space-y-3.5 max-h-[220px] overflow-y-auto pr-1">
                  {messages.map((m) => (
                    <div key={m.id} className="p-3.5 rounded bg-gray-900 border border-gray-800 text-xs font-mono relative">
                      <span className="text-[10px] text-gray-500 absolute top-3.5 right-4">{new Date(m.timestamp).toLocaleTimeString()}</span>
                      <strong className="text-cyan-400 block">{m.subject}</strong>
                      <span className="text-gray-500 block text-[10px]">From: {m.name} ({m.email})</span>
                      <p className="text-gray-400 mt-2 font-sans text-xs">{m.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Spliced Quick Details & Interactive Coordinates Mock (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Campus details coordinates mockup */}
            <div className="p-6 rounded-2xl bg-gray-950 border border-gray-900 flex flex-col gap-4 relative overflow-hidden">
              <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="flex items-center gap-2 border-b border-gray-900 pb-3">
                <Compass className="h-5 w-5 text-purple-400 animate-spin" style={{ animationDuration: '10s' }} />
                <h3 className="text-sm font-bold font-mono uppercase tracking-widest text-white">IIT Bombay Coordinates</h3>
              </div>

              <div className="font-mono flex flex-col gap-2.5">
                <div className="flex items-center justify-between text-xs border-b border-gray-900/60 pb-2">
                  <span className="text-gray-500">LATITUDE</span>
                  <strong className="text-cyan-400">19.1334° N</strong>
                </div>
                <div className="flex items-center justify-between text-xs border-b border-gray-900/60 pb-2">
                  <span className="text-gray-500">LONGITUDE</span>
                  <strong className="text-cyan-400">72.9133° E</strong>
                </div>
                <div className="flex items-center justify-between text-xs border-b border-gray-900/60 pb-2">
                  <span className="text-gray-500">ALTITUDE</span>
                  <strong className="text-purple-400">45 Meters MSL</strong>
                </div>
                <div className="flex items-center justify-between text-xs pb-1">
                  <span className="text-gray-500">TRAFFIC STATE</span>
                  <strong className="text-emerald-400 uppercase flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                    CLEAR ENTRY
                  </strong>
                </div>
              </div>

              <div className="mt-2 text-xs text-gray-500 leading-relaxed font-sans mt-1">
                You can reach out directly via international trunk dial-ups or check in with our physical campus map nodes at Powai, Mumbai, MH, 400076, India.
              </div>
            </div>



          </div>

        </div>

        {/* COINCIDING FAQ SEGMENT */}
        <div className="max-w-4xl mx-auto border-t border-gray-900 pt-16 mb-8">
          
          <div className="text-center mb-10 flex flex-col items-center gap-2">
            <HelpCircle className="h-7 w-7 text-cyan-400" />
            <h3 className="text-xl font-bold font-display text-white tracking-wide uppercase">General Entry Ordinance & FAQ</h3>
            <p className="text-xs text-gray-550 max-w-sm font-sans mx-auto leading-relaxed">
              Find instant clarification answers regarding gate entrances, payments, team eligibility parameters and pickup.
            </p>
          </div>

          <div className="space-y-4">
            {FAQ_DATA.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div 
                  id={`faq-node-${i}`}
                  key={i} 
                  className="rounded-xl border border-gray-900 bg-gray-950/60 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => toggleFaq(i)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between text-white font-semibold font-display text-xs sm:text-sm tracking-wide gap-4 cursor-pointer hover:bg-gray-900/30"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`h-4.5 w-4.5 text-cyan-455 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-cyan-400" : ""}`} />
                  </button>
                  
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs text-gray-400 font-sans leading-relaxed border-t border-gray-900/60">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Quick Help Sparkler banner */}
          <div className="mt-8 p-4 rounded-xl bg-purple-950/10 border border-purple-900/20 text-center font-mono text-[10.5px] text-purple-400 flex items-center justify-center gap-2">
            <Sparkles className="h-4 w-4 animate-spin shrink-0 text-purple-450" style={{ animationDuration: '6s' }} />
            <span>EXECUTIVE HELPLINE AVAILABLE FOR EMERGENCY ESCALATION DAILY DURING EVENTS</span>
          </div>

        </div>

      </div>
    </div>
  );
}
