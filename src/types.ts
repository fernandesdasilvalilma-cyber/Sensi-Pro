/**
 * FF SENSI PRO - Type Definitions
 */

export type DeviceType = 'android' | 'iphone' | 'pc' | 'emulator';

export type Brand = 
  | 'Samsung' 
  | 'Xiaomi' 
  | 'Redmi' 
  | 'Motorola' 
  | 'Realme' 
  | 'ASUS' 
  | 'iPhone' 
  | 'POCO' 
  | 'Infinix' 
  | 'Outras';

export type AimStyle = 'headshot' | 'recoil_control' | 'fast_movement' | 'precision';

export type ControlPreference = '2_fingers' | '3_fingers' | '4_fingers' | 'smooth_touch' | 'heavy_touch';

export interface SensitivitySettings {
  general: number;       // Geral (0-100)
  redDot: number;        // Ponto Vermelho (0-100)
  scope2x: number;       // Mira 2x (0-100)
  scope4x: number;       // Mira 4x (0-100)
  awm: number;           // Mira AWM (0-100)
  freeLook: number;      // Olhadinha (0-100)
  dpi: number;           // DPI Recomendado (e.g. 360-960)
  fireButtonSize: number;// Tamanho do botão de disparo (20%-100%)
}

export interface UserInputParams {
  deviceModel: string;
  brand: Brand;
  dpi: number;
  currentGeneralSensi: number;
  deviceType: DeviceType;
  aimStyle: AimStyle;
  controlPreference: ControlPreference;
  profile: 'gaming' | 'economy' | 'performance';
}

export interface OptimizationState {
  optimizeConfig: boolean;
  optimizeSensitivity: boolean;
  detectDevice: boolean;
  gamingProfile: boolean;
  economyProfile: boolean;
  performanceProfile: boolean;
}

export interface InjectFeatureState {
  touchMultiplier: boolean;
  fpsStabilizer: boolean;
  antiAccelLinear: boolean;
  macroHudOverlay: boolean;
  dynamicDpiPreset: boolean;
  lowLatencyPointer: boolean;
}

export interface HistoryPreset {
  id: string;
  title: string;
  timestamp: number;
  deviceModel: string;
  brand: Brand;
  deviceType: DeviceType;
  settings: SensitivitySettings;
  aimStyle: AimStyle;
  favorite?: boolean;
}

export interface DetectedDeviceInfo {
  os: string;
  browser: string;
  screenResolution: string;
  devicePixelRatio: number;
  maxTouchPoints: number;
  estimatedDpi: number;
  gpuRenderer: string;
  hardwareConcurrency: number;
  deviceMemory?: number;
  isMobile: boolean;
}
