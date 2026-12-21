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

export const copy: Copy = {
  meta: {
    title: "ChromaShift — Per-monitor color control for Windows",
    description:
      "A native Windows color utility with independent monitor profiles, live gamma-ramp previews, GPU vibrance, app rules, day/night schedules, and a safety revert.",
  },
  nav: {
    demo: "Live preview",
    features: "Features",
    download: "Download",
    github: "GitHub",
    themeToLight: "Switch to light mode",
    themeToDark: "Switch to dark mode",
    home: "Home",
    skip: "Skip to content",
  },
  hero: {
    kicker: "Native color control for Windows",
    titleLead: "Color control,",
    titleAccent: "monitor by monitor.",
    subtitle:
      "ChromaShift is a native Windows utility for tuning each display independently. Adjust brightness, contrast, gamma, warmth, RGB gain, and GPU vibrance; preview changes, save profiles, and automate looks by app or time of day.",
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
    fallbackRate: "GitHub is rate-limiting requests right now. The button opens the latest release page.",
    fallbackUnreachable: "GitHub could not be reached just now. The button opens the latest release page.",
    fallbackMissing: "The latest release has no Windows installer. The button opens the releases page.",
    note: "For 64-bit Windows 10 and 11. The per-user installer adds Start Menu and desktop shortcuts; no separate runtime is required.",
  },
  demo: {
    eyebrow: "Interactive browser preview",
    title: "Shape a look. See it before you keep it.",
    body:
      "Try a sample profile and adjust the controls to see how ChromaShift’s color curve responds. The Windows app can preview changes on a selected display before you confirm them.",
    foreground: "Sample app",
    live: "Preview",
    reset: "Reset",
    hold: "Hold to see the original",
    holding: "Showing the original",
    disclaimer:
      "This is an illustrative browser simulation, not a live display adjustment. The Windows app writes color changes to your selected monitor and lets you confirm or discard them.",
    curve: "RGB transfer curve",
    scene: "Illustrative desktop preview with a landscape and color controls",
    sliders: {
      brightness: "Brightness",
      contrast: "Contrast",
      gamma: "Gamma",
      temperature: "Color temperature",
      vibrance: "GPU vibrance",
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
    eyebrow: "Built for real displays",
    title: "More than a filter over the screen.",
    intro:
      "ChromaShift is a native monitor color utility. It builds per-channel lookup tables, applies them through Windows display APIs, and keeps profiles and automation in one lightweight desktop app.",
    items: [
      {
        id: "apps",
        eyebrow: "Per-monitor control",
        title: "Give every display its own color profile",
        body:
          "Tune connected monitors independently instead of forcing one look across the whole setup. Brightness, contrast, gamma, warmth, RGB channel gain, and vibrance are available in the profile controls.",
        points: [
          "Assign and save a separate profile for each display.",
          "Adjust overall or per-channel gamma, plus red, green, and blue gain.",
          "The live RGB curve preview uses the same lookup-table math as the color engine.",
        ],
      },
      {
        id: "gpu",
        eyebrow: "Windows color pipeline",
        title: "Native gamma ramps with an HDR-aware fallback",
        body:
          "On Windows, ChromaShift reads and writes display gamma ramps with Win32 APIs. When Windows 11 ACM or HDR prevents a gamma-ramp change, it can fall back to the Magnification API.",
        points: [
          "Builds a 256-entry curve for each red, green, and blue channel.",
          "NVIDIA NVAPI and AMD ADL are loaded at runtime for GPU vibrance.",
          "Non-Windows builds use mock displays for UI work and tests; hardware color changes require Windows.",
        ],
      },
      {
        id: "hotkeys",
        eyebrow: "Automation",
        title: "Switch by app, schedule, or shortcut",
        body:
          "Bind an executable name or full path to a saved profile—or store custom adjustments in that app’s rule. An optional day/night schedule can select profiles by time and target specific displays.",
        points: [
          "Rules apply only while the matching app is in the foreground; other apps use the desktop default.",
          "Choose the day and night profiles and times, including schedules that cross midnight.",
          "The system tray and global shortcuts keep profile switching close at hand.",
        ],
        hotkeys: [
          { keys: "Ctrl+Alt+0", action: "Restore the default color" },
          { keys: "Ctrl+Alt+1", action: "Activate Gaming / FPS" },
          { keys: "Ctrl+Alt+2", action: "Activate Night / Reading" },
          { keys: "Ctrl+Alt+3", action: "Activate Cinema" },
          { keys: "Ctrl+Alt+P", action: "Toggle color bypass" },
        ],
      },
      {
        id: "engine",
        eyebrow: "Native desktop app",
        title: "A single Rust application, rendered with GPUI",
        body:
          "The current project is a pure Rust desktop app using GPUI—not the older Tauri, React, or WebView build. Settings are stored as JSON in your Windows app-data folder.",
        points: [
          "No bundled browser or separate JavaScript runtime.",
          "Optional launch with Windows and restore of the original color on exit.",
          "System-tray controls, global hotkeys, and update checks through GitHub Releases.",
        ],
      },
      {
        id: "source",
        eyebrow: "Safety and profiles",
        title: "Experiment, preview, and roll back with confidence",
        body:
          "Start with a built-in look or create your own. Draft changes preview on the display before you keep them; discard restores the previous color, and extreme settings trigger a 15-second keep-or-revert countdown.",
        points: [
          "Default, Gaming / FPS, Night / Reading, and Cinema presets, plus custom profiles.",
          "Undo and redo edits; import or export profiles, monitor assignments, app rules, and schedules as JSON.",
          "Use the emergency reset to return displays to a neutral color.",
        ],
      },
    ],
  },
  steps: {
    eyebrow: "Getting started",
    title: "From first adjustment to an automatic setup.",
    items: [
      {
        title: "Choose a display",
        body: "Select the monitor you want to tune, then adjust brightness, gamma, warmth, RGB gain, and vibrance.",
      },
      {
        title: "Preview and save",
        body: "Try a built-in preset or build a custom profile. Confirm the preview to keep it, or discard it to restore the previous color.",
      },
      {
        title: "Automate your profiles",
        body: "Bind profiles to apps, set a day/night schedule, use global hotkeys, or switch them from the system tray.",
      },
    ],
  },
  band: {
    title: "Take control of your display color.",
    body:
      "Download the latest 64-bit Windows installer. Release notes and previous builds are available on GitHub.",
  },
  footer: {
    source: "Source code and releases",
    disclaimer:
      "ChromaShift is an independent Windows utility. Windows, NVIDIA, and AMD are trademarks of their respective owners.",
  },
  boundary: "The browser preview could not be shown. The Windows installer is still available below.",
};
