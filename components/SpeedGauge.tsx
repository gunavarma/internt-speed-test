import React from "react";

export default function SpeedGauge() {
  return (
    <div className="gauge-container flex items-center justify-center">
      <svg className="gauge-svg w-full h-full absolute" viewBox="0 0 220 220">
        <defs>
          <linearGradient
            id="technicalGradient"
            x1="0%"
            x2="100%"
            y1="0%"
            y2="0%"
          >
            <stop
              offset="0%"
              style={{ stopColor: "#064e3b", stopOpacity: 1 }}
            ></stop>
            <stop
              offset="50%"
              style={{ stopColor: "#10b981", stopOpacity: 1 }}
            ></stop>
            <stop
              offset="100%"
              style={{ stopColor: "#34d399", stopOpacity: 1 }}
            ></stop>
          </linearGradient>
          <linearGradient id="graphGradient" x1="0%" x2="0%" y1="0%" y2="100%">
            <stop
              offset="0%"
              style={{ stopColor: "#10b981", stopOpacity: 0.2 }}
            ></stop>
            <stop
              offset="100%"
              style={{ stopColor: "#10b981", stopOpacity: 0 }}
            ></stop>
          </linearGradient>
        </defs>
        <circle className="gauge-track" cx="110" cy="110" r="100"></circle>
        <circle className="gauge-segments" cx="110" cy="110" r="100"></circle>
        <g stroke="rgba(255,255,255,0.1)" strokeWidth="0.75">
          <line
            transform="rotate(0, 110, 110)"
            x1="110"
            x2="110"
            y1="5"
            y2="12"
          ></line>
          <line
            transform="rotate(27, 110, 110)"
            x1="110"
            x2="110"
            y1="5"
            y2="12"
          ></line>
          <line
            transform="rotate(54, 110, 110)"
            x1="110"
            x2="110"
            y1="5"
            y2="12"
          ></line>
          <line
            transform="rotate(81, 110, 110)"
            x1="110"
            x2="110"
            y1="5"
            y2="12"
          ></line>
          <line
            transform="rotate(108, 110, 110)"
            x1="110"
            x2="110"
            y1="5"
            y2="12"
          ></line>
          <line
            transform="rotate(135, 110, 110)"
            x1="110"
            x2="110"
            y1="5"
            y2="12"
          ></line>
          <line
            transform="rotate(162, 110, 110)"
            x1="110"
            x2="110"
            y1="5"
            y2="12"
          ></line>
          <line
            transform="rotate(189, 110, 110)"
            x1="110"
            x2="110"
            y1="5"
            y2="12"
          ></line>
          <line
            transform="rotate(216, 110, 110)"
            x1="110"
            x2="110"
            y1="5"
            y2="12"
          ></line>
          <line
            transform="rotate(243, 110, 110)"
            x1="110"
            x2="110"
            y1="5"
            y2="12"
          ></line>
          <line
            transform="rotate(270, 110, 110)"
            x1="110"
            x2="110"
            y1="5"
            y2="12"
          ></line>
        </g>
        <circle
          className="gauge-progress-outer"
          cx="110"
          cy="110"
          r="105"
        ></circle>
        <circle
          className="gauge-progress-main"
          cx="110"
          cy="110"
          r="100"
        ></circle>
        <circle
          className="pulse-end"
          cx="110"
          cy="10"
          r="2.5"
          transform="rotate(240, 110, 110)"
        ></circle>
        <g className="needle-line">
          <line
            stroke="var(--status-color)"
            strokeLinecap="round"
            strokeWidth="1"
            x1="110"
            x2="110"
            y1="110"
            y2="20"
          ></line>
          <circle
            cx="110"
            cy="110"
            fill="#0a0a0c"
            r="3"
            stroke="var(--status-color)"
            strokeWidth="1"
          ></circle>
        </g>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center inner-graph-area opacity-20">
        <svg className="w-80 h-40 -mb-4" viewBox="0 0 200 100">
          <path
            d="M0,80 Q20,78 30,70 T50,45 T80,30 T120,28 T160,26 T200,25"
            fill="none"
            stroke="var(--status-color)"
            strokeWidth="1"
            style={{ filter: "drop-shadow(0 0 2px var(--status-color))" }}
          ></path>
          <path
            d="M0,80 Q20,78 30,70 T50,45 T80,30 T120,28 T160,26 T200,25 V100 H0 Z"
            fill="url(#graphGradient)"
            opacity="0.4"
          ></path>
        </svg>
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center z-30 pointer-events-none">
        <div className="flex flex-col items-center leading-none">
          <span className="text-[150px] font-black tracking-tightest metallic-text">
            384
          </span>
          <div className="flex flex-col items-center -mt-8">
            <span className="text-[var(--color-primary-fast)] text-xs font-bold uppercase tracking-[0.6em] mb-1">
              Mbps
            </span>
            <span className="text-slate-600 text-[10px] font-bold uppercase tracking-widest">
              Global Peak Performance
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
