import type { Player } from '../types/models';

interface PlayerAvatarProps {
  player: Player;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  isEliminated?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<PlayerAvatarProps['size']>, string> = {
  xs: 'w-9 h-9',
  sm: 'w-10 h-10',
  md: 'w-14 h-14',
  lg: 'w-[75px] h-[75px]',
};

export function PlayerAvatar({
  player,
  size = 'lg',
  isEliminated = false,
  className = '',
}: PlayerAvatarProps) {
  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full bg-[#2a2a35] ring-1 ring-white/10 transition-[filter,opacity] duration-700 ease-out ${SIZE_CLASSES[size]} ${
        isEliminated ? 'grayscale opacity-75' : 'grayscale-0 opacity-100'
      } ${className}`}
    >
      {player.portraitCrop ? (
        <img
          src={player.avatarUrl}
          alt={`${player.surname ? `${player.surname} ` : ''}${player.givenName}`}
          draggable={false}
          className="absolute max-w-none pointer-events-none select-none"
          style={{
            width: `${player.portraitCrop.widthPct}%`,
            height: `${player.portraitCrop.heightPct}%`,
            left: `${player.portraitCrop.leftPct}%`,
            top: `${player.portraitCrop.topPct}%`,
          }}
        />
      ) : (
        <img
          src={player.avatarUrl}
          alt={`${player.surname ? `${player.surname} ` : ''}${player.givenName}`}
          draggable={false}
          className="w-full h-full object-fill pointer-events-none select-none"
        />
      )}
    </div>
  );
}
