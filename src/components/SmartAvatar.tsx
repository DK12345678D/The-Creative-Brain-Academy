"use client";

import { useState } from "react";

interface SmartAvatarProps {
  src?: string;
  name: string;
  className?: string;
  fallbackClassName?: string;
}

const PALETTES = [
  "from-navy to-navy-soft text-gold-light",
  "from-teal to-[#134a40] text-white",
  "from-[#8F5F1A] to-gold text-white",
  "from-[#223A5E] to-[#112238] text-gold-light",
];

function getInitials(name: string) {
  const cleaned = name
    .replace(/^(Mr\.|Mrs\.|Dr\.|CA|Ms\.)\s+/gi, "")
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "CB";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function getPaletteIndex(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) % PALETTES.length;
  }
  return hash;
}

export function SmartAvatar({
  src,
  name,
  className = "w-full h-full object-cover object-top",
  fallbackClassName = "w-full h-full text-lg font-serif font-semibold",
}: SmartAvatarProps) {
  const [failed, setFailed] = useState(!src);

  if (failed || !src) {
    const palette = PALETTES[getPaletteIndex(name)];
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br ${palette} select-none ${fallbackClassName}`}
        aria-label={name}
      >
        {getInitials(name)}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      className={className}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}
