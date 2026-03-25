'use client';
import { useState } from 'react';

export default function PropertyCard({ property, index = 0 }) {
  const [hovered, setHovered] = useState(false);
  const { type, tag, title, location, size, price, period, emoji } = property;
  const isRenta = type === 'RENTA';

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`bg-matz-card border rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 ${
        hovered ? 'border-[rgba(193,120,64,0.2)] -translate-y-1 shadow-xl shadow-matz-copper/[0.08]' : 'border-white/[0.06]'
      }`}
      style={{ animation: `fadeUp 0.6s ease ${index * 0.1}s both` }}
    >
      <div className="h-40 bg-gradient-to-br from-matz-elevated to-[#1f1f35] flex items-center justify-center text-5xl relative overflow-hidden">
        <div className="absolute inset-0" style={{background:'radial-gradient(circle at 30% 50%, rgba(193,120,64,0.06) 0%, transparent 60%)'}} />
        <span className="relative">{emoji}</span>
        <div className="absolute top-3 left-3">
          <span className={`inline-block px-2.5 py-0.5 rounded text-[11px] font-bold tracking-wide ${
            isRenta
              ? 'bg-[rgba(193,120,64,0.1)] text-matz-copper border border-[rgba(193,120,64,0.2)]'
              : 'bg-[rgba(16,185,129,0.1)] text-emerald-400 border border-emerald-400/20'
          }`}>
            {type}
          </span>
        </div>
      </div>
      <div className="p-5">
        <div className="text-[11px] text-matz-gray font-semibold tracking-wide mb-1">{tag}</div>
        <div className="text-[15px] font-semibold text-white mb-1.5 leading-snug">{title}</div>
        <div className="text-[13px] text-matz-gray mb-3.5 flex items-center gap-1.5">
          <span className="text-[11px]">&#128205;</span> {location} &bull; {size}
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-[22px] font-bold text-matz-copper font-outfit">{price}</span>
          <span className="text-xs text-matz-gray">{period}</span>
        </div>
      </div>
    </div>
  );
}
