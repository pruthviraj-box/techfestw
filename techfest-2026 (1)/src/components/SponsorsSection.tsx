import { SPONSORS_DATA } from "../data";
import { Handshake, ShieldCheck, Globe, Star, ExternalLink } from "lucide-react";

export default function SponsorsSection() {
  
  // Group sponsors by Tier
  const titleSponsors = SPONSORS_DATA.filter((s) => s.tier === "Title Sponsor");
  const coSponsors = SPONSORS_DATA.filter((s) => s.tier === "Co-Sponsor");
  const techPartners = SPONSORS_DATA.filter((s) => s.tier === "Technical Partner");
  const mediaPartners = SPONSORS_DATA.filter((s) => s.tier === "Media Partner");

  return (
    <div className="py-8 relative animate-fadeIn">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="border-b border-gray-900 pb-6 mb-12 text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl font-black font-display text-white tracking-tight flex items-center justify-center md:justify-start gap-2">
            <Handshake className="h-6 w-6 text-cyan-400" />
            CORPORATE ALIGNMENTS & SPONSORS
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-sans mt-2">
            Pioneering corporations, research institutes, and media relays fueling the sovereign computing structures of Techfest 2026.
          </p>
        </div>

        {/* 1. TITLE SPONSOR ROW */}
        <div className="mb-14 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-950/20 border border-yellow-500/20 text-[10px] font-mono text-yellow-500 font-bold tracking-widest uppercase mb-4">
            <Star className="h-3 w-3 fill-yellow-555" />
            Title Sponsor Phase
          </div>
          
          <div className="grid grid-cols-1 max-w-2xl mx-auto gap-6 justify-center">
            {titleSponsors.map((spon) => (
              <div 
                key={spon.id}
                className="p-8 rounded-2xl bg-gradient-to-tr from-gray-950 via-yellow-950/5 to-gray-950 border border-yellow-900/30 hover:border-yellow-600/50 shadow-2xl transition-all duration-300 flex flex-col items-center gap-4 group"
              >
                <div className="px-6 py-4 bg-gray-950 rounded-xl border border-gray-900 font-display font-black text-white text-lg tracking-widest uppercase group-hover:text-yellow-400 transition-colors">
                  {spon.logo}
                </div>
                <div className="text-center">
                  <h3 className="text-white font-bold text-lg font-display">{spon.name}</h3>
                  <p className="text-xs text-yellow-500/80 font-mono tracking-wider mt-1 font-bold uppercase">{spon.tier}</p>
                  <p className="text-xs text-gray-400 mt-3 font-sans max-w-lg leading-relaxed mx-auto">{spon.description}</p>
                </div>
                
                <a 
                  href={spon.website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="mt-2 text-xs font-mono text-cyan-400 hover:text-white flex items-center gap-1 transition-colors"
                >
                  <Globe className="h-3.5 w-3.5" />
                  Visit Global Grid
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* 2. CO-SPONSORS TIER */}
        <div className="mb-14">
          <div className="text-center mb-8">
            <h3 className="text-sm font-bold font-mono tracking-widest text-purple-400 uppercase">Associate Co-Sponsors</h3>
            <div className="h-px w-20 bg-purple-500 mx-auto mt-2 opacity-50"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {coSponsors.map((spon) => (
              <div 
                key={spon.id}
                className="p-6 rounded-2xl bg-gray-950 border border-gray-900 hover:border-purple-905 transition-all duration-300 flex flex-col justify-between items-center text-center gap-4 group"
              >
                <div className="px-4 py-3 bg-gray-950 rounded-lg border border-gray-900 font-display font-extrabold text-white text-sm tracking-wider uppercase group-hover:text-purple-400 transition-colors">
                  {spon.logo}
                </div>
                <div>
                  <h4 className="text-white font-bold font-display text-sm">{spon.name}</h4>
                  <p className="text-[10px] text-purple-400 font-mono tracking-wider mt-1 uppercase">{spon.tier}</p>
                  <p className="text-xs text-gray-500 mt-2 font-sans leading-relaxed max-w-sm">{spon.description}</p>
                </div>
                <a 
                  href={spon.website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-cyan-400 hover:text-white flex items-center gap-1 transition-colors"
                >
                  <Globe className="h-3.5 w-3.5" />
                  Explore Domain
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* 3. TECHNICAL PARTNERS row */}
        <div className="mb-14">
          <div className="text-center mb-8">
            <h3 className="text-sm font-bold font-mono tracking-widest text-cyan-450 uppercase">Technical & Eco Partners</h3>
            <div className="h-px w-20 bg-cyan-500 mx-auto mt-2 opacity-30"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {techPartners.map((spon) => (
              <div 
                key={spon.id}
                className="p-5 rounded-2xl bg-gray-950/40 border border-gray-900 hover:border-cyan-800/40 transition-all flex flex-col justify-between gap-4 group"
              >
                <div className="flex items-center gap-3">
                  <div className="px-3 py-1.5 bg-gray-950 rounded border border-gray-900 font-display font-semibold text-white text-xs tracking-wider uppercase group-hover:text-cyan-400 transition-colors shrink-0">
                    {spon.logo}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-xs font-display">{spon.name}</h4>
                    <span className="text-[9px] text-cyan-400 font-mono tracking-wider block uppercase">{spon.tier}</span>
                  </div>
                </div>
                
                <p className="text-xs text-gray-500 leading-relaxed font-sans">{spon.description}</p>
                
                <a 
                  href={spon.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-mono text-gray-400 hover:text-white flex items-center gap-1 transition-colors self-start"
                >
                  Retrieve Spec File
                  <ExternalLink className="h-2.5 w-2.5" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* 4. MEDIA PARTNER */}
        <div className="mb-12">
          <div className="text-center mb-6">
            <h3 className="text-sm font-bold font-mono tracking-widest text-gray-500 uppercase">Official Media Liaison</h3>
            <div className="h-px w-20 bg-gray-700 mx-auto mt-2 opacity-30"></div>
          </div>

          <div className="grid grid-cols-1 gap-6 max-w-2xl mx-auto">
            {mediaPartners.map((spon) => (
              <div 
                key={spon.id}
                className="p-5 rounded-xl bg-gray-950/20 border border-gray-900/40 hover:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 group text-center sm:text-left"
              >
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="px-3 py-2 bg-gray-950 rounded border border-gray-900 font-display font-medium text-white text-[11px] tracking-widest uppercase">
                    {spon.logo}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-xs uppercase font-display">{spon.name}</h4>
                    <p className="text-xs text-gray-500 leading-relaxed font-sans mt-1">{spon.description}</p>
                  </div>
                </div>
                <a 
                  href={spon.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 whitespace-nowrap bg-gray-900 hover:bg-gray-850 hover:text-white border border-gray-800 text-[10px] font-mono text-cyan-400 font-bold rounded-lg cursor-pointer transition-all uppercase"
                >
                  Tune In Live
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* SUBMISSION WINDOW FOR INVESTORS */}
        <div className="p-8 rounded-2xl bg-gradient-to-r from-cyan-950/20 to-purple-950/20 border border-cyan-900/20 text-center max-w-3xl mx-auto my-12 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col gap-3 items-center">
            <ShieldCheck className="h-8 w-8 text-cyan-400 animate-pulse" />
            <h4 className="text-lg font-bold text-white font-display uppercase tracking-wider">Become a Corporate Partner</h4>
            <p className="text-xs text-gray-450 font-sans max-w-lg leading-relaxed">
              Align your engineering organization or research enterprise with the sovereign technological infrastructure of Techfest 2026. Secure slots, keynote sponsorships, recruitment booths, and custom robot combat divisions.
            </p>
            <a
              href="mailto:sponsorship@techfest.org"
              className="mt-4 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg text-gray-950 font-bold font-mono text-xs uppercase tracking-widest cursor-pointer hover:opacity-95 shadow-md"
            >
              Contact Relations Board
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
