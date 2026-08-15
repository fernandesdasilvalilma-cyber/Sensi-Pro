import React from 'react';
import { Wind, Zap, Target, Smartphone, Gamepad2, BatteryCharging, Rocket, ShieldCheck } from 'lucide-react';
import { OptimizationState, DetectedDeviceInfo } from '../types';

interface OptimizationSectionProps {
  optimizations: OptimizationState;
  onChangeOptimizations: (opts: OptimizationState) => void;
  deviceInfo: DetectedDeviceInfo;
  onDetectDeviceClick: () => void;
}

export const OptimizationSection: React.FC<OptimizationSectionProps> = ({
  optimizations,
  onChangeOptimizations,
  deviceInfo,
  onDetectDeviceClick,
}) => {
  const toggleOpt = (key: keyof OptimizationState) => {
    // If switching profiles, exclusive selection between gaming, economy, performance
    if (key === 'gamingProfile') {
      onChangeOptimizations({
        ...optimizations,
        gamingProfile: true,
        economyProfile: false,
        performanceProfile: false,
      });
      return;
    }
    if (key === 'economyProfile') {
      onChangeOptimizations({
        ...optimizations,
        gamingProfile: false,
        economyProfile: true,
        performanceProfile: false,
      });
      return;
    }
    if (key === 'performanceProfile') {
      onChangeOptimizations({
        ...optimizations,
        gamingProfile: false,
        economyProfile: false,
        performanceProfile: true,
      });
      return;
    }

    onChangeOptimizations({
      ...optimizations,
      [key]: !optimizations[key],
    });
  };

  const optItems: {
    key: keyof OptimizationState;
    title: string;
    description: string;
    icon: React.ReactNode;
    isProfile?: boolean;
  }[] = [
    {
      key: 'optimizeConfig',
      title: '⚡ OTIMIZAR CONFIGURAÇÃO',
      description: 'Sincroniza os parâmetros de resposta e suavidade de controle',
      icon: <Zap className="w-4 h-4 text-[#FF6A00]" />,
    },
    {
      key: 'optimizeSensitivity',
      title: '🎯 OTIMIZAR SENSIBILIDADE',
      description: 'Aplica curvas matemáticas avançadas para mira aberta e lunetas',
      icon: <Target className="w-4 h-4 text-[#FF8A00]" />,
    },
    {
      key: 'detectDevice',
      title: '📱 DETECTAR DISPOSITIVO',
      description: `Detectado: ${deviceInfo.os} (${deviceInfo.estimatedDpi} DPI, ${deviceInfo.devicePixelRatio}x DPR)`,
      icon: <Smartphone className="w-4 h-4 text-cyan-400" />,
    },
    {
      key: 'gamingProfile',
      title: '🎮 PERFIL GAMING',
      description: 'Equilíbrio perfeito entre puxada de capa rápida e mira controlada',
      icon: <Gamepad2 className="w-4 h-4 text-purple-400" />,
      isProfile: true,
    },
    {
      key: 'economyProfile',
      title: '🔋 PERFIL ECONOMIA',
      description: 'Taxa de atualização estável para longas sessões de ranked',
      icon: <BatteryCharging className="w-4 h-4 text-emerald-400" />,
      isProfile: true,
    },
    {
      key: 'performanceProfile',
      title: '🚀 PERFIL PERFORMANCE',
      description: 'Resposta tátil instantânea e sensibilidade máxima para clipadas',
      icon: <Rocket className="w-4 h-4 text-amber-400" />,
      isProfile: true,
    },
  ];

  return (
    <div className="gamer-card p-4 sm:p-6 bg-gradient-to-b from-[#141414] to-[#090909] border border-[#FF6A00]/30 shadow-xl">
      {/* Section Header */}
      <div className="flex items-center justify-between border-b border-neutral-800 pb-3 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-[#FF6A00]/15 rounded-xl border border-[#FF6A00]/40 text-[#FF6A00]">
            <Wind className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold font-gamer tracking-wide text-white uppercase flex items-center gap-2">
              OTIMIZAÇÃO FF <span className="text-[#FF8A00]">🌪️</span>
            </h2>
            <p className="text-xs text-neutral-400 font-tech">
              Perfis operacionais e parâmetros de exibição
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onDetectDeviceClick}
          className="px-3 py-1.5 bg-[#1a1a1a] hover:bg-[#252525] border border-neutral-700 hover:border-[#FF6A00] text-neutral-300 hover:text-white rounded-xl text-xs font-tech font-bold transition-all flex items-center gap-1.5"
        >
          <Smartphone className="w-3.5 h-3.5 text-[#FF6A00]" />
          <span>Redetectar</span>
        </button>
      </div>

      {/* Grid of Optimization Switches */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {optItems.map((item) => {
          const active = optimizations[item.key];
          return (
            <div
              key={item.key}
              onClick={() => toggleOpt(item.key)}
              className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                active
                  ? 'bg-[#151515] border-[#FF6A00]/50 shadow-[0_0_10px_rgba(255,106,0,0.12)]'
                  : 'bg-[#0f0f0f] border-neutral-800/80 hover:border-neutral-700'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="p-2 bg-[#1c1c1c] rounded-lg border border-neutral-800 mt-0.5">
                  {item.icon}
                </div>
                <div>
                  <span className="text-xs font-gamer font-bold text-white tracking-wide block">
                    {item.title}
                  </span>
                  <p className="text-[11px] text-neutral-400 font-tech mt-0.5 leading-tight">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Toggle switch with exact ✅ ATIVADO / ○ DESATIVADO badge */}
              <div className="flex flex-col items-end gap-1 shrink-0">
                <div
                  className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors duration-200 ${
                    active ? 'bg-[#FF6A00]' : 'bg-neutral-800'
                  }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
                      active ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </div>
                <span
                  className={`text-[10px] font-tech font-bold tracking-tight whitespace-nowrap ${
                    active ? 'text-emerald-400' : 'text-neutral-500'
                  }`}
                >
                  {active ? '✅ ATIVADO' : '○ DESATIVADO'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Safety Notice */}
      <div className="mt-4 flex items-center gap-2 text-[11px] text-neutral-400 font-tech">
        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
        <span>Otimizações locais transparentes que não modificam arquivos de sistema ou do jogo Free Fire.</span>
      </div>
    </div>
  );
};
