import type { ServiceItem } from "@/lib/content";

type IconProps = { size?: number; className?: string };

export function MusicNoteIcon({ size = 18, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20 3v11.17a3.5 3.5 0 1 1-2-3.16V6.5l-8 1.8v8.87a3.5 3.5 0 1 1-2-3.16V5.5L20 3Z" />
    </svg>
  );
}

export function EnsembleIcon({ size = 18, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <circle cx="8.5" cy="7.5" r="2.6" />
      <circle cx="17" cy="9" r="2.1" />
      <path d="M3.5 19.5c0-3 2.3-5.3 5-5.3s5 2.3 5 5.3" />
      <path d="M13.8 15.3c2.1.2 3.7 1.9 3.7 4.2" />
    </svg>
  );
}

export function MicIcon({ size = 18, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <rect x="9" y="2.5" width="6" height="11" rx="3" />
      <path d="M5.5 11a6.5 6.5 0 0 0 13 0" />
      <path d="M12 17.5V21M9 21h6" />
    </svg>
  );
}

export function StarIcon({ size = 18, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2.5l2.76 5.94 6.44.76-4.78 4.46 1.3 6.38L12 16.9l-5.72 3.14 1.3-6.38-4.78-4.46 6.44-.76Z" />
    </svg>
  );
}

export function GuitarIcon({ size = 18, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M15.5 2.5 21 8" />
      <path d="M13.3 4.7 19 10.4l-1.2 1.2a3 3 0 0 1-4.2 0l-1-1a3 3 0 0 1 0-4.2Z" />
      <circle cx="9" cy="15" r="5.2" />
      <circle cx="9" cy="15" r="1.6" />
      <path d="M13 11.3 15.5 13" />
    </svg>
  );
}

export function RingIcon({ size = 18, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <circle cx="12" cy="15" r="6" />
      <path d="m9 9 3-6 3 6" strokeLinejoin="round" />
    </svg>
  );
}

export const serviceIcons: Record<ServiceItem["icon"], (props: IconProps) => React.ReactElement> = {
  music: MusicNoteIcon,
  ensemble: EnsembleIcon,
  mic: MicIcon,
  star: StarIcon,
  guitar: GuitarIcon,
  ring: RingIcon,
};
