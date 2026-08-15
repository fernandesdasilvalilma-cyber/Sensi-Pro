import React, { useState, useRef, useEffect } from 'react';
import { Crosshair, RotateCcw, Flame, Trophy, Sparkles, X, Target } from 'lucide-react';
import { SensitivitySettings } from '../types';

interface AimTesterProps {
  isOpen: boolean;
  onClose: () => void;
  settings: SensitivitySettings;
}

export const AimTester: React.FC<AimTesterProps> = ({
  isOpen,
  onClose,
  settings,
}) => {
  const [score, setScore] = useState(0);
  const [headshots, setHeadshots] = useState(0);
  const [totalShots, setTotalShots] = useState(0);
  const [lastDamage, setLastDamage] = useState<{ amount: number; isHeadshot: boolean; x: number; y: number } | null>(null);
  const [dragProgress, setDragProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startPosRef = useRef<{ x: number; y: number } | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setScore(0);
      setHeadshots(0);
      setTotalShots(0);
      setLastDamage(null);
      setDragProgress(0);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Handle touch / drag flick to simulate pulling the capa (Subir Capa)
  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    startPosRef.current = { x: e.clientX, y: e.clientY };
    setDragProgress(0);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !startPosRef.current) return;
    const deltaY = startPosRef.current.y - e.clientY; // Upward drag
    if (deltaY > 0) {
      // Scale drag response by General sensitivity (higher sensi = faster fill)
      const sensiMultiplier = (settings.general / 100) * 1.5;
      const progress = Math.min(100, Math.round((deltaY / 120) * 100 * sensiMultiplier));
      setDragProgress(progress);
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging || !startPosRef.current) return;
    setIsDragging(false);

    const deltaY = startPosRef.current.y - e.clientY;
    const deltaX = Math.abs(startPosRef.current.x - e.clientX);

    // Calculate accuracy and damage based on sensi, DPI, and drag verticality
    const sensiFactor = settings.general / 100;
    const requiredPull = 80 / (sensiFactor || 1);

    const rect = containerRef.current?.getBoundingClientRect();
    const hitX = e.clientX - (rect?.left || 0);
    const hitY = e.clientY - (rect?.top || 0);

    setTotalShots((prev) => prev + 1);

    if (deltaY > requiredPull * 0.7 && deltaX < 60) {
      // Headshot (Tiro Vermelho Capa)
      const dmg = Math.floor(180 + Math.random() * 35);
      setHeadshots((prev) => prev + 1);
      setScore((prev) => prev + dmg);
      setLastDamage({ amount: dmg, isHeadshot: true, x: hitX, y: Math.max(30, hitY - 30) });
    } else if (deltaY > 20) {
      // Body shot (Tiro Amarelo no Peito)
      const dmg = Math.floor(25 + Math.random() * 20);
      setScore((prev) => prev + dmg);
      setLastDamage({ amount: dmg, isHeadshot: false, x: hitX, y: Math.max(30, hitY - 20) });
    } else {
      // Miss / Low drag
      const dmg = Math.floor(18 + Math.random() * 10);
      setScore((prev) => prev + dmg);
      setLastDamage({ amount: dmg, isHeadshot: false, x: hitX, y: hitY });
    }

    setTimeout(() => {
      setLastDamage(null);
      setDragProgress(0);
    }, 900);

    startPosRef.current = null;
  };

  const headshotRate = totalShots > 0 ? Math.round((headshots / totalShots) * 100) : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="gamer-card max-w-lg w-full p-5 sm:p-6 bg-gradient-to-b from-[#181818] via-[#111111] to-[#080808] border-2 border-[#FF6A00] shadow-[0_0_50px_rgba(255,106,0,0.35)] relative overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#FF6A00]/20 rounded-xl border border-[#FF6A00] text-[#FF6A00]">
              <Crosshair className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black font-gamer tracking-wider text-white uppercase flex items-center gap-2">
                SIMULADOR DE MIRA & CAPA
              </h3>
              <p className="text-xs text-neutral-400 font-tech">
                Teste de puxada com Geral ({settings.general}) e DPI ({settings.dpi})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#202020] text-neutral-400 hover:text-white flex items-center justify-center border border-neutral-700 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-2 text-center mb-4 font-tech">
          <div className="bg-[#121212] p-2 rounded-xl border border-neutral-800">
            <span className="text-[10px] text-neutral-500 uppercase block">Dano Total</span>
            <span className="text-lg font-black font-gamer text-white">{score}</span>
          </div>
          <div className="bg-[#121212] p-2 rounded-xl border border-[#FF6A00]/40">
            <span className="text-[10px] text-[#FF8A00] uppercase block font-bold">Taxa Capa (HS)</span>
            <span className="text-lg font-black font-gamer text-[#FF6A00]">{headshotRate}%</span>
          </div>
          <div className="bg-[#121212] p-2 rounded-xl border border-neutral-800">
            <span className="text-[10px] text-neutral-500 uppercase block">Tiros Feitos</span>
            <span className="text-lg font-black font-gamer text-neutral-300">{totalShots}</span>
          </div>
        </div>

        {/* Interactive Aim Target Area */}
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          className="relative w-full h-64 bg-[#0a0a0a] rounded-2xl border-2 border-dashed border-[#FF6A00]/50 flex flex-col items-center justify-center select-none cursor-crosshair overflow-hidden touch-none"
        >
          {/* Grid background */}
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#FF6A00_1px,transparent_1px)] [background-size:16px_16px]" />

          {/* Target Silhouette */}
          <div className="relative flex flex-col items-center pointer-events-none">
            {/* Head zone */}
            <div className="w-14 h-14 rounded-full border-2 border-[#FF6A00] bg-[#FF6A00]/10 flex items-center justify-center mb-1 relative shadow-[0_0_15px_rgba(255,106,0,0.3)]">
              <span className="text-[10px] font-gamer font-bold text-[#FF6A00]">HS (CAPA)</span>
              <div className="absolute w-2 h-2 rounded-full bg-white animate-ping" />
            </div>
            {/* Body zone */}
            <div className="w-24 h-28 rounded-2xl border border-neutral-700 bg-neutral-900/60 flex items-center justify-center">
              <span className="text-[10px] font-tech text-neutral-500">PEITO</span>
            </div>
          </div>

          {/* Floating Damage Number */}
          {lastDamage && (
            <div
              className={`absolute font-black font-gamer text-2xl drop-shadow-[0_0_12px_rgba(0,0,0,0.9)] animate-bounce pointer-events-none ${
                lastDamage.isHeadshot ? 'text-red-500 scale-125' : 'text-amber-300'
              }`}
              style={{ left: `${lastDamage.x}px`, top: `${lastDamage.y}px` }}
            >
              {lastDamage.isHeadshot ? `💥 HEADSHOT! -${lastDamage.amount}` : `-${lastDamage.amount}`}
            </div>
          )}

          {/* Drag Feedback Indicator */}
          {isDragging && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-black/80 rounded-full border border-[#FF6A00] text-xs font-tech text-[#FF8A00] flex items-center gap-1 pointer-events-none">
              <Flame className="w-3.5 h-3.5 animate-bounce" />
              <span>PUXANDO CAPA: {dragProgress}%</span>
            </div>
          )}

          {/* Helper hint */}
          {!isDragging && !lastDamage && (
            <div className="absolute bottom-3 text-[11px] font-tech text-neutral-400 pointer-events-none flex items-center gap-1 bg-black/60 px-3 py-1 rounded-full">
              <span>👆 Toque e arraste para CIMA rapidamente para puxar o capa</span>
            </div>
          )}
        </div>

        {/* Bottom Actions */}
        <div className="flex items-center justify-between gap-3 mt-4">
          <button
            type="button"
            onClick={() => {
              setScore(0);
              setHeadshots(0);
              setTotalShots(0);
            }}
            className="px-3 py-2 bg-[#1c1c1c] hover:bg-[#252525] border border-neutral-700 rounded-xl text-xs font-tech text-neutral-300 flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Zerar Estatísticas</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-gradient-to-r from-[#FF6A00] to-[#FF8A00] text-black font-gamer font-bold text-xs rounded-xl shadow-md hover:brightness-110 active:scale-98"
          >
            CONCLUIR TESTE
          </button>
        </div>
      </div>
    </div>
  );
};
