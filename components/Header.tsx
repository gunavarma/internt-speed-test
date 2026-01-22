import React from "react";

export default function Header() {
  return (
    <header className="w-full max-w-7xl mx-auto flex items-center justify-between px-10 py-8 relative z-20">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--color-primary-fast)] to-[var(--color-secondary-fast)] flex items-center justify-center shadow-lg shadow-[var(--color-primary-fast)]/20">
          <span className="material-symbols-outlined text-[var(--color-background-dark)] font-bold">
            speed
          </span>
        </div>
        <div>
          <h1 className="text-sm font-black tracking-widest uppercase opacity-90">
            Quantum
          </h1>
          <p className="text-[10px] text-slate-500 uppercase tracking-[0.3em] -mt-1">
            Speed Engine
          </p>
        </div>
      </div>
      <div className="flex gap-8">
        <button className="flex items-center gap-2 group cursor-pointer">
          <span className="material-symbols-outlined text-slate-500 group-hover:text-white transition-colors text-xl">
            settings
          </span>
          <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold group-hover:text-white transition-colors">
            Settings
          </span>
        </button>
        <button className="flex items-center gap-2 group cursor-pointer">
          <span className="material-symbols-outlined text-slate-500 group-hover:text-white transition-colors text-xl">
            history
          </span>
          <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold group-hover:text-white transition-colors">
            History
          </span>
        </button>
      </div>
    </header>
  );
}
