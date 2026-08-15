import React, { useState } from 'react';
import { Target, Copy, Check, RotateCcw, BookmarkPlus, Crosshair, Sparkles, ExternalLink } from 'lucide-react';
import { SensitivitySettings, UserInputParams } from '../types';

interface ResultCardProps {
  settings: SensitivitySettings;
  params: UserInputParams;
  onGenerateAgain: () => void;
  onSavePreset: () => void;
  onOpenAimTester: () => void;
  onOpenGameLauncher: () => void;
}

export const ResultCard: React.FC<ResultCardProps> = ({
  settings,
  params,
  onGenerateAgain,
  onSavePreset,
  onOpenAimTester,
  onOpenGameLauncher,
}) => {
  const [copied, setCopied] = useState(false);

  const formatCopyText = () => {
    return `🔥 FF SENSI PRO - CONFIGURAÇÃO RECOMENDADA 🔥
📱 Dispositivo: ${params.deviceModel} (${params.brand})
🎯 Estilo: ${params.aimStyle.toUpperCase()}

━━━━━━━━━━━━━━━━━━━━━━━━━━
🎯 GERAL: ${settings.general}
🔴 PONTO VERMELHO: ${settings.redDot}
🔭 MIRA 2X: ${settings.scope2x}
🔭 MIRA 4X: ${settings.scope4x}
⚡ AWM: ${settings.awm}
👀 OLHADINHA: ${settings.freeLook}
━━━━━━━━━━━━━━━━━━━━━━━━━━
⚙️ DPI RECOMENDADO: ${settings.dpi}
🔘 BOTÃO DE DISPARO: ${settings.fireButtonSize}%
━━━━━━━━━━━━━━━━━━━━━━━━━━
Gerado por FF SENSI PRO - 100% Anti-Cheat Safe`;
  };

  const handleCopy = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(formatCopyText());
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = formatCopyText();
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  // Sensitivity item visual display
  const items = [
    { label: 'GERAL', value: settings.general, color: '#FF6A00', tag: 'Movimentação & Capa' },
    { label: 'PONTO VERMELHO', value: settings.redDot, color: '#FF8A00', tag: 'Mira Aberta (Red Dot)' },
    { label: 'MIRA 2X', value: settings.scope2x, color: '#FFA500', tag: 'Média Distância' },
    { label: 'MIRA 4X', value: settings.scope4x, color: '#FFB800', tag: 'Longa Distância' },
    { label: 'MIRA AWM', value: settings.awm, color: '#00E5FF', tag: 'Sniper de Precisão' },
    { label: 'OLHADINHA', value: settings.freeLook, color: '#E040FB', tag: 'Visão 360°' },
  ];

  return (
    <div className="gamer-card p-4 sm:p-6 bg-gradient-to-b from-[#161616] via-[#111111] to-[#080808] border-2 border-[#FF6A00]/60 shadow-[0_0_30px_rgba(255,106,0,0.25)] relative overflow-hidden">
      {/* Decorative badges & aura */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-[#FF6A00]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#FF8A00]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-b border-neutral-800 pb-4 mb-6">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <div className="p-3 bg-gradient-to-br from-[#FF6A00] to-[#FF8A00] rounded-2xl text-black shadow-lg shadow-[#FF6A00]/30 flex items-center justify-center">
            <Target className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <h2 className="text-xl sm:text-2xl font-black font-gamer tracking-wider text-white uppercase flex items-center gap-1.5">
                SUA SENSIBILIDADE
              </h2>
              <span className="px-2 py-0.5 bg-[#FF6A00]/20 border border-[#FF6A00]/40 text-[#FF8A00] text-[10px] font-bold rounded-md font-gamer">
                PRO CALIBRATED
              </span>
            </div>
            <p className="text-xs text-neutral-400 font-tech">
              {params.deviceModel} • {params.brand} • DPI {settings.dpi}
            </p>
          </div>
        </div>

        {/* Quick action buttons */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={onSavePreset}
            className="flex-1 sm:flex-none px-3 py-2 bg-[#1c1c1c] hover:bg-[#252525] border border-neutral-700 hover:border-[#FF6A00] text-neutral-200 hover:text-white rounded-xl text-xs font-tech font-bold transition-all flex items-center justify-center gap-1.5"
            title="Salvar nos Favoritos"
          >
            <BookmarkPlus className="w-4 h-4 text-[#FF8A00]" />
            <span>Salvar Preset</span>
          </button>

          <button
            onClick={onOpenAimTester}
            className="flex-1 sm:flex-none px-3.5 py-2 bg-[#FF6A00]/15 hover:bg-[#FF6A00]/25 border border-[#FF6A00] text-[#FF8A00] hover:text-white rounded-xl text-xs font-tech font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm"
            title="Testar Sensibilidade no Simulador de Mira"
          >
            <Crosshair className="w-4 h-4 text-[#FF6A00] animate-pulse" />
            <span>Testar Mira</span>
          </button>
        </div>
      </div>

      {/* Grid of Sensitivities with Gamer Meter Bars */}
      <div className="space-y-3.5 mb-6">
        {items.map((item) => {
          const percentage = item.value;
          return (
            <div
              key={item.label}
              className="p-3 bg-[#0e0e0e] hover:bg-[#141414] rounded-xl border border-neutral-800/90 transition-colors"
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-gamer font-bold tracking-wider text-white">
                    {item.label}
                  </span>
                  <span className="text-[10px] text-neutral-400 font-tech">
                    ({item.tag})
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <span
                    className="text-lg font-black font-gamer tracking-wider"
                    style={{ color: item.color }}
                  >
                    {item.value}
                  </span>
                </div>
              </div>

              {/* Visual Meter Bar */}
              <div className="relative w-full bg-[#1c1c1c] h-3.5 rounded-full overflow-hidden border border-neutral-800">
                <div
                  className="h-full rounded-full transition-all duration-500 relative flex items-center justify-end pr-1"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: item.color,
                    boxShadow: `0 0 10px ${item.color}80`,
                  }}
                >
                  <div className="w-2 h-2 rounded-full bg-white shadow-sm" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Highlight Hardware Recommendations (DPI & Fire Button) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        {/* DPI Card */}
        <div className="p-4 bg-gradient-to-br from-[#181818] to-[#101010] rounded-xl border border-[#FF6A00]/40 flex items-center justify-between">
          <div>
            <span className="text-xs font-tech text-neutral-400 block uppercase">
              ⚙️ DPI RECOMENDADO
            </span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-2xl font-black font-gamer text-[#FF6A00]">
                {settings.dpi}
              </span>
              <span className="text-xs text-neutral-400 font-tech">DPI (Menor Largura)</span>
            </div>
            <p className="text-[10px] text-neutral-400 font-tech mt-1">
              Configure nas Opções de Desenvolvedor do Android
            </p>
          </div>
          <div className="p-3 bg-[#FF6A00]/10 rounded-xl border border-[#FF6A00]/30 text-[#FF6A00] font-bold text-sm">
            VELOZ
          </div>
        </div>

        {/* Fire Button Size Card */}
        <div className="p-4 bg-gradient-to-br from-[#181818] to-[#101010] rounded-xl border border-[#FF8A00]/40 flex items-center justify-between">
          <div>
            <span className="text-xs font-tech text-neutral-400 block uppercase">
              🔘 TAMANHO BOTÃO DE DISPARO
            </span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-2xl font-black font-gamer text-[#FF8A00]">
                {settings.fireButtonSize}%
              </span>
              <span className="text-xs text-neutral-400 font-tech">no HUD Personalizado</span>
            </div>
            <p className="text-[10px] text-neutral-400 font-tech mt-1">
              Posicione na parte inferior direita para puxada livre
            </p>
          </div>
          <div className="p-3 bg-[#FF8A00]/10 rounded-xl border border-[#FF8A00]/30 text-[#FF8A00] font-bold text-sm">
            CAPA
          </div>
        </div>
      </div>

      {/* Main Bottom Buttons */}
      <div className="space-y-2.5">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          {/* Copy Button */}
          <button
            type="button"
            onClick={handleCopy}
            className={`w-full sm:flex-1 py-3.5 px-5 rounded-xl font-gamer font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer ${
              copied
                ? 'bg-emerald-500 text-black shadow-emerald-500/30'
                : 'bg-gradient-to-r from-[#FF6A00] to-[#FF8A00] text-black shadow-[#FF6A00]/30 hover:brightness-110 active:scale-98'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-5 h-5 stroke-[3]" />
                <span>CONFIGURAÇÃO COPIADA!</span>
              </>
            ) : (
              <>
                <Copy className="w-5 h-5 fill-black" />
                <span>COPIAR CONFIGURAÇÃO</span>
              </>
            )}
          </button>

          {/* Regenerate Button */}
          <button
            type="button"
            onClick={onGenerateAgain}
            className="w-full sm:w-auto py-3.5 px-5 bg-[#1a1a1a] hover:bg-[#252525] border border-neutral-700 hover:border-[#FF6A00] text-white font-tech font-bold text-sm rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
          >
            <RotateCcw className="w-4 h-4 text-[#FF8A00]" />
            <span>GERAR NOVAMENTE</span>
          </button>
        </div>

        {/* Direct Open FF */}
        <button
          type="button"
          onClick={onOpenGameLauncher}
          className="w-full py-2.5 bg-[#111111] hover:bg-[#191919] border border-[#FF6A00]/40 hover:border-[#FF6A00] rounded-xl text-neutral-300 hover:text-white font-tech text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#FF6A00]" />
          <span>Abrir Free Fire e aplicar nas configurações do jogo</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
