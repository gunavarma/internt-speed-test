import React from "react";

export default function Footer() {
  return (
    <footer className="w-full relative z-20">
      <div className="max-w-6xl mx-auto mb-6">
        <div className="glass-panel rounded-3xl grid grid-cols-3 py-8 px-8 overflow-hidden">
          <div className="flex flex-col items-center px-8 border-r border-white/5">
            <div className="flex items-center gap-3 text-slate-500 mb-4">
              <span className="material-symbols-outlined text-lg">router</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                Ping Response
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-white text-4xl font-extralight tracking-tighter">
                09
              </span>
              <span className="text-slate-500 text-xs font-medium uppercase">
                ms
              </span>
            </div>
            <div className="mt-4 w-24 h-1 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-[var(--color-primary-fast)]/40 w-1/3 shadow-[0_0_8px_rgba(16,185,129,0.3)]"></div>
            </div>
          </div>
          <div className="flex flex-col items-center px-8 border-r border-white/5">
            <div className="flex items-center gap-3 text-slate-500 mb-4">
              <span className="material-symbols-outlined text-lg">waves</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                Network Jitter
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-white text-4xl font-extralight tracking-tighter">
                02
              </span>
              <span className="text-slate-500 text-xs font-medium uppercase">
                ms
              </span>
            </div>
            <div className="mt-4 w-24 h-1 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-[var(--color-secondary-fast)]/40 w-1/5 shadow-[0_0_8px_rgba(52,211,153,0.3)]"></div>
            </div>
          </div>
          <div className="flex flex-col items-center px-8">
            <div className="flex items-center gap-3 text-slate-500 mb-4">
              <span className="material-symbols-outlined text-lg">
                cloud_upload
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                Upload Stream
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-white text-4xl font-extralight tracking-tighter">
                92.4
              </span>
              <span className="text-slate-500 text-xs font-medium uppercase">
                Mbps
              </span>
            </div>
            <div className="mt-4 w-24 h-1 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[var(--color-primary-fast)]/40 to-[var(--color-secondary-fast)]/40 w-3/4 shadow-[0_0_10px_rgba(16,185,129,0.2)]"></div>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mb-10">
        <div className="isp-panel rounded-2xl px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="relative w-32 h-16 overflow-hidden rounded-lg bg-white/5 border border-white/5 flex items-center justify-center">
              <svg
                className="world-map-silhouette w-full h-full scale-150"
                viewBox="0 0 100 50"
              >
                <path
                  d="M10,20 Q15,10 25,15 T40,20 T60,15 T80,25 T95,15 V35 Q85,45 70,40 T50,45 T30,40 T10,35 Z"
                  fill="currentColor"
                ></path>
              </svg>
              <div className="absolute right-[25%] top-[35%] w-1.5 h-1.5 bg-[var(--color-primary-fast)] rounded-full shadow-[0_0_12px_#10b981] animate-pulse"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-slate-400 text-[10px] uppercase font-bold tracking-[0.25em] mb-1">
                Internet Service Provider
              </span>
              <span className="text-white text-lg font-semibold tracking-tight">
                Quantum Fiber Networks
              </span>
            </div>
          </div>
          <div className="flex items-center gap-12">
            <div className="flex flex-col items-end">
              <span className="text-slate-400 text-[10px] uppercase font-bold tracking-[0.25em] mb-1">
                Active Server
              </span>
              <span className="text-white text-lg font-light tracking-tight">
                Tokyo - <span className="font-semibold">Core Node 1</span>
              </span>
            </div>
            <div className="h-10 w-[1px] bg-white/5"></div>
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end">
                <span className="text-slate-400 text-[10px] uppercase font-bold tracking-[0.25em] mb-0.5">
                  Location
                </span>
                <span className="text-white text-xs font-medium">
                  Japan (JP)
                </span>
              </div>
              <div className="w-10 h-10 rounded-full border border-emerald-500/20 bg-emerald-500/5 flex items-center justify-center">
                <span className="material-symbols-outlined text-[var(--color-primary-fast)] text-xl">
                  location_on
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full py-4 px-10 border-t border-white/5 bg-[var(--color-background-dark)]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-[9px] uppercase tracking-[0.3em] font-bold text-slate-500">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-3">
              <span className="text-slate-700">Client IP</span>
              <span className="text-slate-400 font-medium tracking-normal">
                204.18.23.109
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-slate-700">Status</span>
              <span className="text-[var(--color-primary-fast)] font-bold">
                Encrypted Session
              </span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-slate-400">Node-Alpha-01</span>
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary-fast)] shadow-[0_0_8px_var(--status-color)]"></div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
