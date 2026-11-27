import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDownRight,
  Compass,
  Cpu,
  Gamepad2,
  GraduationCap,
  Orbit,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SquishGiftPage } from './SquishGiftPage';

gsap.registerPlugin(ScrollTrigger);

const ORBIT_LABELS = [
  { text: '创意策划 ✦', left: '50%', top: '0%' },
  { text: 'AI Agent ★', left: '100%', top: '50%' },
  { text: '传播量化 ✦', left: '50%', top: '100%' },
  { text: '视觉玩家 ★', left: '0%', top: '50%' },
];

export const ComicAboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const planetCardRef = useRef<HTMLDivElement | null>(null);
  const vinePathRef = useRef<SVGPathElement | null>(null);
  const rightPanelsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const path = vinePathRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (planetCardRef.current) {
        gsap.fromTo(
          planetCardRef.current,
          { x: -110, y: 60, rotate: -12, scale: 0.76, opacity: 0 },
          {
            x: 0,
            y: 0,
            rotate: 0,
            scale: 1,
            opacity: 1,
            duration: 0.92,
            ease: 'back.out(1.7)',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: section,
              start: 'top 78%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      if (path) {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            end: 'bottom 68%',
            scrub: 0.7,
          },
        });
      }

      if (rightPanelsRef.current) {
        gsap.fromTo(
          rightPanelsRef.current.children,
          { scale: 0.82, y: 42, rotate: 1.5, opacity: 0 },
          {
            scale: 1,
            y: 0,
            rotate: 0,
            opacity: 1,
            stagger: 0.12,
            duration: 0.78,
            ease: 'back.out(1.6)',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: rightPanelsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <SquishGiftPage
      id="about-comic"
      index={1}
      surfaceColor="#F5FBFE"
      className="comic-section-layer"
    >
      <div ref={sectionRef} className="section comic-section">
        <div className="comic-asymmetric-wrap">
          {/* LEFT COLUMN (42%): Sticky Pop Ringed Planet + Rotating Orbit + Growing Orange Vine */}
          <div className="asymmetric-art-col">
            <div
              ref={planetCardRef}
              className="comic-panel avatar-panel"
              style={{ minHeight: '440px', position: 'relative' }}
            >
              <span className="comic-caption-tag" style={{ background: '#FF6B2C' }}>
                <Orbit size={12} style={{ marginRight: '5px', verticalAlign: '-1px' }} />
                {PROFILE.name}
              </span>

              <svg
                viewBox="0 0 380 420"
                fill="none"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  pointerEvents: 'none',
                  zIndex: 2,
                }}
                aria-hidden="true"
              >
                <path
                  ref={vinePathRef}
                  d="M14 404 C 30 315, 10 230, 44 136 C 84 44, 218 22, 354 56"
                  stroke="#FF6B2C"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>

              <div className="planet-orbit-wrap">
                <div className="planet-ring-track" />
                <div className="avatar-medallion">
                  <img src="assets/pop/pop-planet.jpg" alt="复古未来波普环行星" />
                </div>
                <div className="planet-orbit-spinner">
                  {ORBIT_LABELS.map((item) => (
                    <span
                      key={item.text}
                      className="orbit-pill"
                      style={{ left: item.left, top: item.top }}
                    >
                      {item.text}
                    </span>
                  ))}
                </div>
              </div>

              <div className="icon-meta-row">
                <span className="icon-meta-chip">
                  <GraduationCap size={13} color="#FF6B2C" /> 武大传播学
                </span>
                <span className="icon-meta-chip">
                  <Sparkles size={13} color="#2A8AB8" /> 20 岁 · {PROFILE.graduation}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (58%): Concise Icon-First Comic Panels */}
          <div>
            <div style={{ marginBottom: '22px' }}>
              <div className="section-eyebrow">
                <Orbit size={13} />
                <span>个人坐标</span>
              </div>
              <h2 className="section-title">理性秩序中的浪漫冒险</h2>
            </div>

            <div ref={rightPanelsRef} className="comic-right-stack">
              <div className="comic-panel sky-panel" style={{ gridColumn: '1 / -1' }}>
                <span className="comic-caption-tag">
                  <Compass size={12} style={{ marginRight: '5px', verticalAlign: '-1px' }} />
                  核心主张
                </span>
                <h3 style={{ margin: '0 0 12px', fontFamily: 'var(--font-serif)', fontSize: '23px', fontWeight: 900 }}>
                  想象力、理性和技术
                </h3>
                <div className="icon-kpi-strip">
                  <span className="icon-kpi-badge">
                    <Cpu size={14} color="#FF6B2C" /> AI Agent 产品化
                  </span>
                  <span className="icon-kpi-badge">
                    <Sparkles size={14} color="#2A8AB8" /> 传播学量化建模
                  </span>
                  <span className="icon-kpi-badge">
                    <Gamepad2 size={14} color="#FF6B2C" /> 代表作录表 1.1w h+ · 实际远不止于此
                  </span>
                </div>
              </div>

              <div className="comic-panel orange-panel">
                <span className="comic-caption-tag" style={{ background: '#FFFFFF', color: '#16161A' }}>
                  <Cpu size={12} style={{ marginRight: '4px', verticalAlign: '-1px' }} />
                  产品落地
                </span>
                <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--font-serif)', fontSize: '20px', fontWeight: 900 }}>
                  把想法迅速产品化
                </h3>
                <p style={{ margin: '0 0 14px', fontSize: '13.5px', fontWeight: 700, lineHeight: 1.55 }}>
                  米哈游打标 Agent &amp; 词条工坊 · Unity 6 可玩肉鸽 · 8 维诊断 Skill
                </p>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => jumpTo('dossier')}
                  style={{ padding: '7px 13px', fontSize: '12.5px' }}
                >
                  <span>米哈游档案</span>
                  <ArrowDownRight size={14} />
                </button>
              </div>

              <div className="comic-panel">
                <span className="comic-caption-tag" style={{ background: '#6EC1E4', color: '#16161A' }}>
                  <Gamepad2 size={12} style={{ marginRight: '4px', verticalAlign: '-1px' }} />
                  实证 × 玩家
                </span>
                <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--font-serif)', fontSize: '20px', fontWeight: 900 }}>
                  学术实证 × 深度玩家直觉
                </h3>
                <p style={{ margin: 0, fontSize: '13.5px', fontWeight: 700, lineHeight: 1.55 }}>
                  OLS 回归 · CHARLS 20 户调研 · 代表作采样已逾万小时，实际跨平台游戏阅历远超录表
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SquishGiftPage>
  );
};
