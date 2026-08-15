/**
 * FF SENSI PRO
 * Advanced Sensitivity Controller for Free Fire
 */

import React, { useState, useEffect } from 'react';
import { ParticleBackground } from './components/ParticleBackground';
import { Header } from './components/Header';
import { GeneratorCard } from './components/GeneratorCard';
import { ResultCard } from './components/ResultCard';
import { TotalControlSliders } from './components/TotalControlSliders';
import { InjectFunctionsSection } from './components/InjectFunctionsSection';
import { OptimizationSection } from './components/OptimizationSection';
import { AutoAdjustModal } from './components/AutoAdjustModal';
import { GameLauncherModal } from './components/GameLauncherModal';
import { AimTester } from './components/AimTester';
import { PresetsAndHistory } from './components/PresetsAndHistory';
import { AndroidSourceCodeModal } from './components/AndroidSourceCodeModal';
import { SensitivityEngine } from './utils/sensitivityEngine';
import { DeviceDetector } from './utils/deviceDetector';
import { PreferenceStorage } from './utils/preferenceStorage';
import {
  SensitivitySettings,
  UserInputParams,
  DetectedDeviceInfo,
  OptimizationState,
  InjectFeatureState,
  HistoryPreset,
} from './types';
import { Flame, CheckCircle, Crosshair, Sparkles, Activity, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  // 1. Initial State from Persistence / Defaults
  const [deviceInfo, setDeviceInfo] = useState<DetectedDeviceInfo>(() => DeviceDetector.detect());
  const [params, setParams] = useState<UserInputParams>(() => PreferenceStorage.getParams());
  const [settings, setSettings] = useState<SensitivitySettings>(() => PreferenceStorage.getSettings());
  const [optimizations, setOptimizations] = useState<OptimizationState>(() => PreferenceStorage.getOptimizations());
  const [injectFeatures, setInjectFeatures] = useState<InjectFeatureState>(() => PreferenceStorage.getInjectFeatures());
  const [presets, setPresets] = useState<HistoryPreset[]>(() => PreferenceStorage.getHistory());

  // 2. UI / Modal States
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStepText, setLoadingStepText] = useState('CALCULANDO SENSIBILIDADE...');
  const [isAutoAdjustOpen, setIsAutoAdjustOpen] = useState(false);
  const [isGameLauncherOpen, setIsGameLauncherOpen] = useState(false);
  const [isAimTesterOpen, setIsAimTesterOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isSourceCodeOpen, setIsSourceCodeOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Auto detect device on initial mount if desired
  useEffect(() => {
    const info = DeviceDetector.detect();
    setDeviceInfo(info);
  }, []);

  // Save changes to local storage (SharedPreferences wrapper)
  const handleParamsChange = (newParams: UserInputParams) => {
    setParams(newParams);
    PreferenceStorage.saveParams(newParams);
  };

  const handleSettingsChange = (newSettings: SensitivitySettings) => {
    setSettings(newSettings);
    PreferenceStorage.saveSettings(newSettings);
  };

  const handleOptimizationsChange = (newOpts: OptimizationState) => {
    setOptimizations(newOpts);
    PreferenceStorage.saveOptimizations(newOpts);
  };

  const handleInjectFeaturesChange = (newFeatures: InjectFeatureState) => {
    setInjectFeatures(newFeatures);
    PreferenceStorage.saveInjectFeatures(newFeatures);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  // Main Generator Execution (🔥 GERAR SENSI)
  const handleGenerateSensi = () => {
    setIsLoading(true);
    setLoadingStepText('ANALISANDO PARÂMETROS...');

    setTimeout(() => {
      setLoadingStepText('CALCULANDO SENSIBILIDADE...');
    }, 450);

    setTimeout(() => {
      const calculated = SensitivityEngine.calculate(params);
      setSettings(calculated);
      PreferenceStorage.saveSettings(calculated);
      setIsLoading(false);

      // Trigger celebratory micro-confetti
      try {
        confetti({
          particleCount: 30,
          spread: 50,
          origin: { y: 0.5 },
          colors: ['#FF6A00', '#FF8A00', '#FFFFFF'],
        });
      } catch {
        // ignore
      }

      showToast('🔥 Sensibilidade Gerada com Sucesso!');
    }, 900);
  };

  // Apply Auto-Adjust result
  const handleApplyAutoAdjust = (calculated: SensitivitySettings, updatedParams: UserInputParams) => {
    setSettings(calculated);
    setParams(updatedParams);
    PreferenceStorage.saveSettings(calculated);
    PreferenceStorage.saveParams(updatedParams);
    showToast('⚡ Configuração Otimizada Aplicada!');
  };

  // Save current preset
  const handleSaveCurrentPreset = () => {
    const newPreset: HistoryPreset = {
      id: `preset_${Date.now()}`,
      title: `Preset ${params.brand} (${params.aimStyle})`,
      timestamp: Date.now(),
      deviceModel: params.deviceModel,
      brand: params.brand,
      deviceType: params.deviceType,
      settings: { ...settings },
      aimStyle: params.aimStyle,
      favorite: true,
    };

    PreferenceStorage.addHistory(newPreset);
    setPresets(PreferenceStorage.getHistory());
    showToast('⭐ Preset Salvo com Sucesso!');
  };

  // Load selected preset
  const handleLoadPreset = (preset: HistoryPreset) => {
    setSettings(preset.settings);
    setParams((prev) => ({
      ...prev,
      deviceModel: preset.deviceModel,
      brand: preset.brand,
      deviceType: preset.deviceType,
      dpi: preset.settings.dpi,
      aimStyle: preset.aimStyle,
    }));
    PreferenceStorage.saveSettings(preset.settings);
    showToast(`✅ Preset "${preset.title}" Carregado!`);
  };

  const handleToggleFavorite = (id: string) => {
    const updated = PreferenceStorage.toggleFavorite(id);
    setPresets(updated);
  };

  const handleDeletePreset = (id: string) => {
    const updated = PreferenceStorage.deleteHistory(id);
    setPresets(updated);
    showToast('Preset removido.');
  };

  const handleRedetectDevice = () => {
    const guessed = DeviceDetector.guessDeviceFromUA();
    const info = DeviceDetector.detect();
    setDeviceInfo(info);
    setParams((prev) => ({
      ...prev,
      brand: guessed.brand,
      deviceType: guessed.deviceType,
      deviceModel: guessed.model,
      dpi: info.estimatedDpi,
    }));
    showToast(`📱 Dispositivo detectado: ${guessed.model}`);
  };

  const handleResetSliders = () => {
    const calculated = SensitivityEngine.calculate(params);
    setSettings(calculated);
    PreferenceStorage.saveSettings(calculated);
    showToast('Sliders restaurados para os valores recomendados.');
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col relative selection:bg-[#FF6A00] selection:text-black">
      {/* Dynamic particle space background */}
      <ParticleBackground />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-[#161616] border border-[#FF6A00] text-white px-4 py-2.5 rounded-2xl shadow-[0_0_20px_rgba(255,106,0,0.4)] text-xs font-gamer font-bold flex items-center gap-2 animate-bounce">
          <CheckCircle className="w-4 h-4 text-[#FF6A00]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <Header
        deviceInfo={deviceInfo}
        onOpenSourceCode={() => setIsSourceCodeOpen(true)}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenGameLauncher={() => setIsGameLauncherOpen(true)}
        onQuickAutoAdjust={() => setIsAutoAdjustOpen(true)}
      />

      {/* Main Content Layout */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-4 space-y-6 relative z-10">
        {/* Loading Overlay when generating */}
        {isLoading && (
          <div className="gamer-card p-6 bg-gradient-to-b from-[#181818] to-[#101010] border-2 border-[#FF6A00] shadow-[0_0_35px_rgba(255,106,0,0.3)] text-center animate-pulse">
            <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[#FF6A00]/20 border border-[#FF6A00] flex items-center justify-center">
              <Crosshair className="w-6 h-6 text-[#FF6A00] animate-spin" />
            </div>
            <h3 className="text-base font-black font-gamer text-[#FF6A00] uppercase tracking-wider">
              {loadingStepText}
            </h3>
            <p className="text-xs text-neutral-400 font-tech mt-1">
              Calibrando matriz de pixels e resposta para {params.deviceModel}
            </p>
          </div>
        )}

        {/* Section 1: Generator Form */}
        <GeneratorCard
          params={params}
          onChangeParams={handleParamsChange}
          onGenerate={handleGenerateSensi}
          onAutoAdjust={() => setIsAutoAdjustOpen(true)}
          isLoading={isLoading}
        />

        {/* Section 2: Result Card */}
        <ResultCard
          settings={settings}
          params={params}
          onGenerateAgain={handleGenerateSensi}
          onSavePreset={handleSaveCurrentPreset}
          onOpenAimTester={() => setIsAimTesterOpen(true)}
          onOpenGameLauncher={() => setIsGameLauncherOpen(true)}
        />

        {/* Section 3: Total Control (🎛️ CONTROLE TOTAL) */}
        <TotalControlSliders
          settings={settings}
          onChangeSettings={handleSettingsChange}
          onReset={handleResetSliders}
        />

        {/* Section 4: Inject Funções 💉 */}
        <InjectFunctionsSection
          features={injectFeatures}
          onChangeFeatures={handleInjectFeaturesChange}
        />

        {/* Section 5: Otimização FF (🌪️ OTIMIZAÇÃO FF) */}
        <OptimizationSection
          optimizations={optimizations}
          onChangeOptimizations={handleOptimizationsChange}
          deviceInfo={deviceInfo}
          onDetectDeviceClick={handleRedetectDevice}
        />

        {/* Big Bottom Action: Abrir Jogo */}
        <div className="pt-2">
          <button
            type="button"
            onClick={() => setIsGameLauncherOpen(true)}
            className="w-full py-4 bg-gradient-to-r from-[#FF6A00] via-[#FF7A00] to-[#FF8A00] hover:from-[#FF7A00] hover:to-[#FF9A00] text-black font-black font-gamer text-base tracking-wider rounded-2xl shadow-xl shadow-[#FF6A00]/30 hover:shadow-[#FF6A00]/50 active:scale-98 transition-all flex items-center justify-center gap-3 cursor-pointer"
          >
            <Flame className="w-6 h-6 fill-black" />
            <span>🎮 ABRIR JOGO (FREE FIRE)</span>
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-6 px-4 border-t border-neutral-900 bg-[#070707] text-center text-xs text-neutral-500 font-tech relative z-10">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-gamer font-bold text-white">FF SENSI PRO</span>
            <span>•</span>
            <span>v2026.4 Advanced Sensitivity Controller</span>
          </div>

          <div className="flex items-center gap-3 text-neutral-400">
            <button
              onClick={() => setIsSourceCodeOpen(true)}
              className="hover:text-[#FF6A00] transition-colors"
            >
              Android SDK Source
            </button>
            <span>•</span>
            <button
              onClick={() => setIsAimTesterOpen(true)}
              className="hover:text-[#FF6A00] transition-colors"
            >
              Simulador de Mira
            </button>
            <span>•</span>
            <span className="text-emerald-400 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              100% Anti-Ban
            </span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AutoAdjustModal
        isOpen={isAutoAdjustOpen}
        onClose={() => setIsAutoAdjustOpen(false)}
        deviceInfo={deviceInfo}
        currentParams={params}
        onApplyCalculated={handleApplyAutoAdjust}
      />

      <GameLauncherModal
        isOpen={isGameLauncherOpen}
        onClose={() => setIsGameLauncherOpen(false)}
      />

      <AimTester
        isOpen={isAimTesterOpen}
        onClose={() => setIsAimTesterOpen(false)}
        settings={settings}
      />

      <PresetsAndHistory
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        presets={presets}
        onLoadPreset={handleLoadPreset}
        onToggleFavorite={handleToggleFavorite}
        onDeletePreset={handleDeletePreset}
      />

      <AndroidSourceCodeModal
        isOpen={isSourceCodeOpen}
        onClose={() => setIsSourceCodeOpen(false)}
      />
    </div>
  );
}
