/**
 * SensitivityEngine.ts
 * Motor determinístico de cálculo de sensibilidade para Free Fire.
 * Algoritmo com limites seguros, calibração por DPI, marca e estilo de jogo.
 */

import { SensitivitySettings, UserInputParams, Brand, DeviceType, AimStyle } from '../types';

export class SensitivityEngine {
  /**
   * Calcula a configuração de sensibilidade ótima de forma determinística
   */
  public static calculate(params: UserInputParams): SensitivitySettings {
    const {
      brand,
      deviceType,
      dpi,
      currentGeneralSensi,
      aimStyle,
      controlPreference,
      profile,
    } = params;

    // Fator base por tipo de dispositivo
    let baseGeneral = 95;
    let baseRedDot = 90;
    let base2x = 85;
    let base4x = 80;
    let baseAwm = 45;
    let baseOlhadinha = 75;
    let recommendedDpi = dpi > 0 ? dpi : 411;
    let recommendedFireButton = 52;

    // 1. Ajuste por Tipo de Dispositivo
    switch (deviceType) {
      case 'iphone':
        // Touchscreen iOS possui taxa de resposta mais rápida por padrão
        baseGeneral = 92;
        baseRedDot = 88;
        base2x = 84;
        base4x = 76;
        baseAwm = 40;
        baseOlhadinha = 70;
        recommendedDpi = 120; // Indicador de taxa/precisão no iOS
        recommendedFireButton = 48;
        break;

      case 'pc':
      case 'emulator':
        // Emulador no PC utiliza sensibilidade X/Y no mouse, valores no jogo são menores
        baseGeneral = 65;
        baseRedDot = 60;
        base2x = 55;
        base4x = 50;
        baseAwm = 32;
        baseOlhadinha = 50;
        recommendedDpi = 800; // DPI do Mouse
        recommendedFireButton = 45;
        break;

      case 'android':
      default:
        baseGeneral = 96;
        baseRedDot = 92;
        base2x = 86;
        base4x = 80;
        baseAwm = 46;
        baseOlhadinha = 76;
        break;
    }

    // 2. Ajuste por Marca do Dispositivo (Android)
    if (deviceType === 'android') {
      switch (brand) {
        case 'Samsung':
          // Telas Super AMOLED / OneUI respondem bem a DPI entre 580 e 720
          baseGeneral += 1;
          baseRedDot += 0;
          recommendedDpi = dpi > 500 ? dpi : 600;
          recommendedFireButton = 52;
          break;

        case 'Xiaomi':
        case 'Redmi':
        case 'POCO':
          // MIUI / HyperOS com taxa de amostragem de toque alta
          baseGeneral -= 1;
          baseRedDot += 2;
          recommendedDpi = dpi > 450 ? dpi : 585;
          recommendedFireButton = 49;
          break;

        case 'Motorola':
          // Moto display com toque nativo fluido
          baseGeneral += 2;
          baseRedDot += 1;
          recommendedDpi = dpi > 480 ? dpi : 560;
          recommendedFireButton = 54;
          break;

        case 'Realme':
        case 'ASUS':
          // Foco em performance gamer (ROG / GT)
          baseGeneral += 0;
          baseRedDot += 1;
          recommendedDpi = dpi > 500 ? dpi : 640;
          recommendedFireButton = 47;
          break;

        case 'Infinix':
        case 'Outras':
        default:
          baseGeneral += 1;
          recommendedDpi = dpi > 400 ? dpi : 520;
          recommendedFireButton = 53;
          break;
      }
    }

    // 3. Ajuste por DPI informado
    if (dpi > 0 && deviceType === 'android') {
      if (dpi > 700) {
        // DPI muito alto deixa o cursor rápido, reduz um pouco os valores no jogo para não passar da cabeça
        baseGeneral -= 3;
        baseRedDot -= 2;
        base2x -= 2;
        base4x -= 3;
        recommendedFireButton -= 3;
      } else if (dpi < 400) {
        // DPI padrão/baixo necessita de maior compensação nos sliders
        baseGeneral += 3;
        baseRedDot += 4;
        base2x += 4;
        base4x += 3;
        recommendedFireButton += 4;
      }
    }

    // 4. Ajuste por Estilo de Mira
    switch (aimStyle) {
      case 'headshot': // "Subir Capa"
        baseGeneral += 3;
        baseRedDot += 4;
        base2x += 2;
        base4x += 1;
        baseAwm -= 4; // AWM mais firme para não errar tiro de precisão
        recommendedFireButton -= 4; // Botão menor facilita o arrasto para cima
        break;

      case 'recoil_control': // Controle de Recuo
        baseGeneral -= 2;
        baseRedDot -= 3;
        base2x -= 4;
        base4x -= 5;
        baseAwm -= 2;
        recommendedFireButton += 4;
        break;

      case 'fast_movement': // Movimentação Rápida
        baseGeneral += 4;
        baseRedDot += 3;
        base2x += 3;
        base4x += 2;
        baseOlhadinha += 10;
        recommendedFireButton -= 2;
        break;

      case 'precision': // Precisão Longa Distância
        baseGeneral -= 1;
        baseRedDot -= 2;
        base2x += 1;
        base4x += 2;
        baseAwm += 8;
        recommendedFireButton += 2;
        break;
    }

    // 5. Ajuste por Preferência de Controle
    switch (controlPreference) {
      case '2_fingers':
        recommendedFireButton = Math.max(recommendedFireButton, 54);
        break;
      case '3_fingers':
        recommendedFireButton = Math.min(recommendedFireButton, 50);
        baseGeneral += 1;
        break;
      case '4_fingers':
        recommendedFireButton = Math.min(recommendedFireButton, 45);
        baseGeneral += 2;
        break;
      case 'smooth_touch':
        baseGeneral -= 1;
        baseRedDot -= 1;
        break;
      case 'heavy_touch':
        baseGeneral += 2;
        baseRedDot += 2;
        break;
    }

    // 6. Ajuste por Perfil
    if (profile === 'performance') {
      baseGeneral += 1;
      baseRedDot += 1;
    } else if (profile === 'economy') {
      baseGeneral -= 2;
    }

    // 7. Se o usuário informou uma sensibilidade geral anterior diferente de 0, faz uma transição suave
    if (currentGeneralSensi > 0 && currentGeneralSensi <= 100) {
      baseGeneral = Math.round(baseGeneral * 0.7 + currentGeneralSensi * 0.3);
    }

    // 8. Clamping rigoroso para limites do Free Fire (0 a 100)
    const clamp = (val: number, min = 0, max = 100) => Math.min(Math.max(Math.round(val), min), max);

    // Ajuste proporcional para as miras filhas
    const finalGeneral = clamp(baseGeneral, deviceType === 'emulator' || deviceType === 'pc' ? 30 : 75, 100);
    const finalRedDot = clamp(Math.min(finalGeneral - 2, baseRedDot), 20, 100);
    const final2x = clamp(Math.min(finalRedDot - 3, base2x), 15, 100);
    const final4x = clamp(Math.min(final2x - 4, base4x), 10, 100);
    const finalAwm = clamp(baseAwm, 10, 90);
    const finalOlhadinha = clamp(baseOlhadinha, 20, 100);
    const finalFireButton = clamp(recommendedFireButton, 35, 75);

    return {
      general: finalGeneral,
      redDot: finalRedDot,
      scope2x: final2x,
      scope4x: final4x,
      awm: finalAwm,
      freeLook: finalOlhadinha,
      dpi: recommendedDpi,
      fireButtonSize: finalFireButton,
    };
  }
}
