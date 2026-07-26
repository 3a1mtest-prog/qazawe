import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = (props: IconProps): IconProps => ({
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": true,
  ...props,
});

export function InstagramIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 1.8.25 2.2.42.56.22.96.48 1.38.9.42.42.68.82.9 1.38.17.42.36 1 .42 2.2.07 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.06 1.2-.25 1.8-.42 2.2-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.17-1 .36-2.2.42-1.3.07-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.06-1.8-.25-2.2-.42a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.17-.42-.36-1-.42-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.06-1.2.25-1.8.42-2.2.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.17 1-.36 2.2-.42C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.15 0-3.52 0-4.76.07-1.15.05-1.77.24-2.18.4-.55.22-.94.47-1.35.88-.41.41-.66.8-.88 1.35-.16.41-.35 1.03-.4 2.18C2.36 8.48 2.36 8.85 2.36 12s0 3.52.07 4.76c.05 1.15.24 1.77.4 2.18.22.55.47.94.88 1.35.41.41.8.66 1.35.88.41.16 1.03.35 2.18.4 1.24.07 1.61.07 4.76.07s3.52 0 4.76-.07c1.15-.05 1.77-.24 2.18-.4.55-.22.94-.47 1.35-.88.41-.41.66-.8.88-1.35.16-.41.35-1.03.4-2.18.07-1.24.07-1.61.07-4.76s0-3.52-.07-4.76c-.05-1.15-.24-1.77-.4-2.18a3.5 3.5 0 0 0-.88-1.35 3.5 3.5 0 0 0-1.35-.88c-.41-.16-1.03-.35-2.18-.4C15.52 4 15.15 4 12 4Zm0 3.06a4.94 4.94 0 1 1 0 9.88 4.94 4.94 0 0 1 0-9.88Zm0 1.8a3.14 3.14 0 1 0 0 6.28 3.14 3.14 0 0 0 0-6.28Zm5.15-2.98a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z" />
    </svg>
  );
}

export function TikTokIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M16.6 3c.36 1.94 1.55 3.3 3.4 3.72V9.4c-1.28.07-2.42-.3-3.74-1.1v5.98c0 3.86-2.98 5.72-5.54 5.72A4.98 4.98 0 0 1 5.7 15c0-2.9 2.42-5.16 5.44-4.9v2.78c-.28-.08-.56-.12-.84-.12-1.28 0-2.28 1-2.28 2.24 0 1.32 1.06 2.3 2.3 2.3 1.4 0 2.52-1.08 2.52-2.62V3h3.76Z" />
    </svg>
  );
}

export function YouTubeIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.28 5 12 5 12 5s-6.28 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2C2 8.77 2 12 2 12s0 3.23.4 4.8a2.5 2.5 0 0 0 1.76 1.77C5.72 19 12 19 12 19s6.28 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77c.4-1.57.4-4.8.4-4.8s0-3.23-.4-4.8ZM10 15.2V8.8l5.4 3.2-5.4 3.2Z" />
    </svg>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.5-3.9 3.77-3.9 1.1 0 2.24.2 2.24.2v2.47H15.2c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.45 2.9h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94Z" />
    </svg>
  );
}

export function TelegramIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M21.9 4.6 18.9 18.8c-.23 1-.83 1.25-1.68.78l-4.65-3.43-2.24 2.16c-.25.25-.46.46-.94.46l.33-4.73L18.33 6.3c.37-.33-.08-.52-.58-.19L7.1 12.83l-4.58-1.43c-1-.31-1.02-1 .2-1.47L20.6 3.05c.83-.31 1.55.19 1.3 1.55Z" />
    </svg>
  );
}

export function SnapchatIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 2.5c3.1 0 5.6 2.4 5.6 5.9 0 .8-.04 1.5-.1 2.2.5.3 1-.1 1.5-.1.6 0 1.2.4 1.2.95 0 .7-.8 1-1.5 1.25-.4.15-.85.3-1.1.55-.5.5.7 2.85 3.3 3.3.2.03.35.2.35.4 0 .55-.85.95-2.3 1.15-.1.3-.15.75-.3 1.05-.1.25-.3.35-.6.35-.5 0-1-.2-1.9-.2-.6 0-1.05.15-1.6.6-.75.6-1.5 1.1-2.55 1.1s-1.8-.5-2.55-1.1c-.55-.45-1-.6-1.6-.6-.9 0-1.4.2-1.9.2-.3 0-.5-.1-.6-.35-.15-.3-.2-.75-.3-1.05-1.45-.2-2.3-.6-2.3-1.15 0-.2.15-.37.35-.4 2.6-.45 3.8-2.8 3.3-3.3-.25-.25-.7-.4-1.1-.55-.7-.25-1.5-.55-1.5-1.25 0-.55.6-.95 1.2-.95.5 0 1 .4 1.5.1-.06-.7-.1-1.4-.1-2.2 0-3.5 2.5-5.9 5.6-5.9Z" />
    </svg>
  );
}

export function XIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M17.9 3H21l-6.8 7.8L22.2 21h-6.3l-4.9-6.4L5.4 21H2.3l7.3-8.3L2 3h6.4l4.4 5.9L17.9 3Zm-1.1 16.2h1.7L7.6 4.7H5.8l11 14.5Z" />
    </svg>
  );
}

export function GamepadIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M7.97 5.5h8.06c3.16 0 5.82 2.36 6.18 5.5l.56 4.79a3.34 3.34 0 0 1-5.7 2.73L15.1 16.5H8.9l-1.97 2.02a3.34 3.34 0 0 1-5.7-2.73l.56-4.79a6.22 6.22 0 0 1 6.18-5.5ZM8 9a1 1 0 0 0-1 1v.5H6.5a1 1 0 1 0 0 2H7v.5a1 1 0 1 0 2 0v-.5h.5a1 1 0 1 0 0-2H9V10a1 1 0 0 0-1-1Zm8.5 0a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Zm-2.5 2.6a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Z" />
    </svg>
  );
}

export function CrownIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3 7.5 7.2 11 12 4.8 16.8 11 21 7.5V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7.5ZM5 15v2h14v-2H5Z" />
    </svg>
  );
}

export function SparklesIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 2.5 14 8.7l6.2 2-6.2 2 -2 6.2-2-6.2-6.2-2 6.2-2 2-6.2ZM19.5 15l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3ZM4.5 2l.8 2.4L7.7 5.2 5.3 6l-.8 2.4L3.7 6 1.3 5.2l2.4-.8L4.5 2Z" />
    </svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.96L2 22l5.16-1.5A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.12 15.1l-.3-.17-3.06.9.92-2.98-.2-.31A8.1 8.1 0 0 1 12.04 3.8Zm-3.2 4.44c-.2 0-.5.07-.77.36-.26.29-1 .98-1 2.4 0 1.4 1.03 2.77 1.17 2.96.14.19 2 3.05 4.85 4.15 2.37.94 2.85.75 3.37.7.5-.04 1.65-.67 1.88-1.32.24-.65.24-1.2.17-1.32-.07-.12-.26-.19-.55-.33-.29-.14-1.65-.81-1.9-.9-.26-.1-.44-.15-.63.14-.19.29-.72.9-.88 1.08-.16.19-.32.21-.61.07-.29-.14-1.22-.45-2.32-1.43a8.64 8.64 0 0 1-1.6-2c-.17-.28-.02-.44.12-.58.13-.13.29-.33.43-.5.15-.17.2-.29.29-.48.1-.19.05-.36-.02-.5-.07-.15-.63-1.56-.89-2.13-.23-.5-.47-.5-.66-.5h-.35Z" />
    </svg>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m12 2 3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2Z" />
    </svg>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 2 4 5.5v5.2c0 5 3.4 9.7 8 10.8 4.6-1.1 8-5.8 8-10.8V5.5L12 2Zm-1.2 14.5-3.6-3.6 1.6-1.6 2 2 4.4-4.4 1.6 1.6-6 6Z" />
    </svg>
  );
}

export function BoltIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M13 2 4.5 13.5H11L9.5 22 18 10.5h-6.5L13 2Z" />
    </svg>
  );
}

export function HeadsetIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3a8 8 0 0 0-8 8v5.5A2.5 2.5 0 0 0 6.5 19H8v-6H6v-2a6 6 0 1 1 12 0v2h-2v6h1.14A4.5 4.5 0 0 1 11 20.95V23a6.5 6.5 0 0 0 6.68-4H17.5a2.5 2.5 0 0 0 2.5-2.5V11a8 8 0 0 0-8-8Z" />
    </svg>
  );
}

export function WalletIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M19 6H5a1 1 0 0 1 0-2h13a1 1 0 0 0 0-2H5a3 3 0 0 0-3 3v13a3 3 0 0 0 3 3h14a2 2 0 0 0 2-2v-8h-6a3 3 0 1 1 0-6h6V8a2 2 0 0 0-2-2Zm-4 6a1 1 0 0 0 1 1h6v-2h-6a1 1 0 0 0-1 1Z" />
    </svg>
  );
}

export function BadgeCheckIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m12 1.5 2.3 2.1 3.1-.4 1 3 2.9 1.2-.7 3.1 2 2.5-2 2.5.7 3.1-2.9 1.2-1 3-3.1-.4-2.3 2.1-2.3-2.1-3.1.4-1-3-2.9-1.2.7-3.1-2-2.5 2-2.5-.7-3.1L6.6 6.2l1-3 3.1.4L12 1.5Zm-1.2 13.9 5.5-5.5-1.6-1.6-3.9 3.9-1.7-1.7-1.6 1.6 3.3 3.3Z" />
    </svg>
  );
}

export function RocketIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M19.6 3.2c-3.4.3-6.4 1.9-8.7 4.4L9.5 9.2l-3.8.6-2.6 2.6 3.4 1.5 3.6 3.6 1.5 3.4 2.6-2.6.6-3.8 1.6-1.4c2.5-2.3 4.1-5.3 4.4-8.7l.1-1.3-1.3.1Zm-4.1 6.3a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6ZM7.6 16.4c-.9.9-1.4 3-1.6 4.6 1.6-.2 3.7-.7 4.6-1.6l-3-3Z" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg {...base(props)} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...base(props)} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...base(props)} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <svg {...base(props)} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 12H5m0 0 6 6m-6-6 6-6" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg {...base(props)} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function GlobeIcon(props: IconProps) {
  return (
    <svg {...base(props)} fill="none" stroke="currentColor" strokeWidth={1.8}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
    </svg>
  );
}

export const categoryIcons: Record<string, (props: IconProps) => React.JSX.Element> = {
  instagram: InstagramIcon,
  tiktok: TikTokIcon,
  youtube: YouTubeIcon,
  facebook: FacebookIcon,
  telegram: TelegramIcon,
  snapchat: SnapchatIcon,
  x: XIcon,
  gamepad: GamepadIcon,
  crown: CrownIcon,
  sparkles: SparklesIcon,
};

export function CategoryIcon({ name, ...props }: IconProps & { name: string }) {
  const Icon = categoryIcons[name] ?? SparklesIcon;
  return <Icon {...props} />;
}
