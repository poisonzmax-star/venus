import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export type StageEntranceMode = 'explode' | 'popup3d' | 'cardfan' | 'curtain';

interface SplitRevealStageProps {
  id?: string;
  className?: string;
  artSide: 'left' | 'right';
  artContent: React.ReactNode;
  mainContent: React.ReactNode;
  ratio?: '40-60' | '60-40' | '36-64' | '52-48';
  entrance?: StageEntranceMode;
}

const EXPLODE_SHARDS = Array.from({ length: 12 }, (_, i) => {
  const angle = (Math.PI * 2 * i) / 12;
  return {
    id: i,
    tx: Math.cos(angle) * (240 + (i % 3) * 90),
    ty: Math.sin(angle) * (160 + (i % 2) * 75),
    rot: (i % 2 === 0 ? 1 : -1) * (120 + i * 24),
    symbol: i % 3 === 0 ? '✦' : i % 3 === 1 ? '★' : '●',
    color: i % 3 === 0 ? '#FF6B2C' : i % 3 === 1 ? '#6EC1E4' : '#16161A',
  };
});

/**
 * Full-Bleed Asymmetric Left/Right Split Stage with Pure Scroll-Triggered Entrances:
 * - 'explode': Signature radial explosion from viewport center (zero click needed — bursts on scroll!)
 * - 'popup3d': 3D box-lid flip-up unfold + elastic radar glide-in
 * - 'cardfan': Comic zoom punch + tabletop card-deck fan deal
 */
export const SplitRevealStage: React.FC<SplitRevealStageProps> = ({
  id,
  className = '',
  artSide,
  artContent,
  mainContent,
  ratio = '40-60',
  entrance = 'curtain',
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const artRef = useRef<HTMLDivElement | null>(null);
  const mainRef = useRef<HTMLDivElement | null>(null);
  const flashRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const shardsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const artEl = artRef.current;
    const mainEl = mainRef.current;
    if (!stage || !artEl || !mainEl) return;

    const ctx = gsap.context(() => {
      const triggerConfig = {
        trigger: stage,
        start: 'top 76%',
        toggleActions: 'play none none none',
      };

      if (entrance === 'explode') {
        // 1. Shockwave Ring + Core Flash burst from center on scroll!
        if (flashRef.current) {
          gsap.fromTo(
            flashRef.current,
            { scale: 0.15, opacity: 0.95 },
            {
              scale: 2.6,
              opacity: 0,
              duration: 0.78,
              ease: 'power3.out',
              scrollTrigger: triggerConfig,
            }
          );
        }
        if (ringRef.current) {
          gsap.fromTo(
            ringRef.current,
            { scale: 0.1, opacity: 0.95 },
            {
              scale: 2.7,
              opacity: 0,
              duration: 0.92,
              ease: 'expo.out',
              scrollTrigger: triggerConfig,
            }
          );
        }
        if (shardsRef.current) {
          Array.from(shardsRef.current.children).forEach((el, idx) => {
            const s = EXPLODE_SHARDS[idx];
            if (!s) return;
            gsap.fromTo(
              el,
              { x: 0, y: 0, scale: 0.2, rotate: 0, opacity: 1 },
              {
                x: s.tx,
                y: s.ty,
                scale: 1.25,
                rotate: s.rot,
                opacity: 0,
                duration: 0.92,
                ease: 'power3.out',
                scrollTrigger: triggerConfig,
              }
            );
          });
        }

        // 2. Left Compass Artwork blasts outward from center to the left!
        gsap.fromTo(
          artEl,
          { x: 210, y: 60, scale: 0.28, rotate: -14, opacity: 0 },
          {
            x: 0,
            y: 0,
            scale: 1,
            rotate: 0,
            opacity: 1,
            duration: 0.92,
            delay: 0.05,
            ease: 'back.out(1.75)',
            clearProps: 'transform',
            scrollTrigger: triggerConfig,
          }
        );

        // 3. Right Classified Folder blasts outward from center to the right!
        gsap.fromTo(
          mainEl,
          { x: -210, y: 40, scale: 0.28, rotate: 10, opacity: 0 },
          {
            x: 0,
            y: 0,
            scale: 1,
            rotate: 0,
            opacity: 1,
            duration: 0.95,
            delay: 0.08,
            ease: 'back.out(1.68)',
            clearProps: 'transform',
            scrollTrigger: triggerConfig,
          }
        );

        // 4. Folder tabs pop up with Q-bounce cascade
        const tabs = mainEl.querySelectorAll('.folder-tab-btn');
        if (tabs.length > 0) {
          gsap.fromTo(
            tabs,
            { y: 36, scale: 0.5, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              stagger: 0.06,
              delay: 0.22,
              duration: 0.62,
              ease: 'back.out(1.9)',
              clearProps: 'transform',
              scrollTrigger: triggerConfig,
            }
          );
        }

        // 5. Verified stamp slams down
        const stamp = mainEl.querySelector('.confidential-stamp');
        if (stamp) {
          gsap.fromTo(
            stamp,
            { scale: 2.5, rotate: -26, opacity: 0 },
            {
              scale: 1,
              rotate: -6,
              opacity: 1,
              delay: 0.36,
              duration: 0.58,
              ease: 'bounce.out',
              scrollTrigger: triggerConfig,
            }
          );
        }
      } else if (entrance === 'popup3d') {
        // 3D Pop-Up Lid unfold on OS Workbench
        gsap.fromTo(
          mainEl,
          {
            y: 78,
            rotateX: -28,
            scaleY: 0.76,
            transformPerspective: 1000,
            transformOrigin: 'center bottom',
            opacity: 0,
          },
          {
            y: 0,
            rotateX: 0,
            scaleY: 1,
            opacity: 1,
            duration: 1.05,
            ease: 'elastic.out(0.95, 0.58)',
            clearProps: 'transform',
            scrollTrigger: triggerConfig,
          }
        );

        // Radar panel zips in from right with spring rebound
        gsap.fromTo(
          artEl,
          { x: 110, scale: 0.84, rotate: 5, opacity: 0 },
          {
            x: 0,
            scale: 1,
            rotate: 0,
            opacity: 1,
            duration: 0.88,
            delay: 0.12,
            ease: 'back.out(1.7)',
            clearProps: 'transform',
            scrollTrigger: triggerConfig,
          }
        );
      } else if (entrance === 'cardfan') {
        // Comic zoom punch on game cover
        gsap.fromTo(
          artEl,
          { scale: 0.68, rotate: -6, opacity: 0 },
          {
            scale: 1,
            rotate: 0,
            opacity: 1,
            duration: 0.82,
            ease: 'back.out(1.7)',
            clearProps: 'transform',
            scrollTrigger: triggerConfig,
          }
        );

        // Tabletop pops up
        gsap.fromTo(
          mainEl,
          { y: 65, scale: 0.92, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.78,
            ease: 'back.out(1.4)',
            clearProps: 'transform',
            scrollTrigger: triggerConfig,
          }
        );

        // Playable hand cards fan-blast out sequentially from a deck
        const cards = mainEl.querySelectorAll('.play-card');
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { x: -90, y: 45, rotate: -22, scale: 0.55, opacity: 0 },
            {
              x: 0,
              y: 0,
              rotate: 0,
              scale: 1,
              opacity: 1,
              stagger: 0.08,
              delay: 0.2,
              duration: 0.72,
              ease: 'back.out(1.75)',
              clearProps: 'transform',
              scrollTrigger: triggerConfig,
            }
          );
        }
      } else {
        const startClip =
          artSide === 'left'
            ? 'inset(0% 100% 0% 0% round 24px)'
            : 'inset(0% 0% 0% 100% round 24px)';

        gsap.fromTo(
          artEl,
          { clipPath: startClip, opacity: 0.35, scale: 0.96 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 24px)',
            opacity: 1,
            scale: 1,
            duration: 0.88,
            ease: 'power3.out',
            clearProps: 'transform,clipPath',
            scrollTrigger: triggerConfig,
          }
        );

        gsap.fromTo(
          mainEl,
          { x: artSide === 'left' ? 54 : -54, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.82,
            ease: 'back.out(1.3)',
            clearProps: 'transform',
            scrollTrigger: triggerConfig,
          }
        );
      }
    }, stageRef);

    return () => ctx.revert();
  }, [artSide, entrance]);

  const ratioClass = `split-ratio-${ratio}`;

  return (
    <div id={id} ref={stageRef} className={`asymmetric-stage ${className}`}>
      {entrance === 'explode' && (
        <div className="burst-epicenter" aria-hidden="true">
          <div ref={flashRef} className="burst-core-flash" />
          <div ref={ringRef} className="burst-shock-ring" />
          <div ref={shardsRef} className="burst-shards-hub">
            {EXPLODE_SHARDS.map((s) => (
              <span
                key={s.id}
                className="burst-shard-item"
                style={{ color: s.color }}
              >
                {s.symbol}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className={`asymmetric-shell ${ratioClass} art-${artSide}`}>
        <div ref={artRef} className="asymmetric-art-col">
          {artContent}
        </div>
        <div ref={mainRef} className="asymmetric-main-col">
          {mainContent}
        </div>
      </div>
    </div>
  );
};
