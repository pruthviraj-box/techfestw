import React, { useState } from "react";
import { PRODUCTS_DATA } from "../data";
import { Product, CartItem } from "../types";
import { 
  ShoppingBag, 
  Search, 
  Trash2, 
  Plus, 
  Minus, 
  X, 
  Star, 
  Check, 
  CreditCard, 
  Tag, 
  SlidersHorizontal,
  ChevronRight,
  ClipboardList,
  Sparkles
} from "lucide-react";

interface StoreSectionProps {
  cart: CartItem[];
  addToCart: (product: Product, size?: string) => void;
  updateCartQty: (itemId: string, qty: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  setCartOpen: (open: boolean) => void;
  cartOpen: boolean;
}

type StoreCategory = "all" | "apparel" | "accessory" | "gear";

export default function StoreSection({
  cart,
  addToCart,
  updateCartQty,
  removeFromCart,
  clearCart,
  setCartOpen,
  cartOpen
}: StoreSectionProps) {
  const [activeCategory, setActiveCategory] = useState<StoreCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState("");

  // Checkout states
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [custName, setCustName] = useState("");
  const [custEmail, setCustEmail] = useState("");
  const [custAddress, setCustAddress] = useState("");
  const [custPhone, setCustPhone] = useState("");
  const [checkoutStep, setCheckoutStep] = useState<"form" | "success">("form");
  const [orderId, setOrderId] = useState("");

  // Filters logic
  const filteredProducts = PRODUCTS_DATA.filter((p) => {
    const matchesCategory = activeCategory === "all" || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const cartTotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const handleOpenDetails = (prod: Product) => {
    setSelectedProduct(prod);
    if (prod.sizes && prod.sizes.length > 0) {
      setSelectedSize(prod.sizes[0]);
    } else {
      setSelectedSize("");
    }
  };

  const handleAddFromDetails = () => {
    if (!selectedProduct) return;
    addToCart(selectedProduct, selectedSize || undefined);
    setSelectedProduct(null);
  };

  const handleTriggerCheckout = () => {
    if (cart.length === 0) return;
    setCheckoutStep("form");
    setCheckoutOpen(true);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!custName || !custEmail || !custAddress || !custPhone) return;

    // generate random invoice ID
    const randomId = "TF26-OD-" + Math.floor(100000 + Math.random() * 900000);
    setOrderId(randomId);
    setCheckoutStep("success");
  };

  const handleCompleteOrder = () => {
    clearCart();
    setCheckoutOpen(false);
    setCartOpen(false);
    setCustName("");
    setCustEmail("");
    setCustAddress("");
    setCustPhone("");
  };

  return (
    <div className="py-8 relative animate-fadeIn">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Title area */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8 border-b border-gray-900 pb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black font-display text-white tracking-tight flex items-center gap-2">
              <ShoppingBag className="h-6 w-6 text-purple-400" />
              OFFICIAL MERCHANDISE COUNTER
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 font-sans mt-1">
              Browse exclusive premium cyberpunk hoodies, science gear, and decals designed for Techfest 2026. Perfect pickup at IIT Bombay!
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search premium apparel, gear..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-950 border border-gray-800 focus:border-cyan-500 rounded-xl text-sm font-sans text-white placeholder-gray-500 outline-none transition-all"
            />
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
          </div>
        </div>

        {/* Categories togglers */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {[
            { id: "all", label: "All Products" },
            { id: "apparel", label: "Cyber Apparel" },
            { id: "gear", label: "Insulated Gear" },
            { id: "accessory", label: "Accessories" },
          ].map((cat) => (
            <button
              id={`store-cat-btn-${cat.id}`}
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as StoreCategory)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold font-mono uppercase tracking-wider transition-all cursor-pointer border ${
                activeCategory === cat.id
                  ? "bg-purple-950 text-purple-400 border-purple-500 shadow-[0_0_12px_rgba(139,92,246,0.2)]"
                  : "bg-gray-900/40 text-gray-400 border-gray-850 hover:border-gray-800 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="p-8 text-center rounded-2xl bg-gray-950 border border-gray-900 max-w-lg mx-auto my-12">
            <SlidersHorizontal className="h-10 w-10 text-gray-700 mx-auto mb-4" />
            <h4 className="text-base font-bold text-gray-300">No Gear Found</h4>
            <p className="text-xs text-gray-500 mt-2 font-sans">
              There are no cyber accessories matching those parameters at this time. Browse our complete inventory instead!
            </p>
            <button
              onClick={() => { setActiveCategory("all"); setSearchQuery(""); }}
              className="mt-4 px-4 py-2 bg-gray-900 hover:bg-gray-800 text-xs font-semibold text-white rounded-lg transition-all cursor-pointer"
            >
              Reset Category
            </button>
          </div>
        )}

        {/* Products list grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((p) => (
            <div
              id={`shop-item-${p.id}`}
              key={p.id}
              className="group flex flex-col rounded-2xl bg-gray-950 border border-gray-900 hover:border-gray-800 transition-all overflow-hidden"
            >
              {/* Product graphic Banner */}
              <div className="relative h-64 bg-gray-900 overflow-hidden shrink-0">
                <img
                  src={p.image}
                  alt={p.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Sale tag */}
                {p.originalPrice && (
                  <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-purple-950 border border-purple-850 text-purple-400 text-[9px] font-mono font-bold tracking-widest flex items-center gap-1">
                    <Tag className="h-3 w-3" />
                    SAVE {Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)}%
                  </span>
                )}

                {/* Rating overlay */}
                <div className="absolute bottom-3 right-3 px-2 py-1 bg-gray-950/80 backdrop-blur-sm rounded border border-gray-900 flex items-center gap-1 text-[10px] font-mono text-white font-medium">
                  <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                  <span>{p.rating} / 5</span>
                </div>
              </div>

              {/* Description & Cart actions */}
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[9px] font-mono text-purple-400 tracking-wider uppercase font-bold">{p.category} phase</span>
                  <h3 className="text-white text-base font-bold font-display leading-snug truncate group-hover:text-purple-400 transition-colors">
                    {p.name}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed font-sans line-clamp-2">
                    {p.description}
                  </p>
                </div>

                {/* Prices & CTAs */}
                <div className="flex items-center justify-between border-t border-gray-900/60 pt-4 mt-2">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-lg font-bold text-white font-display">₹{p.price}</span>
                    {p.originalPrice && (
                      <span className="text-xs text-gray-550 line-through">₹{p.originalPrice}</span>
                    )}
                  </div>

                  <button
                    id={`shop-btn-${p.id}`}
                    onClick={() => handleOpenDetails(p)}
                    className="px-4 py-2 rounded-lg bg-gray-900 border border-gray-800 text-purple-400 font-bold font-mono text-xs uppercase tracking-wide cursor-pointer hover:bg-purple-950 hover:text-purple-400 hover:border-purple-900/50 transition-all"
                  >
                    Configure
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* DETAILED OPTION POPUP MODAL */}
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/80 backdrop-blur-sm animate-fadeIn">
            <div className="relative w-full max-w-xl rounded-2xl bg-gray-900 border border-gray-800 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
              
              {/* Modal header */}
              <div className="p-5 border-b border-gray-950 bg-gray-950 flex items-center justify-between">
                <h3 className="text-sm font-bold text-white font-display uppercase tracking-wider">Configure Spec</h3>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="p-1 px-2.5 rounded bg-gray-900 text-gray-400 hover:text-white transition-colors cursor-pointer border border-gray-850 text-xs font-mono"
                >
                  ✖
                </button>
              </div>

              {/* Scroll details */}
              <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-6">
                
                <div className="flex gap-4 items-start flex-col sm:flex-row">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="h-40 w-40 object-cover rounded-xl border border-gray-800 shrink-0 mx-auto sm:mx-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex flex-col gap-2 text-center sm:text-left">
                    <h3 className="text-lg font-bold font-display text-white leading-snug">{selectedProduct.name}</h3>
                    <p className="text-xs text-gray-450 leading-relaxed font-sans">{selectedProduct.description}</p>
                    <div className="flex items-center justify-center sm:justify-start gap-2 text-xs font-mono text-gray-550 mt-1">
                      <span>RATING: <strong>{selectedProduct.rating}</strong></span>
                      <span>•</span>
                      <span>INVENTORY: <strong>{selectedProduct.stock} items left</strong></span>
                    </div>
                  </div>
                </div>

                {/* Size options if applicable */}
                {selectedProduct.sizes && selectedProduct.sizes.length > 0 && (
                  <div className="flex flex-col gap-2 border-t border-gray-950 pt-4">
                    <span className="text-[10px] font-mono text-gray-550 uppercase tracking-widest block">Available Sizes</span>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {selectedProduct.sizes.map((sz) => (
                        <button
                          id={`size-btn-${sz}`}
                          key={sz}
                          onClick={() => setSelectedSize(sz)}
                          className={`min-w-[40px] px-3 py-2 text-xs font-mono font-bold rounded-lg cursor-pointer border transition-all ${
                            selectedSize === sz
                              ? "bg-purple-950/60 text-purple-400 border-purple-500"
                              : "bg-gray-950 text-gray-400 border-gray-800 hover:border-gray-700"
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Price review and add CTA */}
                <div className="border-t border-gray-950 pt-5 mt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <span className="text-[9.5px] font-mono text-gray-550 block uppercase tracking-wider">Estimated Invoice</span>
                    <strong className="text-2xl text-white font-display">₹{selectedProduct.price}</strong>
                  </div>

                  <button
                    id="add-via-modal-btn"
                    onClick={handleAddFromDetails}
                    className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg text-gray-950 font-bold font-mono text-xs uppercase tracking-widest cursor-pointer hover:opacity-95 text-center flex items-center justify-center gap-2"
                  >
                    Add to Merch Cart
                    <Check className="h-4 w-4" />
                  </button>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* SHOPPING CART SIDEBAR SLIDE OVERLAY */}
        {cartOpen && (
          <div className="fixed inset-0 z-50 flex justify-end bg-gray-950/80 backdrop-blur-xs animate-fadeIn">
            <div className="w-full max-w-md bg-gray-900 border-l border-gray-800 h-full flex flex-col justify-between shadow-2xl relative">
              
              {/* Header */}
              <div className="p-5 border-b border-gray-950 bg-gray-950 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2 text-white font-display tracking-wider font-bold">
                  <ShoppingBag className="h-5 w-5 text-purple-400" />
                  <span>MERCH SHOPPING CART</span>
                  <span className="text-xs font-mono text-gray-500">({cart.length} types)</span>
                </div>
                <button
                  id="close-cart-btn"
                  onClick={() => setCartOpen(false)}
                  className="p-1 px-2.5 rounded bg-gray-900 text-gray-400 hover:text-white transition-colors cursor-pointer border border-gray-850 text-xs font-mono"
                >
                  ✖
                </button>
              </div>

              {/* Items list */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center gap-3">
                    <ShoppingBag className="h-12 w-12 text-gray-700 animate-pulse" />
                    <div>
                      <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Your Cart Is Empty</h4>
                      <p className="text-xs text-gray-500 max-w-[200px] leading-relaxed mx-auto mt-1">
                        Configure some cyber hoodies or accessories to lock in merchandise pickups!
                      </p>
                    </div>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div 
                      key={item.id}
                      className="p-4 rounded-xl bg-gray-950 border border-gray-950/80 flex gap-3.5 items-center justify-between"
                    >
                      <div className="flex gap-3 items-center min-w-0">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="h-12 w-12 rounded-lg object-cover shrink-0 border border-gray-900"
                          referrerPolicy="no-referrer"
                        />
                        <div className="min-w-0">
                          <h4 className="text-white text-xs font-bold font-display truncate leading-snug">{item.product.name}</h4>
                          {item.selectedSize && (
                            <span className="text-[9.5px] font-mono text-cyan-450 uppercase block mt-0.5">SIZE: {item.selectedSize}</span>
                          )}
                          <span className="text-[10px] font-mono text-gray-500 block mt-0.5">₹{item.product.price} each</span>
                        </div>
                      </div>

                      {/* Controls and delete */}
                      <div className="flex items-center gap-3 shrink-0">
                        <div className="flex items-center border border-gray-800 rounded bg-gray-900 text-xs font-mono">
                          <button
                            onClick={() => updateCartQty(item.id, item.quantity - 1)}
                            className="px-2 py-1 text-gray-400 hover:text-white transition-colors cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-2 py-1 text-white font-bold">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQty(item.id, item.quantity + 1)}
                            className="px-2 py-1 text-gray-400 hover:text-white transition-colors cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-1.5 text-gray-500 hover:text-red-500 transition-colors cursor-pointer"
                          title="Remove item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Summary and proceed checkout */}
              {cart.length > 0 && (
                <div className="p-5 border-t border-gray-950 bg-gray-950 shrink-0 flex flex-col gap-4">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-gray-550 uppercase">Subtotal Estimated</span>
                    <strong className="text-white text-base font-display">₹{cartTotal}</strong>
                  </div>

                  <p className="text-[10px] text-gray-500 font-sans leading-tight">
                    * Final pricing excludes standard courier shipping taxes if applicable. Pickups at IIT Bombay Gymkhana are entirely free.
                  </p>

                  <button
                    id="trigger-checkout-btn"
                    onClick={handleTriggerCheckout}
                    className="w-full py-4.5 bg-gradient-to-r from-cyan-500 to-purple-650 rounded-xl text-gray-950 font-bold font-mono text-xs uppercase tracking-widest cursor-pointer hover:opacity-95 text-center flex items-center justify-center gap-2 shadow-lg"
                  >
                    Secure Booking Reservation
                    <ChevronRight className="h-4 w-4 stroke-[3px]" />
                  </button>
                </div>
              )}

            </div>
          </div>
        )}

        {/* BILLING CHECKOUT DIALOG POPUP */}
        {checkoutOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/80 backdrop-blur-sm animate-fadeIn">
            <div className="relative w-full max-w-lg rounded-2xl bg-gray-900 border border-gray-800 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
              
              {/* Header */}
              <div className="p-5 border-b border-gray-950 bg-gray-950 flex items-center justify-between shrink-0">
                <h3 className="text-xs font-bold text-white font-display uppercase tracking-wider flex items-center gap-1.5">
                  <CreditCard className="h-4 w-4 text-cyan-400" />
                  Merchandise Booking Gateway
                </h3>
                {checkoutStep === "form" && (
                  <button
                    onClick={() => setCheckoutOpen(false)}
                    className="p-1 px-2.5 rounded bg-gray-900 text-gray-400 hover:text-white transition-colors cursor-pointer border border-gray-850 text-xs font-mono"
                  >
                    ✖
                  </button>
                )}
              </div>

              {/* Scroll Content layout */}
              <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-5">
                
                {checkoutStep === "form" ? (
                  <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                    <div>
                      <h4 className="text-sm font-bold text-white uppercase font-display">Receipt Details</h4>
                      <p className="text-xs text-gray-500 mt-1">Provide credentials to store your digital invoice and prepare pickups successfully.</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="col-span-2 flex flex-col gap-1">
                        <label className="text-[10px] font-mono text-gray-500 uppercase">Customer Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="Tony Stark"
                          value={custName}
                          onChange={(e) => setCustName(e.target.value)}
                          className="bg-gray-950 border border-gray-800 focus:border-cyan-500 rounded-lg p-2.5 text-xs text-white outline-none transition-all"
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-mono text-gray-500 uppercase">Contact Email *</label>
                        <input
                          type="email"
                          required
                          placeholder="tony@stark.com"
                          value={custEmail}
                          onChange={(e) => setCustEmail(e.target.value)}
                          className="bg-gray-950 border border-gray-800 focus:border-cyan-500 rounded-lg p-2.5 text-xs text-white outline-none transition-all"
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-mono text-gray-500 uppercase">Phone Number *</label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 91234 56789"
                          value={custPhone}
                          onChange={(e) => setCustPhone(e.target.value)}
                          className="bg-gray-950 border border-gray-800 focus:border-cyan-500 rounded-lg p-2.5 text-xs text-white outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-mono text-gray-500 uppercase">Home Deliver Address / Host Hostel *</label>
                      <input
                        type="text"
                        required
                        placeholder="Hostel 3, Ground Floor, Room 42, IIT Bombay"
                        value={custAddress}
                        onChange={(e) => setCustAddress(e.target.value)}
                        className="bg-gray-950 border border-gray-800 focus:border-cyan-500 rounded-lg p-2.5 text-xs text-white outline-none transition-all"
                      />
                    </div>

                    {/* Cost breakdown review */}
                    <div className="p-4 rounded-xl bg-gray-950 border border-gray-950 font-mono text-xs text-gray-400 mt-2 flex flex-col gap-1.5">
                      <div className="flex justify-between border-b border-gray-900 pb-2">
                        <span>Items Subtotal:</span>
                        <strong className="text-white">₹{cartTotal}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>IITB Local Pickup tax:</span>
                        <strong className="text-emerald-400">FREE / ₹0</strong>
                      </div>
                      <div className="flex justify-between mt-1 pt-1.5 border-t border-gray-900/60 text-sm">
                        <span className="text-white">TOTAL TRANSACTION:</span>
                        <strong className="text-purple-400 text-base">₹{cartTotal}</strong>
                      </div>
                    </div>

                    <button
                      id="checkout-submit-btn"
                      type="submit"
                      className="w-full py-4 bg-gradient-to-r from-cyan-500 via-sky-500 to-purple-650 rounded-lg font-bold text-gray-950 text-xs font-mono uppercase tracking-widest cursor-pointer hover:opacity-95 transition-all mt-4"
                    >
                      Authorize Booking (Mock)
                    </button>
                  </form>
                ) : (
                  // Success step details
                  <div className="p-4 flex flex-col gap-6 items-center text-center animate-fadeIn">
                    <div className="h-16 w-16 rounded-full bg-emerald-950 flex items-center justify-center text-emerald-450 border border-emerald-900 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                      <Check className="h-8 w-8 stroke-[3px]" />
                    </div>

                    <div>
                      <h4 className="text-lg font-extrabold text-white font-display uppercase tracking-widest">Order Confirmed!</h4>
                      <p className="text-xs text-emerald-400 mt-1 font-mono uppercase tracking-wider font-semibold">IIT Bombay Ledger Record Lock Activated</p>
                    </div>

                    {/* Invoice block */}
                    <div className="w-full max-w-sm rounded-xl bg-gray-950 p-5 text-left border border-gray-850 border-dashed font-mono uppercase text-[11px] text-gray-500 flex flex-col gap-2 relative">
                      
                      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/20 m-1 pointer-events-none"></div>
                      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/20 m-1 pointer-events-none"></div>

                      <div className="flex justify-between pb-2 border-b border-gray-900">
                        <span>Invoice ref:</span>
                        <strong className="text-cyan-400">{orderId}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>Registrant:</span>
                        <strong className="text-gray-300">{custName}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>Contact:</span>
                        <strong className="text-gray-300 select-all font-sans lowercase">{custEmail}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>Pickup Location:</span>
                        <strong className="text-purple-400 font-sans truncate max-w-[180px]">{custAddress}</strong>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-gray-900 mt-1 text-xs">
                        <span className="text-white">Amount Billed:</span>
                        <strong className="text-emerald-400 text-sm">₹{cartTotal}</strong>
                      </div>

                      <div className="border-t border-gray-900 my-2 pt-3 text-center text-gray-600 text-[10px] tracking-widest font-mono">
                        |||||| || | |||| || ||||||| ||| |
                      </div>

                      <p className="text-[10px] font-sans lowercase text-gray-550 leading-tight text-center normal-case">
                        Your physical gear voucher is locked to local storage. Present this barcode invoice at the Gymkhana Grounds outlet to pick up.
                      </p>
                    </div>

                    <button
                      id="complete-checkout-btn"
                      onClick={handleCompleteOrder}
                      className="px-8 py-3 bg-gray-905 hover:bg-gray-850 text-white font-bold font-mono text-xs uppercase tracking-widest border border-gray-800 rounded-lg cursor-pointer transition-all"
                    >
                      Return to Counter
                    </button>
                  </div>
                )}

              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
