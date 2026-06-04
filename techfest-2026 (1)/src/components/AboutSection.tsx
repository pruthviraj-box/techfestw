import { useState } from "react";
import { KEY_MILESTONES, FESTIVAL_STATS } from "../data";
import { Sparkles, History, MapPin, Award, Milestone } from "lucide-react";

export default function AboutSection() {
  const [selectedMilestone, setSelectedMilestone] = useState(KEY_MILESTONES.length - 1);

  return (
    <div className="py-8 relative animate-fadeIn">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Main Header */}
        <div className="border-b border-gray-900 pb-6 mb-12 text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl font-black font-display text-white tracking-tight flex items-center justify-center md:justify-start gap-2">
            <Award className="h-6 w-6 text-purple-400" />
            THE LEGACY OF TECHFEST
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-sans mt-2">
            Asia's planetary epic of software development, industrial hardware robotics, aviation sprints, and technical breakthroughs.
          </p>
        </div>

        {/* Narrative & Stats grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
          
          {/* Narrative Column */}
          <div className="flex flex-col gap-6 text-sm text-gray-400 leading-relaxed font-sans">
            <h3 className="text-lg font-bold font-display text-white tracking-wide uppercase">
              28 Years of Unleashing Innovation
            </h3>
            <p>
              Techfest, established in 1998 at the prestigious <strong>Indian Institute of Technology (IIT) Bombay</strong>, has bloomed from a compact campus-level robotics competition into a massive global colossus. As Asia's Largest Science and Technology Festival, we cultivate high-performance solutions, support pioneering engineering research, and host teams from all over the world.
            </p>
            <p>
              From custom hydraulic machines fighting in heavily reinforced arenas to quantum algorithms modeled live on remote supercomputers, Techfest is the ultimate proving ground for tech visionaries. The festival acts as a central hub where academicians, venture capitalists, corporate sponsors, and brilliant undergraduate students convene to discuss, research, and execute deep technical revolutions.
            </p>
            
            <div className="p-4 rounded-xl bg-gray-950 border border-gray-900 font-mono text-xs text-cyan-400 mt-2 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping"></span>
              <span>PATRONAGE: UNESCO • Ministry of Electronics & IT • Government of India</span>
            </div>
          </div>

          {/* Interactive Statistics Grid */}
          <div className="grid grid-cols-2 gap-4">
            {FESTIVAL_STATS.map((stat, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-xl bg-gray-950 border border-gray-900 hover:border-purple-900/50 transition-all flex flex-col justify-between h-40 group hover:bg-gray-950/70"
              >
                <div className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight group-hover:text-purple-400 transition-colors">
                  {stat.value}
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-300 font-display tracking-wider uppercase">
                    {stat.label}
                  </div>
                  <div className="text-[10px] text-gray-500 font-mono mt-0.5 leading-tight">
                    {stat.detail}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* INTERACTIVE HISTORY TIMELINE SLIDER */}
        <div className="border border-gray-900 bg-gray-950/40 rounded-2xl p-6 sm:p-8 relative overflow-hidden mb-16">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_40%_at_bottom_left,#8b5cf60a,#000_100%)]"></div>
          
          <div className="relative z-10 flex flex-col gap-8">
            <div className="flex items-center gap-2 border-b border-gray-900 pb-4">
              <History className="h-5 w-5 text-cyan-400" />
              <h3 className="text-sm font-bold font-mono uppercase tracking-widest text-cyan-450">Historical Milestones</h3>
            </div>

            {/* Timeline slider selector tracks */}
            <div className="flex overflow-x-auto gap-2 pb-3 scrollbar-hide">
              {KEY_MILESTONES.map((stone, idx) => (
                <button
                  id={`milestone-${stone.year}`}
                  key={stone.year}
                  onClick={() => setSelectedMilestone(idx)}
                  className={`px-4 py-2 text-xs font-mono rounded-lg border cursor-pointer transition-all shrink-0 ${
                    selectedMilestone === idx
                      ? "bg-purple-950/50 text-purple-400 border-purple-500"
                      : "bg-gray-950 text-gray-500 border-gray-900 hover:border-gray-800 hover:text-gray-300"
                  }`}
                >
                  {stone.year} • {stone.title.split(":")[0]}
                </button>
              ))}
            </div>

            {/* Milestone Display panel */}
            <div className="p-5 sm:p-6 rounded-xl bg-gray-950 border border-gray-900 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex-1 flex flex-col gap-2">
                <span className="text-xs font-mono text-purple-400 uppercase tracking-widest">
                  Year of {KEY_MILESTONES[selectedMilestone].year}
                </span>
                <h4 className="text-xl font-bold font-display text-white">
                  {KEY_MILESTONES[selectedMilestone].title}
                </h4>
                <p className="text-sm text-gray-400 leading-relaxed font-sans mt-1">
                  {KEY_MILESTONES[selectedMilestone].text}
                </p>
              </div>

              {/* Decorative side illustration badge */}
              <div className="h-20 w-20 shrink-0 rounded-xl bg-gradient-to-tr from-cyan-950 to-purple-950 border border-cyan-900/30 flex flex-col items-center justify-center font-mono text-purple-450 self-end md:self-center">
                <Milestone className="h-8 w-8 text-cyan-400 mb-1" />
                <span className="text-[10px] uppercase font-bold tracking-widest">{KEY_MILESTONES[selectedMilestone].year}</span>
              </div>
            </div>

          </div>
        </div>

        {/* CAMPUS AND VENUE INFO CONTAINER */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          
          <div className="p-6 rounded-xl bg-gray-950 border border-gray-900 flex flex-col gap-3">
            <div className="h-10 w-10 bg-cyan-950 text-cyan-400 rounded-lg flex items-center justify-center">
              <MapPin className="h-5 w-5" />
            </div>
            <h4 className="text-sm font-bold text-white font-display uppercase tracking-wider">The Green Campus</h4>
            <p className="text-xs text-gray-500 font-sans leading-relaxed">
              Located in Powai, Mumbai. Surrounded by green forests and lakes. Standard entry passes required for access key cards.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-gray-950 border border-gray-900 flex flex-col gap-3">
            <div className="h-10 w-10 bg-purple-950 text-purple-400 rounded-lg flex items-center justify-center">
              <Award className="h-5 w-5" />
            </div>
            <h4 className="text-sm font-bold text-white font-display uppercase tracking-wider">International Sprints</h4>
            <p className="text-xs text-gray-500 font-sans leading-relaxed">
              Fostering competitions with partners from Tokyo, San Francisco, Munich, Geneva and leading scientific institutes.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-gray-950 border border-gray-900 flex flex-col gap-3">
            <div className="h-10 w-10 bg-emerald-950 text-emerald-400 rounded-lg flex items-center justify-center">
              <Sparkles className="h-5 w-5" />
            </div>
            <h4 className="text-sm font-bold text-white font-display uppercase tracking-wider">30th Anniversary Prep</h4>
            <p className="text-xs text-gray-500 font-sans leading-relaxed">
              Bringing interactive displays, futuristic brain computer interfaces, autonomous flight runs and premium science galleries.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
