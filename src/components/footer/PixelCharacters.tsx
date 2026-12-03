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
 * Four doodle-style pixel-art characters inspired by Claude, Codex, Hermes, and Ollama,
 * drawn on an integer SVG pixel grid with crispEdges.
 */
export const PixelCharacterSvg: React.FC<PixelCharacterProps> = ({
  id,
  lookX,
  lookY,
  blinking,
  facing,
  compact = false,
}) => {
  const px = Math.round(lookX * 1.2);
  const py = Math.round(lookY * 1.0);
  const scaleClass = compact ? 'h-12 w-12 sm:h-14 sm:w-14' : 'h-14 w-14 sm:h-16 sm:w-16';

  if (id === 'planner') {
    // Claude doodle: warm terracotta starburst head + eyes + little legs
    return (
      <svg
        viewBox="0 0 26 26"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className={scaleClass}
        style={{ transform: `scaleX(${facing})` }}
      >
        {/* Sunburst rays */}
        <rect x="12" y="1" width="2" height="3" fill="#D97757" />
        <rect x="6" y="3" width="2" height="3" fill="#D97757" />
        <rect x="18" y="3" width="2" height="3" fill="#D97757" />
        <rect x="2" y="8" width="3" height="2" fill="#D97757" />
        <rect x="21" y="8" width="3" height="2" fill="#D97757" />
        <rect x="3" y="14" width="3" height="2" fill="#D97757" />
        <rect x="20" y="14" width="3" height="2" fill="#D97757" />
        {/* Core body */}
        <rect x="6" y="5" width="14" height="12" fill="#D97757" />
        <rect x="5" y="7" width="16" height="8" fill="#E58A6B" />
        <rect x="7" y="6" width="12" height="10" fill="#D97757" />
        {/* Eyes */}
        {blinking ? (
          <>
            <rect x="9" y="11" width="2" height="1" fill="#0D1B2A" />
            <rect x="15" y="11" width="2" height="1" fill="#0D1B2A" />
          </>
        ) : (
          <>
            <rect x="9" y="9" width="3" height="3" fill="#FFFFFF" />
            <rect x="14" y="9" width="3" height="3" fill="#FFFFFF" />
            <rect x={10 + px} y={10 + py} width="2" height="2" fill="#0D1B2A" />
            <rect x={15 + px} y={10 + py} width="2" height="2" fill="#0D1B2A" />
          </>
        )}
        {/* Legs */}
        <rect x="9" y="17" width="2" height="5" fill="#B85B3C" />
        <rect x="15" y="17" width="2" height="5" fill="#B85B3C" />
        <rect x="8" y="22" width="3" height="2" fill="#0D1B2A" />
        <rect x="15" y="22" width="3" height="2" fill="#0D1B2A" />
      </svg>
    );
  }

  if (id === 'coder') {
    // Codex doodle: dark navy/slate hexagonal knot emblem + bright screen eyes + legs
    return (
      <svg
        viewBox="0 0 26 26"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className={scaleClass}
        style={{ transform: `scaleX(${facing})` }}
      >
        {/* Hexagonal knot silhouette */}
        <rect x="8" y="2" width="10" height="2" fill="#0D1B2A" />
        <rect x="5" y="4" width="16" height="3" fill="#0D1B2A" />
        <rect x="3" y="7" width="20" height="8" fill="#162A40" />
        <rect x="5" y="15" width="16" height="3" fill="#0D1B2A" />
        <rect x="8" y="18" width="10" height="1" fill="#0D1B2A" />
        {/* Inner knot ring */}
        <rect x="6" y="6" width="14" height="9" fill="#0A1420" />
        <rect x="11" y="4" width="4" height="2" fill="#38BDF8" />
        {/* Eyes */}
        {blinking ? (
          <>
            <rect x="8" y="10" width="3" height="1" fill="#7DD3FC" />
            <rect x="15" y="10" width="3" height="1" fill="#7DD3FC" />
          </>
        ) : (
          <>
            <rect x="8" y="9" width="3" height="3" fill="#38BDF8" />
            <rect x="15" y="9" width="3" height="3" fill="#38BDF8" />
            <rect x={9 + px} y={10 + py} width="1" height="2" fill="#FFFFFF" />
            <rect x={16 + px} y={10 + py} width="1" height="2" fill="#FFFFFF" />
          </>
        )}
        {/* Legs */}
        <rect x="9" y="19" width="2" height="4" fill="#0D1B2A" />
        <rect x="15" y="19" width="2" height="4" fill="#0D1B2A" />
        <rect x="8" y="23" width="3" height="2" fill="#334155" />
        <rect x="15" y="23" width="3" height="2" fill="#334155" />
      </svg>
    );
  }

  if (id === 'tester') {
    // Hermes Agent doodle: teal winged messenger helm + visor eyes + legs
    return (
      <svg
        viewBox="0 0 28 26"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className={scaleClass}
        style={{ transform: `scaleX(${facing})` }}
      >
        {/* Left & Right Helm Wings */}
        <rect x="2" y="4" width="3" height="2" fill="#F59E0B" />
        <rect x="3" y="6" width="4" height="2" fill="#FBBF24" />
        <rect x="5" y="8" width="2" height="2" fill="#F59E0B" />
        <rect x="23" y="4" width="3" height="2" fill="#F59E0B" />
        <rect x="21" y="6" width="4" height="2" fill="#FBBF24" />
        <rect x="21" y="8" width="2" height="2" fill="#F59E0B" />
        {/* Helm Dome */}
        <rect x="9" y="3" width="10" height="2" fill="#0F766E" />
        <rect x="7" y="5" width="14" height="12" fill="#14B8A6" />
        <rect x="9" y="17" width="10" height="2" fill="#0F766E" />
        {/* Visor */}
        <rect x="8" y="8" width="12" height="6" fill="#0D1B2A" />
        {blinking ? (
          <>
            <rect x="10" y="11" width="2" height="1" fill="#5EEAD4" />
            <rect x="16" y="11" width="2" height="1" fill="#5EEAD4" />
          </>
        ) : (
          <>
            <rect x="10" y="9" width="3" height="3" fill="#CCFBF1" />
            <rect x="15" y="9" width="3" height="3" fill="#CCFBF1" />
            <rect x={11 + px} y={10 + py} width="1" height="2" fill="#0D1B2A" />
            <rect x={16 + px} y={10 + py} width="1" height="2" fill="#0D1B2A" />
          </>
        )}
        {/* Legs */}
        <rect x="10" y="19" width="2" height="4" fill="#115E59" />
        <rect x="16" y="19" width="2" height="4" fill="#115E59" />
        <rect x="9" y="23" width="3" height="2" fill="#0D1B2A" />
        <rect x="16" y="23" width="3" height="2" fill="#0D1B2A" />
      </svg>
    );
  }

  // Ollama doodle: white llama head with tall ears, dark outline, violet scarf, legs
  return (
    <svg
      viewBox="0 0 24 26"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={scaleClass}
      style={{ transform: `scaleX(${facing})` }}
    >
      {/* Tall Llama Ears */}
      <rect x="7" y="1" width="2" height="4" fill="#0D1B2A" />
      <rect x="15" y="1" width="2" height="4" fill="#0D1B2A" />
      <rect x="8" y="2" width="1" height="3" fill="#FFFFFF" />
      <rect x="15" y="2" width="1" height="3" fill="#FFFFFF" />
      {/* Head Outline & Face */}
      <rect x="6" y="5" width="12" height="11" fill="#0D1B2A" />
      <rect x="7" y="6" width="10" height="9" fill="#FFFFFF" />
      {/* Snout */}
      <rect x="9" y="11" width="6" height="3" fill="#E2E8F0" />
      <rect x="11" y="12" width="2" height="1" fill="#0D1B2A" />
      {/* Eyes */}
      {blinking ? (
        <>
          <rect x="8" y="9" width="2" height="1" fill="#0D1B2A" />
          <rect x="14" y="9" width="2" height="1" fill="#0D1B2A" />
        </>
      ) : (
        <>
          <rect x={8 + px} y={8 + py} width="2" height="2" fill="#0D1B2A" />
          <rect x={14 + px} y={8 + py} width="2" height="2" fill="#0D1B2A" />
        </>
      )}
      {/* Violet collar/scarf & body */}
      <rect x="7" y="16" width="10" height="3" fill="#7C3AED" />
      <rect x="8" y="19" width="8" height="2" fill="#F8FAFC" />
      {/* Legs */}
      <rect x="8" y="21" width="2" height="3" fill="#0D1B2A" />
      <rect x="14" y="21" width="2" height="3" fill="#0D1B2A" />
      <rect x="7" y="24" width="3" height="1" fill="#0D1B2A" />
      <rect x="14" y="24" width="3" height="1" fill="#0D1B2A" />
    </svg>
  );
};
