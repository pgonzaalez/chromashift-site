import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function base(props: IconProps) {
  return {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...props,
  };
}

export function LogoMark(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" {...props}>
      <defs>
        <linearGradient id="mark" x1="4" y1="3" x2="28" y2="29">
          <stop stopColor="#0A84FF" />
          <stop offset="0.52" stopColor="#BF5AF2" />
          <stop offset="1" stopColor="#FF9F0A" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" className="fill-black/90 dark:fill-white/10" />
      <circle cx="16" cy="16" r="8.2" fill="none" stroke="url(#mark)" strokeWidth="2.6" />
      <circle cx="16" cy="16" r="2.7" fill="url(#mark)" />
    </svg>
  );
}

export function IconDownload(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 4v10" />
      <path d="m8 10 4 4 4-4" />
      <path d="M5 19h14" />
    </svg>
  );
}

export function IconSun(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 3.5v1.8M12 18.7v1.8M3.5 12h1.8M18.7 12h1.8M6 6l1.3 1.3M16.7 16.7 18 18M18 6l-1.3 1.3M7.3 16.7 6 18" />
    </svg>
  );
}

export function IconMoon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M15.5 4.5A7.2 7.2 0 1 0 19.5 16 5.6 5.6 0 0 1 15.5 4.5Z" />
    </svg>
  );
}

export function IconApps(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.6" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6" />
    </svg>
  );
}

export function IconGpu(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="4" y="7" width="16" height="10" rx="2" />
      <path d="M8 17v2.5M12 17v2.5M16 17v2.5M8 7V4.5M12 7V4.5" />
    </svg>
  );
}

export function IconKeys(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="6" width="17" height="12" rx="2" />
      <path d="M7 10h.01M11 10h.01M15 10h.01M8 14h8" />
    </svg>
  );
}

export function IconCpu(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path d="M9 3.5v2.2M12 3.5v2.2M15 3.5v2.2M9 18.3V20.5M12 18.3V20.5M15 18.3V20.5M3.5 9h2.2M3.5 12h2.2M3.5 15h2.2M18.3 9H20.5M18.3 12H20.5M18.3 15H20.5" />
    </svg>
  );
}

export function IconCode(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m8 8-4 4 4 4M16 8l4 4-4 4" />
    </svg>
  );
}
