import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUp,
  Copy,
  FileText,
  Mail,
  Orbit,
  Phone,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SquishGiftPage } from './SquishGiftPage';

gsap.registerPlugin(ScrollTrigger);

interface PopFooterProps {
  onOpenResume: () => void;
  onCopyContact: (label: string, value: string) => void;
}

const LUCKY_QUOTES = [
  {
    badge: '✦ 态度卡 #01',
    quote: '“一个带着童年想象力，却试图用理性和技术为自己造出一条路的人。”',
    tag: '理性秩序 × 浪漫冒险',
  },
  {
    badge: '★ 态度卡 #02',
    quote: '“好机制不止是数值平衡，更是在玩家最脆弱的那一回合，递出一张叫「正视」的牌。”',
    tag: '《未完的回忆》',
  },
  {
    badge: '✦ 态度卡 #03',
    quote: '“直播日决定声量上限，但直播后 3–7 天才决定二创生态真正的留存深度。”',
    tag: '《明日方舟》实证',
  },
  {
    badge: '✿ 态度卡 #04',
    quote: '“AI 不是替代审美判断，而是把重复劳动折叠成工作流，把时间还给创意本身。”',
    tag: 'AI 产品信条',
  },
  {
    badge: '✦ 态度卡 #05',
    quote: '“跨品类长期重度游玩（仅部分代表作录表即逾万小时），让我读懂数据背后真实玩家的情绪起伏。”',
    tag: '核心玩家底气',
  },
  {
    badge: '★ 态度卡 #06',
    quote: '“像藤蔓一样在不同领域间攀爬试探，直到所有看似分散的支点连成一张地图。”',
    tag: '跨学科生长',
  },
  {
    badge: '✿ 态度卡 #07',
    quote: '“拒绝一稿多发：小红书种草、公众号立规、社群临门一脚，并用实测检验假设。”',
    tag: '传播量化闭环',
  },
  {
    badge: '✦ 态度卡 #08',
    quote: '“深夜台灯亮着的时候，世界很安静，刚好适合把未画完的地图再往前推一格。”',
    tag: '行动力自白',
  },
];

interface MagneticBubbleProps {
  variant?: 'orange' | 'sky' | 'white';
  onClick: () => void;
  children: React.ReactNode;
}

const MagneticBubble: React.FC<MagneticBubbleProps> = ({
  variant = 'orange',
  onClick,
  children,
}) => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * 0.28, y: dy * 0.34 });
  };

  const handleLeave = () => setOffset({ x: 0, y: 0 });

  return (
    <button
      type="button"
      className={`speech-bubble-btn ${variant === 'orange' ? '' : variant}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)'
            : 'transform 0.08s linear',
      }}
    >
      {children}
    </button>
  );
};

/**
 * GIFT 08 — 50/50 Dual Curtain Snap-Open Footer (ZERO Venus symbols)
 */
export const PopFooter: React.FC<PopFooterProps> = ({
  onOpenResume,
  onCopyContact,
}) => {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [collected, setCollected] = useState<number[]>([0]);
  const [shaking, setShaking] = useState(false);

  const footerRef = useRef<HTMLElement | null>(null);
  const leftCardRef = useRef<HTMLDivElement | null>(null);
  const rightCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const ctx = gsap.context(() => {
      if (leftCardRef.current) {
        gsap.fromTo(
          leftCardRef.current,
          { x: -100, rotate: -4, opacity: 0 },
          {
            x: 0,
            rotate: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'back.out(1.6)',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: footer,
              start: 'top 82%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
      if (rightCardRef.current) {
        gsap.fromTo(
          rightCardRef.current,
          { x: 100, rotate: 4, opacity: 0 },
          {
            x: 0,
            rotate: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'back.out(1.6)',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: footer,
              start: 'top 82%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const shakeLuckyBall = () => {
    setShaking(false);
    window.setTimeout(() => setShaking(true), 10);
    window.setTimeout(() => setShaking(false), 500);

    setQuoteIdx((prev) => {
      const next = (prev + 1) % LUCKY_QUOTES.length;
      setCollected((curr) => (curr.includes(next) ? curr : [...curr, next]));
      return next;
    });
  };

  const current = LUCKY_QUOTES[quoteIdx];

  return (
    <SquishGiftPage
      id="contact-footer"
      index={7}
      surfaceColor="split-footer"
    >
      <footer ref={footerRef} className="pop-footer">
        <div className="container">
          <div className="pop-footer-grid">
            {/* Left: Interactive Lucky Planet Blind-Box */}
            <div ref={leftCardRef} className="lucky-ball-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <span className="comic-caption-tag" style={{ margin: 0, background: '#16161A', color: '#FF8C42' }}>
                  ✦ 幸运凝视球盲盒
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 900 }}>
                  {collected.length} / {LUCKY_QUOTES.length}
                </span>
              </div>

              <button
                type="button"
                className={`lucky-orb-btn ${shaking ? 'shaking' : ''}`}
                onClick={shakeLuckyBall}
                aria-label="点击摇晃幸运凝视球抽取态度金句"
              >
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 900,
                    background: '#FFFFFF',
                    color: '#16161A',
                    padding: '4px 12px',
                    borderRadius: '999px',
                    border: '2px solid #16161A',
                    boxShadow: '2px 2px 0px #16161A',
                  }}
                >
                  抽一张 ✦
                </span>
              </button>

              <div key={quoteIdx} className="lucky-quote-bubble">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    fontWeight: 900,
                    color: '#FF6B2C',
                    marginBottom: '6px',
                  }}
                >
                  <span>{current.badge}</span>
                  <span>{current.tag}</span>
                </div>
                <p style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '15px', fontWeight: 800, color: '#16161A' }}>
                  {current.quote}
                </p>
              </div>
            </div>

            {/* Right: Magnetic Pop Speech Bubble Contact Deck */}
            <div ref={rightCardRef} className="magnetic-contact-card">
              <div className="comic-caption-tag" style={{ background: '#6EC1E4', color: '#16161A' }}>
                <Orbit size={12} style={{ marginRight: '5px', verticalAlign: '-1px' }} />
                联系轨道
              </div>
              <h2
                style={{
                  margin: '0 0 10px',
                  fontFamily: 'var(--font-serif)',
                  fontSize: '28px',
                  fontWeight: 900,
                  lineHeight: 1.25,
                }}
              >
                把下一个好想法，
                <br />
                丢进我的轨道里吧！
              </h2>
              <p style={{ margin: '0 0 22px', fontSize: '13.5px', color: 'var(--ink-muted)', fontWeight: 600 }}>
                地点不限 · AI Agent 产品化 / 游戏运营策略 / 传播研究
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
                <MagneticBubble
                  variant="orange"
                  onClick={() => onCopyContact('邮箱', PROFILE.email)}
                >
                  <Mail size={16} />
                  <span>{PROFILE.email}</span>
                  <Copy size={13} />
                </MagneticBubble>

                <MagneticBubble
                  variant="sky"
                  onClick={() => onCopyContact('电话', PROFILE.phone)}
                >
                  <Phone size={16} />
                  <span>{PROFILE.phone}</span>
                </MagneticBubble>

                <MagneticBubble variant="white" onClick={onOpenResume}>
                  <FileText size={16} />
                  <span>导出简历</span>
                </MagneticBubble>
              </div>

              <div
                style={{
                  paddingTop: '14px',
                  borderTop: '2px dashed rgba(22, 22, 26, 0.25)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  fontSize: '12px',
                  fontWeight: 700,
                }}
              >
                <span>
                  <Sparkles size={13} style={{ verticalAlign: '-2px', marginRight: '5px', color: '#FF6B2C' }} />
                  © 2026 {PROFILE.name} ({PROFILE.englishName})
                </span>
                <a
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    fontFamily: 'var(--font-mono)',
                    color: '#FF6B2C',
                    fontWeight: 900,
                  }}
                >
                  <span>TOP</span>
                  <ArrowUp size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Blooming Pop Art Vine Meadow */}
        <svg
          className="footer-vine-meadow"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 120 L0 88 C 140 50, 260 105, 420 76 C 580 48, 720 104, 900 72 C 1080 42, 1260 98, 1440 68 L1440 120 Z"
            fill="#16161A"
          />
          <path
            d="M0 120 L0 96 C 140 60, 260 112, 420 84 C 580 56, 720 110, 900 80 C 1080 52, 1260 106, 1440 76 L1440 120 Z"
            fill="#E8F4F8"
          />
          {[120, 310, 520, 740, 960, 1180, 1340].map((x, idx) => (
            <g key={x} transform={`translate(${x}, ${idx % 2 === 0 ? 72 : 82})`}>
              <circle cx="0" cy="0" r="14" fill={idx % 2 === 0 ? '#FF6B2C' : '#6EC1E4'} stroke="#16161A" strokeWidth="3" />
              <circle cx="0" cy="0" r="5" fill="#FFFFFF" stroke="#16161A" strokeWidth="2" />
            </g>
          ))}
        </svg>
      </footer>
    </SquishGiftPage>
  );
};
