import React, { useState } from 'react';
import { Menu, Search, User, ShoppingBag, ArrowRight, X, ChevronDown, Check } from 'lucide-react';

export default function App() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [promoVisible, setPromoVisible] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-[var(--color-brand-accent)] selection:text-black">
      {/* Promo Bar */}
      {promoVisible && (
        <div className="bg-[var(--color-brand-accent)] text-black text-[10px] sm:text-xs font-mono py-2 px-4 flex justify-between items-center tracking-widest uppercase relative z-50">
          <div className="flex-1 hidden sm:block"></div>
          <div className="flex-none text-center w-full sm:w-auto font-bold tracking-[0.25em]">Kapsula 01 — Internetni denar — Prijavi se za zgodnji dostop</div>
          <div className="flex-1 flex justify-end absolute right-4 top-1/2 -translate-y-1/2 sm:static sm:translate-y-0 text-black">
            <button onClick={() => setPromoVisible(false)} className="hover:opacity-70 transition-opacity">
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Hero Section Container */}
      <div className="relative flex-1 flex flex-col min-h-screen">
        
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542475453-62502759e51c?q=80&w=2670&auto=format&fit=crop" 
            alt="Brutalist concrete vault architecture" 
            className="w-full h-full object-cover object-center opacity-80 grayscale contrast-125"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/95"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_120%)]"></div>
        </div>

        {/* Header */}
        <header className="relative z-50 px-4 sm:px-8 py-6 flex items-center justify-between mix-blend-difference text-white">
          <div className="flex items-center gap-6">
            <button className="hover:text-[var(--color-brand-accent)] transition-colors"><Menu size={22} strokeWidth={1.5} /></button>
            <button className="hidden sm:block hover:text-[var(--color-brand-accent)] transition-colors"><Search size={22} strokeWidth={1.5} /></button>
          </div>
          
          <div className="absolute left-1/2 -translate-x-1/2">
            <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-tight uppercase">Cultured</h1>
          </div>
          
          <div className="flex items-center gap-6">
            <button className="hidden sm:block hover:text-[var(--color-brand-accent)] transition-colors"><User size={22} strokeWidth={1.5} /></button>
            <button className="hover:text-[var(--color-brand-accent)] transition-colors relative">
              <ShoppingBag size={22} strokeWidth={1.5} />
              <span className="absolute -top-1 -right-1 bg-[var(--color-brand-accent)] text-black text-[9px] font-bold font-mono h-4 w-4 rounded-full flex items-center justify-center">0</span>
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 mt-8 sm:-mt-20">
          <div className="flex flex-col items-center text-center max-w-3xl w-full mx-auto space-y-12">
            
            <div className="space-y-6 lg:space-y-8">
              <div className="inline-flex items-center justify-center border border-[var(--color-brand-accent)]/40 bg-black/40 backdrop-blur-sm px-4 py-2 hover:border-[var(--color-brand-accent)] transition-colors cursor-default drop-shadow-[0_0_15px_rgba(255,116,32,0.15)]">
                <span className="h-2 w-2 rounded-full bg-[var(--color-brand-accent)] mr-3 animate-pulse shadow-[0_0_8px_rgba(255,116,32,0.8)]"></span>
                <p className="font-mono text-[var(--color-brand-accent)] text-[10px] sm:text-xs tracking-[0.2em] uppercase font-bold">
                  Kapsula 01 // Omejena Količina
                </p>
              </div>
              
              <h2 
                className="font-display font-bold text-5xl sm:text-7xl md:text-[6.5rem] tracking-tighter leading-[0.85] uppercase text-white px-2 mix-blend-screen"
                style={{ textShadow: "0 10px 40px rgba(0,0,0,0.8)"}}
              >
                Nikoli več<br/>na zalogi.
              </h2>
              
              <p className="font-sans font-light text-white/80 max-w-md mx-auto text-sm sm:text-base leading-relaxed px-4">
                Genesis kolekcija izide v tajnosti. Zagotovi si mesto na seznamu in prejmi kodo za dostop <strong className="text-[var(--color-brand-accent)] font-medium">1 uro pred javnostjo</strong>.
              </p>
            </div>
            
            <div className="w-full max-w-lg backdrop-blur-md bg-black/40 p-1.5 border border-white/20 rounded-sm hover:border-[var(--color-brand-accent)]/50 focus-within:border-[var(--color-brand-accent)] focus-within:shadow-[0_0_20px_rgba(255,116,32,0.3)] focus-within:bg-black/60 focus-within:-translate-y-1 transition-all duration-500">
              {submitted ? (
                <div className="py-4 px-6 flex items-center justify-center gap-3 text-[var(--color-brand-accent)] font-mono text-sm tracking-wider uppercase">
                  <Check size={18} />
                  <span className="font-bold">Dostop odobren. Čakamo na izdajo.</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex items-center relative">
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="VNESI E-MAIL ZA KODO ZA ZGODNJI DOSTOP" 
                    className="flex-1 bg-transparent border-none outline-none px-4 py-3.5 text-[10px] sm:text-xs font-mono placeholder:text-white/30 tracking-widest text-white uppercase focus:ring-0 w-full"
                    required
                  />
                  <button 
                    type="submit"
                    className="p-3.5 mr-1 text-white hover:text-black hover:bg-[var(--color-brand-accent)] transition-all duration-300 group flex items-center justify-center border border-transparent rounded-sm"
                  >
                    <span className="sr-only">Prijavi se</span>
                    <ArrowRight size={20} className="group-hover:translate-x-0.5 transition-transform" strokeWidth={2} />
                  </button>
                </form>
              )}
            </div>
            
          </div>
        </main>
        
        {/* Scroll Indicator */}
        <div className="relative z-10 pb-8 flex justify-center w-full mt-auto">
          <ChevronDown size={28} className="text-[var(--color-brand-accent)]/50 animate-bounce" />
        </div>
      </div>

      {/* Product Display Section */}
      <section className="bg-[var(--color-brand-matte)] py-24 px-4 sm:px-8 relative z-20 border-t-2 border-[var(--color-brand-accent)]/30">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 lg:gap-24 items-center">
          
          {/* Product Image Gallery */}
          <div className="flex-1 w-full bg-[#111] aspect-[4/5] md:aspect-[3/4] relative group overflow-hidden border border-white/5 rounded-sm">
            <span className="absolute top-4 left-4 z-10 text-[10px] font-mono tracking-widest text-white/50 uppercase border border-white/20 px-3 py-1.5 backdrop-blur-md">Artikel_001</span>
            <img 
              src="https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?q=80&w=1000&auto=format&fit=crop" 
              alt="Cultured Heavyweight Hoodie Preview" 
              className="w-full h-full object-cover object-center opacity-80 grayscale mix-blend-exclusion group-hover:mix-blend-normal group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Product Details */}
          <div className="flex-1 w-full flex flex-col justify-center space-y-8">
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-3 text-[var(--color-brand-accent)] font-mono text-[10px] sm:text-xs uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-accent)] animate-pulse shadow-[0_0_8px_rgba(255,116,32,0.8)]"></span>
                Prvi Pogled // Kapsula 01
              </div>
              <h3 className="font-display text-4xl sm:text-5xl lg:text-7xl uppercase tracking-tighter leading-none">Heavyweight<br/>Logo Pulover</h3>
              <p className="font-mono text-lg text-[var(--color-brand-accent)] font-bold tracking-widest">€140 EUR</p>
            </div>
            
            <p className="font-sans text-sm sm:text-base text-white/50 leading-relaxed max-w-md font-light border-l-2 border-[var(--color-brand-accent)] pl-4">
              Izdelano iz 500gsm težkega organskega bombaža. Odlikuje ga naša prepoznavna "oversized" in škatlasta silhueta s spuščenimi rameni ter skrajšanim robom. Tonalno vezen logotip na prsih.
            </p>
            
            <div className="space-y-4 pt-6">
              <button 
                className="w-full bg-[var(--color-brand-accent)] text-black font-mono font-bold text-sm sm:text-base py-5 px-8 uppercase tracking-[0.2em] hover:shadow-[0_0_30px_rgba(255,116,32,0.4)] transition-all duration-500 transform hover:-translate-y-1 relative overflow-hidden group rounded-sm"
              >
                <span className="relative z-10 transition-colors duration-500 group-hover:text-[var(--color-brand-accent)]">Dodaj v Košarico</span>
                <div className="absolute inset-0 bg-black scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] z-0"></div>
              </button>
              <p className="text-center font-mono text-[9px] sm:text-[10px] text-white/40 tracking-[0.2em] uppercase pt-2">
                Pošiljanje v 2-3 tednih. Stroga omejitev 1 na stranko.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Info Section - Minimalist Brand Story */}
      <section className="bg-[var(--color-brand-ink)] text-white py-24 px-4 sm:px-8 relative z-20 border-t border-[var(--color-brand-accent)]/20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h3 className="font-display text-2xl sm:text-4xl uppercase tracking-tight opacity-90"><span className="text-[var(--color-brand-accent)]">Internetni denar</span> sreča moderni minimalizem</h3>
          <p className="font-sans text-sm sm:text-base text-white/50 max-w-2xl mx-auto leading-relaxed font-light">
            Cultured je več kot le oblačilo. Je izjava za digitalne domorodce.
            Ustvarjamo hiper-omejene kapsulne kolekcije za Generacijo Z. Naši izidi so
            strogo enkratni. Ko se trezor zapre, se nikoli več ne odpre.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#e6e6e6] text-black py-16 px-4 sm:px-8 border-t-[12px] border-[var(--color-brand-accent)] relative z-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          <div className="space-y-6 lg:col-span-1">
            <h3 className="font-display font-bold text-3xl uppercase tracking-tighter text-[var(--color-brand-accent)]" style={{WebkitTextStroke: "1px black"}}>CULTURED</h3>
            <p className="font-mono text-[11px] tracking-widest text-black/70 uppercase leading-relaxed max-w-[250px]">
              Minimalističen slog, internetni denar in hiper-omejene kolekcije za tiste, ki vedo.
            </p>
          </div>
          
          <div className="space-y-6">
            <h4 className="font-sans font-bold text-xs tracking-[0.2em] uppercase text-[var(--color-brand-accent)]">Storitve za Stranke</h4>
            <ul className="space-y-4 font-sans text-sm flex flex-col font-medium">
              <a href="#" className="text-black hover:text-[var(--color-brand-accent)] transition-colors hover:translate-x-1 duration-300 w-fit">Pridruži se Prestige Zvestobi</a>
              <a href="#" className="text-black hover:text-[var(--color-brand-accent)] transition-colors hover:translate-x-1 duration-300 w-fit">Storitve za Stranke</a>
              <a href="#" className="text-black hover:text-[var(--color-brand-accent)] transition-colors hover:translate-x-1 duration-300 w-fit">Dostava in Vračila</a>
            </ul>
          </div>
          
          <div className="space-y-6">
            <h4 className="font-sans font-bold text-xs tracking-[0.2em] uppercase text-[var(--color-brand-accent)]">Podjetje</h4>
            <ul className="space-y-4 font-sans text-sm flex flex-col font-medium">
              <a href="#" className="text-black hover:text-[var(--color-brand-accent)] transition-colors hover:translate-x-1 duration-300 w-fit">Naša Zgodba</a>
              <a href="#" className="text-black hover:text-[var(--color-brand-accent)] transition-colors hover:translate-x-1 duration-300 w-fit">Kariera</a>
              <a href="#" className="text-black hover:text-[var(--color-brand-accent)] transition-colors hover:translate-x-1 duration-300 w-fit">Trajnost</a>
            </ul>
          </div>
          
          <div className="space-y-6">
            <h4 className="font-sans font-bold text-xs tracking-[0.2em] uppercase text-[var(--color-brand-accent)]">Družbena Omrežja</h4>
            <ul className="space-y-4 font-sans text-sm flex flex-col font-medium">
              <a href="#" className="text-black hover:text-[var(--color-brand-accent)] transition-colors hover:translate-x-1 duration-300 w-fit">Instagram</a>
              <a href="#" className="text-black hover:text-[var(--color-brand-accent)] transition-colors hover:translate-x-1 duration-300 w-fit">Discord</a>
              <a href="#" className="text-black hover:text-[var(--color-brand-accent)] transition-colors hover:translate-x-1 duration-300 w-fit">Twitter / X</a>
              <a href="#" className="text-black hover:text-[var(--color-brand-accent)] transition-colors hover:translate-x-1 duration-300 w-fit">Prenesi Aplikacijo</a>
            </ul>
          </div>
          
        </div>
        
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-6 font-mono text-[10px] sm:text-xs text-black/60 uppercase tracking-[0.15em] font-bold">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <a href="#" className="hover:text-[var(--color-brand-accent)] hover:underline underline-offset-4">Pogoji Poslovanja</a>
            <a href="#" className="hover:text-[var(--color-brand-accent)] hover:underline underline-offset-4">Politika Zasebnosti</a>
            <a href="#" className="hover:text-[var(--color-brand-accent)] hover:underline underline-offset-4">Piškotki</a>
          </div>
          <div className="flex items-center gap-2 font-bold text-black truncate text-center sm:text-right">
            <span>🇸🇮 SI / EUR € | SLOVENŠČINA</span>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 text-center font-mono text-[10px] sm:text-xs text-black/40 uppercase tracking-[0.15em] font-bold">
          &copy; {new Date().getFullYear()} Cultured Clothing Limited
        </div>
      </footer>
    </div>
  );
}
