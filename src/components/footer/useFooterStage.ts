'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CHARACTER_NAMES,
  CharacterId,
  CLICK_LINES,
  EMAIL_HOVER_LINE,
  HANDOFF_SCRIPT,
} from '@content/footer-script';

export interface CharacterState {
  id: CharacterId;
  x: number;
  y: number; // feet Y relative to footer top
  vx: number;
  vy: number;
  targetX: number;
  platform: 'divider' | 'card';
  facing: 1 | -1;
  scaleX: number;
  scaleY: number;
  breathY: number;
  blinking: boolean;
  waving: boolean;
  dragging: boolean;
  lookX: number;
  lookY: number;
  bubbleText: string | null;
  nextActionAt: number;
  nextBlinkAt: number;
  blinkEndAt: number;
  bubbleEndAt: number;
}

interface StageBounds {
  footerLeft: number;
  footerTop: number;
  footerWidth: number;
  dividerY: number;
  dividerMinX: number;
  dividerMaxX: number;
  cardY: number;
  cardMinX: number;
  cardMaxX: number;
  hasElevatedCard: boolean;
  emailCenterX: number;
  emailCenterY: number;
  charSize: number;
}

const IDS: CharacterId[] = ['planner', 'coder', 'tester', 'runner'];

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function useFooterStage(refs: {
  footerRef: React.RefObject<HTMLElement | null>;
  dividerRef: React.RefObject<HTMLDivElement | null>;
  cardRef: React.RefObject<HTMLDivElement | null>;
  emailBtnRef: React.RefObject<HTMLAnchorElement | null>;
}) {
  const { footerRef, dividerRef, cardRef, emailBtnRef } = refs;

  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [inView, setInView] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [scriptIdx, setScriptIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const boundsRef = useRef<StageBounds>({
    footerLeft: 0,
    footerTop: 0,
    footerWidth: 1000,
    dividerY: 240,
    dividerMinX: 24,
    dividerMaxX: 520,
    cardY: 80,
    cardMinX: 600,
    cardMaxX: 960,
    hasElevatedCard: true,
    emailCenterX: 120,
    emailCenterY: 160,
    charSize: 56,
  });

  const cursorRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const emailHoveredRef = useRef(false);
  const dragRef = useRef<{
    id: CharacterId;
    pointerId: number;
    offsetX: number;
    offsetY: number;
    startX: number;
    startY: number;
    moved: boolean;
  } | null>(null);

  const charsRef = useRef<Record<CharacterId, CharacterState>>({
    planner: {
      id: 'planner',
      x: 40,
      y: 240,
      vx: 0,
      vy: 0,
      targetX: 40,
      platform: 'divider',
      facing: 1,
      scaleX: 1,
      scaleY: 1,
      breathY: 0,
      blinking: false,
      waving: false,
      dragging: false,
      lookX: 0,
      lookY: 0,
      bubbleText: null,
      nextActionAt: 1400,
      nextBlinkAt: 1800,
      blinkEndAt: 0,
      bubbleEndAt: 0,
    },
    coder: {
      id: 'coder',
      x: 150,
      y: 240,
      vx: 0,
      vy: 0,
      targetX: 150,
      platform: 'divider',
      facing: 1,
      scaleX: 1,
      scaleY: 1,
      breathY: 0,
      blinking: false,
      waving: false,
      dragging: false,
      lookX: 0,
      lookY: 0,
      bubbleText: null,
      nextActionAt: 2300,
      nextBlinkAt: 2600,
      blinkEndAt: 0,
      bubbleEndAt: 0,
    },
    tester: {
      id: 'tester',
      x: 270,
      y: 240,
      vx: 0,
      vy: 0,
      targetX: 270,
      platform: 'divider',
      facing: -1,
      scaleX: 1,
      scaleY: 1,
      breathY: 0,
      blinking: false,
      waving: false,
      dragging: false,
      lookX: 0,
      lookY: 0,
      bubbleText: null,
      nextActionAt: 3100,
      nextBlinkAt: 3400,
      blinkEndAt: 0,
      bubbleEndAt: 0,
    },
    runner: {
      id: 'runner',
      x: 390,
      y: 240,
      vx: 0,
      vy: 0,
      targetX: 390,
      platform: 'divider',
      facing: -1,
      scaleX: 1,
      scaleY: 1,
      breathY: 0,
      blinking: false,
      waving: false,
      dragging: false,
      lookX: 0,
      lookY: 0,
      bubbleText: null,
      nextActionAt: 3900,
      nextBlinkAt: 2200,
      blinkEndAt: 0,
      bubbleEndAt: 0,
    },
  });

  const [snapshot, setSnapshot] = useState<Record<CharacterId, CharacterState>>(
    () => ({ ...charsRef.current })
  );

  const measureBounds = useCallback((resetPositions = false) => {
    const footer = footerRef.current;
    const divider = dividerRef.current;
    const card = cardRef.current;
    const emailBtn = emailBtnRef.current;
    if (!footer || !divider) return;

    const fr = footer.getBoundingClientRect();
    const dr = divider.getBoundingClientRect();
    const cr = card?.getBoundingClientRect();
    const er = emailBtn?.getBoundingClientRect();

    const mobile = window.innerWidth < 640;
    setIsMobile(mobile);
    const charSize = mobile ? 48 : 60;

    const dividerY = dr.top - fr.top;
    const dividerMinX = clamp(dr.left - fr.left + 8, 8, fr.width - charSize - 8);
    const dividerMaxX = clamp(dr.right - fr.left - charSize - 8, dividerMinX + 40, fr.width - charSize - 8);

    const hasElevatedCard = Boolean(cr && window.innerWidth >= 1024);
    const cardY = cr ? cr.top - fr.top : dividerY;
    const cardMinX = cr ? clamp(cr.left - fr.left + 16, 16, fr.width - charSize - 16) : dividerMinX;
    const cardMaxX = cr ? clamp(cr.right - fr.left - charSize - 16, cardMinX + 40, fr.width - charSize - 16) : dividerMaxX;

    boundsRef.current = {
      footerLeft: fr.left,
      footerTop: fr.top,
      footerWidth: fr.width,
      dividerY,
      dividerMinX,
      dividerMaxX,
      cardY,
      cardMinX,
      cardMaxX,
      hasElevatedCard,
      emailCenterX: er ? er.left - fr.left + er.width / 2 : dividerMinX + 60,
      emailCenterY: er ? er.top - fr.top + er.height / 2 : dividerY - 60,
      charSize,
    };

    if (resetPositions) {
      const span = Math.max(120, dividerMaxX - dividerMinX);
      IDS.forEach((id, i) => {
        const c = charsRef.current[id];
        const slotX = dividerMinX + (span * i) / 3;
        c.x = clamp(slotX, dividerMinX, dividerMaxX);
        c.targetX = c.x;
        c.platform = 'divider';
        c.y = dividerY;
        c.vy = 0;
        c.vx = 0;
      });
      setSnapshot({ ...charsRef.current });
    } else {
      IDS.forEach((id) => {
        const c = charsRef.current[id];
        if (!c.dragging) {
          const minX = c.platform === 'card' && hasElevatedCard ? cardMinX : dividerMinX;
          const maxX = c.platform === 'card' && hasElevatedCard ? cardMaxX : dividerMaxX;
          c.x = clamp(c.x, minX, maxX);
          c.targetX = clamp(c.targetX, minX, maxX);
          if (c.vy === 0) {
            c.y = c.platform === 'card' && hasElevatedCard ? cardY : dividerY;
          }
        }
      });
    }
  }, [footerRef, dividerRef, cardRef, emailBtnRef]);

  // Media query, visibility, intersection, resize
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMq);

    const onVis = () => setTabHidden(document.visibilityState === 'hidden');
    document.addEventListener('visibilitychange', onVis);

    measureBounds(true);
    const onResize = () => measureBounds(false);
    window.addEventListener('resize', onResize, { passive: true });

    const el = footerRef.current;
    let observer: IntersectionObserver | undefined;
    if (el) {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.some((entry) => entry.isIntersecting);
          setInView(visible);
          if (visible) measureBounds(false);
        },
        { threshold: 0.08 }
      );
      observer.observe(el);
    }

    return () => {
      mq.removeEventListener('change', onMq);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('resize', onResize);
      observer?.disconnect();
    };
  }, [footerRef, measureBounds]);

  // Global cursor tracking when footer is in view
  useEffect(() => {
    if (!inView || reducedMotion) return;
    const onPointerMove = (e: PointerEvent) => {
      cursorRef.current = { x: e.clientX, y: e.clientY, active: true };
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [inView, reducedMotion]);

  // Scripted handoff dialogue loop
  useEffect(() => {
    if (paused || reducedMotion || tabHidden || !inView) return;

    const timer = window.setInterval(() => {
      setScriptIdx((prev) => (prev + 1) % HANDOFF_SCRIPT.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, tabHidden, inView]);

  // Turn all characters to face whoever is speaking
  useEffect(() => {
    if (paused || reducedMotion) return;
    const speakerId = HANDOFF_SCRIPT[scriptIdx].character;
    const speaker = charsRef.current[speakerId];
    IDS.forEach((id) => {
      if (id === speakerId || emailHoveredRef.current) return;
      const c = charsRef.current[id];
      c.facing = speaker.x >= c.x ? 1 : -1;
    });
  }, [scriptIdx, paused, reducedMotion]);

  // Main animation loop (stops when off-screen, hidden, paused, or reduced-motion)
  useEffect(() => {
    if (paused || reducedMotion || tabHidden || !inView) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const b = boundsRef.current;
      const fr = footerRef.current?.getBoundingClientRect();

      IDS.forEach((id, i) => {
        const c = charsRef.current[id];

        // Clear expired click/hover speech bubble
        if (c.bubbleText && c.bubbleEndAt > 0 && now > c.bubbleEndAt) {
          c.bubbleText = null;
          c.bubbleEndAt = 0;
        }

        // Staggered blinking
        if (!c.blinking && now >= c.nextBlinkAt) {
          c.blinking = true;
          c.blinkEndAt = now + 130;
          c.nextBlinkAt = now + 2600 + ((i * 730) % 1900) + Math.random() * 1400;
        } else if (c.blinking && now >= c.blinkEndAt) {
          c.blinking = false;
        }

        // Eye tracking
        if (emailHoveredRef.current) {
          const dx = b.emailCenterX - (c.x + b.charSize / 2);
          const dy = b.emailCenterY - (c.y - b.charSize / 2);
          const dist = Math.hypot(dx, dy) || 1;
          c.lookX = clamp((dx / dist) * 1.4, -1.5, 1.5);
          c.lookY = clamp((dy / dist) * 1.4, -1.5, 1.5);
          c.facing = dx >= 0 ? 1 : -1;
        } else if (cursorRef.current.active && fr) {
          const cx = cursorRef.current.x - fr.left;
          const cy = cursorRef.current.y - fr.top;
          const dx = cx - (c.x + b.charSize / 2);
          const dy = cy - (c.y - b.charSize / 2);
          const dist = Math.hypot(dx, dy) || 1;
          c.lookX = clamp((dx / dist) * 1.35, -1.5, 1.5);
          c.lookY = clamp((dy / dist) * 1.35, -1.5, 1.5);
        }

        if (c.dragging) {
          c.scaleX += (1.06 - c.scaleX) * 0.2;
          c.scaleY += (0.94 - c.scaleY) * 0.2;
          c.breathY = 0;
          return;
        }

        // Idle breathing (staggered)
        c.breathY = Math.sin(now * 0.0032 + i * 1.4) * 1.8;

        const floorY = c.platform === 'card' && b.hasElevatedCard ? b.cardY : b.dividerY;
        const onFloor = Math.abs(c.y - floorY) < 1 && Math.abs(c.vy) < 1;

        // Autonomous staggered movement
        if (onFloor && now >= c.nextActionAt && !emailHoveredRef.current) {
          const roll = Math.random();
          if (b.hasElevatedCard && roll < 0.25) {
            // Hop between divider line and top of handoff card
            if (c.platform === 'divider') {
              c.platform = 'card';
              c.targetX = b.cardMinX + Math.random() * Math.max(20, b.cardMaxX - b.cardMinX);
              c.vy = -440;
              c.scaleX = 0.86;
              c.scaleY = 1.16;
            } else {
              c.platform = 'divider';
              c.targetX = b.dividerMinX + Math.random() * Math.max(20, b.dividerMaxX - b.dividerMinX);
              c.vy = -260;
              c.scaleX = 0.88;
              c.scaleY = 1.14;
            }
          } else if (roll < 0.72) {
            // Walk along current floor
            const minX = c.platform === 'card' && b.hasElevatedCard ? b.cardMinX : b.dividerMinX;
            const maxX = c.platform === 'card' && b.hasElevatedCard ? b.cardMaxX : b.dividerMaxX;
            c.targetX = minX + Math.random() * Math.max(20, maxX - minX);
          } else {
            // Small playful hop in place
            c.vy = -280;
            c.scaleX = 0.88;
            c.scaleY = 1.14;
          }
          c.nextActionAt = now + 2400 + i * 550 + Math.random() * 2200;
        }

        // Horizontal walking
        const dx = c.targetX - c.x;
        if (Math.abs(dx) > 2) {
          const speed = id === 'runner' ? 85 : 58;
          const step = Math.sign(dx) * Math.min(Math.abs(dx), speed * dt);
          c.x += step;
          if (!emailHoveredRef.current) {
            c.facing = dx > 0 ? 1 : -1;
          }
        }

        // Vertical gravity & landing squash/stretch
        if (c.y < floorY || c.vy !== 0) {
          c.vy += 1250 * dt;
          c.y += c.vy * dt;

          // Stretch while rising/falling
          if (c.vy < -120) {
            c.scaleX += (0.88 - c.scaleX) * 0.22;
            c.scaleY += (1.14 - c.scaleY) * 0.22;
          }

          if (c.y >= floorY) {
            c.y = floorY;
            if (c.vy > 210) {
              // Bounce + landing squash
              c.vy = -c.vy * 0.34;
              c.scaleX = 1.18;
              c.scaleY = 0.82;
            } else {
              c.vy = 0;
              c.scaleX = 1.12;
              c.scaleY = 0.88;
            }
          }
        } else {
          // Settle squash/stretch back to 1
          c.scaleX += (1 - c.scaleX) * 0.18;
          c.scaleY += (1 - c.scaleY) * 0.18;
        }
      });

      setSnapshot({ ...charsRef.current });
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [paused, reducedMotion, tabHidden, inView, footerRef]);

  // Actions
  const triggerJumpAndLine = useCallback((id: CharacterId) => {
    const c = charsRef.current[id];
    const lines = CLICK_LINES[id];
    const line = lines[Math.floor(Math.random() * lines.length)];
    c.vy = -340;
    c.scaleX = 0.86;
    c.scaleY = 1.16;
    c.bubbleText = line;
    c.bubbleEndAt = performance.now() + 2200;
    setSnapshot({ ...charsRef.current });
  }, []);

  const triggerCelebration = useCallback(() => {
    if (reducedMotion) return;
    IDS.forEach((id, i) => {
      const c = charsRef.current[id];
      c.vy = -310 - i * 28;
      c.scaleX = 0.86;
      c.scaleY = 1.15;
    });
    setSnapshot({ ...charsRef.current });
  }, [reducedMotion]);

  const setEmailHover = useCallback((hovered: boolean) => {
    emailHoveredRef.current = hovered;
    if (hovered) {
      const c = charsRef.current.planner;
      c.bubbleText = EMAIL_HOVER_LINE;
      c.bubbleEndAt = performance.now() + 2500;
      setSnapshot({ ...charsRef.current });
    } else {
      const c = charsRef.current.planner;
      if (c.bubbleText === EMAIL_HOVER_LINE) {
        c.bubbleText = null;
        c.bubbleEndAt = 0;
      }
      setSnapshot({ ...charsRef.current });
    }
  }, []);

  const setCharacterHover = useCallback((id: CharacterId, waving: boolean) => {
    charsRef.current[id].waving = waving;
    setSnapshot({ ...charsRef.current });
  }, []);

  const handlePointerDown = useCallback(
    (id: CharacterId, e: React.PointerEvent<HTMLButtonElement>) => {
      if (reducedMotion) {
        triggerJumpAndLine(id);
        return;
      }
      const fr = footerRef.current?.getBoundingClientRect();
      if (!fr) return;
      const c = charsRef.current[id];
      const pointerX = e.clientX - fr.left;
      const pointerY = e.clientY - fr.top;

      dragRef.current = {
        id,
        pointerId: e.pointerId,
        offsetX: pointerX - c.x,
        offsetY: pointerY - c.y,
        startX: e.clientX,
        startY: e.clientY,
        moved: false,
      };
    },
    [footerRef, reducedMotion, triggerJumpAndLine]
  );

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d || d.pointerId !== e.pointerId) return;
      const dist = Math.hypot(e.clientX - d.startX, e.clientY - d.startY);
      if (dist > 6) {
        d.moved = true;
      }
      if (!d.moved) return;

      const fr = footerRef.current?.getBoundingClientRect();
      const b = boundsRef.current;
      if (!fr) return;

      const c = charsRef.current[d.id];
      c.dragging = true;
      c.vy = 0;
      c.x = clamp(e.clientX - fr.left - d.offsetX, 8, b.footerWidth - b.charSize - 8);
      c.y = clamp(e.clientY - fr.top - d.offsetY, b.charSize + 8, b.dividerY + 12);
      setSnapshot({ ...charsRef.current });
    };

    const onUp = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d || d.pointerId !== e.pointerId) return;
      dragRef.current = null;
      const c = charsRef.current[d.id];
      const b = boundsRef.current;

      if (!d.moved) {
        c.dragging = false;
        triggerJumpAndLine(d.id);
        return;
      }

      c.dragging = false;
      // Drop onto card top if released over it, otherwise fall to divider floor
      if (
        b.hasElevatedCard &&
        c.x >= b.cardMinX - 10 &&
        c.x <= b.cardMaxX + 10 &&
        c.y <= b.cardY + 28
      ) {
        c.platform = 'card';
        c.targetX = clamp(c.x, b.cardMinX, b.cardMaxX);
      } else {
        c.platform = 'divider';
        c.targetX = clamp(c.x, b.dividerMinX, b.dividerMaxX);
      }
      c.vy = 140;
      setSnapshot({ ...charsRef.current });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [footerRef, triggerJumpAndLine]);

  const currentScriptLine = HANDOFF_SCRIPT[scriptIdx];
  const activeSpeakerId: CharacterId | null = paused || reducedMotion ? null : currentScriptLine.character;
  const cardLineText = paused
    ? 'Paused'
    : `${CHARACTER_NAMES[currentScriptLine.character]}: "${currentScriptLine.text}"`;

  return {
    snapshot,
    paused,
    setPaused,
    reducedMotion,
    isMobile,
    charSize: boundsRef.current.charSize,
    activeSpeakerId,
    activeScriptText: currentScriptLine.text,
    cardLineText,
    triggerJumpAndLine,
    triggerCelebration,
    setEmailHover,
    setCharacterHover,
    handlePointerDown,
  };
}
