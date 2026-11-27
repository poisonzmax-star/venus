import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowDownRight,
  Briefcase,
  Compass,
  Copy,
  FileText,
  Gamepad2,
  GraduationCap,
  Orbit,
  Zap,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GazingBall3D } from './GazingBall3D';
import { PlanetIcon } from './PlanetIcon';
import { SquishGiftPage } from './SquishGiftPage';

interface HeroSectionProps {
  onOpenResume: () => void;
  onCopyContact: (label: string, value: string) => void;
}

const STAT_ICONS = [GraduationCap, Briefcase, Zap, Gamepad2];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenResume,
  onCopyContact,
}) => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const orbStageRef = useRef<HTMLDivElement | null>(null);
  const textColRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouse({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (orbStageRef.current) {
        gsap.fromTo(
          orbStageRef.current,
          { scale: 0.68, y: 36, opacity: 0 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 1.0,
            ease: 'elastic.out(1, 0.58)',
            clearProps: 'transform',
          }
        );
      }
      if (textColRef.current) {
        gsap.fromTo(
          textColRef.current.children,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.075,
            duration: 0.7,
            ease: 'back.out(1.55)',
            clearProps: 'transform',
          }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <SquishGiftPage id="top" index={0} isFirst className="hero-pop-layer">
      <div className="hero-pop">
        <div
          className="hero-sky-grid"
          style={{
            transform: `translate3d(${mouse.x * -14}px, ${mouse.y * -14}px, 0)`,
          }}
          aria-hidden="true"
        />

        <svg
          viewBox="0 0 1440 700"
          preserveAspectRatio="xMidYMid slice"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 1,
            transform: `translate3d(${mouse.x * -22}px, ${mouse.y * -14}px, 0)`,
            transition: 'transform 0.16s ease-out',
          }}
          aria-hidden="true"
        >
          <g transform="translate(110, 64)">
            <path
              d="M30 62 C 12 62, 4 46, 16 35 C 20 18, 44 10, 62 20 C 78 6, 114 14, 118 38 C 134 42, 134 62, 114 62 Z"
              fill="#FFFFFF"
              stroke="#16161A"
              strokeWidth="3"
            />
          </g>
          <g transform="translate(1100, 490)">
            <path
              d="M36 74 C 14 74, 4 54, 18 40 C 24 20, 52 10, 76 22 C 98 4, 142 14, 146 44 C 166 48, 164 74, 140 74 Z"
              fill="#FF8C42"
              stroke="#16161A"
              strokeWidth="3"
            />
          </g>
          <g transform="translate(650, 92)">
            <path
              d="M0 -28 L6 -6 L28 0 L6 6 L0 28 L-6 6 L-28 0 L-6 -6 Z"
              fill="#FFFFFF"
              stroke="#16161A"
              strokeWidth="2.5"
            />
            <path
              d="M-16 -16 L-3 -3 L16 -16 L3 3 L16 16 L-3 3 L-16 16 L-3 -3 Z"
              fill="#FF6B2C"
              stroke="#16161A"
              strokeWidth="2"
            />
          </g>
        </svg>

        <div className="container hero-pop-layout">
          {/* Left: Clean Editorial Pop Typography */}
          <div ref={textColRef}>
            <h1 className="pop-spring-title">{PROFILE.name}</h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '26px' }}>
              <span className="pop-spring-en">
                <PlanetIcon size={16} />
                <span>{PROFILE.englishName} · 2026</span>
              </span>
              <span className="hero-role-pill">
                <Compass size={13} />
                <span>AI 产品 × 运营策划</span>
              </span>
            </div>

            <div className="hero-cta-row">
              <button
                type="button"
                className="btn btn-orange q-pop-btn"
                onClick={() => jumpTo('dossier')}
              >
                <span>浏览实战与作品</span>
                <ArrowDownRight size={16} />
              </button>
              <button
                type="button"
                className="btn btn-primary q-pop-btn"
                onClick={onOpenResume}
              >
                <FileText size={15} />
                <span>速览简历</span>
              </button>
              <button
                type="button"
                className="btn btn-sky q-pop-btn"
                onClick={() => onCopyContact('电话', PROFILE.phone)}
              >
                <Copy size={14} />
                <span>{PROFILE.phone}</span>
              </button>
            </div>

            <div className="hero-stats">
              {PROFILE.highlights.map((item, idx) => {
                const Icon = STAT_ICONS[idx % STAT_ICONS.length];
                return (
                  <div key={item.label} className="hero-stat-card hero-stat-centered">
                    <span className="hero-stat-icon-chip">
                      <Icon size={17} />
                    </span>
                    <div className="hero-stat-label">{item.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: 3D Chrome Planet + Parallax Stickers */}
          <div ref={orbStageRef} className="gazing-stage-wrap">
            <div
              className="gazing-halftone-halo"
              style={{
                transform: `translate3d(${mouse.x * -16}px, ${mouse.y * -16}px, 0)`,
              }}
            />

            <div
              className="gazing-canvas-shell"
              style={{
                transform: `translate3d(${mouse.x * 12}px, ${mouse.y * 12}px, 0)`,
                transition: 'transform 0.14s ease-out',
              }}
            >
              <GazingBall3D mouseOffset={mouse} />
            </div>

            <div
              className="pop-sticker sticker-orbit"
              style={{
                transform: `translate3d(${mouse.x * 26}px, ${mouse.y * 20}px, 0) rotate(6deg)`,
              }}
            >
              <Orbit size={14} />
              <span>理性·冒险</span>
            </div>

            <div
              className="pop-sticker sticker-star"
              style={{
                transform: `translate3d(${mouse.x * 30}px, ${mouse.y * -20}px, 0) rotate(${mouse.x * 16}deg)`,
              }}
              aria-hidden="true"
            >
              ✦
            </div>

            <div
              className="pop-sticker sticker-cloud"
              style={{
                transform: `translate3d(${mouse.x * 22}px, ${mouse.y * 18}px, 0) rotate(-5deg)`,
              }}
            >
              ☁ 武大传播
            </div>
          </div>
        </div>
      </div>
    </SquishGiftPage>
  );
};
