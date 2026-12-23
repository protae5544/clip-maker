import type { ReactNode } from "react";

function Icon({ children, box = 20 }: { children: ReactNode; box?: number }) {
  return (
    <svg viewBox={`0 0 ${box} ${box}`} className="size-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

const HULL = "M10 2.5l6.5 3.75v7.5L10 17.5l-6.5-3.75v-7.5z";
const RIDGE = "M3.5 6.25L10 10l6.5-3.75M10 10v7.5";

// ลูกบาศก์สามแบบ: อธิบายโหมดวาดด้วยตัวภาพเอง
export const SolidCube = () => (
  <Icon>
    <path d="M10 2.5l6.5 3.75L10 10 3.5 6.25z" fill="currentColor" fillOpacity=".9" stroke="none" />
    <path d="M3.5 6.25L10 10v7.5l-6.5-3.75z" fill="currentColor" fillOpacity=".6" stroke="none" />
    <path d="M16.5 6.25L10 10v7.5l6.5-3.75z" fill="currentColor" fillOpacity=".35" stroke="none" />
  </Icon>
);
export const MixedCube = () => (
  <Icon>
    <path d="M3.5 6.25L10 10v7.5l-6.5-3.75z" fill="currentColor" fillOpacity=".5" stroke="none" />
    <path d="M16.5 6.25L10 10v7.5l6.5-3.75z" fill="currentColor" fillOpacity=".25" stroke="none" />
    <path d={HULL} />
    <path d={RIDGE} strokeWidth="1" />
  </Icon>
);
export const LineCube = () => (
  <Icon>
    <path d={HULL} strokeWidth="1.9" />
    <path d={RIDGE} strokeWidth="1" />
  </Icon>
);

export const PlayIcon = () => <Icon><path d="M6 4l10 6-10 6z" /></Icon>;
export const PauseIcon = () => <Icon><path d="M7 4.5v11M13 4.5v11" strokeWidth="2" /></Icon>;
export const HomeViewIcon = () => <Icon><path d="M3 7V3.5h3.5M17 7V3.5h-3.5M3 13v3.5h3.5M17 13v3.5h-3.5" /><circle cx="10" cy="10" r="2.2" /></Icon>;
export const PenIcon = () => <Icon><path d="M4 16l.8-3.4L13.6 3.8a1.6 1.6 0 012.3 0l.3.3a1.6 1.6 0 010 2.3L7.4 15.2z" /><path d="M11.8 5.6l2.6 2.6" /></Icon>;
export const DownloadIcon = () => <Icon><path d="M10 3.5v9M6.5 9.5L10 13l3.5-3.5M4 16.5h12" /></Icon>;
export const CopyIcon = () => <Icon><rect x="7" y="7" width="9.5" height="9.5" rx="1.5" /><path d="M13 7V5A1.5 1.5 0 0011.5 3.5H5A1.5 1.5 0 003.5 5v6.5A1.5 1.5 0 005 13h2" /></Icon>;
export const TrashIcon = () => <Icon><path d="M4 6h12M8 6V4h4v2M6 6l.7 10h6.6L14 6" /></Icon>;
export const CheckIcon = () => <Icon><path d="M4.5 10.5l3.6 3.6 7.4-8" strokeWidth="1.9" /></Icon>;
export const AlertIcon = () => <Icon><path d="M10 3.5l7 12.5H3z" /><path d="M10 8.5v3.4M10 14v.1" /></Icon>;
