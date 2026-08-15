import React, { useEffect, useState } from 'react';
import { Sparkles, Cpu, CheckCircle2, Activity, ShieldCheck, Crosshair } from 'lucide-react';
import { DetectedDeviceInfo, UserInputParams, SensitivitySettings } from '../types';
import { SensitivityEngine } from '../utils/sensitivityEngine';
import confetti from 'canvas-confetti';

interface AutoAdjustModalProps {
  isOpen: boolean;
  onClose: () => void;
  deviceInfo: DetectedDeviceInfo;
  currentParams: UserInputParams;
  onApplyCalculated: (settings: SensitivitySettings, updatedParams: UserInputParams) => void;
}

export const AutoAdjustModal: React.FC<AutoAdjustModalProps> = ({
  isOpen,
  onClose,
  deviceInfo,
  currentParams,
  onApplyCalculated,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [progress, setProgress] = useState(0);
  const [calculatedSettings, setCalculatedSettings] = useState<SensitivitySettings | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setStep(1);
      setProgress(0);
      setCalculatedSettings(null);
      return;
    }

    // Step 1: Analisando Dispositivo (0 - 45%)
    setStep(1);
    const interval1 = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 45) {
          clearInterval(interval1);
          setStep(2);
          return 45;
        }
        return prev + 5;
      });
    }, 80);

    // Step 2: Calculando Sensibilidade (45 - 95%)
    const timer2 = setTimeout(() => {
      const interval2 = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 95) {
            clearInterval(interval2);
            // Calculate final deterministically
            const calculated = SensitivityEngine.calculate(currentParams);
            setCalculatedSettings(calculated);
            setStep(3);
            setProgress(100);

            // Fire subtle celebratory confetti
            try {
              confetti({
                particleCount: 40,
                spread: 60,
                origin: { y: 0.6 },
                colors: ['#FF6A00', '#FF8A00', '#FFFFFF'],
              });
            } catch {
              // ignore
            }

            return 100;
          }
          return prev + 8;
        });
      }, 70);
    }, 900);

    return () => {
      clearInterval(interval1);
      clearTimeout(timer2);
    };
  }, [isOpen, currentParams]);

  if (!isOpen) return null;

  const handleApply = () => {
    if (calculatedSettings) {
      onApplyCalculated(calculatedSettings, currentParams);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="gamer-card max-w-lg w-full p-6 bg-gradient-to-b from-[#161616] via-[#111111] to-[#0a0a0a] border-2 border-[#FF6A00] shadow-[0_0_50px_rgba(255,106,0,0.3)] relative overflow-hidden">
        {/* Glow ambient */}
        <div className="absolute -top-16 -right-16 w-40 h-40 bg-[#FF6A00]/20 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-[#FF6A00]/20 rounded-2xl border border-[#FF6A00]">
            <Sparkles className="w-6 h-6 text-[#FF6A00] animate-spin" style={{ animationDuration: '6s' }} />
          </div>
          <div>
            <h3 className="text-xl font-bold font-gamer tracking-wider text-white uppercase">
              AJUSTE AUTOMÁTICO
            </h3>
            <p className="text-xs text-neutral-400 font-tech">
              Calibração e análise de hardware em tempo real
            </p>
          </div>
        </div>

        {/* Step Visualizer */}
        <div className="space-y-6">
          {/* Progress Banner */}
          <div className="bg-[#0a0a0a] p-4 rounded-xl border border-neutral-800 text-center">
            <div className="text-sm font-bold font-gamer tracking-widest text-[#FF8A00] uppercase mb-2 flex items-center justify-center gap-2">
              {step === 1 && (
                <>
                  <Activity className="w-4 h-4 text-[#FF6A00] animate-pulse" />
                  <span>ANALISANDO DISPOSITIVO...</span>
                </>
              )}
              {step === 2 && (
                <>
                  <Cpu className="w-4 h-4 text-[#FF8A00] animate-bounce" />
                  <span>CALCULANDO SENSIBILIDADE...</span>
                </>
              )}
              {step === 3 && (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 animate-pulse" />
                  <span className="text-emerald-400">CONFIGURAÇÃO OTIMIZADA!</span>
                </>
              )}
            </div>

            {/* Futuristic Progress Bar */}
            <div className="w-full bg-[#161616] h-3 rounded-full overflow-hidden border border-neutral-800 relative">
              <div
                className="h-full bg-gradient-to-r from-[#FF6A00] via-[#FF8A00] to-[#FFFFFF] transition-all duration-200 rounded-full relative"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute inset-0 bg-white/20 animate-pulse" />
              </div>
            </div>
            <div className="flex justify-between items-center text-[10px] text-neutral-500 font-tech mt-2">
              <span>Varredura de taxa de atualização</span>
              <span className="text-white font-bold">{progress}%</span>
              <span>Calibração de DPI</span>
            </div>
          </div>

          {/* Diagnostic Details Grid */}
          <div className="grid grid-cols-2 gap-2 text-xs font-tech">
            <div className="p-2.5 bg-[#141414] rounded-lg border border-neutral-800">
              <span className="text-neutral-500 block text-[10px]">SISTEMA DETECTADO</span>
              <span className="text-white font-bold">{deviceInfo.os} ({deviceInfo.browser})</span>
            </div>
            <div className="p-2.5 bg-[#141414] rounded-lg border border-neutral-800">
              <span className="text-neutral-500 block text-[10px]">RESOLUÇÃO & DENSIDADE</span>
              <span className="text-white font-bold">{deviceInfo.screenResolution}</span>
            </div>
            <div className="p-2.5 bg-[#141414] rounded-lg border border-neutral-800">
              <span className="text-neutral-500 block text-[10px]">DPI ESTIMADO</span>
              <span className="text-[#FF8A00] font-bold">{currentParams.dpi || deviceInfo.estimatedDpi} DPI</span>
            </div>
            <div className="p-2.5 bg-[#141414] rounded-lg border border-neutral-800">
              <span className="text-neutral-500 block text-[10px]">PERFIL ATIVO</span>
              <span className="text-white font-bold uppercase">{currentParams.aimStyle}</span>
            </div>
          </div>

          {/* Optimized Output Preview (when complete) */}
          {step === 3 && calculatedSettings && (
            <div className="bg-gradient-to-br from-[#181818] to-[#121212] p-4 rounded-xl border border-[#FF6A00]/50 shadow-inner">
              <div className="flex items-center justify-between text-xs font-tech text-[#FF8A00] uppercase font-bold mb-3">
                <span className="flex items-center gap-1">
                  <Crosshair className="w-3.5 h-3.5" />
                  Valores Recomendados Gerados
                </span>
                <span className="text-emerald-400">100% Calibrado</span>
              </div>
              <div className="grid grid-cols-4 gap-2 text-center">
                <div className="bg-[#0d0d0d] p-2 rounded-lg border border-neutral-800">
                  <span className="text-[10px] text-neutral-400 block font-tech">GERAL</span>
                  <span className="text-base font-extrabold font-gamer text-white">{calculatedSettings.general}</span>
                </div>
                <div className="bg-[#0d0d0d] p-2 rounded-lg border border-neutral-800">
                  <span className="text-[10px] text-neutral-400 block font-tech">RED DOT</span>
                  <span className="text-base font-extrabold font-gamer text-white">{calculatedSettings.redDot}</span>
                </div>
                <div className="bg-[#0d0d0d] p-2 rounded-lg border border-neutral-800">
                  <span className="text-[10px] text-neutral-400 block font-tech">MIRA 2X</span>
                  <span className="text-base font-extrabold font-gamer text-white">{calculatedSettings.scope2x}</span>
                </div>
                <div className="bg-[#0d0d0d] p-2 rounded-lg border border-neutral-800">
                  <span className="text-[10px] text-neutral-400 block font-tech">MIRA 4X</span>
                  <span className="text-base font-extrabold font-gamer text-white">{calculatedSettings.scope4x}</span>
                </div>
              </div>
              <div className="flex justify-between items-center mt-3 pt-2 border-t border-neutral-800 text-xs font-tech text-neutral-300">
                <span>DPI Ideal: <strong className="text-[#FF8A00]">{calculatedSettings.dpi}</strong></span>
                <span>Botão de Disparo: <strong className="text-white">{calculatedSettings.fireButtonSize}%</strong></span>
              </div>
            </div>
          )}

          {/* Action button */}
          <div className="flex items-center gap-3 pt-2">
            {step === 3 ? (
              <button
                type="button"
                onClick={handleApply}
                className="w-full py-3 bg-gradient-to-r from-[#FF6A00] to-[#FF8A00] text-black font-extrabold font-gamer rounded-xl text-sm shadow-lg shadow-[#FF6A00]/30 hover:brightness-110 active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 fill-black" />
                <span>APLICAR CONFIGURAÇÃO OTIMIZADA</span>
              </button>
            ) : (
              <button
                type="button"
                disabled
                className="w-full py-3 bg-[#1e1e1e] text-neutral-500 font-bold font-tech rounded-xl text-sm flex items-center justify-center gap-2 cursor-wait"
              >
                <Activity className="w-4 h-4 animate-spin text-[#FF6A00]" />
                <span>PROCESSANDO MATRIZ DE CALIBRAÇÃO...</span>
              </button>
            )}
          </div>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-neutral-500 font-tech">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Processamento local • Algoritmo 100% conforme às regras oficiais da Garena</span>
          </div>
        </div>
      </div>
    </div>
  );
};
