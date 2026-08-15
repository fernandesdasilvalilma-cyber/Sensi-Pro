import React from 'react';
import { Target, Sparkles, Smartphone, ShieldCheck, Flame, SlidersHorizontal, Cpu, Layers } from 'lucide-react';
import { UserInputParams, Brand, DeviceType, AimStyle, ControlPreference } from '../types';

interface GeneratorCardProps {
  params: UserInputParams;
  onChangeParams: (newParams: UserInputParams) => void;
  onGenerate: () => void;
  onAutoAdjust: () => void;
  isLoading: boolean;
}

const BRANDS: Brand[] = [
  'Samsung',
  'Xiaomi',
  'Redmi',
  'Motorola',
  'Realme',
  'ASUS',
  'iPhone',
  'POCO',
  'Infinix',
  'Outras',
];

const DEVICE_TYPES: { type: DeviceType; label: string; icon: string }[] = [
  { type: 'android', label: 'Android', icon: '📱' },
  { type: 'iphone', label: 'iPhone', icon: '🍎' },
  { type: 'emulator', label: 'Emulador', icon: '🎮' },
  { type: 'pc', label: 'PC', icon: '🖥️' },
];

const AIM_STYLES: { style: AimStyle; label: string; desc: string; icon: string }[] = [
  { style: 'headshot', label: 'Subir Capa (Headshot)', desc: 'Arrasto vertical otimizado para tiro vermelho', icon: '🔥' },
  { style: 'recoil_control', label: 'Controle de Recuo', desc: 'Estabilidade máxima para rajadas e SMG', icon: '🎯' },
  { style: 'fast_movement', label: 'Movimentação Rápida', desc: '360° veloz e giros rápidos de tela', icon: '⚡' },
  { style: 'precision', label: 'Precisão / Sniper', desc: 'Controle cirúrgico para AWM e Barrett', icon: '🔭' },
];

const CONTROL_PREFS: { pref: ControlPreference; label: string; fingers: string }[] = [
  { pref: '2_fingers', label: '2 Dedos (Padrão)', fingers: '✌️' },
  { pref: '3_fingers', label: '3 Dedos (HUD)', fingers: '🤟' },
  { pref: '4_fingers', label: '4 Dedos (Gamer)', fingers: '🖐️' },
  { pref: 'smooth_touch', label: 'Touch Suave (Película)', fingers: '✨' },
  { pref: 'heavy_touch', label: 'Touch Firme', fingers: '🦾' },
];

const POPULAR_DPIS = [360, 392, 411, 440, 500, 585, 600, 720, 800];

export const GeneratorCard: React.FC<GeneratorCardProps> = ({
  params,
  onChangeParams,
  onGenerate,
  onAutoAdjust,
  isLoading,
}) => {
  const updateField = <K extends keyof UserInputParams>(key: K, value: UserInputParams[K]) => {
    onChangeParams({
      ...params,
      [key]: value,
    });
  };

  return (
    <div className="gamer-card p-4 sm:p-6 bg-gradient-to-b from-[#141414] to-[#0c0c0c] border border-[#FF6A00]/30 shadow-xl">
      {/* Section Header */}
      <div className="flex items-center justify-between border-b border-neutral-800/80 pb-3 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-[#FF6A00]/15 rounded-xl border border-[#FF6A00]/40">
            <Target className="w-5 h-5 text-[#FF6A00]" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold font-gamer tracking-wide text-white uppercase flex items-center gap-2">
              GERAR SENSIBILIDADE
            </h2>
            <p className="text-xs text-neutral-400 font-tech">
              Calibração personalizada para seu modelo e estilo de mira
            </p>
          </div>
        </div>

        <button
          onClick={onAutoAdjust}
          disabled={isLoading}
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-[#1a1a1a] hover:bg-[#252525] text-[#FF8A00] border border-[#FF6A00]/40 rounded-xl text-xs font-tech font-bold transition-all hover:scale-102"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#FF6A00]" />
          <span>⚙️ AJUSTE AUTOMÁTICO</span>
        </button>
      </div>

      <div className="space-y-5">
        {/* Row 1: Tipo de Dispositivo */}
        <div>
          <label className="block text-xs font-tech uppercase text-neutral-300 mb-2 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5 text-[#FF6A00]" />
              Tipo de Dispositivo
            </span>
            <span className="text-[11px] text-neutral-500 font-normal">Plataforma do jogo</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {DEVICE_TYPES.map(({ type, label, icon }) => {
              const isSelected = params.deviceType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => updateField('deviceType', type)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-tech font-semibold flex items-center justify-center gap-2 border transition-all ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#FF6A00]/20 to-[#FF8A00]/20 border-[#FF6A00] text-white shadow-[0_0_12px_rgba(255,106,0,0.3)]'
                      : 'bg-[#121212] border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200'
                  }`}
                >
                  <span className="text-base">{icon}</span>
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 2: Marca & Modelo do Aparelho */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-tech uppercase text-neutral-300 mb-1.5 flex items-center gap-1">
              <Cpu className="w-3.5 h-3.5 text-[#FF6A00]" />
              Marca
            </label>
            <select
              value={params.brand}
              onChange={(e) => updateField('brand', e.target.value as Brand)}
              className="w-full bg-[#121212] border border-neutral-800 focus:border-[#FF6A00] text-white rounded-xl px-3 py-2.5 text-sm font-tech focus:outline-none transition-colors"
            >
              {BRANDS.map((b) => (
                <option key={b} value={b} className="bg-[#121212] text-white">
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-tech uppercase text-neutral-300 mb-1.5 flex items-center gap-1">
              <Smartphone className="w-3.5 h-3.5 text-[#FF6A00]" />
              Modelo do Aparelho
            </label>
            <input
              type="text"
              value={params.deviceModel}
              onChange={(e) => updateField('deviceModel', e.target.value)}
              placeholder="Ex: Galaxy S23, Redmi Note 12, iPhone 14..."
              className="w-full bg-[#121212] border border-neutral-800 focus:border-[#FF6A00] text-white rounded-xl px-3 py-2.5 text-sm font-tech focus:outline-none placeholder-neutral-600 transition-colors"
            />
          </div>
        </div>

        {/* Row 3: DPI com seletor rápido */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-tech uppercase text-neutral-300 flex items-center gap-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#FF6A00]" />
              DPI do Dispositivo / Menor Largura
            </label>
            <span className="text-xs font-tech text-[#FF8A00] font-bold">
              {params.dpi || 411} DPI
            </span>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="number"
              min={120}
              max={1200}
              value={params.dpi || ''}
              onChange={(e) => updateField('dpi', Number(e.target.value))}
              placeholder="411"
              className="w-28 bg-[#121212] border border-neutral-800 focus:border-[#FF6A00] text-white rounded-xl px-3 py-2 text-sm font-tech font-bold focus:outline-none transition-colors"
            />
            {/* Quick DPI chips */}
            <div className="flex-1 flex items-center gap-1.5 overflow-x-auto pb-1">
              {POPULAR_DPIS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => updateField('dpi', d)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-tech whitespace-nowrap border transition-all ${
                    params.dpi === d
                      ? 'bg-[#FF6A00]/20 border-[#FF6A00] text-[#FF8A00] font-bold'
                      : 'bg-[#161616] border-neutral-800 text-neutral-400 hover:border-neutral-700'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Row 4: Sensibilidade Atual (Geral) */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs font-tech uppercase text-neutral-300">
              Sensibilidade Geral Atual no Jogo
            </label>
            <span className="text-xs font-tech font-bold text-white bg-[#1a1a1a] px-2 py-0.5 rounded border border-neutral-800">
              {params.currentGeneralSensi}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={params.currentGeneralSensi}
            onChange={(e) => updateField('currentGeneralSensi', Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-[10px] text-neutral-500 font-tech mt-1">
            <span>0 (Muito Lenta)</span>
            <span>50 (Média)</span>
            <span>100 (Velocidade Máxima)</span>
          </div>
        </div>

        {/* Row 5: Estilo de Mira */}
        <div>
          <label className="block text-xs font-tech uppercase text-neutral-300 mb-2 flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-[#FF6A00]" />
            Estilo de Mira Desejado
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {AIM_STYLES.map(({ style, label, desc, icon }) => {
              const isSelected = params.aimStyle === style;
              return (
                <button
                  key={style}
                  type="button"
                  onClick={() => updateField('aimStyle', style)}
                  className={`p-3 rounded-xl text-left border transition-all ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#FF6A00]/15 to-[#FF8A00]/10 border-[#FF6A00] shadow-[0_0_12px_rgba(255,106,0,0.2)]'
                      : 'bg-[#121212] border-neutral-800 hover:border-neutral-700'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-0.5">
                    <span>{icon}</span>
                    <span className={`text-xs font-tech font-bold ${isSelected ? 'text-[#FF8A00]' : 'text-white'}`}>
                      {label}
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-400 font-tech leading-snug pl-6">
                    {desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 6: Preferência de Controle (Dedos / HUD) */}
        <div>
          <label className="block text-xs font-tech uppercase text-neutral-300 mb-2 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#FF6A00]" />
            Preferência de Controle / HUD
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {CONTROL_PREFS.map(({ pref, label, fingers }) => {
              const isSelected = params.controlPreference === pref;
              return (
                <button
                  key={pref}
                  type="button"
                  onClick={() => updateField('controlPreference', pref)}
                  className={`p-2.5 rounded-xl text-xs font-tech border flex items-center gap-2 transition-all ${
                    isSelected
                      ? 'bg-[#FF6A00]/20 border-[#FF6A00] text-white font-bold'
                      : 'bg-[#121212] border-neutral-800 text-neutral-400 hover:border-neutral-700'
                  }`}
                >
                  <span>{fingers}</span>
                  <span className="truncate">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
          {/* Main Generate Button */}
          <button
            type="button"
            onClick={onGenerate}
            disabled={isLoading}
            className="w-full sm:flex-1 py-3.5 px-6 bg-gradient-to-r from-[#FF6A00] via-[#FF7A00] to-[#FF8A00] hover:from-[#FF7A00] hover:to-[#FF9A00] text-black font-extrabold font-gamer text-sm sm:text-base rounded-xl shadow-lg shadow-[#FF6A00]/30 hover:shadow-[#FF6A00]/50 active:scale-98 transition-all flex items-center justify-center gap-2 relative overflow-hidden group cursor-pointer"
          >
            {/* Animated shimmer overlay */}
            <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />
            <Flame className="w-5 h-5 fill-black animate-pulse" />
            <span>🔥 GERAR SENSI</span>
          </button>

          {/* Auto Adjust Button */}
          <button
            type="button"
            onClick={onAutoAdjust}
            disabled={isLoading}
            className="w-full sm:w-auto py-3.5 px-5 bg-[#181818] hover:bg-[#222222] border border-[#FF6A00]/50 hover:border-[#FF6A00] text-white font-bold font-tech text-sm rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
          >
            <Sparkles className="w-4 h-4 text-[#FF8A00]" />
            <span>⚙️ AJUSTE AUTOMÁTICO</span>
          </button>
        </div>

        {/* Safe notice */}
        <div className="flex items-center justify-center gap-2 text-[11px] text-neutral-400 pt-1">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Cálculo matemático determinístico baseado no seu hardware • Não altera arquivos do jogo</span>
        </div>
      </div>
    </div>
  );
};
