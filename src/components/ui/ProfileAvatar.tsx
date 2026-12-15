import { useState } from 'react';
import { profileConfig } from '@/config/profile';

interface ProfileAvatarProps {
  className?: string;
}

/**
 * Renders the configurable standalone hero avatar with a transparent background —
 * no card, border, frame, or circular container.
 * Swap `profileConfig.avatar.src` in src/config/profile.ts to replace with a photo.
 */
export function ProfileAvatar({ className = '' }: ProfileAvatarProps) {
  const [failed, setFailed] = useState(false);
  const { avatar, monogram, name } = profileConfig;

  if (failed) {
    return (
      <div
        role="img"
        aria-label={`${name} monogram`}
        className={`flex h-28 w-28 items-center justify-center rounded-full border border-border-ink bg-muted font-display text-3xl font-bold tracking-tight text-ink ${className}`}
      >
        {monogram}
      </div>
    );
  }

  return (
    <img
      src={avatar.src}
      alt={avatar.alt}
      width={300}
      height={560}
      decoding="async"
      draggable={false}
      style={{ objectPosition: avatar.objectPosition }}
      onError={() => setFailed(true)}
      className={`h-auto w-auto select-none object-contain ${className}`}
    />
  );
}