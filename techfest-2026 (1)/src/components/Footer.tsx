import React, { useState } from "react";
import { 
  Instagram, 
  Youtube, 
  Linkedin, 
  Facebook, 
  Twitter, 
  MessageCircle, 
  MapPin, 
  Mail, 
  Phone,
  Send,
  Sparkles
} from "lucide-react";

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000); // clear notice
    }
  };

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { name: "Instagram", url: "https://instagram.com/techfest_iitb", icon: Instagram, color: "hover:bg-pink-600 hover:text-white" },
    { name: "YouTube", url: "https://youtube.com/techfestiitbombay", icon: Youtube, color: "hover:bg-red-600 hover:text-white" },
    { name: "LinkedIn", url: "https://linkedin.com/company/techfest", icon: Linkedin, color: "hover:bg-blue-600 hover:text-white" },
    { name: "Facebook", url: "https://facebook.com/techfestiitbombay", icon: Facebook, color: "hover:bg-blue-700 hover:text-white" },
    { name: "WhatsApp", url: "https://wa.me/919876543210", icon: MessageCircle, color: "hover:bg-green-600 hover:text-white" },
    { name: "X (Twitter)", url: "https://x.com/techfest_iitb", icon: Twitter, color: "hover:bg-white hover:text-black" },
  ];

  return (
    <footer className="relative z-10 border-t border-gray-950 bg-gray-950 text-gray-400 mt-12 overflow-hidden">
      
      {/* Decorative cyber line separator Grid effect overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370a_1px,transparent_1px),linear-gradient(to_bottom,#1f29370a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-40"></div>
      
      {/* Top micro border colored glow */}
      <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-cyan-500 to-purple-600 opacity-60"></div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Column 1: Core Branding */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded bg-cyan-500 flex items-center justify-center font-bold text-gray-950 font-display">
                TF
              </div>
              <h2 className="text-xl font-bold font-display tracking-widest text-white">
                TECHFEST <span className="text-cyan-400">2026</span>
              </h2>
            </div>
            
            <p className="text-xs font-medium font-mono leading-relaxed tracking-wide text-cyan-400/80 uppercase">
              Asia's Largest Science and Technology Festival
            </p>
            
            <p className="text-sm text-gray-400 font-sans leading-relaxed">
              Established inside the Indian Institute of Technology (IIT) Bombay, showcasing grand global paradigms of tech discovery, innovation, and computing prowess.
            </p>

            <div className="flex items-center gap-2.5 mt-2">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 rounded-lg border border-gray-900 bg-gray-900/60 text-gray-400 transition-all duration-300 ${item.color}`}
                  title={`Follow Techfest on ${item.name}`}
                >
                  <item.icon className="h-4.5 w-4.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Overview Info */}
          <div>
            <h3 className="text-sm font-bold font-display text-white tracking-wider uppercase mb-5 border-l-2 border-cyan-500 pl-3">
              Portal Services
            </h3>
            <p className="text-sm text-gray-400 font-sans leading-relaxed">
              Our secure interactive terminal remains active daily for delegate authentication, credential matching, and cyber defense coordination. Sign In from the top header to establish your academic presence online.
            </p>
          </div>

          {/* Column 3: Contact & Venue Card */}
          <div>
            <h3 className="text-sm font-bold font-display text-white tracking-wider uppercase mb-5 border-l-2 border-purple-500 pl-3">
              Venue HQ
            </h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  <strong>IIT Bombay Campus</strong><br />
                  Powai, Mumbai, Maharashtra 400076, India
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4.5 w-4.5 text-purple-400 shrink-0" />
                <a href="mailto:support@techfest.org" className="hover:text-white transition-colors">
                  support@techfest.org
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4.5 w-4.5 text-green-400 shrink-0" />
                <span className="font-mono">+91 22 2576 4060</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter Box */}
          <div>
            <h3 className="text-sm font-bold font-display text-white tracking-wider uppercase mb-5 border-l-2 border-cyan-500 pl-3">
              Sovereign Updates
            </h3>
            <p className="text-xs text-gray-400 mb-4 leading-relaxed">
              Subscribe to standard newsletters to find instant release keys, schedules, event results, and free merch coupons.
            </p>
            
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="name@university.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-gray-900 border border-gray-800 focus:border-cyan-500 rounded-lg text-xs font-mono text-white placeholder-gray-500 outline-none transition-all"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 p-2 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-md text-gray-950 transition-all cursor-pointer hover:opacity-90"
                  title="Subscribe Now"
                >
                  <Send className="h-3 w-3" />
                </button>
              </div>
              {subscribed && (
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-green-400 bg-green-950/20 px-2.5 py-1.5 rounded border border-green-900/40 mt-1">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  <span>Pass Registered! Awaiting key credentials.</span>
                </div>
              )}
            </form>
          </div>

        </div>

        {/* Bottom Bar: Legal / Credits */}
        <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p className="font-mono uppercase tracking-wide">
            © 2026 IIT Bombay Techfest. All Rights Reserved. Private Academic Council.
          </p>
          <div className="flex items-center gap-5 text-[11px]">
            <a href="#terms" className="hover:text-white transition-colors">Terms of Entry</a>
            <span className="text-gray-800">•</span>
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Ordinance</a>
            <span className="text-gray-800">•</span>
            <a href="#map" className="hover:text-white transition-colors">Campus Map</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
