import type { SVGProps } from "react";

/**
 * Inline line-icon set (Lucide-style geometry). 24px grid, stroke = currentColor,
 * 1.75 width, round caps. No emoji anywhere in the UI — use these.
 */

type IconName =
  | "check"
  | "phone"
  | "chat"
  | "arrow-right"
  | "plus"
  | "building"
  | "ledger"
  | "receipt"
  | "chart"
  | "users"
  | "search"
  | "settings"
  | "shield"
  | "menu"
  | "close";

const paths: Record<IconName, React.ReactNode> = {
  check: <path d="M20 6 9 17l-5-5" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  phone: (
    <path d="M13.5 4.5a2 2 0 0 1 2 1.72l.3 2a2 2 0 0 1-1.1 2.06l-1 .5a11 11 0 0 0 4.7 4.7l.5-1a2 2 0 0 1 2.06-1.1l2 .3a2 2 0 0 1 1.72 2v2.52a2 2 0 0 1-2.2 2A17 17 0 0 1 4 6.2 2 2 0 0 1 6 4h2.52Z" />
  ),
  chat: (
    <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.55L3 20l1-4.6A8.5 8.5 0 1 1 21 11.5Z" />
  ),
  "arrow-right": <path d="M5 12h14M13 6l6 6-6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  building: (
    <>
      <path d="M4 21V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v15M16 10h2a2 2 0 0 1 2 2v9M4 21h16" />
      <path d="M8 8h2M8 12h2M8 16h2" />
    </>
  ),
  ledger: (
    <>
      <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3Z" />
      <path d="M9 4v16M13 9h3M13 13h3" />
    </>
  ),
  receipt: (
    <>
      <path d="M6 3l1.5 1.5L9 3l1.5 1.5L12 3l1.5 1.5L15 3l1.5 1.5L18 3v18l-1.5-1.5L15 21l-1.5-1.5L12 21l-1.5-1.5L9 21l-1.5-1.5L6 21Z" />
      <path d="M9 8h6M9 12h6" />
    </>
  ),
  chart: <path d="M4 20h16M7 20v-6M12 20V8M17 20v-9" />,
  users: (
    <path d="M16 19a4 4 0 0 0-8 0M12 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM20 19a3.5 3.5 0 0 0-4-3.4M18 11a3 3 0 0 0 0-6" />
  ),
  search: <path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.3-4.3" />,
  settings: (
    <>
      <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <path d="M19.5 12a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.6 1 1.7 1.7 0 0 0 .4 1.9 2 2 0 1 1-2.8 2.8 1.7 1.7 0 0 0-1.9-.4 1.7 1.7 0 0 0-1 1.6V21a2 2 0 1 1-4 0 1.7 1.7 0 0 0-1.1-1.6 1.7 1.7 0 0 0-1.9.4 2 2 0 1 1-2.8-2.8 1.7 1.7 0 0 0 .4-1.9 1.7 1.7 0 0 0-1.6-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1.1 1.7 1.7 0 0 0-.4-1.9 2 2 0 1 1 2.8-2.8 1.7 1.7 0 0 0 1.9.4H10a1.7 1.7 0 0 0 1-1.6V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.4 2 2 0 1 1 2.8 2.8 1.7 1.7 0 0 0-.4 1.9v.1Z" />
    </>
  ),
  shield: <path d="M12 3l7 3v6c0 4.4-3 8.3-7 9-4-0.7-7-4.6-7-9V6Z" />,
};

export function Icon({
  name,
  size = 24,
  ...props
}: { name: IconName; size?: number } & Omit<SVGProps<SVGSVGElement>, "name">) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}

export type { IconName };
