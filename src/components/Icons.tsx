/** Icônes au trait, reprises des maquettes. Aucune émoji. */

type IconProps = { size?: number; stroke?: string; className?: string };

function Svg({
  size = 24,
  stroke = 'currentColor',
  width = 2,
  children,
}: IconProps & { width?: number; children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={stroke}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flex: 'none' }}
    >
      {children}
    </svg>
  );
}

export const ArrowRight = (p: IconProps) => (
  <Svg {...p} size={p.size ?? 18}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Svg>
);

export const ArrowUp = (p: IconProps) => (
  <Svg {...p} size={p.size ?? 18}>
    <path d="M12 19V5M6 11l6-6 6 6" />
  </Svg>
);

export const Pause = (p: IconProps) => (
  <Svg {...p} size={p.size ?? 18}>
    <path d="M9 5v14M15 5v14" />
  </Svg>
);

export const Play = (p: IconProps) => (
  <Svg {...p} size={p.size ?? 18}>
    <path d="M7 4l12 8-12 8z" />
  </Svg>
);

export const ChevronLeft = (p: IconProps) => (
  <Svg {...p} size={p.size ?? 20}>
    <path d="M15 6l-6 6 6 6" />
  </Svg>
);

export const ChevronRight = (p: IconProps) => (
  <Svg {...p} size={p.size ?? 20}>
    <path d="M9 6l6 6-6 6" />
  </Svg>
);

export const CheckCircle = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M8 12.5l2.8 2.5L16 9.5" />
  </Svg>
);

export const Phone = (p: IconProps) => (
  <Svg {...p} size={p.size ?? 22}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
  </Svg>
);

export const Mobile = (p: IconProps) => (
  <Svg {...p} size={p.size ?? 22}>
    <rect x="6" y="2" width="12" height="20" rx="2" />
    <path d="M11 18h2" />
  </Svg>
);

export const Mail = (p: IconProps) => (
  <Svg {...p} size={p.size ?? 22}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M22 6l-10 7L2 6" />
  </Svg>
);

export const Burger = (p: IconProps) => (
  <Svg {...p} size={p.size ?? 22}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Svg>
);

export const Close = (p: IconProps) => (
  <Svg {...p} size={p.size ?? 22}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Svg>
);

/* --- Icônes de secteur --- */

export const IconBtp = (p: IconProps) => (
  <Svg {...p} size={p.size ?? 28} width={1.75}>
    <path d="M2 18h20M4 18v-2a8 8 0 0 1 16 0v2M10 8.5V5h4v3.5" />
  </Svg>
);

export const IconContainer = (p: IconProps) => (
  <Svg {...p} size={p.size ?? 28} width={1.75}>
    <rect x="2" y="7" width="20" height="11" rx="1.5" />
    <path d="M6 10v5M10 10v5M14 10v5M18 10v5" />
  </Svg>
);

export const IconIndustrie = (p: IconProps) => (
  <Svg {...p} size={p.size ?? 28} width={1.75}>
    <path d="M2 20h20V9l-6 4V9l-6 4V4H2z" />
  </Svg>
);

export const IconMine = (p: IconProps) => (
  <Svg {...p} size={p.size ?? 28} width={1.75}>
    <path d="M14 6l4 4M3 21l11-11M4 9c4-4.5 10.5-5 16.5 0" />
  </Svg>
);

export const IconHydrocarbures = (p: IconProps) => (
  <Svg {...p} size={p.size ?? 28} width={1.75}>
    <path d="M12 3s7 7.5 7 12a7 7 0 0 1-14 0c0-4.5 7-12 7-12z" />
  </Svg>
);

export const IconCiterne = (p: IconProps) => (
  <Svg {...p} size={p.size ?? 28} width={1.75}>
    <rect x="2" y="8" width="15" height="8" rx="4" />
    <path d="M17 11h3l2 3v2h-5M6 19a1.5 1.5 0 1 0 0-.1M18 19a1.5 1.5 0 1 0 0-.1" />
  </Svg>
);

/** Icône par identifiant de secteur. */
export const sectorIcons = {
  btp: IconBtp,
  conteneurs: IconContainer,
  industrie: IconIndustrie,
  mine: IconMine,
  hydrocarbures: IconHydrocarbures,
} as const;
