'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CharacterId,
  EMAIL_HOVER_LINE,
  HANDOFF_SCRIPT,
} from '@content/footer-script';

interface CharacterState {
  id: CharacterId;
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetX: number;
  facing: 1 | -1;
  scaleX: number;
  scaleY: number;
  breathY: number;
  blinking: boolean;
  lookX: number;
  lookY: number;
  nextActionAt: number;
  nextBlinkAt: number;
  blinkEndAt: number;
}

interface StageBounds {
  footerLeft: number;
  footerTop: number;
  footerWidth: number;
  dividerY: number;
  dividerMinX: number;
  dividerMaxX: number;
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
  emailBtnRef: React.RefObject<HTMLAnchorElement | null>;
}) {
  const { footerRef, dividerRef, emailBtnRef } = refs;

  const [reducedMotion, setReducedMotion] = useState(false);
  const [inView, setInView] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [scriptIdx, setScriptIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [emailBubbleActive, setEmailBubbleActive] = useState(false);

  const boundsRef = useRef<StageBounds>({
    footerLeft: 0,
    footerTop: 0,
    footerWidth: 1000,
    dividerY: 240,
    dividerMinX: 24,
    dividerMaxX: 520,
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
  const emailBubbleTimerRef = useRef<number | null>(null);

  const charElsRef = useRef<Partial<Record<CharacterId, HTMLDivElement | null>>>({});
  const scaleElsRef = useRef<Partial<Record<CharacterId, HTMLDivElement | null>>>({});
  const bubbleElsRef = useRef<Partial<Record<CharacterId, HTMLDivElement | null>>>({});

  const charsRef = useRef<Record<CharacterId, CharacterState>>({
    planner: {
      id: 'planner',
      x: 40,
      y: 240,
      vx: 0,
      vy: 0,
      targetX: 40,
      facing: 1,
      scaleX: 1,
      scaleY: 1,
      breathY: 0,
      blinking: false,
      lookX: 0,
      lookY: 0,
      nextActionAt: 700,
      nextBlinkAt: 1500,
      blinkEndAt: 0,
    },
    coder: {
      id: 'coder',
      x: 150,
      y: 240,
      vx: 0,
      vy: 0,
      targetX: 150,
      facing: 1,
      scaleX: 1,
      scaleY: 1,
      breathY: 0,
      blinking: false,
      lookX: 0,
      lookY: 0,
      nextActionAt: 1200,
      nextBlinkAt: 2100,
      blinkEndAt: 0,
    },
    tester: {
      id: 'tester',
      x: 270,
      y: 240,
      vx: 0,
      vy: 0,
      targetX: 270,
      facing: -1,
      scaleX: 1,
      scaleY: 1,
      breathY: 0,
      blinking: false,
      lookX: 0,
      lookY: 0,
      nextActionAt: 1700,
      nextBlinkAt: 2700,
      blinkEndAt: 0,
    },
    runner: {
      id: 'runner',
      x: 390,
      y: 240,
      vx: 0,
      vy: 0,
      targetX: 390,
      facing: -1,
      scaleX: 1,
      scaleY: 1,
      breathY: 0,
      blinking: false,
      lookX: 0,
      lookY: 0,
      nextActionAt: 2200,
      nextBlinkAt: 1800,
      blinkEndAt: 0,
    },
  });

  const applyCharacterDom = useCallback((id: CharacterId) => {
    const c = charsRef.current[id];
    const b = boundsRef.current;
    const charEl = charElsRef.current[id];
    const scaleEl = scaleElsRef.current[id];
    const bubbleEl = bubbleElsRef.current[id];

    if (charEl) {
      const ty = c.y - b.charSize + c.breathY;
      charEl.style.transform = `translate3d(${c.x}px, ${ty}px, 0)`;

      const openEyes = charEl.querySelector<SVGGElement>('[data-eyes-open]');
      const closedEyes = charEl.querySelector<SVGGElement>('[data-eyes-closed]');
      const pupils = charEl.querySelector<SVGGElement>('[data-pupils]');
      if (openEyes && closedEyes) {
        openEyes.style.display = c.blinking ? 'none' : '';
        closedEyes.style.display = c.blinking ? '' : 'none';
      }
      if (pupils) {
        const px = Math.round(c.lookX * 1.2);
        const py = Math.round(c.lookY * 1.0);
        pupils.style.transform = `translate(${px}px, ${py}px)`;
      }
    }

    if (scaleEl) {
      scaleEl.style.transform = `scale(${c.scaleX * c.facing}, ${c.scaleY})`;
    }

    if (bubbleEl) {
      const bw = bubbleEl.offsetWidth;
      if (bw > 0) {
        const centerX = c.x + b.charSize / 2;
        const desiredLeft = centerX - bw / 2;
        const clampedLeft = clamp(desiredLeft, 8, Math.max(8, b.footerWidth - bw - 8));
        const offsetFromChar = clampedLeft - c.x;
        bubbleEl.style.transform = `translate3d(${offsetFromChar}px, 0, 0)`;
      }
    }
  }, []);

  const syncAllDom = useCallback(() => {
    IDS.forEach(applyCharacterDom);
  }, [applyCharacterDom]);

  const measureBounds = useCallback(
    (resetPositions = false) => {
      const footer = footerRef.current;
      const divider = dividerRef.current;
      const emailBtn = emailBtnRef.current;
      if (!footer || !divider) return;

      const fr = footer.getBoundingClientRect();
      const dr = divider.getBoundingClientRect();
      const er = emailBtn?.getBoundingClientRect();

      const mobile = window.innerWidth < 640;
      setIsMobile(mobile);
      const charSize = mobile ? 48 : 60;

      const dividerY = dr.top - fr.top;
      const dividerMinX = clamp(dr.left - fr.left + 8, 8, fr.width - charSize - 8);
      const dividerMaxX = clamp(
        dr.right - fr.left - charSize - 8,
        dividerMinX + 40,
        fr.width - charSize - 8
      );

      boundsRef.current = {
        footerLeft: fr.left,
        footerTop: fr.top,
        footerWidth: fr.width,
        dividerY,
        dividerMinX,
        dividerMaxX,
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
          c.y = dividerY;
          c.vy = 0;
          c.vx = 0;
        });
      } else {
        IDS.forEach((id) => {
          const c = charsRef.current[id];
          c.x = clamp(c.x, dividerMinX, dividerMaxX);
          c.targetX = clamp(c.targetX, dividerMinX, dividerMaxX);
          if (c.vy === 0) {
            c.y = dividerY;
          }
        });
      }

      syncAllDom();
    },
    [footerRef, dividerRef, emailBtnRef, syncAllDom]
  );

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
      if (emailBubbleTimerRef.current) window.clearTimeout(emailBubbleTimerRef.current);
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
    if (reducedMotion || tabHidden || !inView) return;

    const timer = window.setInterval(() => {
      setScriptIdx((prev) => (prev + 1) % HANDOFF_SCRIPT.length);
    }, 1900);

    return () => window.clearInterval(timer);
  }, [reducedMotion, tabHidden, inView]);

  // Turn all characters to face whoever is speaking & clamp active bubble
  useEffect(() => {
    if (reducedMotion) return;
    const speakerId = HANDOFF_SCRIPT[scriptIdx].character;
    const speaker = charsRef.current[speakerId];
    IDS.forEach((id) => {
      if (id === speakerId || emailHoveredRef.current) return;
      const c = charsRef.current[id];
      c.facing = speaker.x >= c.x ? 1 : -1;
    });
    syncAllDom();
  }, [scriptIdx, emailBubbleActive, reducedMotion, syncAllDom]);

  // Main animation loop (pure ref/DOM updates, zero setState per frame)
  useEffect(() => {
    if (reducedMotion || tabHidden || !inView) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const b = boundsRef.current;
      const fr = footerRef.current?.getBoundingClientRect();

      IDS.forEach((id, i) => {
        const c = charsRef.current[id];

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

        // Idle breathing (staggered)
        c.breathY = Math.sin(now * 0.0044 + i * 1.4) * 1.8;

        const floorY = b.dividerY;
        const onFloor = Math.abs(c.y - floorY) < 1 && Math.abs(c.vy) < 1;

        // Autonomous staggered movement
        if (onFloor && now >= c.nextActionAt && !emailHoveredRef.current) {
          const roll = Math.random();
          if (roll < 0.72) {
            c.targetX = b.dividerMinX + Math.random() * Math.max(20, b.dividerMaxX - b.dividerMinX);
          } else {
            c.vy = -280;
            c.scaleX = 0.88;
            c.scaleY = 1.14;
          }
          c.nextActionAt = now + 1400 + i * 360 + Math.random() * 1300;
        }

        // Horizontal walking
        const dx = c.targetX - c.x;
        if (Math.abs(dx) > 2) {
          const speed = id === 'runner' ? 120 : 84;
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

          if (c.vy < -120) {
            c.scaleX += (0.88 - c.scaleX) * 0.22;
            c.scaleY += (1.14 - c.scaleY) * 0.22;
          }

          if (c.y >= floorY) {
            c.y = floorY;
            if (c.vy > 210) {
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
          c.scaleX += (1 - c.scaleX) * 0.18;
          c.scaleY += (1 - c.scaleY) * 0.18;
        }

        applyCharacterDom(id);
      });

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [reducedMotion, tabHidden, inView, footerRef, applyCharacterDom]);

  const triggerCelebration = useCallback(() => {
    if (reducedMotion) return;
    IDS.forEach((id, i) => {
      const c = charsRef.current[id];
      c.vy = -310 - i * 28;
      c.scaleX = 0.86;
      c.scaleY = 1.15;
    });
    syncAllDom();
  }, [reducedMotion, syncAllDom]);

  const setEmailHover = useCallback((hovered: boolean) => {
    emailHoveredRef.current = hovered;
    if (emailBubbleTimerRef.current) {
      window.clearTimeout(emailBubbleTimerRef.current);
      emailBubbleTimerRef.current = null;
    }
    if (hovered) {
      setEmailBubbleActive(true);
      emailBubbleTimerRef.current = window.setTimeout(() => {
        setEmailBubbleActive(false);
      }, 2500);
    } else {
      setEmailBubbleActive(false);
    }
  }, []);

  const setCharRef = useCallback(
    (id: CharacterId) => (el: HTMLDivElement | null) => {
      charElsRef.current[id] = el;
    },
    []
  );

  const setScaleRef = useCallback(
    (id: CharacterId) => (el: HTMLDivElement | null) => {
      scaleElsRef.current[id] = el;
    },
    []
  );

  const setBubbleRef = useCallback(
    (id: CharacterId) => (el: HTMLDivElement | null) => {
      bubbleElsRef.current[id] = el;
    },
    []
  );

  const currentScriptLine = HANDOFF_SCRIPT[scriptIdx];
  const activeSpeakerId: CharacterId | null = emailBubbleActive
    ? 'planner'
    : reducedMotion
      ? null
      : currentScriptLine.character;
  const activeScriptText: string | null = emailBubbleActive
    ? EMAIL_HOVER_LINE
    : reducedMotion
      ? null
      : currentScriptLine.text;

  return {
    reducedMotion,
    isMobile,
    activeSpeakerId,
    activeScriptText,
    triggerCelebration,
    setEmailHover,
    setCharRef,
    setScaleRef,
    setBubbleRef,
  };
}
