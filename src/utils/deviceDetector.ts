/**
 * DeviceDetector.ts
 * Utilitário de detecção de hardware, tela, GPU e capacidades do dispositivo
 */

import { DetectedDeviceInfo, Brand, DeviceType } from '../types';

export class DeviceDetector {
  public static detect(): DetectedDeviceInfo {
    const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
    
    // Detecção de SO
    let os = 'Android';
    if (/iPhone|iPad|iPod/i.test(ua)) os = 'iOS';
    else if (/Windows/i.test(ua)) os = 'Windows (PC)';
    else if (/Macintosh/i.test(ua)) os = 'macOS';
    else if (/Linux/i.test(ua)) os = 'Linux / Android';

    // Detecção de Navegador
    let browser = 'Chrome';
    if (/Firefox/i.test(ua)) browser = 'Firefox';
    else if (/Safari/i.test(ua) && !/Chrome/i.test(ua)) browser = 'Safari';
    else if (/Edg/i.test(ua)) browser = 'Edge';

    // Detecção de tela e DPR
    const width = typeof window !== 'undefined' ? window.screen.width : 1080;
    const height = typeof window !== 'undefined' ? window.screen.height : 2400;
    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    const screenResolution = `${Math.round(width * dpr)} x ${Math.round(height * dpr)} (${Math.round(dpr * 160)} dpi est.)`;
    const estimatedDpi = Math.round(dpr * 160);

    // Detecção de touch
    const maxTouchPoints = typeof navigator !== 'undefined' ? (navigator.maxTouchPoints || 0) : 0;

    // Detecção de GPU via WebGL
    let gpuRenderer = 'Adreno / Mali GPU';
    try {
      if (typeof document !== 'undefined') {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        if (gl) {
          const debugInfo = (gl as WebGLRenderingContext).getExtension('WEBGL_debug_renderer_info');
          if (debugInfo) {
            gpuRenderer = (gl as WebGLRenderingContext).getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || gpuRenderer;
          }
        }
      }
    } catch {
      // ignore
    }

    const concurrency = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 8 : 8;
    const memory = (navigator as unknown as { deviceMemory?: number }).deviceMemory || 6;

    return {
      os,
      browser,
      screenResolution,
      devicePixelRatio: dpr,
      maxTouchPoints,
      estimatedDpi: Math.max(320, estimatedDpi),
      gpuRenderer,
      hardwareConcurrency: concurrency,
      deviceMemory: memory,
      isMobile,
    };
  }

  public static guessDeviceFromUA(): { brand: Brand; deviceType: DeviceType; model: string } {
    const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
    
    if (/iPhone|iPad|iPod/i.test(ua)) {
      return { brand: 'iPhone', deviceType: 'iphone', model: 'iPhone Pro' };
    }
    if (/SM-|Samsung/i.test(ua)) {
      return { brand: 'Samsung', deviceType: 'android', model: 'Galaxy S Series' };
    }
    if (/Xiaomi|Redmi|POCO|Mi /i.test(ua)) {
      if (/POCO/i.test(ua)) return { brand: 'POCO', deviceType: 'android', model: 'POCO X Pro' };
      if (/Redmi/i.test(ua)) return { brand: 'Redmi', deviceType: 'android', model: 'Redmi Note Series' };
      return { brand: 'Xiaomi', deviceType: 'android', model: 'Xiaomi Series' };
    }
    if (/Moto|Motorola/i.test(ua)) {
      return { brand: 'Motorola', deviceType: 'android', model: 'Moto G Series' };
    }
    if (/Realme/i.test(ua)) {
      return { brand: 'Realme', deviceType: 'android', model: 'Realme GT Series' };
    }
    if (/ASUS|ROG/i.test(ua)) {
      return { brand: 'ASUS', deviceType: 'android', model: 'ROG Phone Series' };
    }
    if (/Windows/i.test(ua)) {
      return { brand: 'Outras', deviceType: 'emulator', model: 'PC Emulador (BlueStacks/LDPlayer)' };
    }

    return { brand: 'Samsung', deviceType: 'android', model: 'Galaxy Smartphone' };
  }
}
