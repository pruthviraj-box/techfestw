import React, { useState } from "react";
import { 
  Search, 
  Sparkles, 
  Calendar, 
  MapPin, 
  Trophy, 
  Clock, 
  SlidersHorizontal,
  ChevronRight,
  X,
  PlusCircle,
  FileText,
  UserCheck
} from "lucide-react";
import { EVENTS_DATA } from "../data";
import { TechEvent, EventRegistration } from "../types";

interface EventsSectionProps {
  registrations: EventRegistration[];
  onRegisterEvent: (registration: EventRegistration) => void;
}

type CategoryFilter = "all" | "competition" | "workshop" | "exhibition" | "lecture" | "live";

export default function EventsSection({ registrations, onRegisterEvent }: EventsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEvent, setSelectedEvent] = useState<TechEvent | null>(null);
  
  // Registration Form States
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regCollege, setRegCollege] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regSuccess, setRegSuccess] = useState(false);

  // Filters logic
  const filteredEvents = EVENTS_DATA.filter((evt) => {
    // 1. Category filter
    let matchesCategory = true;
    if (activeCategory === "live") {
      matchesCategory = !!evt.isLive;
    } else if (activeCategory !== "all") {
      matchesCategory = evt.category === activeCategory;
    }

    // 2. Search filter
    const matchesSearch = 
      evt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.subcategory.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const isAlreadyRegistered = (eventId: string) => {
    return registrations.some((reg) => reg.eventId === eventId);
  };

  const getRegistrationDetails = (eventId: string) => {
    return registrations.find((reg) => reg.eventId === eventId);
  };

  const handleRegisterSubmit = (e: React.FormEvent, eventId: string) => {
    e.preventDefault();
    if (!regName || !regEmail || !regCollege || !regPhone) return;

    const newReg: EventRegistration = {
      eventId,
      name: regName,
      email: regEmail,
      college: regCollege,
      phone: regPhone,
      registeredAt: new Date().toISOString()
    };

    onRegisterEvent(newReg);
    setRegSuccess(true);
    
    // reset form fields
    setRegName("");
    setRegEmail("");
    setRegCollege("");
    setRegPhone("");

    // clear notice after 4 seconds
    setTimeout(() => {
      setRegSuccess(false);
    }, 4000);
  };

  const openEventDetails = (evt: TechEvent) => {
    setSelectedEvent(evt);
  };

  return (
    <div className="py-8 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Navigation/Filter title */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8 border-b border-gray-900 pb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black font-display text-white tracking-tight flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-cyan-400" />
              FESTIVAL SCHEDULERS & EVENTS
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 font-sans mt-1">
              Filter by technical categories or examine real-time <span className="text-cyan-400 font-bold font-mono">NOW LIVE</span> events unfolding at our IIT Bombay campuses.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search competitions, coding..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-950 border border-gray-800 focus:border-cyan-500 rounded-xl text-sm font-sans text-white placeholder-gray-500 outline-none transition-all"
            />
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
          </div>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {[
            { id: "all", label: "All Sprints" },
            { id: "live", label: "Now Live ⚡", isSpecial: true },
            { id: "competition", label: "Competitions" },
            { id: "workshop", label: "Workshops" },
            { id: "lecture", label: "Lectures" },
            { id: "exhibition", label: "Exhibitions" },
          ].map((tab) => (
            <button
              id={`filter-btn-${tab.id}`}
              key={tab.id}
              onClick={() => setActiveCategory(tab.id as CategoryFilter)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold font-mono uppercase tracking-wider transition-all cursor-pointer border ${
                activeCategory === tab.id
                  ? tab.isSpecial 
                    ? "bg-emerald-950 text-emerald-400 border-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.2)]"
                    : "bg-cyan-950 text-cyan-400 border-cyan-500 shadow-[0_0_12px_rgba(14,165,233,0.2)]"
                  : tab.isSpecial
                    ? "bg-gray-900/40 text-emerald-500/80 border-gray-800 hover:border-emerald-900/50"
                    : "bg-gray-900/40 text-gray-400 border-gray-850 hover:border-gray-800 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Live Filter Warning Banner when empty */}
        {filteredEvents.length === 0 && (
          <div className="p-8 text-center rounded-2xl bg-gray-950 border border-gray-900 max-w-lg mx-auto my-12">
            <SlidersHorizontal className="h-10 w-10 text-gray-700 mx-auto mb-4" />
            <h4 className="text-base font-bold text-gray-300">No Events Match Filters</h4>
            <p className="text-xs text-gray-500 mt-2 font-sans">
              We couldn't locate any workshops or exhibitions with those parameters. Try clearing your query or switching back to 'All Sprints'.
            </p>
            <button
              onClick={() => { setActiveCategory("all"); setSearchQuery(""); }}
              className="mt-4 px-4 py-2 bg-gray-900 hover:bg-gray-800 text-xs font-semibold text-white rounded-lg transition-all cursor-pointer"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* Events Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((evt) => {
            const registered = isAlreadyRegistered(evt.id);
            return (
              <div
                id={`event-card-${evt.id}`}
                key={evt.id}
                className={`flex flex-col rounded-2xl bg-gray-950 border transition-all duration-300 group overflow-hidden ${
                  evt.isLive 
                    ? "border-emerald-900/50 hover:border-emerald-700 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]" 
                    : "border-gray-900 hover:border-gray-850 hover:shadow-[0_0_15px_rgba(14,165,233,0.05)]"
                }`}
              >
                {/* Event Image Banner with floating indicators */}
                <div className="relative h-48 w-full bg-gray-900 overflow-hidden shrink-0">
                  <img
                    src={evt.image}
                    alt={evt.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Category badging */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
                    <span className="px-2.5 py-1 text-[10px] font-mono font-bold uppercase rounded bg-gray-950/80 text-cyan-400 border border-cyan-900/40 backdrop-blur-sm">
                      {evt.subcategory}
                    </span>
                    {evt.isLive && (
                      <span className="flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono font-bold uppercase rounded bg-emerald-950 text-emerald-400 border border-emerald-555 backdrop-blur-sm shadow-[0_0_8px_rgba(16,185,129,0.4)]">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-450 animate-ping"></span>
                        LIVE NOW
                      </span>
                    )}
                  </div>

                  {evt.prizePool && (
                    <div className="absolute bottom-3 right-3 px-2.5 py-1 text-[11px] font-mono font-bold rounded bg-gray-950/90 text-yellow-500 border border-yellow-800/20 backdrop-blur-sm flex items-center gap-1">
                      <Trophy className="h-3.5 w-3.5 text-yellow-500" />
                      {evt.prizePool} PRIZE
                    </div>
                  )}
                </div>

                {/* Card details body */}
                <div className="p-5 flex-1 flex flex-col gap-4 justify-between bg-gradient-to-b from-gray-950 to-gray-950/50">
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500">
                      {evt.category} PHASE
                    </span>
                    <h3 className="text-lg font-bold font-display text-white leading-snug group-hover:text-cyan-400 transition-colors">
                      {evt.title}
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed line-clamp-3">
                      {evt.description}
                    </p>
                  </div>

                  <div className="border-t border-gray-900/60 pt-4 flex flex-col gap-2 text-xs text-gray-500 font-mono">
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-gray-650" />
                      <span>{evt.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-cyan-500" />
                      <span className="text-gray-450 leading-none">{evt.venue}</span>
                    </div>
                  </div>

                  {/* Secondary stats & CTAs */}
                  <div className="flex items-center justify-between border-t border-gray-900/60 pt-4 gap-3 mt-1.5">
                    <span className="text-[11px] font-mono text-gray-500">
                      <strong>{evt.registrationsCount + (registered ? 1 : 0)}</strong> registered
                    </span>

                    <button
                      id={`evt-btn-${evt.id}`}
                      onClick={() => openEventDetails(evt)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold font-mono tracking-wider transition-all cursor-pointer ${
                        registered 
                          ? "bg-green-950 text-green-400 border border-green-800/40" 
                          : "bg-gray-900 text-cyan-400 hover:bg-gray-800 hover:text-white border border-gray-800"
                      }`}
                    >
                      {registered ? "✓ Registered" : "View & Register"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* DETAILS MODAL DRAWER OVERLAY */}
        {selectedEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/80 backdrop-blur-sm animate-fadeIn">
            <div className="relative w-full max-w-2xl rounded-2xl bg-gray-900 border border-gray-800 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
              
              {/* Modal header details */}
              <div className="p-5 border-b border-gray-950 bg-gray-950 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-cyan-950 border border-cyan-850 flex items-center justify-center">
                    <PlusCircle className="h-4.5 w-4.5 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white font-display uppercase tracking-wider">{selectedEvent.title}</h3>
                    <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">{selectedEvent.category} • {selectedEvent.subcategory}</p>
                  </div>
                </div>
                <button
                  id="close-modal-btn"
                  onClick={() => { setSelectedEvent(null); setRegSuccess(false); }}
                  className="p-1 px-2.5 rounded bg-gray-900 text-gray-400 hover:text-white transition-colors cursor-pointer border border-gray-850 text-sm font-semibold"
                >
                  ✖
                </button>
              </div>

              {/* Modal Scroll Content */}
              <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-6">
                
                {/* Hero graphic */}
                <div className="relative h-48 w-full bg-gray-950 rounded-xl overflow-hidden shrink-0">
                  <img
                    src={selectedEvent.image}
                    alt={selectedEvent.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  {selectedEvent.isLive && (
                    <span className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-mono font-bold tracking-widest shadow-lg">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-450 animate-ping"></span>
                      LIVE EVENT TRACK ACTIVE
                    </span>
                  )}
                  {selectedEvent.timelineStep && (
                    <div className="absolute bottom-3 left-3 px-3 py-1 rounded bg-gray-900/90 text-cyan-400 border border-cyan-900/30 text-[10px] font-mono">
                      STATUS: {selectedEvent.timelineStep}
                    </div>
                  )}
                </div>

                {/* Descriptions */}
                <div className="flex flex-col gap-2">
                  <h4 className="text-xs font-mono tracking-widest uppercase text-cyan-400">Festival Curriculum</h4>
                  <p className="text-sm text-gray-300 leading-relaxed font-sans">{selectedEvent.longDescription}</p>
                </div>

                {/* Spliced details grid */}
                <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-gray-950 border border-gray-950 font-mono text-xs">
                  <div>
                    <span className="text-gray-550 block mb-0.5 uppercase tracking-wide">VENUE TIMING</span>
                    <strong className="text-gray-250 block">{selectedEvent.time}</strong>
                    <span className="text-gray-500 block mt-0.5">{selectedEvent.date}</span>
                  </div>
                  <div>
                    <span className="text-gray-550 block mb-0.5 uppercase tracking-wide">LOCATION LAB</span>
                    <strong className="text-gray-250 block">{selectedEvent.venue}</strong>
                  </div>
                  {selectedEvent.prizePool && (
                    <div className="col-span-2 border-t border-gray-900 pt-3">
                      <span className="text-amber-500 tracking-wide font-bold block mb-0.5 flex items-center gap-1">
                        <Trophy className="h-4 w-4" />
                        PREMIUM BREAKTHROUGH PRIZE POOL
                      </span>
                      <strong className="text-lg text-white font-display">{selectedEvent.prizePool}</strong>
                    </div>
                  )}
                </div>

                {/* REGISTRATION OR SUBMISSION WINDOW */}
                <div className="border-t border-gray-950 pt-5 mt-2">
                  {isAlreadyRegistered(selectedEvent.id) ? (
                    // Customer already locked
                    <div className="p-5 rounded-xl bg-green-950/20 border border-green-900/30 text-center flex flex-col gap-3 items-center">
                      <div className="h-10 w-10 rounded-full bg-green-950 flex items-center justify-center text-green-400">
                        <UserCheck className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-green-400">Entry Pass Authenticated</h4>
                        <p className="text-xs text-gray-450 mt-1">Your registration badge has been locked into LocalStorage under IIT Bombay protocols.</p>
                      </div>

                      {/* Ticket Summary receipt layout */}
                      <div className="mt-3 w-full max-w-sm rounded-lg bg-gray-950 p-4 text-left border border-gray-800 border-dashed font-mono uppercase text-[11px] text-gray-500 flex flex-col gap-1.5">
                        <div className="flex justify-between">
                          <span>Registrant:</span>
                          <strong className="text-gray-300">{getRegistrationDetails(selectedEvent.id)?.name}</strong>
                        </div>
                        <div className="flex justify-between">
                          <span>College Hub:</span>
                          <strong className="text-cyan-400 font-sans">{getRegistrationDetails(selectedEvent.id)?.college}</strong>
                        </div>
                        <div className="flex justify-between">
                          <span>Ticket Reference:</span>
                          <strong className="text-indigo-400">IITB-TF-{selectedEvent.id.toUpperCase()}</strong>
                        </div>
                        <div className="border-t border-gray-900 my-2 pt-2 text-center text-gray-600 text-[9px] tracking-widest font-mono">
                          ||||| | ||| || |||| || ||| ||||||| 
                        </div>
                      </div>
                    </div>
                  ) : selectedEvent.registrationOpen ? (
                    // Submission form
                    <div className="flex flex-col gap-4">
                      <div>
                        <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                          <FileText className="h-4.5 w-4.5 text-cyan-400" />
                          Registration Entry Console
                        </h4>
                        <p className="text-xs text-gray-500 mt-1">Provide contact details to receive your customized digital ticket barcode voucher.</p>
                      </div>

                      <form onSubmit={(e) => handleRegisterSubmit(e, selectedEvent.id)} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-mono text-gray-500 uppercase">Your Name *</label>
                          <input
                            type="text"
                            required
                            placeholder="Alex Mercer"
                            value={regName}
                            onChange={(e) => setRegName(e.target.value)}
                            className="bg-gray-950 border border-gray-800 focus:border-cyan-500 rounded-lg p-2.5 text-xs text-white placeholder-gray-600 outline-none transition-all"
                          />
                        </div>

                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-mono text-gray-500 uppercase">Email Address *</label>
                          <input
                            type="email"
                            required
                            placeholder="alex@university.edu"
                            value={regEmail}
                            onChange={(e) => setRegEmail(e.target.value)}
                            className="bg-gray-950 border border-gray-800 focus:border-cyan-500 rounded-lg p-2.5 text-xs text-white placeholder-gray-600 outline-none transition-all"
                          />
                        </div>

                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-mono text-gray-500 uppercase">College / Institution *</label>
                          <input
                            type="text"
                            required
                            placeholder="IIT Delhi"
                            value={regCollege}
                            onChange={(e) => setRegCollege(e.target.value)}
                            className="bg-gray-950 border border-gray-800 focus:border-cyan-500 rounded-lg p-2.5 text-xs text-white placeholder-gray-600 outline-none transition-all"
                          />
                        </div>

                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-mono text-gray-500 uppercase">Cell Contact Number *</label>
                          <input
                            type="tel"
                            required
                            placeholder="+91 90123 45678"
                            value={regPhone}
                            onChange={(e) => setRegPhone(e.target.value)}
                            className="bg-gray-950 border border-gray-800 focus:border-cyan-500 rounded-lg p-2.5 text-xs text-white placeholder-gray-600 outline-none transition-all"
                          />
                        </div>

                        <div className="col-span-1 sm:col-span-2 pt-2">
                          <button
                            id="reg-submit-btn"
                            type="submit"
                            className="w-full py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg font-bold text-gray-950 text-xs font-mono uppercase tracking-widest cursor-pointer hover:opacity-95"
                          >
                            Lock & Confirm Fest Pass
                          </button>
                        </div>
                      </form>

                      {regSuccess && (
                        <div className="p-4 bg-emerald-950/20 border border-emerald-900/40 text-emerald-400 rounded-lg text-xs font-mono text-center">
                          ✓ ENTRY LOCKED SUCCESSFULLY! Check barcode database below.
                        </div>
                      )}
                    </div>
                  ) : (
                    // Registration Closed
                    <div className="p-4 bg-gray-950 border border-gray-850 rounded-xl text-center text-xs text-gray-500 font-mono uppercase">
                      ⚠️ FEST REGISTRATION WINDOW EXPIRED FOR THIS SLOT
                    </div>
                  )}
                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
