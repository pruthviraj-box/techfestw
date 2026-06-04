import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import EventsSection from "./components/EventsSection";
import StoreSection from "./components/StoreSection";
import SponsorsSection from "./components/SponsorsSection";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import LoginModal from "./components/LoginModal";
import EyeOpeningIntro from "./components/EyeOpeningIntro";
import { CartItem, Product, EventRegistration, UserSession } from "./types";
import { Sparkles } from "lucide-react";

export default function App() {
  const [eyeOpeningActive, setEyeOpeningActive] = useState<boolean>(() => {
    try {
      return !sessionStorage.getItem("techfest_eye_opened");
    } catch {
      return true;
    }
  });
  const [activeTab, setActiveTab] = useState<string>("home");
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [loginOpen, setLoginOpen] = useState<boolean>(false);

  // User session state backed by local storage
  const [user, setUser] = useState<UserSession | null>(() => {
    try {
      const saved = localStorage.getItem("techfest_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  
  // Cart state backed by local storage
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem("techfest_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Registrations state backed by local storage
  const [registrations, setRegistrations] = useState<EventRegistration[]>(() => {
    try {
      const saved = localStorage.getItem("techfest_registrations");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Persist State loops
  useEffect(() => {
    localStorage.setItem("techfest_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("techfest_registrations", JSON.stringify(registrations));
  }, [registrations]);

  // Cart helper actions
  const addToCart = (product: Product, size?: string) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === size
      );

      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx].quantity += 1;
        return next;
      } else {
        const uniqueId = "cart-item-" + Math.floor(Math.random() * 1000000);
        return [...prev, { id: uniqueId, product, quantity: 1, selectedSize: size }];
      }
    });
    setCartOpen(true);
  };

  const updateCartQty = (itemId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity: qty } : item))
    );
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const onRegisterEvent = (registration: EventRegistration) => {
    setRegistrations((prev) => {
      // prevent duplicate
      const exists = prev.some((reg) => reg.eventId === registration.eventId);
      if (exists) return prev;
      return [...prev, registration];
    });
  };

  return (
    <>
      <div className={`min-h-screen bg-[#070914] text-white relative font-sans select-none flex flex-col justify-between overflow-x-hidden transition-all duration-[1200ms] ${eyeOpeningActive ? "blur-lg scale-[0.99]" : "blur-none"}`}>
      
      {/* IMMERSIVE UI BACKGROUND ATMOSPHERE (Extracted from specification) */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Background Cyber Video Loop */}
        <video 
          className="absolute inset-0 w-full h-full object-cover opacity-85 pointer-events-none mix-blend-screen"
          src="https://res.cloudinary.com/dsldkqzjm/video/upload/v1780478194/kling_20260603_Image_to_Video__4261_0_1_xchvin.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        {/* High intensity glowing ambient backdrop lights */}
        {/* Top Right Blue/Cyan Super Glow */}
        <div className="absolute top-[-15%] right-[-10%] w-[500px] sm:w-[1000px] h-[500px] sm:h-[1000px] bg-cyan-400/40 rounded-full blur-[140px]"></div>
        
        {/* Top-Middle Teal Glow */}
        <div className="absolute top-[10%] left-[20%] w-[400px] sm:w-[800px] h-[400px] sm:h-[800px] bg-teal-400/25 rounded-full blur-[130px]"></div>
        
        {/* Bottom Left Vibrant Purple Glow */}
        <div className="absolute bottom-[-15%] left-[-10%] w-[450px] sm:w-[900px] h-[450px] sm:h-[900px] bg-purple-500/30 rounded-full blur-[120px]"></div>
        
        {/* Center Accent Bright Neon Spark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[700px] h-[400px] sm:h-[700px] bg-sky-450/20 rounded-full blur-[130px]"></div>
        
        {/* High precision aesthetic grid overlay lines - brighter alignment */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.055)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      {/* Decorative Corner Wireframes (From Immersive UI specification mockup) */}
      <div className="absolute top-0 left-0 w-16 sm:w-32 h-16 sm:h-32 border-t border-l border-white/5 m-4 sm:m-8 pointer-events-none z-10"></div>
      <div className="absolute bottom-0 right-0 w-16 sm:w-32 h-16 sm:h-32 border-b border-r border-white/5 m-4 sm:m-8 pointer-events-none z-10"></div>

      {/* Main Header Routing */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        cart={cart}
        setCartOpen={setCartOpen}
        user={user}
        setUser={setUser}
        setLoginOpen={setLoginOpen}
      />

      {/* Router Views Container */}
      <main className="relative z-10 flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        
        {activeTab === "home" && (
          <div className="flex flex-col gap-12 sm:gap-16">
            
            {/* Custom Interactive Anniversary Title */}
            <div className="text-center pt-4">
              <div className="inline-block px-4 py-1.5 border border-cyan-500/30 bg-cyan-500/10 rounded-full mb-3 shadow-[0_0_15px_rgba(14,165,233,0.1)]">
                <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.3em] uppercase text-cyan-400">
                  ⚡ 30TH ANNIVERSARY SPECIAL EDITION
                </span>
              </div>
            </div>

            {/* Standard Hero Header countdown counters */}
            <HeroSection setActiveTab={setActiveTab} />



            {/* Micro-interactive testimonials or mini-grid display */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-cyan-950/10 via-purple-950/10 to-gray-950 border border-gray-900 flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-purple-950 text-purple-400 shrink-0">
                  <Sparkles className="h-5 w-5 animate-spin" style={{ animationDuration: '4s' }} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white font-display uppercase tracking-wider">Secure Digital Pass Generation Active Now</h4>
                  <p className="text-xs text-gray-550">Authenticate your academic coordinates to claim virtual credentials and system clearance.</p>
                </div>
              </div>

              <div className="flex gap-2 shrink-0">
                <button
                  id="home-go-register"
                  onClick={() => setLoginOpen(true)}
                  className="px-5 py-3 rounded-lg bg-white text-black font-bold uppercase tracking-widest hover:scale-105 transition-transform text-xs font-mono cursor-pointer"
                >
                  Sign In to Claim
                </button>
              </div>
            </div>

          </div>
        )}

        {/* Dynamic portal routing panels */}
        {activeTab === "events" && (
          <EventsSection 
            registrations={registrations} 
            onRegisterEvent={onRegisterEvent} 
          />
        )}

        {activeTab === "store" && (
          <StoreSection 
            cart={cart}
            addToCart={addToCart}
            updateCartQty={updateCartQty}
            removeFromCart={removeFromCart}
            clearCart={clearCart}
            setCartOpen={setCartOpen}
            cartOpen={cartOpen}
          />
        )}

        {activeTab === "sponsors" && (
          <SponsorsSection />
        )}

        {activeTab === "about" && (
          <AboutSection />
        )}

        {activeTab === "contact" && (
          <ContactSection />
        )}

      </main>

      {/* High-Contrast Interactive Bottom Ticker Frame (Exactly matches original Immersive UI HTML footer) */}
      <footer className="relative z-10 grid grid-cols-1 md:grid-cols-3 items-center md:items-end px-6 sm:px-12 py-6 sm:py-8 border-t border-white/5 bg-gray-950/40 gap-4 mt-8">
        
        {/* Left Col: Brief social layout indicator */}
        <div className="flex items-center gap-3.5 justify-center md:justify-start">
          <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block font-bold">IIT B DESIGN HQ</div>
          <span className="text-gray-800">•</span>
          <span className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">SOVEREIGN PORTAL VER. 2026.04</span>
        </div>

        {/* Center Col: Status Indicator pulsing */}
        <div className="flex flex-col items-center justify-center border-y md:border-y-0 md:border-x border-white/5 py-3 md:py-0 px-4 sm:px-8">
          <div className="flex items-center space-x-3 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444] animate-pulse"></span>
            <span className="text-[10px] font-extrabold tracking-[0.2em] uppercase text-white">Live Event Ticker</span>
          </div>
          <p className="text-[9px] text-white/50 tracking-widest uppercase font-mono">RoboWars Heavyweight Qualifiers Phase 1 Active</p>
        </div>

        {/* Right Col: Coordinate Data for IIT Bombay Powai location */}
        <div className="flex flex-col items-center md:items-end text-center md:text-right">
          <div className="text-xs font-mono text-cyan-400 mb-0.5 tracking-wide">19.1334° N, 72.9133° E</div>
          <div className="text-[10px] font-extrabold text-white/30 uppercase tracking-[0.2em]">Powai, Mumbai, India</div>
        </div>

      </footer>

      {/* Extra standard layout with links and legal */}
      <Footer setActiveTab={setActiveTab} />

      {/* Futuristic animated holographic login sequence modal portals */}
      <LoginModal 
        isOpen={loginOpen} 
        onClose={() => setLoginOpen(false)} 
        onLoginSuccess={(session) => setUser(session)} 
      />

      </div>

      {eyeOpeningActive && (
        <EyeOpeningIntro onComplete={() => { sessionStorage.setItem("techfest_eye_opened", "true"); setEyeOpeningActive(false); }} />
      )}
    </>
  );
}
