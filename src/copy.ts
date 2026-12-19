import type { Lang } from "./lib/lang.ts";

export type Hotkey = { keys: string; action: string };

export type FeatureCopy = {
  id: "apps" | "gpu" | "hotkeys" | "engine" | "source";
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  hotkeys?: Hotkey[];
};

export type Copy = {
  meta: { title: string; description: string };
  nav: {
    demo: string;
    features: string;
    download: string;
    github: string;
    language: string;
    themeToLight: string;
    themeToDark: string;
    home: string;
    skip: string;
  };
  hero: { kicker: string; titleLead: string; titleAccent: string; subtitle: string };
  download: {
    cta: string;
    ctaFallback: string;
    loading: string;
    msi: string;
    allReleases: string;
    version: string;
    size: string;
    published: string;
    file: string;
    sha: string;
    copySha: string;
    copied: string;
    fallbackRate: string;
    fallbackUnreachable: string;
    fallbackMissing: string;
    note: string;
  };
  demo: {
    eyebrow: string;
    title: string;
    body: string;
    foreground: string;
    live: string;
    reset: string;
    hold: string;
    holding: string;
    disclaimer: string;
    curve: string;
    scene: string;
    sliders: {
      brightness: string;
      contrast: string;
      gamma: string;
      temperature: string;
      vibrance: string;
    };
    apps: { explorer: string; game: string; reader: string; player: string };
    presets: { default: string; gaming: string; night: string; cinema: string; custom: string };
  };
  features: { eyebrow: string; title: string; intro: string; items: FeatureCopy[] };
  steps: { eyebrow: string; title: string; items: { title: string; body: string }[] };
  band: { title: string; body: string };
  footer: { source: string; disclaimer: string };
  boundary: string;
};

const es: Copy = {
  meta: {
    title: "ChromaShift — Cada aplicación, su propio color",
    description:
      "ChromaShift aplica perfiles de color por aplicación en Windows: brillo, contraste, gamma, temperatura y vibrance de la GPU. Descarga el instalador.",
  },
  nav: {
    demo: "Demo",
    features: "Funciones",
    download: "Descargar",
    github: "GitHub",
    language: "Idioma",
    themeToLight: "Cambiar a modo claro",
    themeToDark: "Cambiar a modo oscuro",
    home: "Inicio",
    skip: "Saltar al contenido",
  },
  hero: {
    kicker: "Aplicación nativa para Windows",
    titleLead: "Cada aplicación,",
    titleAccent: "su propio color.",
    subtitle:
      "ChromaShift ajusta el brillo, el contraste, la gamma, la temperatura de color y la vibrance de la GPU en cuanto cambias de ventana. Atajos globales, controles en la bandeja y actualizaciones desde GitHub Releases.",
  },
  download: {
    cta: "Descargar para Windows",
    ctaFallback: "Abrir la última versión",
    loading: "Buscando la última versión…",
    msi: "Instalador MSI",
    allReleases: "Todas las versiones",
    version: "Versión",
    size: "Tamaño",
    published: "Publicada",
    file: "Archivo",
    sha: "SHA-256",
    copySha: "Copiar SHA-256",
    copied: "Copiado",
    fallbackRate:
      "GitHub está limitando las consultas ahora mismo. El botón abre la página de la última versión.",
    fallbackUnreachable:
      "No se pudo consultar GitHub en este momento. El botón abre la página de la última versión.",
    fallbackMissing:
      "La última versión no incluye un instalador .exe. El botón abre la página de versiones.",
    note: "Windows 10 y 11, 64 bits. El instalador de código abierto no lleva una firma de pago: si SmartScreen muestra una advertencia, elige Más información → Ejecutar de todas formas.",
  },
  demo: {
    eyebrow: "Vista previa en vivo",
    title: "Mueve el color y míralo cambiar.",
    body: "Los deslizadores siguen la curva de ChromaShift: brillo, contraste, gamma y temperatura en la rampa, y la vibrance como saturación de la GPU. Elige una app de ejemplo o ajusta a mano.",
    foreground: "Aplicación en primer plano",
    live: "En primer plano",
    reset: "Restablecer",
    hold: "Mantén pulsado para ver el original",
    holding: "Mostrando el original",
    disclaimer:
      "Es una simulación en el navegador. En Windows, ChromaShift envía esta curva al monitor con rampas gamma y aplica la vibrance en la GPU de NVIDIA o AMD.",
    curve: "Curva de la rampa",
    scene: "Escritorio de ejemplo con un paisaje y una tarjeta de color",
    sliders: {
      brightness: "Brillo",
      contrast: "Contraste",
      gamma: "Gamma",
      temperature: "Temperatura de color",
      vibrance: "Saturación / Vibrance",
    },
    apps: {
      explorer: "Escritorio",
      game: "Juego",
      reader: "Lectura",
      player: "Cine",
    },
    presets: {
      default: "Predeterminado",
      gaming: "Gaming / FPS",
      night: "Noche / Lectura",
      cinema: "Cine",
      custom: "Personalizado",
    },
  },
  features: {
    eyebrow: "Qué hace",
    title: "El color cambia contigo de ventana.",
    intro:
      "No es un filtro dibujado encima del juego. ChromaShift cambia la señal del monitor y la saturación de la GPU, y recuerda qué perfil corresponde a cada programa.",
    items: [
      {
        id: "apps",
        eyebrow: "Por aplicación",
        title: "Configura colores solo para una app específica",
        body: "Asocia un ejecutable, por nombre o por ruta completa, a un perfil con nombre. Cuando esa ventana pasa a primer plano, entra su color. Lo que no tenga regla usa el perfil predeterminado.",
        points: [
          "Reglas como game.exe o la ruta completa del programa.",
          "Perfiles de serie: Predeterminado, Gaming / FPS, Noche / Lectura y Cine.",
          "Puedes pausar el cambio automático sin cerrar la app.",
        ],
      },
      {
        id: "gpu",
        eyebrow: "Pantalla y GPU",
        title: "Vibrance de NVIDIA y AMD, más rampas gamma",
        body: "La saturación digital se aplica en la tarjeta. El brillo, el contraste, la gamma y la temperatura viajan por la rampa gamma de Windows en cada monitor conectado.",
        points: [
          "NVIDIA NVAPI, cargando nvapi64.dll al vuelo.",
          "AMD ADL, cargando atiadlxx.dll al vuelo.",
          "Gamma global o separada por canal rojo, verde y azul.",
        ],
      },
      {
        id: "hotkeys",
        eyebrow: "Siempre a mano",
        title: "Atajos globales y bandeja del sistema",
        body: "Los atajos funcionan aunque ChromaShift no esté enfocado. La ventana puede ocultarse en la bandeja al cerrarse, y al salir puede devolver el color original.",
        points: ["Una sola instancia: abrirlo de nuevo enfoca la ventana que ya existe."],
        hotkeys: [
          { keys: "Ctrl+Alt+0", action: "Perfil predeterminado" },
          { keys: "Ctrl+Alt+1", action: "Gaming / FPS" },
          { keys: "Ctrl+Alt+2", action: "Noche / Lectura" },
          { keys: "Ctrl+Alt+3", action: "Cine" },
          { keys: "Ctrl+Alt+P", action: "Pausar o reanudar" },
        ],
      },
      {
        id: "engine",
        eyebrow: "Motor",
        title: "Nativo, ligero, en Rust y Tauri",
        body: "La interfaz está en React y el sistema de color en Rust, empaquetados con Tauri v2. Arranca rápido, se queda en la bandeja y guarda la configuración en un JSON local.",
        points: [
          "Inicio con Windows, si lo activas.",
          "Restaura gamma y vibrance al salir, si lo activas.",
          "Busca versiones nuevas al abrir y desde Ajustes.",
        ],
      },
      {
        id: "source",
        eyebrow: "Código abierto",
        title: "El código está en GitHub",
        body: "Puedes leer cómo se calcula la curva, cómo se elige el perfil de la ventana activa y cómo se publican los instaladores. Las versiones viven en GitHub Releases.",
        points: [
          "Instalador NSIS .exe y paquete MSI en cada versión.",
          "Hecho para Windows 10 y 11 de 64 bits.",
        ],
      },
    ],
  },
  steps: {
    eyebrow: "Instalación",
    title: "Tres pasos y ya está en la bandeja.",
    items: [
      {
        title: "Descarga el .exe",
        body: "El instalador NSIS crea los accesos del menú Inicio y del escritorio para tu usuario.",
      },
      {
        title: "Asigna un perfil",
        body: "Ajusta el color y enlázalo al ejecutable de la app donde lo quieres.",
      },
      {
        title: "Cambia de ventana",
        body: "El perfil entra solo. Si lo prefieres, llámalo con un atajo.",
      },
    ],
  },
  band: {
    title: "Listo para instalar en Windows.",
    body: "El botón principal descarga el instalador NSIS de la última versión. El MSI está al lado, por si lo prefieres.",
  },
  footer: {
    source: "Código fuente",
    disclaimer:
      "ChromaShift es un proyecto de código abierto independiente. NVIDIA, AMD y Windows son marcas de sus respectivos titulares.",
  },
  boundary: "La vista previa no se pudo mostrar. La descarga de abajo sigue disponible.",
};

const en: Copy = {
  meta: {
    title: "ChromaShift — Every app, its own color",
    description:
      "ChromaShift applies per-application color profiles on Windows: brightness, contrast, gamma, color temperature, and GPU vibrance. Download the installer.",
  },
  nav: {
    demo: "Demo",
    features: "Features",
    download: "Download",
    github: "GitHub",
    language: "Language",
    themeToLight: "Switch to light mode",
    themeToDark: "Switch to dark mode",
    home: "Home",
    skip: "Skip to content",
  },
  hero: {
    kicker: "Native app for Windows",
    titleLead: "Every application,",
    titleAccent: "its own color.",
    subtitle:
      "ChromaShift sets brightness, contrast, gamma, color temperature, and GPU vibrance the moment you switch windows. Global hotkeys, system tray controls, and updates from GitHub Releases.",
  },
  download: {
    cta: "Download for Windows",
    ctaFallback: "Open the latest release",
    loading: "Checking the latest release…",
    msi: "MSI installer",
    allReleases: "All releases",
    version: "Version",
    size: "Size",
    published: "Published",
    file: "File",
    sha: "SHA-256",
    copySha: "Copy SHA-256",
    copied: "Copied",
    fallbackRate: "GitHub is rate-limiting requests right now. The button opens the latest release page.",
    fallbackUnreachable: "GitHub could not be reached just now. The button opens the latest release page.",
    fallbackMissing: "The latest release has no .exe installer. The button opens the releases page.",
    note: "Windows 10 and 11, 64-bit. This open-source installer is not signed with a paid certificate. If SmartScreen appears, choose More info, then Run anyway. On Spanish Windows those buttons read Más información → Ejecutar de todas formas.",
  },
  demo: {
    eyebrow: "Live preview",
    title: "Move the color and watch it shift.",
    body: "The sliders follow ChromaShift’s curve: brightness, contrast, gamma, and temperature on the ramp, with vibrance as GPU saturation. Pick a sample app or drag a slider.",
    foreground: "Foreground application",
    live: "Foreground",
    reset: "Reset",
    hold: "Hold to see the original",
    holding: "Showing the original",
    disclaimer:
      "This is a browser simulation. On Windows, ChromaShift sends this curve to the display through gamma ramps and applies vibrance on an NVIDIA or AMD GPU.",
    curve: "Ramp curve",
    scene: "Sample desktop with a landscape and a color card",
    sliders: {
      brightness: "Brightness",
      contrast: "Contrast",
      gamma: "Gamma",
      temperature: "Color temperature",
      vibrance: "Saturation / Vibrance",
    },
    apps: {
      explorer: "Desktop",
      game: "Game",
      reader: "Reading",
      player: "Cinema",
    },
    presets: {
      default: "Default",
      gaming: "Gaming / FPS",
      night: "Night / Reading",
      cinema: "Cinema",
      custom: "Custom",
    },
  },
  features: {
    eyebrow: "What it does",
    title: "Color follows you from window to window.",
    intro:
      "This is not a filter drawn on top of a game. ChromaShift changes the display signal and the GPU saturation, and it remembers which profile belongs to each program.",
    items: [
      {
        id: "apps",
        eyebrow: "Per application",
        title: "Set colors for one specific app",
        body: "Bind an executable, by file name or full path, to a named profile. When that window comes to the foreground, its color comes with it. Anything without a rule uses the default profile.",
        points: [
          "Rules such as game.exe, or the program’s full path.",
          "Built-in profiles: Default, Gaming / FPS, Night / Reading, and Cinema.",
          "Pause automatic switching without quitting the app.",
        ],
      },
      {
        id: "gpu",
        eyebrow: "Display and GPU",
        title: "NVIDIA and AMD vibrance, plus gamma ramps",
        body: "Digital vibrance runs on the graphics card. Brightness, contrast, gamma, and temperature travel through the Windows gamma ramp on every connected display.",
        points: [
          "NVIDIA NVAPI, loaded at runtime from nvapi64.dll.",
          "AMD ADL, loaded at runtime from atiadlxx.dll.",
          "One gamma curve, or separate red, green, and blue curves.",
        ],
      },
      {
        id: "hotkeys",
        eyebrow: "Always within reach",
        title: "Global hotkeys and a system tray",
        body: "Shortcuts work even when ChromaShift is not focused. Closing the window can leave it in the tray, and quitting can restore the original color.",
        points: ["A single instance: opening it again focuses the window that is already running."],
        hotkeys: [
          { keys: "Ctrl+Alt+0", action: "Default profile" },
          { keys: "Ctrl+Alt+1", action: "Gaming / FPS" },
          { keys: "Ctrl+Alt+2", action: "Night / Reading" },
          { keys: "Ctrl+Alt+3", action: "Cinema" },
          { keys: "Ctrl+Alt+P", action: "Pause or resume" },
        ],
      },
      {
        id: "engine",
        eyebrow: "Engine",
        title: "Native and light, in Rust and Tauri",
        body: "The interface is React and the color system is Rust, packaged with Tauri v2. It starts quickly, lives in the tray, and stores settings in a local JSON file.",
        points: [
          "Start with Windows, if you turn that on.",
          "Restore gamma and vibrance on exit, if you turn that on.",
          "Check for new versions at launch and from Settings.",
        ],
      },
      {
        id: "source",
        eyebrow: "Open source",
        title: "The code is on GitHub",
        body: "Read how the curve is calculated, how the foreground window picks a profile, and how the installers are published. Releases live on GitHub Releases.",
        points: ["An NSIS .exe installer and an MSI package with every release.", "Built for 64-bit Windows 10 and 11."],
      },
    ],
  },
  steps: {
    eyebrow: "Install",
    title: "Three steps, then it sits in the tray.",
    items: [
      {
        title: "Download the .exe",
        body: "The NSIS installer adds Start menu and desktop shortcuts for your user account.",
      },
      {
        title: "Assign a profile",
        body: "Shape the color and bind it to the executable of the app you want it on.",
      },
      {
        title: "Switch windows",
        body: "The profile comes in on its own. Or call it with a shortcut.",
      },
    ],
  },
  band: {
    title: "Ready to install on Windows.",
    body: "The primary button downloads the NSIS installer from the latest release. The MSI is beside it if you prefer that package.",
  },
  footer: {
    source: "Source code",
    disclaimer:
      "ChromaShift is an independent open-source project. NVIDIA, AMD, and Windows are trademarks of their respective owners.",
  },
  boundary: "The preview could not be shown. The download below is still available.",
};

export const copy: Record<Lang, Copy> = { es, en };
