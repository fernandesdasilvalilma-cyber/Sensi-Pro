import React from 'react';
import { Crosshair, Smartphone, Code2, Sparkles, Gamepad2, History } from 'lucide-react';
import { DetectedDeviceInfo } from '../types';

interface HeaderProps {
  deviceInfo: DetectedDeviceInfo;
  onOpenSourceCode: () => void;
  onOpenHistory: () => void;
  onOpenGameLauncher: () => void;
  onQuickAutoAdjust: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  deviceInfo,
  onOpenSourceCode,
  onOpenHistory,
  onOpenGameLauncher,
  onQuickAutoAdjust,
}) => {
  return (
    <header className="relative z-10 w-full pt-4 pb-2 px-4 max-w-4xl mx-auto">
      {/* Top action bar */}
      <div className="flex items-center justify-between gap-2 mb-3">
        {/* Device status badge */}
        <div className="flex items-center gap-1.5 px-3 py-1 bg-[#111111] border border-[#FF6A00]/30 rounded-full text-xs text-neutral-300 shadow-sm">
          <Smartphone className="w-3.5 h-3.5 text-[#FF6A00] animate-pulse" />
          <span className="font-tech text-white tracking-wide">
            {deviceInfo.os} • {deviceInfo.estimatedDpi} DPI • {deviceInfo.devicePixelRatio}x DPR
          </span>
        </div>

        {/* Quick Toolbar */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenHistory}
            className="p-2 bg-[#111111] hover:bg-[#1f1f1f] text-neutral-300 hover:text-[#FF6A00] border border-neutral-800 hover:border-[#FF6A00]/50 rounded-xl transition-all flex items-center gap-1 text-xs"
            title="Histórico de Sensibilidades"
          >
            <History className="w-4 h-4 text-[#FF8A00]" />
            <span className="hidden sm:inline font-tech">Presets</span>
          </button>

          <button
            onClick={onOpenSourceCode}
            className="p-2 bg-[#111111] hover:bg-[#1f1f1f] text-neutral-300 hover:text-[#FF6A00] border border-neutral-800 hover:border-[#FF6A00]/50 rounded-xl transition-all flex items-center gap-1 text-xs"
            title="Ver Código Fonte Android (Java & XML)"
          >
            <Code2 className="w-4 h-4 text-[#FF6A00]" />
            <span className="hidden sm:inline font-tech">Android SDK</span>
          </button>

          <button
            onClick={onOpenGameLauncher}
            className="px-3 py-1.5 bg-gradient-to-r from-[#FF6A00] to-[#FF8A00] text-black font-bold font-tech text-xs rounded-xl shadow-lg shadow-[#FF6A00]/25 hover:brightness-110 active:scale-95 transition-all flex items-center gap-1.5"
          >
            <Gamepad2 className="w-4 h-4 fill-black" />
            <span>ABRIR FF</span>
          </button>
        </div>
      </div>

      {/* Main Logo & Identity Card */}
      <div className="gamer-card p-4 sm:p-5 relative overflow-hidden bg-gradient-to-b from-[#161616] via-[#111111] to-[#0a0a0a] border border-[#FF6A00]/30 shadow-2xl">
        {/* Background glow orbs */}
        <div className="absolute -top-12 -right-12 w-36 h-36 bg-[#FF6A00]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-8 -left-8 w-28 h-28 bg-[#FF8A00]/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {/* 3D Crosshair Gamer Icon */}
            <div className="relative group">
              <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-gradient-to-br from-[#1a1a1a] to-[#050505] p-0.5 border border-[#FF6A00] shadow-[0_0_20px_rgba(255,106,0,0.35)] flex items-center justify-center relative overflow-hidden transition-transform duration-300 group-hover:scale-105">
                {/* Neon circular rings */}
                <div className="absolute inset-1 rounded-xl border border-dashed border-[#FF6A00]/40 animate-[spin_16s_linear_infinite]" />
                <div className="absolute inset-2.5 rounded-lg border border-[#FF8A00]/25" />
                
                {/* Crosshair element */}
                <div className="relative z-10 flex items-center justify-center">
                  <Crosshair className="w-9 h-9 text-[#FF6A00] drop-shadow-[0_0_8px_#FF6A00]" />
                  <div className="absolute w-2 h-2 rounded-full bg-[#FFFFFF] shadow-[0_0_8px_#FFFFFF]" />
                </div>
              </div>
              <div className="absolute -bottom-1.5 -right-1.5 px-1.5 py-0.5 bg-[#FF6A00] text-black font-extrabold text-[9px] rounded font-gamer shadow-md">
                PRO
              </div>
            </div>

            {/* Title & Subtitle */}
            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <h1 className="text-2xl sm:text-3xl font-black font-gamer tracking-wider text-white uppercase flex items-center gap-1.5 drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
                  FF SENSI <span className="text-[#FF6A00] text-glow">PRO</span>
                </h1>
                <span className="inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FF8A00] bg-[#FF6A00]/10 border border-[#FF6A00]/30 rounded-md">
                  v2026.4
                </span>
              </div>
              <p className="text-xs sm:text-sm font-tech text-neutral-400 tracking-wider uppercase mt-0.5">
                Advanced Sensitivity Controller
              </p>
              <div className="flex items-center justify-center sm:justify-start gap-2 mt-2 text-[11px] text-neutral-400">
                <span className="flex items-center gap-1 text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Anti-Cheat 100% Safe
                </span>
                <span>•</span>
                <span className="text-neutral-300">Determinístico</span>
                <span>•</span>
                <span className="text-[#FF8A00]">Zero Ban Risk</span>
              </div>
            </div>
          </div>

          {/* Quick Auto-Calibration Button */}
          <div className="w-full sm:w-auto">
            <button
              onClick={onQuickAutoAdjust}
              className="w-full sm:w-auto px-4 py-2.5 bg-[#181818] hover:bg-[#202020] border border-[#FF6A00]/60 hover:border-[#FF6A00] rounded-xl text-white font-tech text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#FF6A00]/10 hover:shadow-[#FF6A00]/25 transition-all group"
            >
              <Sparkles className="w-4 h-4 text-[#FF6A00] group-hover:rotate-12 transition-transform" />
              <span>⚡ AUTO CALIBRAR</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
