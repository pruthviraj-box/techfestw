import React, { useState } from "react";
import { 
  Instagram, 
  Youtube, 
  Linkedin, 
  Facebook, 
  Twitter, 
  MessageCircle, 
  ShoppingCart, 
  Menu, 
  X,
  Zap,
  Store,
  Info,
  Handshake,
  Phone,
  Compass,
  User,
  LogOut,
  ShieldCheck,
  Building,
  TrendingUp
} from "lucide-react";
import { CartItem, UserSession } from "../types";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cart: CartItem[];
  setCartOpen: (open: boolean) => void;
  user: UserSession | null;
  setUser: (user: UserSession | null) => void;
  setLoginOpen: (open: boolean) => void;
}

export default function Header({ 
  activeTab, 
  setActiveTab, 
  cart, 
  setCartOpen,
  user,
  setUser,
  setLoginOpen
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);

  const navigationItems = [
    { id: "home", label: "Home", icon: Compass },
    { id: "events", label: "Events", icon: Zap },
    { id: "contact", label: "Contact", icon: Phone },
    { id: "about", label: "About", icon: Info },
    { id: "sponsors", label: "Sponsors", icon: Handshake },
    { id: "store", label: "Store", icon: Store },
  ];

  const socialLinks = [
    { name: "Instagram", url: "https://instagram.com/techfest_iitb", icon: Instagram, color: "hover:text-pink-500 hover:shadow-[0_0_15px_rgba(236,72,153,0.3)]" },
    { name: "YouTube", url: "https://youtube.com/techfestiitbombay", icon: Youtube, color: "hover:text-red-500 hover:shadow-[0_0_15px_rgba(239,68,68,0.3)]" },
    { name: "LinkedIn", url: "https://linkedin.com/company/techfest", icon: Linkedin, color: "hover:text-blue-500 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]" },
    { name: "Facebook", url: "https://facebook.com/techfestiitbombay", icon: Facebook, color: "hover:text-blue-600 hover:shadow-[0_0_15px_rgba(37,99,235,0.3)]" },
    { name: "WhatsApp", url: "https://wa.me/919876543210", icon: MessageCircle, color: "hover:text-green-500 hover:shadow-[0_0_15px_rgba(34,197,94,0.3)]" },
    { name: "X (Twitter)", url: "https://x.com/techfest_iitb", icon: Twitter, color: "hover:text-white hover:shadow-[0_0_15px_rgba(255,255,255,0.3)]" },
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-800 bg-gray-950/90 backdrop-blur-md">
      {/* Top Banner with Festival Announcement - High Precision Accent lines */}
      <div className="relative overflow-hidden bg-gradient-to-r from-cyan-950 via-gray-950 to-purple-950 px-4 py-1 text-center text-xs tracking-wider border-b border-cyan-900/40">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        <div className="relative flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto gap-2 text-gray-400 font-mono">
          <span className="text-[10px] sm:text-xs">
            ⚡ GATEWAY TO FUTURE INNOVATIONS • <span className="text-cyan-400 font-medium font-display uppercase font-bold tracking-widest">IIT BOMBAY HOST</span>
          </span>
          
          {/* Real-time auth connection stats */}
          <div className="flex items-center gap-4 text-[10px]">
            {user ? (
              <span className="text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-ping"></span>
                ACTIVE SQUAD: <strong className="text-white select-all font-sans lowercase">{user.email}</strong> (LVL {user.level})
              </span>
            ) : (
              <span className="text-yellow-500/90 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 bg-yellow-500 rounded-full animate-pulse"></span>
                GUEST SESSION MODE
              </span>
            )}
            
            <div className="hidden md:flex items-center gap-2 border-l border-gray-850 pl-3">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`transition-all duration-300 transform hover:scale-115 text-gray-450 ${item.color}`}
                  title={item.name}
                >
                  <item.icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Header Navigation */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo / Title Area */}
          <div 
            onClick={() => handleNavClick("home")}
            className="flex flex-col cursor-pointer select-none group justify-center py-2"
          >
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center font-bold text-gray-950 font-display text-lg tracking-wider group-hover:rotate-12 transition-transform duration-300">
                T
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold font-display tracking-wider text-white flex items-center gap-1">
                  TECHFEST <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">2026</span>
                </h1>
                <p className="hidden md:block text-[9.5px] font-mono tracking-widest uppercase text-cyan-400/80 -mt-1 font-bold">
                  Asia's Largest Science and Technology Festival
                </p>
              </div>
            </div>
            {/* Mobile Subtitle Display */}
            <p className="block md:hidden text-[8px] font-mono tracking-widest uppercase text-cyan-500/80 mt-0.5">
              Asia's Largest Science & Tech Festival
            </p>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  id={`nav-item-${item.id}`}
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 cursor-pointer hover:bg-gray-900/60 ${
                    isActive 
                      ? "text-cyan-400 bg-gray-900/90 border border-cyan-500/30 shadow-[0_0_15px_rgba(14,165,233,0.1)]" 
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? "text-cyan-400" : "text-gray-500"}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action Area: Shopping Cart & Mobile Menu Button */}
          <div className="flex items-center gap-3">
            
            {/* Portal Login Indicator / Trigger */}
            {user ? (
              <div className="flex items-center gap-2 px-3 py-1 bg-cyan-950/25 border border-cyan-550/20 rounded-xl relative group">
                <div className="hidden md:flex flex-col text-left">
                  <span className="text-[10px] font-mono text-cyan-400 font-extrabold uppercase tracking-wide leading-tight line-clamp-1 max-w-[110px]" title={user.username}>
                    {user.username}
                  </span>
                  <span className="text-[8px] font-mono text-purple-400 uppercase tracking-widest leading-none font-bold">
                    {user.role} (Lvl {user.level})
                  </span>
                </div>
                <button
                  id="header-logout-btn"
                  onClick={() => {
                    localStorage.removeItem("techfest_user");
                    setUser(null);
                  }}
                  className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-gray-900/60 rounded-lg transition-all cursor-pointer block"
                  title="Disconnect Security License"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                id="header-login-btn"
                onClick={() => setLoginOpen(true)}
                className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-650 text-gray-950 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] font-bold text-xs uppercase font-mono tracking-widest transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <User className="h-3.5 w-3.5 fill-gray-950 text-gray-950 stroke-[3px]" />
                <span className="hidden sm:inline">Sign In</span>
                <span className="sm:hidden">Login</span>
              </button>
            )}

            {/* Cart Trigger */}
            <button
              id="header-cart-btn"
              onClick={() => setCartOpen(true)}
              className="relative p-2.5 rounded-full border border-gray-800 bg-gray-900 hover:bg-gray-800 hover:border-gray-700 text-gray-300 hover:text-white transition-all cursor-pointer group"
              title="Open Merch Cart"
            >
              <ShoppingCart className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-[10px] font-bold text-gray-950 font-mono">
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg border border-gray-800 bg-gray-900 hover:bg-gray-800 text-gray-300 transition-all cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden w-full border-t border-gray-900 bg-gray-950/95 absolute top-full left-0 py-4 px-6 shadow-2xl flex flex-col gap-6 animate-fadeIn duration-200">
          <nav className="flex flex-col gap-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  id={`mobile-nav-item-${item.id}`}
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold flex items-center gap-3 transition-all cursor-pointer ${
                    isActive 
                      ? "text-cyan-400 bg-cyan-950/30 border border-cyan-800/40" 
                      : "text-gray-400 hover:text-white hover:bg-gray-900/50"
                  }`}
                >
                  <Icon className={`h-5 w-5 ${isActive ? "text-cyan-400" : "text-gray-500"}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* User auth badge for mobile view */}
          <div className="border-t border-gray-900 pt-4 flex flex-col gap-3">
            {user ? (
              <div className="p-3.5 rounded-xl border border-cyan-900/40 bg-cyan-950/20 flex items-center justify-between">
                <div className="flex flex-col text-left">
                  <span className="text-xs font-mono text-cyan-400 font-bold uppercase">{user.username}</span>
                  <span className="text-[10px] font-mono text-purple-400 font-bold tracking-wider uppercase mt-0.5">
                    {user.role} (Level {user.level})
                  </span>
                </div>
                <button
                  id="mobile-logout-btn"
                  onClick={() => {
                    localStorage.removeItem("techfest_user");
                    setUser(null);
                    setMobileMenuOpen(false);
                  }}
                  className="px-3 py-1.5 rounded-lg border border-red-900/40 text-red-400 hover:bg-red-950/20 text-xs font-mono font-bold flex items-center gap-1 cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  DISCONNECT
                </button>
              </div>
            ) : (
              <button
                id="mobile-login-btn"
                onClick={() => {
                  setLoginOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-purple-600 text-gray-950 font-bold uppercase rounded-xl tracking-widest text-xs font-mono cursor-pointer flex items-center justify-center gap-2"
              >
                <User className="h-4 w-4 fill-gray-950 text-gray-950" />
                SECURE SIGN IN
              </button>
            )}
          </div>
          
          {/* Social Icons for Mobile Navigation Drawer */}
          <div className="border-t border-gray-900 pt-5 text-center">
            <p className="text-xs font-mono tracking-widest text-gray-500 mb-3 uppercase">Connect on Socials</p>
            <div className="flex items-center justify-center gap-4">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2.5 rounded-xl border border-gray-800 bg-gray-900/60 text-gray-400 transition-all duration-300 ${item.color}`}
                  title={item.name}
                >
                  <item.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
            <p className="text-[10px] text-gray-600 font-mono mt-4 uppercase">© 2026 IIT Bombay Techfest Core</p>
          </div>
        </div>
      )}
    </header>
  );
}
