import React from 'react';
import { CharacterId } from '@content/footer-script';

export interface PixelCharacterProps {
  id: CharacterId;
  lookX: number; // -1.5 to 1.5
  lookY: number; // -1.5 to 1.5
  blinking: boolean;
  waving: boolean;
  facing: 1 | -1;
  compact?: boolean;
}

/**
 * Four original pixel-art characters drawn on an integer SVG pixel grid.
 * Uses crispEdges so every pixel stays sharp at any scale.
 */
export const PixelCharacterSvg: React.FC<PixelCharacterProps> = ({
  id,
  lookX,
  lookY,
  blinking,
  waving,
  facing,
  compact = false,
}) => {
  const px = Math.round(lookX * 1.2);
  const py = Math.round(lookY * 1.0);
  const scaleClass = compact ? 'h-12 w-12 sm:h-14 sm:w-14' : 'h-14 w-14 sm:h-16 sm:w-16';

  if (id === 'planner') {
    // Tall and narrow, antenna, blue
    return (
      <svg
        viewBox="0 0 24 28"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className={scaleClass}
        style={{ transform: `scaleX(${facing})` }}
      >
        {/* Antenna */}
        <rect x="11" y="1" width="2" height="2" fill="#60A5FA" />
        <rect x="11" y="3" width="2" height="2" fill="#1D3FD8" />
        {/* Tall narrow head & body */}
        <rect x="7" y="5" width="10" height="16" fill="#1D3FD8" />
        <rect x="8" y="6" width="8" height="14" fill="#2563EB" />
        {/* Visor / face plate */}
        <rect x="8" y="8" width="8" height="5" fill="#DBEAFE" />
        {/* Eyes */}
        {blinking ? (
          <>
            <rect x="9" y="10" width="2" height="1" fill="#0D1B2A" />
            <rect x="13" y="10" width="2" height="1" fill="#0D1B2A" />
          </>
        ) : (
          <>
            <rect x={9 + px} y={9 + py} width="2" height="3" fill="#0D1B2A" />
            <rect x={13 + px} y={9 + py} width="2" height="3" fill="#0D1B2A" />
          </>
        )}
        {/* Chest badge */}
        <rect x="10" y="15" width="4" height="2" fill="#93C5FD" />
        {/* Left arm */}
        <rect x="5" y="12" width="2" height="6" fill="#1E40AF" />
        {/* Right arm (waves up on hover) */}
        {waving ? (
          <rect x="17" y="7" width="2" height="6" fill="#3B82F6" />
        ) : (
          <rect x="17" y="12" width="2" height="6" fill="#1E40AF" />
        )}
        {/* Legs */}
        <rect x="8" y="21" width="3" height="5" fill="#1E3A8A" />
        <rect x="13" y="21" width="3" height="5" fill="#1E3A8A" />
        {/* Feet */}
        <rect x="7" y="26" width="4" height="2" fill="#0D1B2A" />
        <rect x="13" y="26" width="4" height="2" fill="#0D1B2A" />
      </svg>
    );
  }

  if (id === 'coder') {
    // Wide, screen-shaped head showing a blinking cursor, dark navy
    return (
      <svg
        viewBox="0 0 28 26"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className={scaleClass}
        style={{ transform: `scaleX(${facing})` }}
      >
        {/* Wide CRT/screen head */}
        <rect x="3" y="3" width="22" height="13" fill="#0D1B2A" />
        <rect x="4" y="4" width="20" height="11" fill="#162A40" />
        {/* Inner screen */}
        <rect x="5" y="5" width="18" height="9" fill="#0A1420" />
        {/* Eyes + blinking cursor */}
        {blinking ? (
          <>
            <rect x="7" y="9" width="3" height="1" fill="#7DD3FC" />
            <rect x="13" y="9" width="3" height="1" fill="#7DD3FC" />
          </>
        ) : (
          <>
            <rect x={8 + px} y={8 + py} width="2" height="2" fill="#BAE6FD" />
            <rect x={14 + px} y={8 + py} width="2" height="2" fill="#BAE6FD" />
          </>
        )}
        {/* Prompt cursor */}
        <rect x="18" y="10" width="3" height="1" fill="#38BDF8" opacity={blinking ? 0.2 : 1} />
        {/* Wide torso */}
        <rect x="6" y="16" width="16" height="6" fill="#1E293B" />
        <rect x="9" y="17" width="10" height="2" fill="#334155" />
        {/* Arms */}
        <rect x="3" y="16" width="3" height="5" fill="#0D1B2A" />
        {waving ? (
          <rect x="22" y="11" width="3" height="5" fill="#1E3A5F" />
        ) : (
          <rect x="22" y="16" width="3" height="5" fill="#0D1B2A" />
        )}
        {/* Legs */}
        <rect x="8" y="22" width="4" height="3" fill="#0D1B2A" />
        <rect x="16" y="22" width="4" height="3" fill="#0D1B2A" />
        <rect x="7" y="24" width="5" height="2" fill="#334155" />
        <rect x="16" y="24" width="5" height="2" fill="#334155" />
      </svg>
    );
  }

  if (id === 'tester') {
    // Round, one large magnifying lens for an eye, teal
    return (
      <svg
        viewBox="0 0 26 26"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className={scaleClass}
        style={{ transform: `scaleX(${facing})` }}
      >
        {/* Round body */}
        <rect x="7" y="4" width="12" height="2" fill="#0F766E" />
        <rect x="5" y="6" width="16" height="12" fill="#0F766E" />
        <rect x="6" y="7" width="14" height="10" fill="#14B8A6" />
        <rect x="7" y="18" width="12" height="2" fill="#0F766E" />
        {/* Large magnifying lens eye */}
        <rect x="9" y="7" width="8" height="8" fill="#115E59" />
        <rect x="10" y="8" width="6" height="6" fill="#CCFBF1" />
        {blinking ? (
          <rect x="10" y="11" width="6" height="1" fill="#0F766E" />
        ) : (
          <>
            <rect x={12 + px} y={10 + py} width="2" height="2" fill="#0D1B2A" />
            <rect x="11" y="9" width="1" height="1" fill="#FFFFFF" />
          </>
        )}
        {/* Lens handle accent */}
        <rect x="16" y="14" width="2" height="2" fill="#0D1B2A" />
        {/* Arms */}
        <rect x="3" y="11" width="2" height="5" fill="#0F766E" />
        {waving ? (
          <rect x="21" y="6" width="2" height="5" fill="#2DD4BF" />
        ) : (
          <rect x="21" y="11" width="2" height="5" fill="#0F766E" />
        )}
        {/* Legs */}
        <rect x="8" y="20" width="3" height="4" fill="#115E59" />
        <rect x="15" y="20" width="3" height="4" fill="#115E59" />
        <rect x="7" y="24" width="4" height="2" fill="#0D1B2A" />
        <rect x="15" y="24" width="4" height="2" fill="#0D1B2A" />
      </svg>
    );
  }

  // Runner: small capsule on a single wheel, violet
  return (
    <svg
      viewBox="0 0 24 26"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={scaleClass}
      style={{ transform: `scaleX(${facing})` }}
    >
      {/* Capsule body */}
      <rect x="8" y="5" width="8" height="2" fill="#6D28D9" />
      <rect x="6" y="7" width="12" height="10" fill="#6D28D9" />
      <rect x="7" y="8" width="10" height="8" fill="#7C3AED" />
      <rect x="8" y="17" width="8" height="1" fill="#5B21B6" />
      {/* Visor */}
      <rect x="8" y="9" width="8" height="4" fill="#EDE9FE" />
      {blinking ? (
        <>
          <rect x="9" y="11" width="2" height="1" fill="#4C1D95" />
          <rect x="13" y="11" width="2" height="1" fill="#4C1D95" />
        </>
      ) : (
        <>
          <rect x={9 + px} y={10 + py} width="2" height="2" fill="#2E1065" />
          <rect x={13 + px} y={10 + py} width="2" height="2" fill="#2E1065" />
        </>
      )}
      {/* Arms */}
      <rect x="4" y="11" width="2" height="4" fill="#5B21B6" />
      {waving ? (
        <rect x="18" y="6" width="2" height="5" fill="#A78BFA" />
      ) : (
        <rect x="18" y="11" width="2" height="4" fill="#5B21B6" />
      )}
      {/* Strut + Single wheel */}
      <rect x="11" y="18" width="2" height="2" fill="#4C1D95" />
      <rect x="9" y="20" width="6" height="5" fill="#0D1B2A" />
      <rect x="10" y="21" width="4" height="3" fill="#A78BFA" />
      <rect x="11" y="22" width="2" height="1" fill="#FFFFFF" />
    </svg>
  );
};
