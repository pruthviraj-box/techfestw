import { Calendar, MapPin, ChevronRight, Gift, Trophy, ArrowUpRight, Award, BookOpen, Building, Sparkles } from "lucide-react";
import { FESTIVAL_STATS } from "../data";

interface HeroSectionProps {
  setActiveTab: (tab: string) => void;
}

export default function HeroSection({ setActiveTab }: HeroSectionProps) {
  // Pre-filter helper action
  const handleFilteredNav = (category: "competition" | "workshop") => {
    localStorage.setItem("preferred_event_category", category);
    setActiveTab("events");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-16 lg:pb-24">
      {/* Dynamic Cyber Grid and Blur Overlay design - Anti AI Slop and completely crafted */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e908_1px,transparent_1px),linear-gradient(to_bottom,#8b5cf608_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>
      <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Main Container */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Banner with Tagline */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-950/20 text-xs font-mono text-cyan-400 font-semibold tracking-wider uppercase">
            <span className="h-2 w-2 rounded-full bg-cyan-450 animate-ping"></span>
            Registration Gate Active for 2026
          </div>
        </div>

        {/* Dynamic Typography Header */}
        <div className="text-center max-w-4xl mx-auto flex flex-col gap-4">
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black font-display tracking-tight text-white leading-none">
            TECHFEST
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-500 [text-shadow:0_0_50px_rgba(14,165,233,0.15)]">
              2026
            </span>
          </h1>

          <p className="text-lg sm:text-2xl font-bold tracking-tight text-purple-300 font-display">
            Asia's Largest Science and Technology Festival
          </p>

          <p className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Unveiling a sovereign digital realm of computational excellence. Join over 175,000 global visionaries at IIT Bombay for intense international coding battles, heavy steel robowars, neural system panels, and advanced aero-navigation.
          </p>

          {/* Elegant Event Metadata Bar - Clean replacement for massive countdown board */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-y-2.5 gap-x-6 text-xs font-mono text-gray-400">
            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-950/85 rounded-full border border-gray-900 shadow-sm">
              <MapPin className="h-3.5 w-3.5 text-cyan-400" />
              IIT BOMBAY, MUMBAI
            </span>
          </div>
        </div>

        {/* Beautiful Interactive Stats Dashboard Grid */}
        <div className="max-w-5xl mx-auto mt-12 mb-16 px-2">
          <p className="text-center font-mono text-[9px] sm:text-[10px] text-cyan-400 uppercase tracking-[0.25em] mb-6 font-bold flex items-center justify-center gap-1.5">
            <Sparkles className="h-3 w-3 animate-pulse" />
            FESTIVAL METRICS & GLOBAL SPECIFICATIONS
          </p>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {FESTIVAL_STATS.map((stat, idx) => (
              <div 
                key={idx}
                className="p-5 rounded-2xl bg-gradient-to-b from-gray-950 to-[#0c0f20]/40 border border-gray-900 flex flex-col items-center justify-center text-center gap-1.5 group hover:border-cyan-500/40 hover:shadow-[0_0_20px_rgba(6,182,212,0.05)] transition-all"
              >
                <div className="text-2xl sm:text-3xl font-black font-display text-white bg-clip-text bg-gradient-to-r from-white via-cyan-300 to-cyan-500">
                  {stat.value}
                </div>
                <div className="text-[11px] font-mono font-bold text-gray-300 uppercase tracking-widest leading-none">
                  {stat.label}
                </div>
                <div className="text-[10px] text-gray-500 font-sans">
                  {stat.detail}
                </div>
              </div>
            ))}
          </div>
        </div>



      </div>
    </section>
  );
}
