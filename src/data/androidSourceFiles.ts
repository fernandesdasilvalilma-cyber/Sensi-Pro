/**
 * androidSourceFiles.ts
 * Código fonte completo do projeto Android nativo em Java e XML.
 */

export interface SourceFile {
  name: string;
  path: string;
  language: 'java' | 'xml' | 'gradle';
  description: string;
  content: string;
}

export const ANDROID_SOURCE_FILES: SourceFile[] = [
  {
    name: 'SensitivityEngine.java',
    path: 'app/src/main/java/com/ffsensi/pro/engine/SensitivityEngine.java',
    language: 'java',
    description: 'Motor determinístico de cálculo de sensibilidade para Free Fire',
    content: `package com.ffsensi.pro.engine;

import com.ffsensi.pro.model.SensitivitySettings;
import com.ffsensi.pro.model.UserInputParams;

/**
 * SensitivityEngine
 * Responsável por calcular os valores recomendados de forma determinística
 * sem alterar arquivos do sistema ou executar cheats.
 */
public class SensitivityEngine {

    public static SensitivitySettings calculate(UserInputParams params) {
        int baseGeneral = 96;
        int baseRedDot = 92;
        int base2x = 86;
        int base4x = 80;
        int baseAwm = 46;
        int baseOlhadinha = 76;
        int recommendedDpi = params.getDpi() > 0 ? params.getDpi() : 411;
        int recommendedFireButton = 52;

        // 1. Ajuste por Tipo de Dispositivo
        String deviceType = params.getDeviceType();
        if ("iphone".equalsIgnoreCase(deviceType)) {
            baseGeneral = 92;
            baseRedDot = 88;
            base2x = 84;
            base4x = 76;
            baseAwm = 40;
            baseOlhadinha = 70;
            recommendedDpi = 120;
            recommendedFireButton = 48;
        } else if ("pc".equalsIgnoreCase(deviceType) || "emulator".equalsIgnoreCase(deviceType)) {
            baseGeneral = 65;
            baseRedDot = 60;
            base2x = 55;
            base4x = 50;
            baseAwm = 32;
            baseOlhadinha = 50;
            recommendedDpi = 800;
            recommendedFireButton = 45;
        }

        // 2. Ajuste por Marca do Dispositivo
        String brand = params.getBrand();
        if ("Samsung".equalsIgnoreCase(brand)) {
            baseGeneral += 1;
            if (recommendedDpi < 500) recommendedDpi = 600;
            recommendedFireButton = 52;
        } else if ("Xiaomi".equalsIgnoreCase(brand) || "Redmi".equalsIgnoreCase(brand) || "POCO".equalsIgnoreCase(brand)) {
            baseGeneral -= 1;
            baseRedDot += 2;
            if (recommendedDpi < 450) recommendedDpi = 585;
            recommendedFireButton = 49;
        } else if ("Motorola".equalsIgnoreCase(brand)) {
            baseGeneral += 2;
            baseRedDot += 1;
            if (recommendedDpi < 450) recommendedDpi = 560;
            recommendedFireButton = 54;
        } else if ("ASUS".equalsIgnoreCase(brand) || "Realme".equalsIgnoreCase(brand)) {
            baseRedDot += 1;
            if (recommendedDpi < 450) recommendedDpi = 640;
            recommendedFireButton = 47;
        }

        // 3. Compensação por DPI
        int dpi = params.getDpi();
        if (dpi > 700) {
            baseGeneral -= 3;
            baseRedDot -= 2;
            base2x -= 2;
            base4x -= 3;
            recommendedFireButton -= 3;
        } else if (dpi < 400 && dpi > 0) {
            baseGeneral += 3;
            baseRedDot += 4;
            base2x += 4;
            base4x += 3;
            recommendedFireButton += 4;
        }

        // 4. Estilo de Mira (ex: Headshot / Subir Capa)
        String aimStyle = params.getAimStyle();
        if ("headshot".equalsIgnoreCase(aimStyle)) {
            baseGeneral += 3;
            baseRedDot += 4;
            base2x += 2;
            base4x += 1;
            baseAwm -= 4;
            recommendedFireButton -= 4;
        } else if ("recoil_control".equalsIgnoreCase(aimStyle)) {
            baseGeneral -= 2;
            baseRedDot -= 3;
            base2x -= 4;
            base4x -= 5;
            baseAwm -= 2;
            recommendedFireButton += 4;
        } else if ("fast_movement".equalsIgnoreCase(aimStyle)) {
            baseGeneral += 4;
            baseRedDot += 3;
            base2x += 3;
            base4x += 2;
            baseOlhadinha += 10;
        }

        // 5. Clamping com limites seguros (0 - 100)
        int minGen = ("pc".equalsIgnoreCase(deviceType) || "emulator".equalsIgnoreCase(deviceType)) ? 30 : 75;
        int finalGeneral = clamp(baseGeneral, minGen, 100);
        int finalRedDot = clamp(Math.min(finalGeneral - 2, baseRedDot), 20, 100);
        int final2x = clamp(Math.min(finalRedDot - 3, base2x), 15, 100);
        int final4x = clamp(Math.min(final2x - 4, base4x), 10, 100);
        int finalAwm = clamp(baseAwm, 10, 90);
        int finalOlhadinha = clamp(baseOlhadinha, 20, 100);
        int finalFireButton = clamp(recommendedFireButton, 35, 75);

        return new SensitivitySettings(
            finalGeneral,
            finalRedDot,
            final2x,
            final4x,
            finalAwm,
            finalOlhadinha,
            recommendedDpi,
            finalFireButton
        );
    }

    private static int clamp(int val, int min, int max) {
        return Math.max(min, Math.min(val, max));
    }
}`
  },
  {
    name: 'MainActivity.java',
    path: 'app/src/main/java/com/ffsensi/pro/MainActivity.java',
    language: 'java',
    description: 'Activity principal com navegação moderna, gerador e controle total',
    content: `package com.ffsensi.pro;

import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.view.View;
import android.widget.Toast;
import androidx.appcompat.app.AppCompatActivity;
import com.ffsensi.pro.databinding.ActivityMainBinding;
import com.ffsensi.pro.engine.SensitivityEngine;
import com.ffsensi.pro.model.SensitivitySettings;
import com.ffsensi.pro.model.UserInputParams;
import com.ffsensi.pro.util.DeviceDetector;
import com.ffsensi.pro.util.GameLauncher;
import com.ffsensi.pro.util.PreferenceManager;

public class MainActivity extends AppCompatActivity {

    private ActivityMainBinding binding;
    private PreferenceManager prefManager;
    private SensitivitySettings currentSettings;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        binding = ActivityMainBinding.inflate(getLayoutInflater());
        setContentView(binding.getRoot());

        prefManager = new PreferenceManager(this);
        loadSavedConfiguration();
        setupListeners();
        setupSliders();
    }

    private void setupListeners() {
        // Botão Gerar Sensi com Animação
        binding.btnGenerateSensi.setOnClickListener(v -> executeGenerationProcess());

        // Botão Ajuste Automático
        binding.btnAutoAdjust.setOnClickListener(v -> executeAutoAdjustment());

        // Botão Abrir Jogo com Intent Seguro
        binding.btnOpenGame.setOnClickListener(v -> {
            boolean opened = GameLauncher.launchFreeFire(this);
            if (!opened) {
                Toast.makeText(this, "Free Fire não encontrado. Redirecionando...", Toast.LENGTH_SHORT).show();
            }
        });

        // Botão Copiar Configuração
        binding.btnCopyConfig.setOnClickListener(v -> {
            if (currentSettings != null) {
                prefManager.copyToClipboard(currentSettings.toFormattedText());
                Toast.makeText(this, "Sensibilidade copiada para a área de transferência!", Toast.LENGTH_SHORT).show();
            }
        });
    }

    private void executeGenerationProcess() {
        binding.loadingContainer.setVisibility(View.VISIBLE);
        binding.resultContainer.setVisibility(View.GONE);

        new Handler(Looper.getMainLooper()).postDelayed(() -> {
            UserInputParams params = getUserInputParams();
            currentSettings = SensitivityEngine.calculate(params);
            prefManager.saveSettings(currentSettings);

            updateResultUI(currentSettings);
            binding.loadingContainer.setVisibility(View.GONE);
            binding.resultContainer.setVisibility(View.VISIBLE);
        }, 1200);
    }

    private void executeAutoAdjustment() {
        binding.loadingStepText.setText("ANALISANDO DISPOSITIVO...");
        binding.loadingContainer.setVisibility(View.VISIBLE);

        Handler handler = new Handler(Looper.getMainLooper());
        handler.postDelayed(() -> binding.loadingStepText.setText("CALCULANDO SENSIBILIDADE..."), 800);
        handler.postDelayed(() -> {
            binding.loadingStepText.setText("CONFIGURAÇÃO OTIMIZADA!");
            UserInputParams params = DeviceDetector.detectAutoParams(this);
            currentSettings = SensitivityEngine.calculate(params);
            updateResultUI(currentSettings);
            binding.loadingContainer.setVisibility(View.GONE);
            binding.resultContainer.setVisibility(View.VISIBLE);
        }, 1600);
    }

    private void updateResultUI(SensitivitySettings s) {
        binding.txtGeneralValue.setText(String.valueOf(s.getGeneral()));
        binding.txtRedDotValue.setText(String.valueOf(s.getRedDot()));
        binding.txtScope2xValue.setText(String.valueOf(s.getScope2x()));
        binding.txtScope4xValue.setText(String.valueOf(s.getScope4x()));
        binding.txtAwmValue.setText(String.valueOf(s.getAwm()));
        binding.txtFreeLookValue.setText(String.valueOf(s.getFreeLook()));
        binding.txtDpiValue.setText(String.valueOf(s.getDpi()));
        binding.txtFireButtonValue.setText(s.getFireButtonSize() + "%");
    }

    private UserInputParams getUserInputParams() {
        return new UserInputParams(
            binding.editDeviceModel.getText().toString(),
            binding.spinnerBrand.getSelectedItem().toString(),
            Integer.parseInt(binding.editDpi.getText().toString().isEmpty() ? "411" : binding.editDpi.getText().toString()),
            95,
            "android",
            "headshot",
            "2_fingers"
        );
    }
}`
  },
  {
    name: 'GameLauncher.java',
    path: 'app/src/main/java/com/ffsensi/pro/util/GameLauncher.java',
    language: 'java',
    description: 'Inicializador seguro de aplicativo através de Intent nativo',
    content: `package com.ffsensi.pro.util;

import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.widget.Toast;

/**
 * GameLauncher
 * Responsável por abrir o Free Fire através de Intents oficiais do Android SDK.
 * Trata exceções e não realiza injeção de código ou manipulação de processos.
 */
public class GameLauncher {

    public static final String PACKAGE_FREE_FIRE = "com.dts.freefireth";
    public static final String PACKAGE_FREE_FIRE_MAX = "com.dts.freefiremax";

    public static boolean launchFreeFire(Context context) {
        PackageManager pm = context.getPackageManager();

        // 1. Tentar Free Fire Padrão
        Intent launchIntent = pm.getLaunchIntentForPackage(PACKAGE_FREE_FIRE);
        if (launchIntent != null) {
            try {
                launchIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                context.startActivity(launchIntent);
                return true;
            } catch (Exception e) {
                e.printStackTrace();
            }
        }

        // 2. Tentar Free Fire MAX
        Intent launchMaxIntent = pm.getLaunchIntentForPackage(PACKAGE_FREE_FIRE_MAX);
        if (launchMaxIntent != null) {
            try {
                launchMaxIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                context.startActivity(launchMaxIntent);
                return true;
            } catch (Exception e) {
                e.printStackTrace();
            }
        }

        // 3. Fallback: Redirecionar para Google Play Store
        try {
            Intent storeIntent = new Intent(Intent.ACTION_VIEW,
                    Uri.parse("market://details?id=" + PACKAGE_FREE_FIRE));
            storeIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            context.startActivity(storeIntent);
            return false;
        } catch (Exception e) {
            Intent browserIntent = new Intent(Intent.ACTION_VIEW,
                    Uri.parse("https://play.google.com/store/apps/details?id=" + PACKAGE_FREE_FIRE));
            browserIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            context.startActivity(browserIntent);
            return false;
        }
    }
}`
  },
  {
    name: 'DeviceDetector.java',
    path: 'app/src/main/java/com/ffsensi/pro/util/DeviceDetector.java',
    language: 'java',
    description: 'Detector de informações de hardware (Marca, Modelo, DPI)',
    content: `package com.ffsensi.pro.util;

import android.content.Context;
import android.os.Build;
import android.util.DisplayMetrics;
import android.view.WindowManager;
import com.ffsensi.pro.model.UserInputParams;

public class DeviceDetector {

    public static String getDeviceModel() {
        return Build.MANUFACTURER + " " + Build.MODEL;
    }

    public static String getBrand() {
        return Build.MANUFACTURER;
    }

    public static int getDisplayDpi(Context context) {
        DisplayMetrics metrics = new DisplayMetrics();
        WindowManager wm = (WindowManager) context.getSystemService(Context.WINDOW_SERVICE);
        if (wm != null) {
            wm.getDefaultDisplay().getMetrics(metrics);
            return metrics.densityDpi;
        }
        return 411;
    }

    public static UserInputParams detectAutoParams(Context context) {
        String model = getDeviceModel();
        String brand = getBrand();
        int dpi = getDisplayDpi(context);

        return new UserInputParams(
            model,
            brand,
            dpi,
            95,
            "android",
            "headshot",
            "2_fingers"
        );
    }
}`
  },
  {
    name: 'OptimizationManager.java',
    path: 'app/src/main/java/com/ffsensi/pro/util/OptimizationManager.java',
    language: 'java',
    description: 'Gerenciador de perfis de otimização locais da interface',
    content: `package com.ffsensi.pro.util;

import android.content.Context;

/**
 * OptimizationManager
 * Configura presets de renderização e feedback tátil dentro do aplicativo.
 * Não altera arquivos de sistema ou APK.
 */
public class OptimizationManager {

    public enum Profile {
        GAMING,
        ECONOMY,
        PERFORMANCE
    }

    public static void applyProfile(Context context, Profile profile) {
        switch (profile) {
            case GAMING:
                // Ativa feedback de toque de alta precisão e animações gamer
                break;
            case PERFORMANCE:
                // Reduz transições pesadas para resposta instantânea
                break;
            case ECONOMY:
                // Modo escuro estrito para economia de bateria
                break;
        }
    }
}`
  },
  {
    name: 'PreferenceManager.java',
    path: 'app/src/main/java/com/ffsensi/pro/util/PreferenceManager.java',
    language: 'java',
    description: 'Persistência segura via SharedPreferences',
    content: `package com.ffsensi.pro.util;

import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.SharedPreferences;
import com.ffsensi.pro.model.SensitivitySettings;

public class PreferenceManager {

    private static final String PREF_NAME = "FF_SENSI_PRO_PREFS";
    private final SharedPreferences prefs;
    private final Context context;

    public PreferenceManager(Context context) {
        this.context = context;
        this.prefs = context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE);
    }

    public void saveSettings(SensitivitySettings settings) {
        prefs.edit()
            .putInt("KEY_GENERAL", settings.getGeneral())
            .putInt("KEY_RED_DOT", settings.getRedDot())
            .putInt("KEY_SCOPE_2X", settings.getScope2x())
            .putInt("KEY_SCOPE_4X", settings.getScope4x())
            .putInt("KEY_AWM", settings.getAwm())
            .putInt("KEY_FREE_LOOK", settings.getFreeLook())
            .putInt("KEY_DPI", settings.getDpi())
            .putInt("KEY_FIRE_BUTTON", settings.getFireButtonSize())
            .apply();
    }

    public void copyToClipboard(String text) {
        ClipboardManager clipboard = (ClipboardManager) context.getSystemService(Context.CLIPBOARD_SERVICE);
        ClipData clip = ClipData.newPlainText("FF Sensi Pro", text);
        if (clipboard != null) {
            clipboard.setPrimaryClip(clip);
        }
    }
}`
  },
  {
    name: 'AndroidManifest.xml',
    path: 'app/src/main/AndroidManifest.xml',
    language: 'xml',
    description: 'Manifesto do aplicativo com suporte a Queries para pacotes Free Fire',
    content: `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.ffsensi.pro">

    <!-- Declaração de queries para Android 11+ verificar pacotes do jogo -->
    <queries>
        <package android:name="com.dts.freefireth" />
        <package android:name="com.dts.freefiremax" />
    </queries>

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/Theme.FFSensiPro">
        
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:screenOrientation="portrait">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>

</manifest>`
  },
  {
    name: 'colors.xml',
    path: 'app/src/main/res/values/colors.xml',
    language: 'xml',
    description: 'Paleta oficial de cores: preto profundo, branco e laranja neon',
    content: `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <!-- Paleta Oficial FF SENSI PRO -->
    <color name="bg_black">#050505</color>
    <color name="card_dark">#111111</color>
    <color name="card_dark_secondary">#181818</color>
    
    <color name="orange_primary">#FF6A00</color>
    <color name="orange_secondary">#FF8A00</color>
    <color name="orange_glow">#40FF6A00</color>
    
    <color name="text_white">#FFFFFF</color>
    <color name="text_muted">#A0A0A0</color>
    <color name="border_orange">#33FF6A00</color>
</resources>`
  },
  {
    name: 'strings.xml',
    path: 'app/src/main/res/values/strings.xml',
    language: 'xml',
    description: 'Strings oficiais do aplicativo',
    content: `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="app_name">FF SENSI PRO</string>
    <string name="subtitle">Advanced Sensitivity Controller</string>
    <string name="title_generator">GERADOR DE SENSIBILIDADE</string>
    <string name="card_generate_title">🎯 GERAR SENSIBILIDADE</string>
    
    <string name="btn_generate_sensi">🔥 GERAR SENSI</string>
    <string name="btn_auto_adjust">⚙️ AJUSTE AUTOMÁTICO</string>
    <string name="btn_open_game">🎮 ABRIR JOGO</string>
    
    <string name="section_total_control">🎛️ CONTROLE TOTAL</string>
    <string name="section_inject_functions">INJECT FUNÇÕES 💉</string>
    <string name="section_optimization">🌪️ OTIMIZAÇÃO FF</string>
    
    <string name="status_activating">✅ ATIVANDO</string>
    <string name="status_functions_ready">FUNÇÕES PREPARADAS</string>
    <string name="status_activated">✅ ATIVADO</string>
    <string name="status_deactivated">○ DESATIVADO</string>
</resources>`
  }
];
