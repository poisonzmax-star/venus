import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, ExternalLink, Flame, Gamepad2, Trophy } from 'lucide-react';
import { GAME_RECORDS, GameCategory, GameRecord } from '../data/portfolioData';
import { PopModalCard } from './PopModalCard';
import { SquishGiftPage } from './SquishGiftPage';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES: GameCategory[] = ['全部', '二游', '竞技', '单机', '页游'];

const renderGameTile = (game: GameRecord) => {
  const pct = Math.min(100, Math.round((game.hoursNum / 2000) * 100));
  return (
    <div key={game.name} className={`game-tile ${game.highlight ? 'featured' : ''}`}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', marginBottom: '8px' }}>
        <div>
          <div style={{ fontSize: '11px', color: game.highlight ? '#FF8C42' : '#6EC1E4', fontWeight: 700 }}>
            {game.category} · {game.genre}
          </div>
          <h3 style={{ margin: '2px 0 0', fontFamily: 'var(--font-serif)', fontSize: '18px', color: '#fff' }}>
            {game.name}
          </h3>
        </div>
        <span
          style={{
            fontSize: '11px',
            padding: '3px 9px',
            borderRadius: '999px',
            background: game.status === '在玩' ? 'rgba(46, 166, 122, 0.28)' : 'rgba(255,255,255,0.12)',
            color: game.status === '在玩' ? '#9FE6C3' : 'rgba(255,255,255,0.88)',
            fontWeight: 700,
            whiteSpace: 'nowrap',
          }}
        >
          {game.status}
        </span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'rgba(255,255,255,0.9)', marginBottom: '6px' }}>
        <span>{game.durationText}</span>
        <span style={{ color: 'rgba(255,255,255,0.8)' }}>{game.spend}</span>
      </div>

      <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.12)', overflow: 'hidden', marginBottom: '10px' }}>
        <div
          style={{
            height: '100%',
            width: `${Math.max(8, pct)}%`,
            borderRadius: '999px',
            background: game.highlight
              ? 'linear-gradient(90deg, #FF6B2C, #FF8C42)'
              : 'linear-gradient(90deg, #6EC1E4, #D9E2EC)',
          }}
        />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'rgba(255,255,255,0.92)' }}>
        {game.highlight ? (
          <Trophy size={13} color="#FF8C42" style={{ flexShrink: 0 }} />
        ) : (
          <Flame size={13} color="#6EC1E4" style={{ flexShrink: 0 }} />
        )}
        <span>{game.achievement}</span>
      </div>
    </div>
  );
};

/**
 * STAGE 05 (左黏筛选 · 右错落电玩格):
 * - Displays Top 6 games cleanly on page; clicking opens <PopModalCard> with all 14 games (zero vertical height push!)
 */
export const GamerVault: React.FC = () => {
  const [category, setCategory] = useState<GameCategory>('全部');
  const [modalOpen, setModalOpen] = useState(false);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const filtered = useMemo(() => {
    if (category === '全部') return GAME_RECORDS;
    return GAME_RECORDS.filter((g) => g.category === category);
  }, [category]);

  const visibleGames = useMemo(() => {
    if (category !== '全部') return filtered.slice(0, 6);
    return filtered.slice(0, 6);
  }, [filtered, category]);

  const totalHours = useMemo(
    () => filtered.reduce((acc, g) => acc + g.hoursNum, 0),
    [filtered]
  );

  useEffect(() => {
    if (!gridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        gridRef.current!.children,
        { y: -56, scale: 0.86, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          stagger: 0.055,
          duration: 0.6,
          ease: 'back.out(1.6)',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 84%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, gridRef);
    return () => ctx.revert();
  }, [category]);

  return (
    <SquishGiftPage
      id="gamer-vault"
      index={6}
      surfaceColor="#16161A"
      className="vault-layer"
    >
      <div className="vault-section">
        <div className="vault-asymmetric-grid">
          <div className="vault-sticky-left">
            <div className="section-eyebrow" style={{ background: '#FF6B2C', color: '#FFFFFF' }}>
              <Gamepad2 size={13} />
              <span>玩家履历</span>
            </div>
            <h2
              className="section-title"
              style={{
                color: '#FFFFFF',
                textShadow: '3px 3px 0px #FF6B2C',
                fontSize: 'clamp(28px, 3vw, 38px)',
                marginBottom: '14px',
              }}
            >
              代表作玩家档案库
            </h2>
            <p style={{ margin: '0 0 18px', fontSize: '13.5px', color: 'rgba(255,255,255,0.84)', lineHeight: 1.65 }}>
              以下仅节选录表部分核心作品（统计即超 11,430h+，实际游戏总时长与跨平台阅历远不止于此），长期深耕沉淀出社区判断与情绪洞察底座。
            </p>

            <div
              style={{
                background: '#1F222B',
                border: '2.5px solid #FF6B2C',
                borderRadius: '18px',
                padding: '15px 18px',
                boxShadow: '5px 5px 0px #6EC1E4',
                marginBottom: '18px',
                fontFamily: 'var(--font-mono)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '28px', fontWeight: 900, color: '#FF8C42' }}>
                <Clock size={22} />
                <span>{totalHours.toLocaleString()}h+</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'rgba(255,255,255,0.85)', marginTop: '6px', fontFamily: 'var(--font-sans)' }}>
                <Gamepad2 size={14} color="#6EC1E4" />
                <span>仅部分代表作采样统计 · 共 {filtered.length} 款（远超录表规模）</span>
              </div>
            </div>

            <div className="tab-bar" style={{ background: 'rgba(255,255,255,0.08)', borderColor: '#6EC1E4', flexWrap: 'wrap' }}>
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    className="tab-btn"
                    onClick={() => setCategory(cat)}
                    style={{
                      background: active ? '#FF6B2C' : 'transparent',
                      color: active ? '#FFFFFF' : 'rgba(255,255,255,0.88)',
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div ref={gridRef} className="vault-grid-2col">
              {visibleGames.map(renderGameTile)}
            </div>

            {filtered.length > 6 && (
              <div style={{ marginTop: '18px' }}>
                <button
                  type="button"
                  className="gift-unwrap-btn variant-orange"
                  onClick={() => setModalOpen(true)}
                >
                  <span className="gift-unwrap-icon">
                    <ExternalLink size={14} />
                  </span>
                  <span className="gift-unwrap-text">弹出全部 {GAME_RECORDS.length} 款游戏履历</span>
                  <span className="gift-unwrap-badge">共 {GAME_RECORDS.length} 款</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <PopModalCard
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          title="部分代表作玩家履历（实际远不止于此）"
          tag={`精选 ${GAME_RECORDS.length} 款`}
          accent="dark"
          maxWidth={900}
        >
          <div className="vault-grid-2col">
            {GAME_RECORDS.map(renderGameTile)}
          </div>
        </PopModalCard>
      </div>
    </SquishGiftPage>
  );
};
