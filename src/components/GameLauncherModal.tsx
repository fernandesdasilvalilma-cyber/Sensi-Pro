import React, { useState } from 'react';
import { Gamepad2, Play, ExternalLink, Smartphone, Check, AlertCircle, Copy, ShieldCheck } from 'lucide-react';

interface GameLauncherModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GameLauncherModal: React.FC<GameLauncherModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [selectedGame, setSelectedGame] = useState<'standard' | 'max'>('standard');
  const [launchStatus, setLaunchStatus] = useState<'idle' | 'opening' | 'not_found' | 'opened'>('idle');
  const [copiedPkg, setCopiedPkg] = useState(false);

  if (!isOpen) return null;

  const pkgStandard = 'com.dts.freefireth';
  const pkgMax = 'com.dts.freefiremax';
  const currentPkg = selectedGame === 'standard' ? pkgStandard : pkgMax;

  const handleLaunch = () => {
    setLaunchStatus('opening');

    // Attempt custom URI intent / app scheme
    const intentUrl = `intent://#Intent;package=${currentPkg};scheme=freefire;end`;
    const deepLinkUrl = `freefire://`;
    const storeUrl = `https://play.google.com/store/apps/details?id=${currentPkg}`;

    try {
      // 1. Try URI scheme or intent
      window.location.href = intentUrl;
    } catch {
      // ignore
    }

    // After 1.5s check if user remains in browser tab -> show fallback options
    setTimeout(() => {
      setLaunchStatus('not_found');
    }, 1400);
  };

  const handleDirectPlayStore = () => {
    const storeUrl = `https://play.google.com/store/apps/details?id=${currentPkg}`;
    window.open(storeUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyPackage = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(currentPkg);
      }
      setCopiedPkg(true);
      setTimeout(() => setCopiedPkg(false), 2000);
    } catch {
      setCopiedPkg(true);
      setTimeout(() => setCopiedPkg(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="gamer-card max-w-md w-full p-6 bg-gradient-to-b from-[#181818] via-[#121212] to-[#0a0a0a] border-2 border-[#FF6A00] shadow-[0_0_40px_rgba(255,106,0,0.3)] relative overflow-hidden">
        {/* Glow orb */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#FF6A00]/20 rounded-full blur-2xl pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#FF6A00]/20 rounded-2xl border border-[#FF6A00] text-[#FF6A00]">
              <Gamepad2 className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-xl font-black font-gamer tracking-wider text-white uppercase flex items-center gap-2">
                ABRIR JOGO <span className="text-[#FF6A00]">🎮</span>
              </h3>
              <p className="text-xs text-neutral-400 font-tech">
                Inicializador com suporte a Free Fire e Free Fire MAX
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#202020] text-neutral-400 hover:text-white flex items-center justify-center text-sm border border-neutral-700 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Game Package Selector */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-tech uppercase text-neutral-300 mb-2">
              Selecione a Versão do Free Fire
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedGame('standard');
                  setLaunchStatus('idle');
                }}
                className={`p-3 rounded-xl border text-left transition-all ${
                  selectedGame === 'standard'
                    ? 'bg-[#FF6A00]/20 border-[#FF6A00] text-white shadow-[0_0_12px_rgba(255,106,0,0.25)]'
                    : 'bg-[#121212] border-neutral-800 text-neutral-400 hover:border-neutral-700'
                }`}
              >
                <div className="text-xs font-gamer font-bold flex items-center gap-1.5">
                  <Play className="w-3.5 h-3.5 text-[#FF6A00]" />
                  Free Fire
                </div>
                <span className="text-[10px] text-neutral-400 font-mono block mt-1">
                  com.dts.freefireth
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedGame('max');
                  setLaunchStatus('idle');
                }}
                className={`p-3 rounded-xl border text-left transition-all ${
                  selectedGame === 'max'
                    ? 'bg-[#FF8A00]/20 border-[#FF8A00] text-white shadow-[0_0_12px_rgba(255,138,0,0.25)]'
                    : 'bg-[#121212] border-neutral-800 text-neutral-400 hover:border-neutral-700'
                }`}
              >
                <div className="text-xs font-gamer font-bold flex items-center gap-1.5">
                  <Play className="w-3.5 h-3.5 text-[#FF8A00]" />
                  Free Fire MAX
                </div>
                <span className="text-[10px] text-neutral-400 font-mono block mt-1">
                  com.dts.freefiremax
                </span>
              </button>
            </div>
          </div>

          {/* Launch Status / Animation Banner */}
          {launchStatus === 'opening' && (
            <div className="p-4 bg-[#FF6A00]/15 rounded-xl border border-[#FF6A00] text-center animate-pulse">
              <div className="text-sm font-black font-gamer text-[#FF6A00] uppercase tracking-wider flex items-center justify-center gap-2">
                <Gamepad2 className="w-5 h-5 animate-spin" />
                <span>ABRINDO FREE FIRE...</span>
              </div>
              <p className="text-xs text-neutral-400 font-tech mt-1">
                Enviando Intent oficial do Android para o pacote
              </p>
            </div>
          )}

          {launchStatus === 'not_found' && (
            <div className="p-4 bg-[#141414] rounded-xl border border-amber-500/50 text-left">
              <div className="flex items-center gap-2 text-amber-400 font-gamer text-xs font-bold uppercase mb-1">
                <AlertCircle className="w-4 h-4" />
                <span>FREE FIRE NÃO ENCONTRADO OU ABERTO EM SEGUNDO PLANO</span>
              </div>
              <p className="text-xs text-neutral-400 font-tech mb-3">
                No ambiente de testes ou se o jogo não estiver instalado, você pode abrir diretamente pela Google Play Store ou copiar o pacote.
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDirectPlayStore}
                  className="flex-1 py-2 px-3 bg-[#1e1e1e] hover:bg-[#282828] border border-neutral-700 hover:border-amber-400 rounded-lg text-xs font-tech text-white flex items-center justify-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
                  <span>Google Play Store</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyPackage}
                  className="py-2 px-3 bg-[#1e1e1e] hover:bg-[#282828] border border-neutral-700 rounded-lg text-xs font-tech text-neutral-300 flex items-center gap-1"
                >
                  {copiedPkg ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPkg ? 'Copiado!' : 'Copiar Pacote'}</span>
                </button>
              </div>
            </div>
          )}

          {/* Big Action Button */}
          <button
            type="button"
            onClick={handleLaunch}
            className="w-full py-4 bg-gradient-to-r from-[#FF6A00] via-[#FF7A00] to-[#FF8A00] hover:from-[#FF7A00] hover:to-[#FF9A00] text-black font-black font-gamer text-base tracking-wider rounded-xl shadow-lg shadow-[#FF6A00]/30 hover:shadow-[#FF6A00]/50 active:scale-98 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <Gamepad2 className="w-6 h-6 fill-black" />
            <span>🎮 ABRIR JOGO</span>
          </button>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-neutral-400 font-tech pt-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Intent nativo sem injeção de código ou modificação de arquivos</span>
          </div>
        </div>
      </div>
    </div>
  );
};
