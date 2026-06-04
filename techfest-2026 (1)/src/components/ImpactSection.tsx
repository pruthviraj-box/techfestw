import React, { useState } from "react";
import { 
  Trophy, 
  Users, 
  MapPin, 
  Globe2, 
  School, 
  Award, 
  ShieldCheck, 
  TrendingUp, 
  Flame, 
  Workflow, 
  Zap,
  Target,
  Sparkles,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  Plane,
  FileCheck,
  Send,
  Loader2,
  Calendar,
  Activity
} from "lucide-react";
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Cell, PieChart, Pie, Legend 
} from "recharts";

// Beautiful custom datasets
const FOOTFALL_HISTORY = [
  { year: "1998", count: 2000, colleges: 12, countries: 1, milestone: "Inception Era" },
  { year: "2003", count: 18000, colleges: 85, countries: 2, milestone: "First International Exhibit" },
  { year: "2008", count: 45000, colleges: 310, countries: 8, milestone: "Mega Venue Shift" },
  { year: "2013", count: 92000, colleges: 780, countries: 15, milestone: "Asia's Premier Hub Recognition" },
  { year: "2018", count: 135000, colleges: 1800, countries: 32, milestone: "Silver Jubilee Projections" },
  { year: "2023", count: 165000, colleges: 2200, countries: 41, milestone: "Web3 & AI Nexus Launch" },
  { year: "2026", count: 175000, colleges: 2500, countries: 45, milestone: "30th Anniversary Peak Node" },
];

const PRIZE_POOL_BREAKDOWN = [
  { 
    category: "Robotics Arena", 
    amount: 1500000, 
    color: "#f43f5e", 
    contests: ["RoboWars (Heavyweight Clash)", "Mesh Swarms Integration", "Autonomous Drone Dash"] 
  },
  { 
    category: "Computer Science", 
    amount: 1200000, 
    color: "#06b6d4", 
    contests: ["Quantum Code Sprint", "Consensus DeFi Hack", "AI Synthesis Open Sandbox"] 
  },
  { 
    category: "Aerospace Design", 
    amount: 800000, 
    color: "#3b82f6", 
    contests: ["Stratosphere Avionics Simulation", "Boeing Wing Wingload Challenge", "High Altitude Glider Run"] 
  },
  { 
    category: "Emerging Tech / Energy", 
    amount: 600000, 
    color: "#a855f7", 
    contests: ["Green Smart Microgrid Model", "Fusion Cell Reactor Swarm", "Hyperloop Vacuum Scaling"] 
  },
  { 
    category: "Bio-Mimetic Swarms", 
    amount: 400000, 
    color: "#10b981", 
    contests: ["Bio-organism swarm coordination", "Neural Micro Bot Maze Solver"] 
  },
];

const GLOBAL_CHART_DATA = [
  { name: "Asia", value: 65, color: "#06b6d4" },
  { name: "Europe", value: 15, color: "#a855f7" },
  { name: "North America", value: 12, color: "#f43f5e" },
  { name: "Latin America", value: 5, color: "#10b981" },
  { name: "Others", value: 3, color: "#eab308" },
];

const REPRESENTATIVE_NATIONS = [
  { country: "Japan", delegate: "Dr. Kenji Tanaka", status: "Visa Approved", display: "Robotic Arm Prototype v3", color: "bg-red-500/10 text-red-400 border-red-500/25" },
  { country: "Germany", delegate: "Prof. Clara Schmidt", status: "Transit Ready", display: "Autonomous Hydrogen Turbine Node", color: "bg-yellow-500/10 text-yellow-400 border-yellow-500/25" },
  { country: "United States", delegate: "Erick Moore", status: "Host Invitee", display: "Sub-orbital Avionics Controller", color: "bg-blue-500/10 text-blue-400 border-blue-500/25" },
  { country: "Switzerland", delegate: "Nico Dubois", status: "Visa Approved", display: "High-Precision Bio-Swarm Nano Grid", color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/25" },
  { country: "Singapore", delegate: "Lau Shi-Xian", status: "Arrived (HQ)", display: "AI Spatial Navigation Mesh Node", color: "bg-teal-500/10 text-teal-400 border-teal-500/25" },
];

const LEADING_COLLEGES = [
  { name: "IIT Bombay (Host)", type: "National Hub", tier: "Tier 1", badge: "Core Node" },
  { name: "National University of Singapore (NUS)", type: "International Guest", tier: "Global Top 10", badge: "External Node" },
  { name: "MIT, Massachusetts", type: "Research Exhibitor", tier: "Global Elite", badge: "Keynote Hub" },
  { name: "IIT Delhi & IIT Madras", type: "National Challengers", tier: "Tier 1", badge: "Combatant Core" },
  { name: "Technical University of Munich", type: "Global Exhibitor", tier: "European Hub", badge: "Patent Exhibitor" },
  { name: "Bits Pilani (All Campuses)", type: "National Competitors", tier: "Tier 1", badge: "Code Division" },
  { name: "COEP Tech, Pune", type: "Regional Challenger", tier: "State Premier", badge: "Formula Squad" },
];

const RUNNING_SQUADS = [
  { id: "s-robotics", name: "RoboWars Combat Squad", lead: "Nikhil Joshi", strength: 42, activeTask: "Steel Arena Integrity and Pneumatics Check", status: "Critical Path Ready", load: 92 },
  { id: "s-hacks", name: "Computing & Hackathon Squad", lead: "Sanya Mehta", strength: 35, activeTask: "Server Cluster Load Balancing & API Deployments", status: "Nominal Stream", load: 78 },
  { id: "s-aero", name: "Aerospace Avionics Division", lead: "Rohan Deshmukh", strength: 28, activeTask: "Airstrip Telemetry Alignment & Runway Lights", status: "Safety Passed", load: 64 },
  { id: "s-accom", name: "Lodging Reception Taskforce", lead: "Preeti Sinha", strength: 52, activeTask: "Barrack Room allocations & Key Matrix syncing", status: "Active Reception", load: 88 },
  { id: "s-media", name: "Broadcast & Real-time Media Streamers", lead: "Arjun Verma", strength: 31, activeTask: "Satellite Uplink & Mainstage LED Screen Feeds", status: "Broadcasting", load: 70 },
  { id: "s-security", name: "Venue Access Control Unit", lead: "Vikram Rathore", strength: 45, activeTask: "RFID Turnstile verification codes synchronize", status: "Nominal Stream", load: 85 },
];

type MetricPage = "footfall" | "colleges" | "prizepool" | "nations" | "squads";

export default function ImpactSection() {
  const [activePage, setActivePage] = useState<MetricPage>("footfall");

  // Multi-state logic for page features
  // 1. Colleges directory filters
  const [collegeSearch, setCollegeSearch] = useState("");
  const [collegeFilter, setCollegeFilter] = useState("all");

  // 2. Nations visa simulator states
  const [guestCountry, setGuestCountry] = useState("Singapore");
  const [guestName, setGuestName] = useState("");
  const [guestExhibit, setGuestExhibit] = useState("");
  const [visaList, setVisaList] = useState<typeof REPRESENTATIVE_NATIONS>(REPRESENTATIVE_NATIONS);
  const [generatingVisa, setGeneratingVisa] = useState(false);
  const [generatedInvite, setGeneratedInvite] = useState<string | null>(null);

  // 3. Squads interactive task dashboard simulator states
  const [squadsList, setSquadsList] = useState<typeof RUNNING_SQUADS>(RUNNING_SQUADS);
  const [pingedSquadId, setPingedSquadId] = useState<string | null>(null);
  const [customCommand, setCustomCommand] = useState("");

  // 4. Prizes selected details
  const [selectedPrizeCategory, setSelectedPrizeCategory] = useState<string>("Robotics Arena");

  // Handle Invitation Simulation 
  const handleGenerateVisa = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestExhibit) return;
    setGeneratingVisa(true);
    setTimeout(() => {
      const newNode = {
        country: guestCountry,
        delegate: guestName,
        status: "Visa Approved",
        display: guestExhibit,
        color: "bg-cyan-500/10 text-cyan-400 border-cyan-500/25"
      };
      setVisaList([newNode, ...visaList]);
      setGeneratedInvite(`INVITATION PORTAL CORRESPONDENCE KEY\n=================================\nDELEGATE: ${guestName.toUpperCase()}\nINSTITUTION GUEST: Representative of ${guestCountry}\nPROJECT NODE: ${guestExhibit}\nSTATUS: ISSUED WITH FAST-PATH IIT BOMBAY GATE Clearance.`);
      setGuestName("");
      setGuestExhibit("");
      setGeneratingVisa(false);
    }, 1200);
  };

  // Simulated squad heartbeat pinger
  const handlePingSquad = (squadId: string) => {
    setPingedSquadId(squadId);
    setTimeout(() => {
      setSquadsList(prev => 
        prev.map(sq => {
          if (sq.id === squadId) {
            return {
              ...sq,
              load: Math.min(100, Math.max(20, sq.load + Math.floor(Math.random() * 21) - 10)),
              status: "Heartbeat Verified"
            };
          }
          return sq;
        })
      );
      setPingedSquadId(null);
    }, 900);
  };

  // Filter leading colleges
  const filteredColleges = LEADING_COLLEGES.filter(col => {
    const matchesSearch = col.name.toLowerCase().includes(collegeSearch.toLowerCase()) ||
                          col.type.toLowerCase().includes(collegeSearch.toLowerCase()) ||
                          col.badge.toLowerCase().includes(collegeSearch.toLowerCase());
    const matchesFilter = collegeFilter === "all" || col.tier.toLowerCase() === collegeFilter.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="py-6 sm:py-8 animate-fadeIn text-white">
      
      {/* Immersive Dashboard Header */}
      <div className="border-b border-white/5 pb-6 mb-8">
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-2xl bg-gradient-to-tr from-cyan-400 via-sky-500 to-indigo-600 flex items-center justify-center font-bold text-gray-950 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-md bg-cyan-950 text-cyan-400 text-[10px] font-mono font-bold tracking-widest uppercase">
                  ACTIVE RADAR MATRIX
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black font-display text-white tracking-tight uppercase mt-1">
                FESTIVAL METRICS & COLLABORATIONS
              </h2>
              <p className="text-xs sm:text-sm text-gray-400 font-sans mt-0.5 max-w-2xl">
                Explore dedicated analytical sub-systems monitoring historical footprint, prize registries, global nodes, and active organizing command centers.
              </p>
            </div>
          </div>
          
          {/* Sub-System Top Page Selector */}
          <div className="flex flex-wrap gap-1.5 bg-gray-950 p-1.5 rounded-2xl border border-white/5 scrollbar-thin self-start">
            {[
              { id: "footfall", label: "Staggering Footfall", icon: Activity, hover: "hover:border-cyan-500/40" },
              { id: "colleges", label: "Colleges Representation", icon: School, hover: "hover:border-purple-500/40" },
              { id: "prizepool", label: "Overall Prize Pool", icon: Trophy, hover: "hover:border-rose-500/40" },
              { id: "nations", label: "Nations Participating", icon: Globe2, hover: "hover:border-teal-500/40" },
              { id: "squads", label: "Event Running Squads", icon: Users, hover: "hover:border-emerald-500/40" },
            ].map((page) => {
              const Icon = page.icon;
              const isSelected = activePage === page.id;
              return (
                <button
                  key={page.id}
                  onClick={() => setActivePage(page.id as MetricPage)}
                  className={`flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs font-mono font-bold transition-all whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? "bg-gradient-to-r from-cyan-500 to-sky-600 text-gray-950 shadow-lg shadow-cyan-500/20 scale-[1.02]"
                      : `text-gray-400 bg-gray-900/40 border border-transparent hover:text-white ${page.hover}`
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {page.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* RENDER DEDICATED CHOSEN ANALYTICS DIRECTORY PAGE */}
      
      {/* ==============================================
          PAGE 1: STAGGERING FOOTFALL 
         ============================================== */}
      {activePage === "footfall" && (
        <div className="space-y-6 sm:space-y-8 animate-fadeIn">
          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-gray-950/70 border border-cyan-500/20 backdrop-blur-md shadow-[0_0_20px_rgba(6,182,212,0.05)]">
              <span className="text-[10px] font-mono text-cyan-400 block tracking-widest uppercase font-black">STAGGERING ATTENDEE PEAK</span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-4xl sm:text-5xl font-black font-display text-white tracking-tight">175k+</span>
                <span className="text-xs text-cyan-400 font-mono font-bold">+18.5% scale</span>
              </div>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                Aggregated footprint registering through high-capacity digital gate pass logs during the three festival sun cycles.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-gray-950/70 border border-purple-500/20 backdrop-blur-md">
              <span className="text-[10px] font-mono text-purple-400 block tracking-widest uppercase font-black">ANNUAL COMPOUND RADIAL GROW</span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-4xl sm:text-5xl font-black font-display text-white tracking-tight">27.5%</span>
                <span className="text-xs text-purple-400 font-mono font-bold">YoY Velocity</span>
              </div>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                Calculated attendee expansion across national zones, reflecting the surge in aerospace model registrations.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-gray-950/70 border border-indigo-500/20 backdrop-blur-md">
              <span className="text-[10px] font-mono text-indigo-400 block tracking-widest uppercase font-black">UNIQUE MILESTONES CHARTED</span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-4xl sm:text-5xl font-black font-display text-white tracking-tight">7 Epochs</span>
                <span className="text-xs text-indigo-400 font-mono font-bold">1998 - 2026</span>
              </div>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                Continuous technology integration timeline measuring from simple robotics challenges to custom quantum neural swarms.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Interactive Progress Graph Center */}
            <div className="lg:col-span-8 p-5 sm:p-6 bg-gray-950/80 border border-white/5 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-cyan-400 animate-pulse" />
                    <h3 className="text-sm font-bold font-display uppercase tracking-widest text-white">ATTENDEE SCALING ACCELERATION INDEX</h3>
                  </div>
                  <span className="text-[10px] font-mono text-gray-500">REAL-TIME TELEMETRY PLOT</span>
                </div>
                <p className="text-xs text-gray-400 font-sans mt-3 leading-relaxed mb-6">
                  Select key years on the index below to inspect physical attendance spikes mapping against expansion parameters. Hover on coordinates for deep nodes statistics.
                </p>
              </div>

              {/* Big Area Chart */}
              <div className="h-72 w-full bg-[#030409]/60 p-4 rounded-xl border border-white/5">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={FOOTFALL_HISTORY} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                    <defs>
                      <linearGradient id="gFootfall" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="year" stroke="#4b5563" fontSize={10} fontFamily="monospace" />
                    <YAxis stroke="#4b5563" fontSize={10} fontFamily="monospace" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: "#060713", borderColor: "#334155", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.08)" }}
                      labelStyle={{ color: "#06b6d4", fontFamily: "monospace", fontWeight: "bold", fontSize: "12px" }}
                      itemStyle={{ color: "#fff", fontSize: "12px" }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="count" 
                      name="Active Footfall" 
                      stroke="#06b6d4" 
                      strokeWidth={3} 
                      fillOpacity={1} 
                      fill="url(#gFootfall)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Historical Epoch Log */}
            <div className="lg:col-span-4 p-5 bg-gray-950/80 border border-white/5 rounded-2xl flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold font-display uppercase tracking-widest text-white mb-1.5 flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-purple-400" /> HISTORICAL MILESTONES
                </h3>
                <p className="text-xs text-gray-400">Timeline logs monitoring physical growth across solar iterations:</p>
              </div>

              <div className="space-y-3 my-4 overflow-y-auto max-h-[260px] pr-1">
                {FOOTFALL_HISTORY.map((hist) => (
                  <div key={hist.year} className="p-3 bg-gray-900/60 rounded-xl border border-white/5 hover:bg-gray-950 transition-colors">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-950/30 px-2 py-0.5 rounded border border-cyan-900/20">{hist.year}</span>
                      <span className="text-[11px] font-bold text-white">{hist.count.toLocaleString()} attendees</span>
                    </div>
                    <div className="text-[10px] text-gray-400 font-sans mt-1">
                      {hist.milestone}
                    </div>
                    <div className="flex gap-2 text-[8.5px] font-mono text-gray-500 mt-1.5">
                      <span>COLLEGES: {hist.colleges}</span>
                      <span>•</span>
                      <span>NATIONS: {hist.countries}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 bg-cyan-950/10 border border-cyan-900/20 rounded-xl text-[10.5px] font-sans text-cyan-300 leading-normal flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-cyan-400 animate-spin" style={{ animationDuration: "5s" }} />
                <span>The continuous compound rate projects over <strong>185,000 physical nodes</strong> by solar cycle 2028.</span>
              </div>
            </div>
          </div>
        </div>
      )}


      {/* ==============================================
          PAGE 2: COLLEGES REPRESENTATION
         ============================================== */}
      {activePage === "colleges" && (
        <div className="space-y-6 sm:space-y-8 animate-fadeIn">
          {/* Section Headers & Subfilters */}
          <div className="p-5 sm:p-6 bg-gray-950/80 border border-white/5 rounded-2xl">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h3 className="text-md sm:text-base font-bold font-display uppercase tracking-widest text-white flex items-center gap-2">
                  <School className="h-5 w-5 text-purple-400" /> UNIVERSITY DECONSTRUCTION INDEX & NODES
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  Accessing records across more than 2,500 qualified institutions worldwide. Select filter criteria or type search queries.
                </p>
              </div>

              {/* Dynamic Interactive Input & Filters (Fully working) */}
              <div className="flex flex-col sm:flex-row gap-2 shrink-0">
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
                  <input 
                    type="text" 
                    placeholder="Search node name..."
                    value={collegeSearch}
                    onChange={(e) => setCollegeSearch(e.target.value)}
                    className="pl-9 pr-4 py-2 bg-gray-900/90 border border-white/10 rounded-xl text-xs w-full sm:w-60 focus:outline-none focus:border-purple-500 font-mono text-white placeholder-gray-500"
                  />
                </div>

                <div className="flex gap-1 bg-gray-900/60 p-1 rounded-xl border border-white/5">
                  {["All", "Tier 1", "Global", "State"].map((tierOpt) => (
                    <button
                      key={tierOpt}
                      onClick={() => setCollegeFilter(tierOpt === "All" ? "all" : tierOpt === "Global" ? "global" : tierOpt === "State" ? "state" : "tier 1")}
                      className={`px-3 py-1 rounded-lg text-[10px] font-mono font-bold transition-all cursor-pointer ${
                        (tierOpt === "All" && collegeFilter === "all") ||
                        (tierOpt === "Global" && collegeFilter === "global") ||
                        (tierOpt === "State" && collegeFilter === "state") ||
                        (tierOpt === "Tier 1" && collegeFilter === "tier 1")
                          ? "bg-purple-600 text-white"
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      {tierOpt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* List Table of matching items */}
            <div className="mt-6 border border-white/5 rounded-xl overflow-hidden bg-gray-950/40">
              <div className="grid grid-cols-12 gap-2 bg-gray-900/80 p-3 sm:p-4 text-left font-mono text-[10px] text-purple-400 uppercase font-black border-b border-white/5">
                <div className="col-span-1">RANK</div>
                <div className="col-span-11 sm:col-span-5">INSTITUTION GRID NAME</div>
                <div className="col-span-12 sm:col-span-3">NETWORK HUB TYPE</div>
                <div className="col-span-6 sm:col-span-2">DAMPENING TIER</div>
                <div className="col-span-6 sm:col-span-1">DIVISION badge</div>
              </div>

              <div className="divide-y divide-white/5 max-h-[350px] overflow-y-auto">
                {filteredColleges.length > 0 ? (
                  filteredColleges.map((col, idx) => (
                    <div key={col.name} className="grid grid-cols-12 gap-2 p-3 sm:p-4 text-xs font-sans items-center hover:bg-purple-950/10 transition-colors">
                      <div className="col-span-1 font-mono text-[11px] text-purple-400 font-bold">#{idx + 1}</div>
                      <div className="col-span-11 sm:col-span-5 font-bold text-white flex items-center gap-1.5">
                        <School className="h-3.5 w-3.5 text-gray-500 shrink-0" />
                        {col.name}
                      </div>
                      <div className="col-span-12 sm:col-span-3 text-gray-400 text-[11px] font-mono uppercase">{col.type}</div>
                      <div className="col-span-6 sm:col-span-2">
                        <span className="px-2 py-0.5 rounded text-[10.5px] font-sans font-medium bg-purple-950/40 border border-purple-800/20 text-purple-300">
                          {col.tier}
                        </span>
                      </div>
                      <div className="col-span-6 sm:col-span-1 text-right sm:text-left">
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-gray-900 border border-white/5 text-gray-400 uppercase whitespace-nowrap">
                          {col.badge}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-xs text-gray-500 font-mono">
                    <AlertTriangle className="h-6 w-6 text-yellow-500 mx-auto mb-2" />
                    NO MATCHING NODE CHANNELS DETECTED FOR "{collegeSearch}"
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Travel Grants & Accommodation waivers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-gray-950/70 border border-white/5 flex gap-4">
              <div className="h-10 w-10 rounded-xl bg-purple-950/50 border border-purple-900/30 flex items-center justify-center shrink-0">
                <Award className="h-5 w-5 text-purple-400" />
              </div>
              <div>
                <h4 className="text-xs font-mono text-white tracking-widest uppercase font-black">Travel Expenses & Waiver Protocol</h4>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                  Qualified student squadrons located beyond 500 solar metric radii from Mumbai (Zone B check) are eligible for direct Sleeper / Tier 3 train expense allocations.
                </p>
                <div className="mt-3 text-[10px] font-mono text-purple-400 uppercase font-black">STATUS: VERIFIED ON PORTAL CHECK</div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-gray-950/70 border border-white/5 flex gap-4">
              <div className="h-10 w-10 rounded-xl bg-cyan-950/50 border border-cyan-900/30 flex items-center justify-center shrink-0">
                <ShieldCheck className="h-5 w-5 text-cyan-400" />
              </div>
              <div>
                <h4 className="text-xs font-mono text-white tracking-widest uppercase font-black">Hostel Barrack Allocation Hubs</h4>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                  Through coordination with student affairs, selected national competitors receive free shared residential lodging directly inside the scenic IIT Bombay campus.
                </p>
                <div className="mt-3 text-[10px] font-mono text-cyan-400 uppercase font-black">STATUS: 2,500 TOTAL SLOTS ASSIGNED</div>
              </div>
            </div>
          </div>
        </div>
      )}


      {/* ==============================================
          PAGE 3: OVERALL PRIZE POOL BREAKDOWN
         ============================================== */}
      {activePage === "prizepool" && (
        <div className="space-y-6 sm:space-y-8 animate-fadeIn">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Visual breakdown list */}
            <div className="lg:col-span-7 p-5 sm:p-6 bg-gray-950/80 border border-white/5 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 pb-4 border-b border-white/5">
                  <Trophy className="h-5 w-5 text-rose-500 animate-bounce" style={{ animationDuration: '3s' }} />
                  <h3 className="text-sm font-bold font-display uppercase tracking-widest text-white">ESCROW ALLOCATION POOL INDICES</h3>
                </div>
                <p className="text-xs text-gray-400 font-sans mt-3 leading-relaxed mb-6">
                  An overall total of <strong>₹45 Lakhs INR</strong> is locked in securely for cash prize validation. Click a department index card below to inspect challenges and events:
                </p>
              </div>

              {/* Progress items */}
              <div className="space-y-4">
                {PRIZE_POOL_BREAKDOWN.map(item => {
                  const percentage = (item.amount / 4500000) * 100;
                  const isSelected = selectedPrizeCategory === item.category;
                  return (
                    <div 
                      key={item.category}
                      onClick={() => setSelectedPrizeCategory(item.category)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer ${
                        isSelected 
                          ? "bg-[#150d14] border-rose-500/40 shadow-lg shadow-rose-950/10" 
                          : "bg-gray-905 border-white/5 hover:border-white/10"
                      }`}
                    >
                      <div className="flex justify-between font-mono text-[11px] uppercase items-center mb-1">
                        <span className={`font-black ${isSelected ? "text-rose-400" : "text-gray-300"}`}>{item.category}</span>
                        <span className="text-white font-black">₹{(item.amount / 100000).toFixed(1)} LAKHS</span>
                      </div>
                      
                      <div className="h-2.5 w-full bg-gray-950 rounded-full overflow-hidden border border-white/5">
                        <div 
                          className="h-full rounded-full transition-all duration-1000"
                          style={{ width: `${percentage}%`, backgroundColor: item.color }}
                        ></div>
                      </div>

                      <div className="flex justify-between text-[9px] font-mono text-gray-500 mt-1.5">
                        <span>SHARE OF FUND: {percentage.toFixed(1)}%</span>
                        <span className={`${isSelected ? "text-rose-400 font-bold" : "text-gray-500"}`}>
                          {isSelected ? "ACTIVE DETAILS DISPLAYED" : "CLICK TO EXPAND EVENTS"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Explanatory context sidebar */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              
              {/* Dynamic details for selected category */}
              <div className="p-5 bg-gray-905 border border-rose-500/20 backdrop-blur-md rounded-2xl flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono text-rose-450 block uppercase tracking-widest font-black mb-1">
                    DEPARTMENTAL SPEC LISTS
                  </span>
                  <h4 className="text-lg font-black font-display text-white uppercase tracking-tight">
                    {selectedPrizeCategory}
                  </h4>
                  <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                    Qualified challengers compete across these high-spec challenges. Direct financial backing is awarded to Tier-1, Tier-2, and Tier-3 runner nodes:
                  </p>

                  <div className="space-y-2 mt-4">
                    {PRIZE_POOL_BREAKDOWN.find(p => p.category === selectedPrizeCategory)?.contests.map((con, idx) => (
                      <div key={con} className="flex items-center gap-3 p-2 bg-gray-950 rounded-lg border border-white/5">
                        <span className="text-[10px] font-mono bg-rose-950/40 text-rose-400 h-5 w-5 rounded-full flex items-center justify-center font-bold">
                          {idx + 1}
                        </span>
                        <span className="text-xs font-mono font-medium text-white">{con}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="h-5 w-5 text-green-400 shrink-0 mt-0.5" />
                    <p className="text-[10.5px] font-sans text-gray-400 leading-normal">
                      <strong>Escrow Validation Compliance</strong>: Cash transfers are validated, processed, and deposited via bank transactions inside 30 solar cycles post-presentation verification.
                    </p>
                  </div>
                </div>
              </div>

              {/* Auxiliary Quick Fact Panel */}
              <div className="p-4 bg-gray-950 border border-white/5 rounded-xl">
                <span className="text-[9px] font-mono text-gray-500 block uppercase tracking-widest mb-1">TOTAL LOCK POOL REGISTRY</span>
                <div className="flex justify-between items-baseline">
                  <span className="text-2xl font-black font-display text-white">₹4,500,000</span>
                  <span className="text-[10px] font-mono text-rose-400 font-bold">INR GUARANTEED</span>
                </div>
              </div>

            </div>

          </div>

        </div>
      )}


      {/* ==============================================
          PAGE 4: NATIONS PARTICIPATING
         ============================================== */}
      {activePage === "nations" && (
        <div className="space-y-6 sm:space-y-8 animate-fadeIn">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Global Distribution & Pie Map */}
            <div className="lg:col-span-4 p-5 bg-gray-950/80 border border-white/5 rounded-2xl flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold font-display uppercase tracking-widest text-white mb-2 flex items-center gap-2">
                  <Globe2 className="h-5 w-5 text-teal-400" /> GLOBAL METRIC GRID
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed mb-6">
                  Continental demographic distribution highlighting foreign competitor ratios and key research groups:
                </p>
              </div>

              {/* Pie chart representing demographics */}
              <div className="h-48 w-full flex items-center justify-center relative my-2">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={GLOBAL_CHART_DATA}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={70}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {GLOBAL_CHART_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: "#060713", borderColor: "#111", borderRadius: "8px" }}
                      itemStyle={{ color: "#fff", fontSize: "11px" }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                {/* Center text in donut chart */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-xl font-black text-white font-display">45+</span>
                  <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest">NATIONS</span>
                </div>
              </div>

              {/* Small color indexes */}
              <div className="space-y-1.5 mt-4">
                {GLOBAL_CHART_DATA.map(node => (
                  <div key={node.name} className="flex justify-between items-center text-[10.5px] font-mono">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: node.color }}></span>
                      <span className="text-gray-400">{node.name}</span>
                    </div>
                    <span className="text-white font-bold">{node.value}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Live representation lists */}
            <div className="lg:col-span-8 p-5 sm:p-6 bg-gray-950/80 border border-white/5 rounded-2xl flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold font-display uppercase tracking-widest text-white mb-2">
                  FOREIGN EXHIBITOR DELEGATES & CORRIDORS
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Delegates from Japan, USA, Germany, Switzerland, Singapore, and across the EU display live technological research in our Exhibition sector. Check active corridors:
                </p>
              </div>

              <div className="space-y-2.5 my-4 overflow-y-auto max-h-[180px] pr-1">
                {visaList.map((rep) => (
                  <div key={rep.delegate} className="p-3 bg-gray-900/60 rounded-xl border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-gray-950 border border-white/5 flex items-center justify-center shrink-0">
                        <MapPin className="h-4 w-4 text-teal-400" />
                      </div>
                      <div>
                        <h5 className="text-xs font-bold text-white font-sans">{rep.delegate}</h5>
                        <p className="text-[10px] text-gray-500 font-mono uppercase tracking-wider">{rep.country} REPRESENTATIVE</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono bg-teal-950/20 text-teal-400 border border-teal-900/30 px-2 py-0.5 rounded font-black max-w-[150px] sm:max-w-none truncate">
                        EXHIBIT: {rep.display}
                      </span>
                      <span className={`text-[9px] font-mono px-2 py-0.5 rounded border font-bold uppercase ${rep.color}`}>
                        {rep.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Dynamic Interactive Invitation Simulator */}
              <form onSubmit={handleGenerateVisa} className="p-4 bg-teal-950/10 border border-teal-900/25 rounded-2xl space-y-3">
                <span className="text-[9.5px] font-mono text-teal-400 block tracking-widest uppercase font-black">
                  ONLINE DELEGATE INVITATION & CORRESPONDENCE PORTAL (SIMULATION)
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input 
                    type="text" 
                    placeholder="Delegate Name..."
                    value={guestName}
                    required
                    onChange={(e) => setGuestName(e.target.value)}
                    className="p-2 bg-gray-900/90 border border-white/10 rounded-xl text-xs focus:outline-none focus:border-teal-500 font-sans text-white"
                  />
                  
                  <input 
                    type="text" 
                    placeholder="Exhibit Node name (e.g. Avionics Engine)..."
                    value={guestExhibit}
                    required
                    onChange={(e) => setGuestExhibit(e.target.value)}
                    className="p-2 bg-gray-900/90 border border-white/10 rounded-xl text-xs focus:outline-none focus:border-teal-500 font-sans text-white"
                  />

                  <select 
                    value={guestCountry}
                    onChange={(e) => setGuestCountry(e.target.value)}
                    className="p-2 bg-gray-900/90 border border-white/10 rounded-xl text-xs focus:outline-none focus:border-teal-500 font-sans text-white cursor-pointer"
                  >
                    <option value="Singapore">Singapore</option>
                    <option value="Japan">Japan</option>
                    <option value="Germany">Germany</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                  </select>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
                  <p className="text-[9.5px] text-gray-500">
                    * Simulates registration validation loops matching the Ministry of External Affairs.
                  </p>
                  <button 
                    type="submit"
                    disabled={generatingVisa}
                    className="px-4 py-2 bg-teal-500 text-gray-950 font-bold font-mono text-xs rounded-xl hover:bg-teal-400 transition-all cursor-pointer flex items-center gap-1.5 shrink-0 self-end"
                  >
                    {generatingVisa ? (
                      <>
                        <Loader2 className="h-3 w-3 animate-spin" />
                        PROCESSING INDEX...
                      </>
                    ) : (
                      <>
                        <Plane className="h-3.5 w-3.5" />
                        DISPATCH GATE INVITATION
                      </>
                    )}
                  </button>
                </div>

                {generatedInvite && (
                  <pre className="p-3 bg-[#03070b] border border-teal-900/30 rounded-xl text-[9px] font-mono text-teal-300 leading-relaxed overflow-x-auto whitespace-pre-wrap">
                    {generatedInvite}
                  </pre>
                )}
              </form>

            </div>

          </div>

        </div>
      )}


      {/* ==============================================
          PAGE 5: EVENT RUNNING SQUADS
         ============================================== */}
      {activePage === "squads" && (
        <div className="space-y-6 sm:space-y-8 animate-fadeIn">
          
          <div className="p-5 sm:p-6 bg-gray-950/80 border border-white/5 rounded-2xl">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-4 border-b border-white/5">
              <div>
                <h3 className="text-sm font-bold font-display uppercase tracking-widest text-white flex items-center gap-2">
                  <Users className="h-5 w-5 text-emerald-400" /> LOCAL SQUADRONS & VOLUNTEER DISPATCH BOARD
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  Monitoring over 24 squads consisting of over 800 student managers maintaining infrastructure loop safety.
                </p>
              </div>

              <div className="text-xs font-mono text-gray-400 bg-gray-900/60 px-3 py-1.5 rounded-xl border border-white/5 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981] animate-pulse"></span>
                ACTIVE SQUAD VOLUNTEERS: 850 IN ZONE
              </div>
            </div>

            {/* Grid display of military-style squads */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
              {squadsList.map(squad => (
                <div 
                  key={squad.id} 
                  className="p-4 bg-gray-900/40 rounded-2xl border border-white/5 flex flex-col justify-between hover:border-emerald-500/20 transition-all hover:bg-gray-950/30 group"
                >
                  <div>
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950/20 px-2 py-0.5 rounded border border-emerald-900/20 tracking-wider">
                        {squad.id.toUpperCase()}
                      </span>
                      <span className="text-[9px] font-mono text-gray-500 uppercase">ACTIVE HUB SQUAD</span>
                    </div>

                    <h5 className="text-sm font-bold text-white mt-3 font-display uppercase tracking-wider">{squad.name}</h5>
                    <div className="text-[11px] font-sans text-gray-400 mt-1">
                      Lead Comm: <strong className="text-white">{squad.lead}</strong>
                    </div>

                    {/* Duty card description */}
                    <div className="p-2.5 bg-gray-950 rounded-xl border border-white/5 text-[10.5px] font-mono text-gray-400 mt-3 flex items-start gap-1.5">
                      <span className="text-emerald-500">&gt;</span>
                      <div>
                        <span className="text-gray-500">ASSIGNMENT:</span> {squad.activeTask}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5 flex flex-col gap-2">
                    {/* Capacity metric */}
                    <div className="space-y-1">
                      <div className="flex justify-between font-mono text-[9px] text-gray-500 uppercase">
                        <span>HEARTBEAT WORKLOAD SYSTEM</span>
                        <span className="text-emerald-400 font-bold">{squad.load}% LOAD</span>
                      </div>
                      <div className="h-1.5 w-full bg-gray-950 rounded-full overflow-hidden border border-white/5">
                        <div 
                          className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                          style={{ width: `${squad.load}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-1 text-[10px] font-mono">
                      <span className="text-gray-500">STRENGTH: {squad.strength} MEN</span>
                      
                      {/* Dynamic simulation button to ping the squad */}
                      <button
                        type="button"
                        onClick={() => handlePingSquad(squad.id)}
                        disabled={pingedSquadId === squad.id}
                        className="px-2.5 py-1 bg-gray-950 text-gray-300 font-bold border border-white/10 rounded-lg hover:border-emerald-500 hover:text-emerald-400 hover:bg-emerald-950/20 transition-all cursor-pointer flex items-center gap-1 shrink-0"
                      >
                        {pingedSquadId === squad.id ? (
                          <>
                            <Loader2 className="h-2.5 w-2.5 animate-spin text-emerald-400" />
                            PINGING...
                          </>
                        ) : (
                          <>
                            <Send className="h-2.5 w-2.5" />
                            TEST HEARTBEAT
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Simulated task dispatcher */}
            <div className="mt-8 p-5 bg-emerald-950/10 border border-emerald-900/25 rounded-2xl">
              <span className="text-[10px] font-mono text-emerald-400 block tracking-widest uppercase font-black mb-1">
                SQUADRON BROADCAST TERMINAL (SIMULATED HQ COMMANDER)
              </span>
              <p className="text-xs text-gray-400 leading-relaxed max-w-3xl">
                Simulate broadcasting custom orders to all 24 security and host reception squads on the ground. Input guidelines below:
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mt-4">
                <input 
                  type="text"
                  placeholder="Enter custom duty orders (e.g. Allocate Barrack 5 to Pune Swarm crew)..."
                  value={customCommand}
                  onChange={(e) => setCustomCommand(e.target.value)}
                  className="flex-grow p-3 bg-gray-900/90 border border-white/10 rounded-xl text-xs font-mono text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!customCommand) return;
                    // Trigger broadcast modal state or list modifier
                    setSquadsList(prev => 
                      prev.map((sq, i) => {
                        if (i === 0) {
                          return {
                            ...sq,
                            activeTask: customCommand,
                            status: "Override Command Accepted",
                            load: 99
                          };
                        }
                        return sq;
                      })
                    );
                    setCustomCommand("");
                    alert("A simulated high-level override signal has been broadcasted to RoboWars Squad!");
                  }}
                  className="px-5 py-3 bg-emerald-500 text-gray-950 font-black font-mono text-xs rounded-xl hover:bg-emerald-400 transition-all cursor-pointer tracking-wider shrink-0"
                >
                  DECREE OVERRIDE BROADCAST
                </button>
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
