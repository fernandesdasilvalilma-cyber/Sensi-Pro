/**
 * PreferenceStorage.ts
 * Sistema de persistência local (SharedPreferences wrapper)
 */

import { SensitivitySettings, UserInputParams, HistoryPreset, OptimizationState, InjectFeatureState } from '../types';

const STORAGE_KEYS = {
  CURRENT_PARAMS: 'ff_sensi_current_params',
  LAST_SETTINGS: 'ff_sensi_last_settings',
  HISTORY: 'ff_sensi_history',
  OPTIMIZATIONS: 'ff_sensi_optimizations',
  INJECT_FEATURES: 'ff_sensi_inject_features',
};

export const DEFAULT_SETTINGS: SensitivitySettings = {
  general: 95,
  redDot: 90,
  scope2x: 85,
  scope4x: 80,
  awm: 45,
  freeLook: 70,
  dpi: 585,
  fireButtonSize: 50,
};

export const DEFAULT_PARAMS: UserInputParams = {
  deviceModel: 'Samsung Galaxy A54 / S23',
  brand: 'Samsung',
  dpi: 585,
  currentGeneralSensi: 92,
  deviceType: 'android',
  aimStyle: 'headshot',
  controlPreference: '2_fingers',
  profile: 'gaming',
};

export const DEFAULT_OPTIMIZATIONS: OptimizationState = {
  optimizeConfig: true,
  optimizeSensitivity: true,
  detectDevice: true,
  gamingProfile: true,
  economyProfile: false,
  performanceProfile: true,
};

export const DEFAULT_INJECT_FEATURES: InjectFeatureState = {
  touchMultiplier: true,
  fpsStabilizer: true,
  antiAccelLinear: true,
  macroHudOverlay: false,
  dynamicDpiPreset: true,
  lowLatencyPointer: true,
};

export class PreferenceStorage {
  public static saveParams(params: UserInputParams): void {
    try {
      localStorage.setItem(STORAGE_KEYS.CURRENT_PARAMS, JSON.stringify(params));
    } catch {
      // localStorage error fallback
    }
  }

  public static getParams(): UserInputParams {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CURRENT_PARAMS);
      if (data) return { ...DEFAULT_PARAMS, ...JSON.parse(data) };
    } catch {
      // fallback
    }
    return DEFAULT_PARAMS;
  }

  public static saveSettings(settings: SensitivitySettings): void {
    try {
      localStorage.setItem(STORAGE_KEYS.LAST_SETTINGS, JSON.stringify(settings));
    } catch {
      // fallback
    }
  }

  public static getSettings(): SensitivitySettings {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.LAST_SETTINGS);
      if (data) return { ...DEFAULT_SETTINGS, ...JSON.parse(data) };
    } catch {
      // fallback
    }
    return DEFAULT_SETTINGS;
  }

  public static getHistory(): HistoryPreset[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.HISTORY);
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    return [
      {
        id: 'preset_pro_capa',
        title: '🔥 Meta Capa 100% (Mobile)',
        timestamp: Date.now() - 3600000 * 2,
        deviceModel: 'Redmi Note 12 Pro / POCO X5',
        brand: 'Xiaomi',
        deviceType: 'android',
        settings: {
          general: 98,
          redDot: 94,
          scope2x: 88,
          scope4x: 82,
          awm: 42,
          freeLook: 78,
          dpi: 590,
          fireButtonSize: 48,
        },
        aimStyle: 'headshot',
        favorite: true,
      },
      {
        id: 'preset_samsung_oneui',
        title: '⚡ Samsung Smooth 120Hz',
        timestamp: Date.now() - 3600000 * 8,
        deviceModel: 'Galaxy S23 Ultra / A54',
        brand: 'Samsung',
        deviceType: 'android',
        settings: {
          general: 95,
          redDot: 91,
          scope2x: 86,
          scope4x: 80,
          awm: 45,
          freeLook: 70,
          dpi: 620,
          fireButtonSize: 52,
        },
        aimStyle: 'headshot',
        favorite: true,
      },
      {
        id: 'preset_iphone_smooth',
        title: '🍎 iPhone Pro Precision',
        timestamp: Date.now() - 3600000 * 24,
        deviceModel: 'iPhone 14 / 15 Pro',
        brand: 'iPhone',
        deviceType: 'iphone',
        settings: {
          general: 92,
          redDot: 88,
          scope2x: 84,
          scope4x: 76,
          awm: 38,
          freeLook: 72,
          dpi: 120,
          fireButtonSize: 47,
        },
        aimStyle: 'headshot',
        favorite: false,
      },
      {
        id: 'preset_emulator_pc',
        title: '🖥️ PC Emulador (X/Y Balance)',
        timestamp: Date.now() - 3600000 * 48,
        deviceModel: 'BlueStacks 5 / MSI App Player',
        brand: 'Outras',
        deviceType: 'emulator',
        settings: {
          general: 68,
          redDot: 62,
          scope2x: 58,
          scope4x: 52,
          awm: 30,
          freeLook: 50,
          dpi: 800,
          fireButtonSize: 45,
        },
        aimStyle: 'precision',
        favorite: false,
      },
    ];
  }

  public static addHistory(preset: HistoryPreset): void {
    try {
      const current = PreferenceStorage.getHistory();
      const updated = [preset, ...current.filter(p => p.id !== preset.id)].slice(0, 20);
      localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updated));
    } catch {
      // fallback
    }
  }

  public static toggleFavorite(id: string): HistoryPreset[] {
    try {
      const current = PreferenceStorage.getHistory();
      const updated = current.map(item => item.id === id ? { ...item, favorite: !item.favorite } : item);
      localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updated));
      return updated;
    } catch {
      return [];
    }
  }

  public static deleteHistory(id: string): HistoryPreset[] {
    try {
      const current = PreferenceStorage.getHistory();
      const updated = current.filter(item => item.id !== id);
      localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updated));
      return updated;
    } catch {
      return [];
    }
  }

  public static saveOptimizations(opts: OptimizationState): void {
    try {
      localStorage.setItem(STORAGE_KEYS.OPTIMIZATIONS, JSON.stringify(opts));
    } catch {
      // fallback
    }
  }

  public static getOptimizations(): OptimizationState {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.OPTIMIZATIONS);
      if (data) return { ...DEFAULT_OPTIMIZATIONS, ...JSON.parse(data) };
    } catch {
      // fallback
    }
    return DEFAULT_OPTIMIZATIONS;
  }

  public static saveInjectFeatures(features: InjectFeatureState): void {
    try {
      localStorage.setItem(STORAGE_KEYS.INJECT_FEATURES, JSON.stringify(features));
    } catch {
      // fallback
    }
  }

  public static getInjectFeatures(): InjectFeatureState {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.INJECT_FEATURES);
      if (data) return { ...DEFAULT_INJECT_FEATURES, ...JSON.parse(data) };
    } catch {
      // fallback
    }
    return DEFAULT_INJECT_FEATURES;
  }
}
