import React, { useState, useEffect } from "react";
import { 
  Building, 
  Bed, 
  ShieldCheck, 
  Calendar, 
  Users, 
  MapPin, 
  Coins, 
  QrCode, 
  PlusCircle, 
  Clock, 
  FileText, 
  Activity, 
  Trash2, 
  Sparkles,
  Zap
} from "lucide-react";

interface AccommodationBooking {
  id: string;
  hostelName: string;
  roomNumber: string;
  visitorsCount: number;
  checkIn: string;
  checkOut: string;
  daysCount: number;
  totalCost: number;
  bookedAt: string;
  registrantName: string;
  registrantEmail: string;
}

// Mock Hostel Options with active room slots left
const HOSTEL_OPTIONS = [
  { id: "h15", name: "Hostel 15 (Triple Sharing - Male)", pricePerNight: 350, slotsLeft: 24, amenities: ["Wifi", "Hot Water", "Mattress", "Filtered Drinking Water"], rating: "4.8/5" },
  { id: "h16", name: "Hostel 16 (Triple Sharing - Female)", pricePerNight: 350, slotsLeft: 19, amenities: ["Wifi", "Hot Water", "Mattress", "Filtered Drinking Water"], rating: "4.9/5" },
  { id: "tansa", name: "Tansa House (Double Sharing - Co-Ed Block)", pricePerNight: 499, slotsLeft: 8, amenities: ["High Speed Fiber Wifi", "Hot Water AC Room", "Premium Laundry Service", "Personal Study Desk"], rating: "4.9/5" },
  { id: "ghouse", name: "Staff Guest House (Private Single Bed AC)", pricePerNight: 1200, slotsLeft: 3, amenities: ["AC Single Suite", "Private Meal Buffet Included", "Intercom Facility"], rating: "4.9/5" },
];

export default function AccommodationSection() {
  const [bookings, setBookings] = useState<AccommodationBooking[]>(() => {
    try {
      const saved = localStorage.getItem("techfest_accommodation_bookings");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Booking Form States
  const [selectedHostel, setSelectedHostel] = useState(HOSTEL_OPTIONS[0].id);
  const [visitors, setVisitors] = useState(1);
  const [checkIn, setCheckIn] = useState("2026-12-17");
  const [checkOut, setCheckOut] = useState("2026-12-21");
  const [registrantName, setRegistrantName] = useState("");
  const [registrantEmail, setRegistrantEmail] = useState("");
  const [paySuccess, setPaySuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Calc metrics
  const hostel = HOSTEL_OPTIONS.find(h => h.id === selectedHostel) || HOSTEL_OPTIONS[0];
  const date1 = new Date(checkIn);
  const date2 = new Date(checkOut);
  const diffTime = Math.abs(date2.getTime() - date1.getTime());
  const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
  const costPerPerson = hostel.pricePerNight * days;
  const grandTotal = costPerPerson * visitors;

  useEffect(() => {
    // Try to pre-fill from user session
    try {
      const savedUser = localStorage.getItem("techfest_user");
      if (savedUser) {
        const u = JSON.parse(savedUser);
        setRegistrantName(u.username || "");
        setRegistrantEmail(u.email || "");
      }
    } catch {
      // ignore
    }
  }, []);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem("techfest_accommodation_bookings", JSON.stringify(bookings));
  }, [bookings]);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!registrantName || !registrantEmail) {
      setErrorMsg("Please fill in registered name and email code.");
      return;
    }
    if (new Date(checkIn) >= new Date(checkOut)) {
      setErrorMsg("Check-out date must succeed Check-In date parameters.");
      return;
    }

    setPaySuccess(true);
    setErrorMsg("");

    const roomNumber = "B-" + (Math.floor(Math.random() * 400) + 101);
    const newBooking: AccommodationBooking = {
      id: "ACC-" + Math.floor(Math.random() * 90000 + 10000),
      hostelName: hostel.name,
      roomNumber,
      visitorsCount: visitors,
      checkIn,
      checkOut,
      daysCount: days,
      totalCost: grandTotal,
      bookedAt: new Date().toISOString(),
      registrantName,
      registrantEmail
    };

    setTimeout(() => {
      setBookings(prev => [newBooking, ...prev]);
      setPaySuccess(false);
      // Reset form variables where appropriate
      setVisitors(1);
    }, 1800);
  };

  const handleCancelBooking = (id: string) => {
    setBookings(prev => prev.filter(b => b.id !== id));
  };

  return (
    <div className="py-6 sm:py-8 animate-fadeIn">
      <div className="flex flex-col gap-8">
        
        {/* Section Header */}
        <div className="border-b border-gray-900 pb-6">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center font-bold text-gray-950">
              <Building className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-black font-display text-white tracking-tight uppercase">
                IIT BOMBAY ACCOMMODATION PORTAL
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 font-sans mt-0.5">
                Secure high-performance smart lodging inside the Powai academic student barracks and guest housing slots.
              </p>
            </div>
          </div>
        </div>

        {/* Accommodation Booking Panel Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Booking Request Box Form */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            <div className="p-6 sm:p-8 rounded-2xl bg-[#09090e] border border-cyan-800/20 shadow-2xl relative">
              <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-cyan-400/50 m-2 pointer-events-none"></div>
              
              <h3 className="text-base font-bold text-white font-display uppercase tracking-wider mb-6 flex items-center gap-2">
                <Bed className="h-5 w-5 text-cyan-400" />
                DOCK HOUSING UNIT REQUEST
              </h3>

              <form onSubmit={handleBookingSubmit} className="space-y-4">
                
                {/* Registrant details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">1. OPERATOR NAME *</label>
                    <input
                      type="text"
                      required
                      placeholder="Alex Mercer"
                      value={registrantName}
                      onChange={(e) => setRegistrantName(e.target.value)}
                      className="w-full bg-gray-950 border border-gray-850 focus:border-cyan-500 rounded-lg p-3 text-xs text-white placeholder-gray-600 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-purple-400 uppercase tracking-widest block font-bold">2. RECOVERY EMAIL *</label>
                    <input
                      type="email"
                      required
                      placeholder="alex@university.edu"
                      value={registrantEmail}
                      onChange={(e) => setRegistrantEmail(e.target.value)}
                      className="w-full bg-gray-950 border border-gray-850 focus:border-purple-500 rounded-lg p-3 text-xs text-white placeholder-gray-600 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Select Hostel Unit */}
                <div className="space-y-2">
                  <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block font-bold">3. SELECT BARRACK UNIT</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {HOSTEL_OPTIONS.map(opt => (
                      <button
                        type="button"
                        key={opt.id}
                        onClick={() => setSelectedHostel(opt.id)}
                        className={`p-3.5 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                          selectedHostel === opt.id
                            ? "bg-cyan-950/20 border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                            : "bg-gray-950 border-gray-850 hover:bg-gray-900/60"
                        }`}
                      >
                        <div className="flex items-start justify-between w-full">
                          <span className={`text-xs font-bold leading-tight ${selectedHostel === opt.id ? "text-cyan-400" : "text-gray-300"}`}>
                            {opt.name}
                          </span>
                          <span className="text-[10px] font-mono text-yellow-500 bg-yellow-950/30 px-1.5 py-0.5 rounded border border-yellow-800/10 font-bold">
                            ₹{opt.pricePerNight}/N
                          </span>
                        </div>
                        <div className="mt-3 flex items-center justify-between w-full font-mono text-[9.5px] text-gray-500">
                          <span>{opt.slotsLeft} SLOTS REMAINING</span>
                          <span className="text-emerald-400">{opt.rating}★</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Visitors count and Dates */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">N. VISITORS</label>
                    <div className="relative">
                      <input
                        type="number"
                        min="1"
                        max="10"
                        required
                        value={visitors}
                        onChange={(e) => setVisitors(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-full bg-gray-950 border border-gray-850 focus:border-cyan-500 rounded-lg p-3 text-xs text-white outline-none transition-all pl-9"
                      />
                      <Users className="absolute left-3 top-3.5 h-4 w-4 text-gray-600" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">CHECK-IN DATE</label>
                    <div className="relative">
                      <input
                        type="date"
                        required
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full bg-gray-950 border border-gray-850 focus:border-cyan-500 rounded-lg p-3 text-xs text-white outline-none transition-all pl-9 [color-scheme:dark]"
                      />
                      <Calendar className="absolute left-3 top-3.5 h-4 w-4 text-gray-600 pointer-events-none" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">CHECK-OUT DATE</label>
                    <div className="relative">
                      <input
                        type="date"
                        required
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full bg-gray-950 border border-gray-850 focus:border-cyan-500 rounded-lg p-3 text-xs text-white outline-none transition-all pl-9 [color-scheme:dark]"
                      />
                      <Calendar className="absolute left-3 top-3.5 h-4 w-4 text-gray-600 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Expenses Summary breakdown box */}
                <div className="p-4 rounded-xl bg-gray-950 border border-gray-850/80 font-mono text-xs text-gray-500 space-y-2 mt-4">
                  <div className="flex justify-between">
                    <span>Active Lodging Selection:</span>
                    <strong className="text-gray-300 font-sans truncate max-w-[200px]">{hostel.name}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Nights Duration:</span>
                    <strong className="text-gray-300">{days} Night(s)</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Base rate mapping:</span>
                    <strong className="text-cyan-400">₹{hostel.pricePerNight} / Night / Visitor</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Cost multiplier calculation:</span>
                    <strong className="text-gray-300">₹{hostel.pricePerNight} x {days} N x {visitors} Visitors</strong>
                  </div>
                  <div className="border-t border-gray-900 pt-2 flex justify-between text-sm">
                    <span className="text-gray-400 font-bold">TOTAL RESERVATION COST:</span>
                    <strong className="text-emerald-400 font-bold">₹{grandTotal}</strong>
                  </div>
                </div>

                {errorMsg && (
                  <p className="text-xs text-rose-400 font-mono uppercase bg-rose-950/20 p-2.5 rounded border border-rose-900/30">
                    ⚠️ {errorMsg}
                  </p>
                )}

                {paySuccess ? (
                  <div className="p-4 bg-cyan-950/20 border border-cyan-800/40 text-cyan-400 rounded-xl text-center space-y-2">
                    <Activity className="h-5 w-5 text-cyan-400 animate-spin mx-auto" />
                    <p className="text-xs font-mono uppercase font-bold">AUTHORIZING WALLET TRANSACTION NODE LOGS...</p>
                  </div>
                ) : (
                  <button
                    type="submit"
                    className="w-full py-4.5 bg-gradient-to-r from-cyan-500 via-sky-500 to-purple-600 text-gray-950 font-bold font-mono text-xs uppercase tracking-widest rounded-xl cursor-pointer hover:opacity-95 shadow-md flex items-center justify-center gap-2 mt-6"
                  >
                    Transmit Quantum Ledger Booking
                    <Coins className="h-4.5 w-4.5 fill-gray-950 text-gray-950" />
                  </button>
                )}

              </form>
            </div>

          </div>

          {/* Guidelines Sidebar or Active Boarding Tickets */}
          <div className="lg:col-span-5 flex flex-col gap-6">

            {/* Part A: Active Boarding Passes / Registered Bookings */}
            <div className="p-6 rounded-2xl bg-gray-950 border border-gray-900 flex flex-col gap-4">
              <h3 className="text-sm font-bold font-display uppercase tracking-wider text-white flex items-center gap-1.5 border-b border-gray-900 pb-3">
                <QrCode className="h-4.5 w-4.5 text-purple-400" />
                ACTIVE GATE HOUSING TICKETS
              </h3>

              {bookings.length === 0 ? (
                <div className="py-12 border border-dashed border-gray-850 rounded-xl text-center text-xs text-gray-500 font-mono uppercase">
                  No active booking receipts registered on this local terminal index.
                </div>
              ) : (
                <div className="flex flex-col gap-4 max-h-[480px] overflow-y-auto pr-1">
                  {bookings.map(book => (
                    <div 
                      key={book.id}
                      className="rounded-xl border border-dashed border-cyan-800/40 bg-[#07070a]/90 p-4.5 font-mono uppercase text-[10.5px] text-gray-500 relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 w-8 h-8 flex items-center justify-center">
                        <button 
                          onClick={() => handleCancelBooking(book.id)}
                          className="p-1.5 text-gray-600 hover:text-rose-400 cursor-pointer transition-colors"
                          title="Revoke Node Pass"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="flex items-center gap-1.5 text-cyan-400 font-bold mb-3">
                        <Building className="h-4 w-4 shrink-0" />
                        <span>BOOKING REFERENCE: {book.id}</span>
                      </div>

                      <div className="space-y-1.5 border-b border-gray-900 pb-3 mb-3">
                        <div className="flex justify-between">
                          <span>Registrant:</span>
                          <strong className="text-white font-sans">{book.registrantName}</strong>
                        </div>
                        <div className="flex justify-between">
                          <span>Unit Block:</span>
                          <strong className="text-cyan-450">{book.hostelName}</strong>
                        </div>
                        <div className="flex justify-between">
                          <span>Assigned Room:</span>
                          <strong className="text-gray-300">{book.roomNumber}</strong>
                        </div>
                        <div className="flex justify-between font-sans normal-case text-gray-500">
                          <span>Duration Index:</span>
                          <strong className="text-gray-400 font-mono uppercase">{book.checkIn} to {book.checkOut} ({book.daysCount} N)</strong>
                        </div>
                        <div className="flex justify-between">
                          <span>Occupants Count:</span>
                          <strong className="text-white">{book.visitorsCount}</strong>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <span className="text-[9px] block">LEDGER STATUS</span>
                          <strong className="text-emerald-400 text-xs font-black">✓ PAID & VERIFIED</strong>
                        </div>
                        <div className="p-1 px-1.5 bg-white rounded flex items-center justify-center border border-gray-950 scale-95 origin-right">
                          {/* barcode simulator representation */}
                          <div className="flex flex-col items-center">
                            <span className="font-mono text-[9px] font-black text-black leading-none tracking-widest px-1">BARCODE_UNIT_LOCKED</span>
                            <span className="text-[6px] tracking-[0.3em] font-black text-black leading-none mt-1">|||| | | ||| | || |||| | ||</span>
                          </div>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Part B: Security instructions */}
            <div className="p-6 rounded-2xl bg-gray-950 border border-gray-900 flex flex-col gap-4">
              <h3 className="text-xs font-mono tracking-widest text-cyan-400 uppercase font-black">CAMPUS SECURITY RULES</h3>
              <ul className="space-y-3 font-sans text-xs text-gray-500 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
                  <span><strong>Carry Physical College ID card</strong>: Original university credentials are strictly verified at IIT Bombay security gates.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
                  <span><strong>Personal items notice</strong>: Carry lock, towels, mosquito repellent, and water container bottles for self-sanitation comfort.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-450 mt-1.5 shrink-0"></span>
                  <span><strong>Curfew Protocol</strong>: Hostel access entry and exit points are secured between 11:30 PM & 05:00 AM daily.</span>
                </li>
              </ul>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
