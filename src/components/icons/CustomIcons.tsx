interface IconProps {
  className?: string;
  active?: boolean;
  muted?: boolean;
}

/** Faceted gold Piece diamond matching Figma's Piece symbol */
export function PieceDiamondIcon({ className = 'w-4 h-4', muted = false }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <polygon
        points="12,1.5 22.5,12 12,22.5 1.5,12"
        fill={muted ? '#9b9b9b' : '#EBB74E'}
      />
      <polygon
        points="12,1.5 22.5,12 12,12"
        fill={muted ? '#bdbdbd' : '#F8DF9B'}
      />
      <polygon
        points="12,1.5 1.5,12 12,12"
        fill={muted ? '#a8a8a8' : '#F2CA71'}
      />
      <polygon
        points="12,22.5 22.5,12 12,12"
        fill={muted ? '#7d7d7d' : '#C98E27'}
      />
      <line
        x1="12"
        y1="11.5"
        x2="12"
        y2="22"
        stroke={muted ? '#666666' : '#9B6B16'}
        strokeWidth="1.2"
      />
    </svg>
  );
}

/** Circular prison bars badge matching Figma's Prison header icon */
export function PrisonBarsIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <circle cx="10" cy="10" r="9.5" fill="#D4D4D4" />
      <rect x="4.5" y="5.5" width="11" height="1.3" fill="#4A4A4A" />
      <rect x="4.5" y="13.2" width="11" height="1.3" fill="#4A4A4A" />
      <rect x="5.5" y="5.5" width="1.3" height="9" fill="#4A4A4A" />
      <rect x="8.1" y="5.5" width="1.3" height="9" fill="#4A4A4A" />
      <rect x="10.7" y="5.5" width="1.3" height="9" fill="#4A4A4A" />
      <rect x="13.3" y="5.5" width="1.3" height="9" fill="#4A4A4A" />
    </svg>
  );
}

/** Players nav icon (diamond head + downward triangle body) from Figma Nav Bar */
export function PlayersNavIcon({ className = 'w-6 h-6', active = false }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <polygon
        points="12,1.5 16.5,6 12,10.5 7.5,6"
        fill={active ? '#9C4DCC' : '#D2D2D2'} /* taste-skill-ignore: Devil's Plan brand plum */
      />
      <polygon
        points="3,11.5 10.5,11.5 12,13.5 13.5,11.5 21,11.5 12,22.5"
        fill={active ? '#7D2EAF' : '#D2D2D2'}
      />
    </svg>
  );
}

/** Pieces nav icon (diamond) from Figma Nav Bar */
export function PiecesNavIcon({ className = 'w-6 h-6', active = false }: IconProps) {
  return <PieceDiamondIcon className={className} muted={!active} />;
}

/** Log nav icon (bulleted card) from Figma Nav Bar */
export function LogNavIcon({ className = 'w-6 h-6', active = false }: IconProps) {
  const bg = active ? '#8E38C7' : '#D2D2D2';
  const ink = active ? '#FFFFFF' : '#555555';
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 2H17.5C19.16 2 20.5 3.34 20.5 5V22H6.5C4.84 22 3.5 20.66 3.5 19V2H4Z"
        fill={bg}
      />
      <rect x="6.5" y="6.8" width="2.1" height="2.1" transform="rotate(45 7.55 7.85)" fill={ink} />
      <rect x="10.2" y="7.1" width="7.5" height="1.6" rx="0.8" fill={ink} />
      <rect x="6.5" y="11.3" width="2.1" height="2.1" transform="rotate(45 7.55 12.35)" fill={ink} />
      <rect x="10.2" y="11.6" width="7.5" height="1.6" rx="0.8" fill={ink} />
      <rect x="6.5" y="15.8" width="2.1" height="2.1" transform="rotate(45 7.55 16.85)" fill={ink} />
      <rect x="10.2" y="16.1" width="7.5" height="1.6" rx="0.8" fill={ink} />
    </svg>
  );
}
