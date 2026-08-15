import React, { useState } from 'react';
import { Syringe, CheckCircle2, ShieldCheck, Zap, Crosshair, Sparkles, Activity, Layers, Sliders, Cpu } from 'lucide-react';
import { InjectFeatureState } from '../types';

interface InjectFunctionsSectionProps {
  features: InjectFeatureState;
  onChangeFeatures: (features: InjectFeatureState) => void;
}

export const InjectFunctionsSection: React.FC<InjectFunctionsSectionProps> = ({
  features,
  onChangeFeatures,
}) => {
  const [isActivating, setIsActivating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isActivated, setIsActivated] = useState(false);

  const handleActivateAll = () => {
    setIsActivating(true);
    setIsActivated(false);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsActivating(false);
          setIsActivated(true);
          // Enable all safe in-app modules
          onChangeFeatures({
            touchMultiplier: true,
            fpsStabilizer: true,
            antiAccelLinear: true,
            macroHudOverlay: true,
            dynamicDpiPreset: true,
            lowLatencyPointer: true,
          });
          return 100;
        }
        return prev + 10;
      });
    }, 90);
  };

  const toggleFeature = (key: keyof InjectFeatureState) => {
    onChangeFeatures({
      ...features,
      [key]: !features[key],
    });
  };

  const featureList: {
    key: keyof InjectFeatureState;
    title: string;
    description: string;
    icon: React.ReactNode;
    tag: string;
  }[] = [
    {
      key: 'touchMultiplier',
      title: 'CALIBRAÇÃO DE TOQUE (1.2x)',
      description: 'Acelera a resposta tátil do painel para puxadas rápidas de capa',
      icon: <Zap className="w-4 h-4 text-[#FF6A00]" />,
      tag: 'Touch Pro',
    },
    {
      key: 'fpsStabilizer',
      title: 'ESTABILIZADOR DE QUADROS (FPS)',
      description: 'Otimiza o frame pacing e suavidade visual durante giros de 360°',
      icon: <Activity className="w-4 h-4 text-[#FF8A00]" />,
      tag: '120Hz Sync',
    },
    {
      key: 'antiAccelLinear',
      title: 'CURVA LINEAR ANTI-ACELERAÇÃO',
      description: 'Mantém a sensibilidade 1:1 proporcional em qualquer velocidade de arrasto',
      icon: <Crosshair className="w-4 h-4 text-amber-400" />,
      tag: '1:1 Aim',
    },
    {
      key: 'macroHudOverlay',
      title: 'GUIA DE POSICIONAMENTO DO BOTÃO HUD',
      description: 'Auxilia na altura ideal do botão de tiro para melhor alavancagem de capa',
      icon: <Layers className="w-4 h-4 text-cyan-400" />,
      tag: 'HUD Master',
    },
    {
      key: 'dynamicDpiPreset',
      title: 'PRESET DE DPI DINÂMICO',
      description: 'Ajusta automaticamente a escala de sensibilidade para a resolução da tela',
      icon: <Sliders className="w-4 h-4 text-purple-400" />,
      tag: 'DPI Scaler',
    },
    {
      key: 'lowLatencyPointer',
      title: 'REDUÇÃO DE LATÊNCIA DE INPUT',
      description: 'Minimiza o atraso entre o toque no vidro e o registro do movimento',
      icon: <Cpu className="w-4 h-4 text-emerald-400" />,
      tag: '0ms Delay',
    },
  ];

  return (
    <div className="gamer-card p-4 sm:p-6 bg-gradient-to-b from-[#161616] to-[#090909] border-2 border-[#FF6A00]/40 shadow-xl relative overflow-hidden">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-800 pb-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-[#FF6A00]/20 rounded-2xl border border-[#FF6A00] text-[#FF6A00] shadow-[0_0_15px_rgba(255,106,0,0.3)]">
            <Syringe className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-black font-gamer tracking-wider text-white uppercase flex items-center gap-2">
                INJECT FUNÇÕES <span className="text-[#FF6A00]">💉</span>
              </h2>
              <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold rounded-md font-tech">
                100% SEGURO
              </span>
            </div>
            <p className="text-xs text-neutral-400 font-tech">
              Módulos de calibração interna e otimizações locais da interface
            </p>
          </div>
        </div>

        {/* Status Indicator */}
        <div className="flex items-center gap-2">
          {isActivating ? (
            <div className="px-3 py-1.5 bg-[#FF6A00]/20 border border-[#FF6A00] rounded-xl text-xs font-bold font-gamer text-[#FF8A00] flex items-center gap-1.5 animate-pulse">
              <Activity className="w-3.5 h-3.5 animate-spin" />
              <span>✅ ATIVANDO</span>
            </div>
          ) : isActivated ? (
            <div className="px-3 py-1.5 bg-emerald-500/20 border border-emerald-500 rounded-xl text-xs font-bold font-gamer text-emerald-400 flex items-center gap-1.5 shadow-[0_0_12px_rgba(16,185,129,0.3)]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>FUNÇÕES PREPARADAS</span>
            </div>
          ) : (
            <div className="px-3 py-1.5 bg-[#181818] border border-neutral-700 rounded-xl text-xs font-bold font-tech text-neutral-400">
              PRONTO PARA INJEÇÃO
            </div>
          )}
        </div>
      </div>

      {/* Activation Action Button & Progress */}
      <div className="mb-6 p-4 bg-[#0d0d0d] rounded-2xl border border-neutral-800">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-3">
          <div>
            <h4 className="text-sm font-bold font-gamer text-white tracking-wider uppercase flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#FF6A00]" />
              INJEÇÃO DE MÓDULOS PRO
            </h4>
            <p className="text-xs text-neutral-400 font-tech">
              Ativa todos os presets de calibração tátil simultaneamente
            </p>
          </div>

          <button
            type="button"
            onClick={handleActivateAll}
            disabled={isActivating}
            className={`w-full sm:w-auto px-6 py-3 rounded-xl font-gamer font-bold text-xs tracking-wider uppercase transition-all shadow-lg cursor-pointer flex items-center justify-center gap-2 ${
              isActivating
                ? 'bg-[#222222] text-neutral-400 cursor-wait'
                : isActivated
                ? 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-emerald-500/30'
                : 'bg-gradient-to-r from-[#FF6A00] to-[#FF8A00] hover:brightness-110 text-black shadow-[#FF6A00]/30 active:scale-98'
            }`}
          >
            <Syringe className="w-4 h-4 fill-current" />
            <span>{isActivating ? 'ATIVANDO...' : isActivated ? 'REATIVAR MÓDULOS' : 'INJETAR FUNÇÕES AGORA'}</span>
          </button>
        </div>

        {/* Progress Bar Display */}
        {(isActivating || isActivated) && (
          <div className="mt-3 pt-3 border-t border-neutral-800/80">
            <div className="flex justify-between items-center text-xs font-tech mb-1.5">
              <span className="text-neutral-400 font-mono">
                {isActivated ? 'FUNÇÕES PREPARADAS' : 'ATIVANDO RECURSOS...'}
              </span>
              <span className="text-[#FF8A00] font-bold font-mono">
                {progress}%
              </span>
            </div>
            {/* Visual ASCII Block Progress matching prompt requirement */}
            <div className="font-mono text-xs text-[#FF6A00] bg-[#141414] p-2 rounded-lg border border-neutral-800 text-center tracking-widest overflow-hidden">
              {'█'.repeat(Math.round(progress / 5))}
              {'░'.repeat(20 - Math.round(progress / 5))} {progress}%
            </div>
          </div>
        )}
      </div>

      {/* Toggles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {featureList.map((f) => {
          const active = features[f.key];
          return (
            <div
              key={f.key}
              onClick={() => toggleFeature(f.key)}
              className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                active
                  ? 'bg-[#141414] border-[#FF6A00]/60 shadow-[0_0_12px_rgba(255,106,0,0.15)]'
                  : 'bg-[#0e0e0e] border-neutral-800 hover:border-neutral-700'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="p-2 bg-[#1b1b1b] rounded-lg border border-neutral-800 mt-0.5">
                  {f.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-gamer font-bold text-white tracking-wide">
                      {f.title}
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-400 font-tech mt-0.5 leading-tight">
                    {f.description}
                  </p>
                </div>
              </div>

              {/* Toggle Switch */}
              <div className="flex flex-col items-end gap-1 shrink-0">
                <div
                  className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors duration-300 ${
                    active ? 'bg-[#FF6A00]' : 'bg-neutral-800'
                  }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${
                      active ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </div>
                <span className={`text-[10px] font-tech font-bold ${active ? 'text-emerald-400' : 'text-neutral-500'}`}>
                  {active ? '✅ ATIVADO' : '○ DESATIVADO'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Safety clarification note */}
      <div className="mt-5 p-3 bg-[#0a0a0a] rounded-xl border border-neutral-800 text-[11px] font-tech text-neutral-400 flex items-center gap-2">
        <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
        <span>
          <strong className="text-white">Aviso de Conformidade:</strong> O termo "Inject" representa os presets e otimizações internas de exibição do FF SENSI PRO. Este aplicativo respeita 100% os termos da Garena e não altera arquivos, APKs ou memória do Free Fire.
        </span>
      </div>
    </div>
  );
};
