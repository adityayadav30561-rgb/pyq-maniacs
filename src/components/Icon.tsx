/** Simple 24px line icons, drawn to one stroke weight so tiles and nav read as one set. */
export type IconName = 'home' | 'target' | 'test' | 'duel' | 'chat' | 'medal' | 'book' | 'flame' | 'arrow' | 'lock' | 'play' | 'check' | 'quote';

const PATHS: Record<IconName, React.ReactNode> = {
  home: <><path d="M3 11 12 4l9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></>,
  target: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" fill="currentColor" /></>,
  test: <><rect x="5" y="3.5" width="14" height="17" rx="2" /><path d="M9 3.5h6v3H9z" /><path d="M8.5 11h7M8.5 15h4.5" /></>,
  duel: <><path d="M4 4l9 9M4 4h4M4 4v4" /><path d="M20 4l-9 9M20 4h-4M20 4v4" /><path d="M7.5 16.5 5 19M16.5 16.5 19 19M9 14l1 1M15 14l-1 1" /></>,
  chat: <><path d="M4 5h16v11H9l-5 4z" /><path d="M8 9.5h8M8 12.5h5" /></>,
  medal: <><path d="M8 3l2.5 6M16 3l-2.5 6" /><circle cx="12" cy="15" r="5.5" /><path d="m12 12.3.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2-1.45-1.4 2-.3z" /></>,
  book: <><path d="M4 5.5C6.5 4 9.5 4 12 6c2.5-2 5.5-2 8-.5V19c-2.5-1.5-5.5-1.5-8 .5-2.5-2-5.5-2-8-.5z" /><path d="M12 6v13.5" /></>,
  flame: <path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.5 1 2.5 2 2.5-1-3 0-6 1-8z" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  play: <><circle cx="12" cy="12" r="9" /><path d="M10 8.5v7l5.5-3.5z" fill="currentColor" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  quote: <path d="M5 18c0-5 1.5-8 5-10l.8 1.4C8.8 11 8.2 12.6 8.2 14H10v4zm8.5 0c0-5 1.5-8 5-10l.8 1.4c-2 1.6-2.6 3.2-2.6 4.6h1.8v4z" fill="currentColor" stroke="none" />,
  lock: <><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></>,
};

export function Icon({ name, size = 22, stroke = 1.8 }: { name: IconName; size?: number; stroke?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {PATHS[name]}
    </svg>
  );
}
