import React from 'react';
import { Sliders, RotateCcw, Plus, Minus, Lock, Unlock, Eye, Sparkles } from 'lucide-react';
import { SensitivitySettings } from '../types';

interface TotalControlSlidersProps {
  settings: SensitivitySettings;
  onChangeSettings: (newSettings: SensitivitySettings) => void;
  onReset: () => void;
}

export const TotalControlSliders: React.FC<TotalControlSlidersProps> = ({
  settings,
  onChangeSettings,
  onReset,
}) => {
  const updateSetting = <K extends keyof SensitivitySettings>(key: K, value: number) => {
    onChangeSettings({
      ...settings,
      [key]: value,
    });
  };

  const adjustValue = <K extends keyof SensitivitySettings>(key: K, delta: number, min = 0, max = 100) => {
    const current = Number(settings[key]);
    const next = Math.max(min, Math.min(max, current + delta));
    updateSetting(key, next);
  };

  const sliderConfigs: {
    key: keyof SensitivitySettings;
    label: string;
    description: string;
    min: number;
    max: number;
    step: number;
    unit?: string;
    color: string;
  }[] = [
    {
      key: 'general',
      label: 'GERAL',
      description: 'Velocidade de rotação da câmera e puxada de capa padrão',
      min: 0,
      max: 100,
      step: 1,
      color: '#FF6A00',
    },
    {
      key: 'redDot',
      label: 'PONTO VERMELHO',
      description: 'Mira aberta sem zoom (Red Dot)',
      min: 0,
      max: 100,
      step: 1,
      color: '#FF8A00',
    },
    {
      key: 'scope2x',
      label: 'MIRA 2X',
      description: 'Luneta 2x para combate a média distância',
      min: 0,
      max: 100,
      step: 1,
      color: '#FFA500',
    },
    {
      key: 'scope4x',
      label: 'MIRA 4X',
      description: 'Luneta 4x para combate a longa distância',
      min: 0,
      max: 100,
      step: 1,
      color: '#FFB800',
    },
    {
      key: 'awm',
      label: 'MIRA AWM',
      description: 'Mira telescópica de rifles de precisão (AWM/Kar98k/Barrett)',
      min: 0,
      max: 100,
      step: 1,
      color: '#00E5FF',
    },
    {
      key: 'freeLook',
      label: 'OLHADINHA',
      description: 'Visão periférica de 360° no botão de olho',
      min: 0,
      max: 100,
      step: 1,
      color: '#E040FB',
    },
    {
      key: 'dpi',
      label: 'DPI (MENOR LARGURA)',
      description: 'Densidade de pixel configurada no Android',
      min: 320,
      max: 1200,
      step: 5,
      unit: ' DPI',
      color: '#FF6A00',
    },
    {
      key: 'fireButtonSize',
      label: 'TAMANHO BOTÃO DE DISPARO',
      description: 'Tamanho recomendado para o botão de tiro no HUD',
      min: 20,
      max: 100,
      step: 1,
      unit: '%',
      color: '#FF8A00',
    },
  ];

  return (
    <div className="gamer-card p-4 sm:p-6 bg-gradient-to-b from-[#141414] to-[#0a0a0a] border border-[#FF6A00]/30 shadow-xl">
      {/* Section Header */}
      <div className="flex items-center justify-between border-b border-neutral-800 pb-3 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-[#FF6A00]/15 rounded-xl border border-[#FF6A00]/40">
            <Sliders className="w-5 h-5 text-[#FF6A00]" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold font-gamer tracking-wide text-white uppercase flex items-center gap-2">
              CONTROLE TOTAL
            </h2>
            <p className="text-xs text-neutral-400 font-tech">
              Ajuste fino manual dos sliders em tempo real
            </p>
          </div>
        </div>

        <button
          onClick={onReset}
          className="px-3 py-1.5 bg-[#1a1a1a] hover:bg-[#262626] border border-neutral-700 hover:border-[#FF6A00] text-neutral-300 hover:text-white rounded-xl text-xs font-tech font-bold transition-all flex items-center gap-1"
          title="Restaurar Padrão"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Restaurar</span>
        </button>
      </div>

      {/* Sliders Container */}
      <div className="space-y-4">
        {sliderConfigs.map((cfg) => {
          const val = Number(settings[cfg.key]);
          const percentage = ((val - cfg.min) / (cfg.max - cfg.min)) * 100;

          return (
            <div
              key={cfg.key}
              className="p-3.5 bg-[#101010] rounded-xl border border-neutral-800/80 hover:border-neutral-700 transition-colors"
            >
              {/* Top row: Label & live value */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-gamer font-bold tracking-wider text-white">
                      {cfg.label}
                    </span>
                    <span className="text-[10px] text-neutral-500 font-tech hidden sm:inline">
                      {cfg.description}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {/* Minus button */}
                  <button
                    type="button"
                    onClick={() => adjustValue(cfg.key, -1, cfg.min, cfg.max)}
                    className="w-7 h-7 bg-[#1c1c1c] hover:bg-[#282828] text-neutral-300 hover:text-white rounded-lg flex items-center justify-center text-xs font-bold border border-neutral-800 active:scale-95 transition-all"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>

                  {/* Value badge */}
                  <div
                    className="min-w-[60px] px-2.5 py-1 bg-[#181818] border border-neutral-700 rounded-lg text-center font-gamer font-black text-sm tracking-wider shadow-inner"
                    style={{ color: cfg.color }}
                  >
                    {val}
                    {cfg.unit || ''}
                  </div>

                  {/* Plus button */}
                  <button
                    type="button"
                    onClick={() => adjustValue(cfg.key, 1, cfg.min, cfg.max)}
                    className="w-7 h-7 bg-[#1c1c1c] hover:bg-[#282828] text-neutral-300 hover:text-white rounded-lg flex items-center justify-center text-xs font-bold border border-neutral-800 active:scale-95 transition-all"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Slider & Meter Bar */}
              <div className="relative flex items-center gap-3">
                <input
                  type="range"
                  min={cfg.min}
                  max={cfg.max}
                  step={cfg.step}
                  value={val}
                  onChange={(e) => updateSetting(cfg.key, Number(e.target.value))}
                  className="w-full h-2 bg-[#1f1f1f] rounded-lg cursor-pointer accent-[#FF6A00]"
                />
              </div>

              {/* Live Textual Track Format as requested */}
              <div className="flex justify-between items-center text-[10px] text-neutral-500 font-tech mt-2 px-1">
                <span>Min: {cfg.min}{cfg.unit || ''}</span>
                <span className="font-mono text-neutral-400">
                  {cfg.label.split(' ')[0]} {'━'.repeat(Math.round((percentage / 100) * 10))}●{'━'.repeat(10 - Math.round((percentage / 100) * 10))} {val}{cfg.unit || ''}
                </span>
                <span>Max: {cfg.max}{cfg.unit || ''}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
