# ChromaShift

Landing page and download site for [ChromaShift](https://github.com/pgonzaalez/chromashift), a native Windows app that applies per-application color profiles.

The page is a React app built with Vite, TypeScript, and Tailwind CSS. It loads the latest GitHub release from `https://api.github.com/repos/pgonzaalez/chromashift/releases/latest`, points the download button at the Windows NSIS `.exe`, and links the MSI and the releases page when they are available. If GitHub is rate-limited or unreachable, the button opens `https://github.com/pgonzaalez/chromashift/releases/latest`.

The color demo uses the same brightness, contrast, gamma, and temperature curve as the desktop app, plus vibrance as GPU saturation.

```bash
npm install
npm run dev
npm test
npm run build
```

The interface is Spanish by default, with an English toggle.
