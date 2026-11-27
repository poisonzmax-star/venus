import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BarChart3, ExternalLink, Filter, Newspaper, PieChart, TrendingUp } from 'lucide-react';
import {
  ARKNIGHTS_ANNIVERSARIES,
  ARKNIGHTS_CASES,
  ARKNIGHTS_CONTENT_TYPES,
  ARKNIGHTS_DATA_SOURCES,
  ARKNIGHTS_FUNNEL,
  ARKNIGHTS_STAGES,
  ARKNIGHTS_YEAR_DIST,
} from '../data/portfolioData';
import { PopModalCard } from './PopModalCard';
import { SquishGiftPage } from './SquishGiftPage';

gsap.registerPlugin(ScrollTrigger);

/**
 * STAGE 05 (左黏图画 · 右滚报刊 · Printing-Press Skew Roll-In):
 * - Interactive 4-chart broadsheet (OLS Forest Plot / Density vs. Engagement / Content Types & Years / Cleaning Funnel)
 * - Harmoniously integrates the full 2022–2026 empirical paper inside a 4-tabbed PopModalCard
 */
export const ArknightsExhibit: React.FC = () => {
  const [chartTab, setChartTab] = useState<'forest' | 'paradox' | 'mix' | 'funnel'>('forest');
  const [selectedStageId, setSelectedStageId] = useState<string>('post-live');
  const [activeHeadline, setActiveHeadline] = useState<number>(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [paperTab, setPaperTab] = useState<'design' | 'regression' | 'cases' | 'discussion'>('design');

  const stageRef = useRef<HTMLDivElement | null>(null);
  const mastheadRef = useRef<HTMLDivElement | null>(null);
  const storyColRef = useRef<HTMLDivElement | null>(null);
  const clip1Ref = useRef<HTMLElement | null>(null);
  const clip2Ref = useRef<HTMLElement | null>(null);
  const clip3Ref = useRef<HTMLElement | null>(null);
  const clip4Ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const ctx = gsap.context(() => {
      if (mastheadRef.current) {
        gsap.fromTo(
          mastheadRef.current,
          { x: -120, skewX: -10, opacity: 0 },
          {
            x: 0,
            skewX: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'back.out(1.45)',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: stage,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      if (storyColRef.current) {
        gsap.fromTo(
          storyColRef.current.children,
          { y: 50, rotate: -2.5, scale: 0.92, opacity: 0 },
          {
            y: 0,
            rotate: 0,
            scale: 1,
            opacity: 1,
            stagger: 0.11,
            duration: 0.72,
            ease: 'back.out(1.55)',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: storyColRef.current,
              start: 'top 82%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, stageRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const entriesMap: Array<{
      ref: React.RefObject<HTMLElement | null>;
      idx: number;
      tab: 'forest' | 'paradox' | 'mix' | 'funnel';
      stageId: string;
    }> = [
      { ref: clip1Ref, idx: 1, tab: 'forest', stageId: 'post-live' },
      { ref: clip2Ref, idx: 2, tab: 'paradox', stageId: 'livestream' },
      { ref: clip3Ref, idx: 3, tab: 'mix', stageId: 'launch' },
      { ref: clip4Ref, idx: 4, tab: 'funnel', stageId: 'post-diff' },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const matched = entriesMap.find((m) => m.ref.current === entry.target);
            if (matched) {
              setActiveHeadline(matched.idx);
              setChartTab(matched.tab);
              setSelectedStageId(matched.stageId);
            }
          }
        }
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: 0.1 }
    );

    entriesMap.forEach((m) => {
      if (m.ref.current) observer.observe(m.ref.current);
    });

    return () => observer.disconnect();
  }, []);

  const activeStage =
    ARKNIGHTS_STAGES.find((s) => s.id === selectedStageId) || ARKNIGHTS_STAGES[2];

  const regressionStages = ARKNIGHTS_STAGES.filter((s) => s.ciLow !== null && s.ciHigh !== null);
  const minX = -1.2;
  const maxX = 3.1;
  const toSvgX = (val: number) => 135 + ((val - minX) / (maxX - minX)) * 395;
  const zeroX = toSvgX(0);

  // Build SVG Donut segments for Content Types (图6)
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  let cumulativePct = 0;

  return (
    <SquishGiftPage id="arknights-lab" index={4} surfaceColor="#F5FBFE">
      <div ref={stageRef} className="asymmetric-stage broadsheet-stage-bg">
        <div style={{ width: '100%', maxWidth: '1460px', margin: '0 auto' }}>
          {/* Pop Newspaper Masthead */}
          <div ref={mastheadRef} className="broadsheet-masthead">
            <div className="broadsheet-meta-strip">
              <span>武汉大学新闻与传播学院 · 2022–2026 五届周年实证</span>
              <span>N = 308 核心二创 · HC3 稳健回归 · R² = 0.399</span>
            </div>
            <div className="broadsheet-headline-row">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    background: '#FF6B2C',
                    color: '#FFFFFF',
                    border: '2.5px solid #16161A',
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Newspaper size={21} />
                </span>
                <h2 className="section-title" style={{ textShadow: 'none', fontSize: 'clamp(22px, 2.8vw, 35px)' }}>
                  《明日方舟》活动周期与二创流量关联实证
                </h2>
              </div>
              <div className="tab-bar" style={{ flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`tab-btn ${chartTab === 'forest' ? 'active' : ''}`}
                  onClick={() => setChartTab('forest')}
                >
                  <TrendingUp size={14} /> 森林图
                </button>
                <button
                  type="button"
                  className={`tab-btn ${chartTab === 'paradox' ? 'active' : ''}`}
                  onClick={() => setChartTab('paradox')}
                >
                  <BarChart3 size={14} /> 互动悖论
                </button>
                <button
                  type="button"
                  className={`tab-btn ${chartTab === 'mix' ? 'active' : ''}`}
                  onClick={() => setChartTab('mix')}
                >
                  <PieChart size={14} /> 构成与年份
                </button>
                <button
                  type="button"
                  className={`tab-btn ${chartTab === 'funnel' ? 'active' : ''}`}
                  onClick={() => setChartTab('funnel')}
                >
                  <Filter size={14} /> 清洗漏斗
                </button>
              </div>
            </div>
          </div>

          <div className="broadsheet-grid">
            {/* LEFT: Sticky Data Art + Live 4-Mode Interactive Chart */}
            <div className="broadsheet-sticky-col">
              <div className="broadsheet-chart-card">
                <div
                  style={{
                    borderRadius: '14px',
                    overflow: 'hidden',
                    border: '2.5px solid #16161A',
                    marginBottom: '12px',
                    position: 'relative',
                  }}
                >
                  <img
                    src="assets/pop/cover-arknights.jpg"
                    alt="明日方舟传播量化波普视觉"
                    style={{ width: '100%', height: '112px', objectFit: 'cover', display: 'block' }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '8px',
                      right: '10px',
                      padding: '3px 10px',
                      borderRadius: '999px',
                      background: '#16161A',
                      color: '#FFFFFF',
                      fontSize: '11px',
                      fontWeight: 800,
                    }}
                  >
                    随读联动 0{activeHeadline}/04
                  </span>
                </div>

                <div className="stage-pill-row">
                  {ARKNIGHTS_STAGES.map((stage) => (
                    <button
                      key={stage.id}
                      type="button"
                      className={`stage-pill ${stage.id === activeStage.id ? 'active' : ''} ${
                        stage.significant ? 'sig' : ''
                      }`}
                      onClick={() => setSelectedStageId(stage.id)}
                    >
                      {stage.shortName}
                    </button>
                  ))}
                </div>

                {chartTab === 'forest' && (
                  <div style={{ background: '#F5FBFE', border: '2px solid #16161A', borderRadius: '16px', padding: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11.5px', fontWeight: 800, marginBottom: '6px' }}>
                      <span>log(播放量+1) 回归系数 · 95% 置信区间</span>
                      <span style={{ color: '#2A8AB8' }}>整体窗口 +43.2% (p=.078)</span>
                    </div>
                    <svg viewBox="0 0 580 284" style={{ width: '100%', height: 'auto', display: 'block' }}>
                      {[-1, 0, 1, 2, 3].map((tick) => {
                        const x = toSvgX(tick);
                        const isZero = tick === 0;
                        return (
                          <g key={tick}>
                            <line
                              x1={x}
                              y1={14}
                              x2={x}
                              y2={244}
                              stroke="#16161A"
                              strokeOpacity={isZero ? 0.65 : 0.14}
                              strokeWidth={isZero ? 1.8 : 1}
                              strokeDasharray={isZero ? '5 4' : undefined}
                            />
                            <text x={x} y={264} textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fill="#16161A">
                              {tick.toFixed(1)}
                            </text>
                          </g>
                        );
                      })}
                      <text x={zeroX + 6} y={24} fontSize="10" fill="#16161A" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                        0.0
                      </text>

                      {regressionStages.map((stage, i) => {
                        const y = 44 + i * 38;
                        const xLow = toSvgX(stage.ciLow!);
                        const xHigh = toSvgX(stage.ciHigh!);
                        const xCoef = toSvgX(stage.coef!);
                        const isSelected = stage.id === activeStage.id;
                        const color = stage.significant ? '#FF6B2C' : '#2A8AB8';

                        return (
                          <g key={stage.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedStageId(stage.id)}>
                            {isSelected && (
                              <rect
                                x={6}
                                y={y - 16}
                                width={568}
                                height={32}
                                rx={8}
                                fill={stage.significant ? 'rgba(255,107,44,0.18)' : 'rgba(110,193,228,0.24)'}
                              />
                            )}
                            <text x={124} y={y + 4} textAnchor="end" fontSize="12.5" fontWeight={isSelected ? '900' : '600'} fill="#16161A">
                              {stage.name}
                            </text>
                            <line x1={xLow} y1={y} x2={xHigh} y2={y} stroke={color} strokeWidth={isSelected ? 3.2 : 2.2} />
                            <line x1={xLow} y1={y - 5} x2={xLow} y2={y + 5} stroke={color} strokeWidth={2.2} />
                            <line x1={xHigh} y1={y - 5} x2={xHigh} y2={y + 5} stroke={color} strokeWidth={2.2} />
                            <circle cx={xCoef} cy={y} r={isSelected ? 6.5 : 5} fill={color} stroke="#16161A" strokeWidth={2} />
                            <text x={xHigh + 8} y={y + 4} fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="900" fill={color}>
                              {stage.pctChange}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                )}

                {chartTab === 'paradox' && (
                  <div style={{ background: '#F5FBFE', border: '2px solid #16161A', borderRadius: '16px', padding: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11.5px', fontWeight: 800, marginBottom: '8px' }}>
                      <span>密度 vs 互动率 (n=141)</span>
                      <span>
                        <span style={{ color: '#FF6B2C', marginRight: '8px' }}>■ 密度</span>
                        <span style={{ color: '#2A8AB8' }}>■ 互动率</span>
                      </span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                      {ARKNIGHTS_STAGES.map((stage) => {
                        const isSelected = stage.id === activeStage.id;
                        const densityPct = stage.density !== null ? (stage.density / 2.0) * 100 : 0;
                        const engPct = (stage.engagementRate / 18) * 100;
                        return (
                          <button
                            key={stage.id}
                            type="button"
                            onClick={() => setSelectedStageId(stage.id)}
                            style={{
                              textAlign: 'left',
                              padding: '6px 9px',
                              borderRadius: '10px',
                              border: `2px solid ${isSelected ? '#FF6B2C' : 'transparent'}`,
                              background: isSelected ? '#FFFFFF' : 'rgba(255,255,255,0.55)',
                            }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 800, marginBottom: '4px' }}>
                              <span>{stage.name}</span>
                              <span style={{ fontFamily: 'var(--font-mono)' }}>
                                {stage.density !== null ? `${stage.density.toFixed(2)}条/日` : '基线'} · {stage.engagementRate.toFixed(1)}%
                              </span>
                            </div>
                            <div style={{ display: 'grid', gap: '4px' }}>
                              <div className="bar-track" style={{ height: '6px' }}>
                                <div className="bar-fill" style={{ width: `${densityPct}%`, background: '#FF6B2C' }} />
                              </div>
                              <div className="bar-track" style={{ height: '6px' }}>
                                <div className="bar-fill" style={{ width: `${engPct}%`, background: '#6EC1E4' }} />
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {chartTab === 'mix' && (
                  <div style={{ background: '#F5FBFE', border: '2px solid #16161A', borderRadius: '16px', padding: '14px', display: 'grid', gap: '14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                      <svg width="136" height="136" viewBox="0 0 136 136" style={{ flexShrink: 0 }}>
                        {ARKNIGHTS_CONTENT_TYPES.map((item) => {
                          const dash = (item.pct / 100) * circumference;
                          const offset = -(cumulativePct / 100) * circumference;
                          cumulativePct += item.pct;
                          return (
                            <circle
                              key={item.label}
                              cx="68"
                              cy="68"
                              r={radius}
                              fill="none"
                              stroke={item.color}
                              strokeWidth="20"
                              strokeDasharray={`${dash} ${circumference}`}
                              strokeDashoffset={offset}
                              transform="rotate(-90 68 68)"
                            />
                          );
                        })}
                        <circle cx="68" cy="68" r="39" fill="#FFFFFF" stroke="#16161A" strokeWidth="2" />
                        <text x="68" y="64" textAnchor="middle" fontSize="11" fontWeight="900" fill="#16161A">
                          活动窗口
                        </text>
                        <text x="68" y="79" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FF6B2C">
                          类型构成
                        </text>
                      </svg>
                      <div style={{ display: 'grid', gap: '6px', flex: 1, minWidth: '180px' }}>
                        {ARKNIGHTS_CONTENT_TYPES.map((item) => (
                          <div key={item.label} style={{ fontSize: '11.5px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontWeight: 800 }}>
                              <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: item.color, border: '1.5px solid #16161A', display: 'inline-block' }} />
                              {item.label}
                            </span>
                            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900 }}>{item.pct}%</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div style={{ borderTop: '2px dashed rgba(22,22,26,0.16)', paddingTop: '10px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11.5px', fontWeight: 800, marginBottom: '7px' }}>
                        <span>核心样本年份结构 (N=308)</span>
                        <span style={{ color: '#FF6B2C' }}>2026 年占比 44.2%</span>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: '6px', alignItems: 'end', height: '64px' }}>
                        {ARKNIGHTS_YEAR_DIST.map((y) => {
                          const h = Math.max(8, Math.round((y.count / 136) * 46));
                          const isTop = y.year === '2026';
                          return (
                            <div key={y.year} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
                              <span style={{ fontSize: '9.5px', fontFamily: 'var(--font-mono)', fontWeight: 900 }}>{y.count}</span>
                              <div
                                style={{
                                  width: '100%',
                                  height: `${h}px`,
                                  borderRadius: '5px 5px 0 0',
                                  background: isTop ? '#FF6B2C' : '#6EC1E4',
                                  border: '1.5px solid #16161A',
                                }}
                              />
                              <span style={{ fontSize: '9.5px', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{y.year.slice(2)}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {chartTab === 'funnel' && (
                  <div style={{ background: '#F5FBFE', border: '2px solid #16161A', borderRadius: '16px', padding: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {ARKNIGHTS_FUNNEL.map((step) => (
                      <div key={step.label}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 800 }}>
                          <span>{step.label}</span>
                          <span style={{ fontFamily: 'var(--font-mono)', color: '#FF6B2C' }}>{step.count}</span>
                        </div>
                        <div className="bar-track" style={{ margin: '4px 0 2px', height: '7px' }}>
                          <div className="bar-fill" style={{ width: `${step.width}%`, background: 'linear-gradient(90deg, #6EC1E4, #FF8C42, #FF6B2C)' }} />
                        </div>
                        <div style={{ fontSize: '11px', color: 'var(--ink-muted)' }}>{step.note}</div>
                      </div>
                    ))}
                  </div>
                )}

                <div style={{ marginTop: '12px', padding: '11px 14px', borderRadius: '14px', background: '#16161A', color: '#FFFFFF' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '3px' }}>
                    <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '15px', color: '#FF8C42' }}>
                      {activeStage.name}
                    </strong>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: '#6EC1E4' }}>
                      中位 {(activeStage.medianViews >= 10000 ? `${(activeStage.medianViews / 10000).toFixed(2)}万` : activeStage.medianViews)} · 互动 {activeStage.engagementRate}%
                    </span>
                  </div>
                  <div style={{ fontSize: '11.5px', color: 'rgba(255,255,255,0.82)', lineHeight: 1.5 }}>
                    {activeStage.insight}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Concise Clippings (~50%) + Pop-Out Full Paper & Cases Modal */}
            <div ref={storyColRef} className="broadsheet-story-col">
              <article
                ref={clip1Ref}
                className={`news-clipping-card ${activeHeadline === 1 ? 'highlight' : ''}`}
                onClick={() => {
                  setActiveHeadline(1);
                  setChartTab('forest');
                  setSelectedStageId('post-live');
                }}
              >
                <div className="news-kicker">01 · 黄金承接窗</div>
                <h3 className="news-title">直播日 +327.1% · 直播后预热 +180.3%（p&lt;0.001）</h3>
                <div className="icon-kpi-strip" style={{ marginTop: '8px' }}>
                  <span className="mini-tag-chip">2.00 / 1.44 条/日</span>
                  <span className="mini-tag-chip">整体窗口 p=.078</span>
                  <span className="mini-tag-chip">R² = 0.399</span>
                </div>
              </article>

              <article
                ref={clip2Ref}
                className={`news-clipping-card ${activeHeadline === 2 ? 'highlight' : ''}`}
                onClick={() => {
                  setActiveHeadline(2);
                  setChartTab('paradox');
                  setSelectedStageId('livestream');
                }}
              >
                <div className="news-kicker">02 · 规模与互动悖论</div>
                <h3 className="news-title">直播日 15.3 万中位播放，互动率却仅 5.2%</h3>
                <div className="icon-kpi-strip" style={{ marginTop: '8px' }}>
                  <span className="mini-tag-chip">活动前 16.5%</span>
                  <span className="mini-tag-chip">后扩散 11.8%</span>
                  <span className="mini-tag-chip">进行期 8,926</span>
                </div>
              </article>

              <article
                ref={clip3Ref}
                className={`news-clipping-card ${activeHeadline === 3 ? 'highlight' : ''}`}
                onClick={() => {
                  setActiveHeadline(3);
                  setChartTab('mix');
                  setSelectedStageId('launch');
                }}
              >
                <div className="news-kicker">03 · 内容结构与传播路径</div>
                <h3 className="news-title">官方触发 → 极速解读（88.6万）→ 攻略服务 → 同人长尾</h3>
                <div className="icon-kpi-strip" style={{ marginTop: '8px' }}>
                  <span className="mini-tag-chip">视听 15.8% · 信息 14.1%</span>
                  <span className="mini-tag-chip">泥岩 24.2% · 莱茵 29.2%</span>
                </div>
              </article>

              <article
                ref={clip4Ref}
                className={`news-clipping-card ${activeHeadline === 4 ? 'highlight' : ''}`}
                onClick={() => {
                  setActiveHeadline(4);
                  setChartTab('funnel');
                  setSelectedStageId('post-diff');
                }}
              >
                <div className="news-kicker">04 · 清洗与运营落地</div>
                <h3 className="news-title">23,793 → 308 严选 · 黄金 3–7 天激励与长尾分层</h3>
              </article>

              <div>
                <button
                  type="button"
                  className="gift-unwrap-btn variant-orange"
                  onClick={() => setModalOpen(true)}
                >
                  <span className="gift-unwrap-icon">
                    <ExternalLink size={14} />
                  </span>
                  <span className="gift-unwrap-text">弹出完整实证报告 · 数据表与 7 组 B 站案例</span>
                  <span className="gift-unwrap-badge">全文 + 3 表</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Q-Bounce Pop-Out Collector Modal */}
        <PopModalCard
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          title="活动周期与二创流量的关联量化研究 — 基于《明日方舟》传播数据"
          tag="23,793 → 308 实证"
          accent="orange"
          maxWidth={880}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="tab-bar" style={{ flexWrap: 'wrap' }} role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={paperTab === 'design'}
                className={`tab-btn ${paperTab === 'design' ? 'active' : ''}`}
                onClick={() => setPaperTab('design')}
              >
                研究设计与数据表
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={paperTab === 'regression'}
                className={`tab-btn ${paperTab === 'regression' ? 'active' : ''}`}
                onClick={() => setPaperTab('regression')}
              >
                回归结果与类型分布
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={paperTab === 'cases'}
                className={`tab-btn ${paperTab === 'cases' ? 'active' : ''}`}
                onClick={() => setPaperTab('cases')}
              >
                代表性案例 (7)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={paperTab === 'discussion'}
                className={`tab-btn ${paperTab === 'discussion' ? 'active' : ''}`}
                onClick={() => setPaperTab('discussion')}
              >
                讨论 · 局限 · 结论
              </button>
            </div>

            {paperTab === 'design' && (
              <div className="drawer-prose-box" style={{ display: 'grid', gap: '14px' }}>
                <div>
                  <strong style={{ color: '#FF6B2C', fontSize: '13.5px' }}>研究摘要与 4 项核心问题</strong>
                  <p style={{ margin: '5px 0 8px', fontSize: '13px', lineHeight: 1.7 }}>
                    以 2022–2026 年《明日方舟》五届周年活动（三周年「愚人号」至七周年「相变临界」）为时间框架，以官方正式开启日为 <code>T0</code> 划分 7 个阶段，检验：① 样本投稿密度变化；② 播放/弹幕/互动率阶段差异；③ 控制视频类型、周末效应、标题周年词与视频积累时长（<code>log(积累天数)</code>）后的阶段播放关联；④ 「官方触发—玩家响应—传播结果」现实路径。
                  </p>
                  <div style={{ fontSize: '12.5px', padding: '10px 12px', background: '#F5FBFE', borderRadius: '10px', border: '1.5px solid #16161A' }}>
                    <strong>核心度量公式：</strong>
                    真实互动率 = <code>(弹幕+评论+收藏+投币+分享+点赞)/播放量</code>；影响得分 = <code>log(播放+1) + 0.35×log(评论+1) + 0.20×log(点赞+1)</code>。
                  </div>
                </div>

                <div>
                  <strong style={{ color: '#2A8AB8', fontSize: '13.5px' }}>表 1 · 研究数据构成与清洗口径</strong>
                  <div style={{ overflowX: 'auto', marginTop: '8px' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12.5px' }}>
                      <thead>
                        <tr style={{ background: '#E8F4F8', textAlign: 'left' }}>
                          <th style={{ padding: '8px', border: '1.5px solid #16161A' }}>数据类别</th>
                          <th style={{ padding: '8px', border: '1.5px solid #16161A' }}>文件与规模</th>
                          <th style={{ padding: '8px', border: '1.5px solid #16161A' }}>分析用途</th>
                        </tr>
                      </thead>
                      <tbody>
                        {ARKNIGHTS_DATA_SOURCES.map((row) => (
                          <tr key={row.category}>
                            <td style={{ padding: '7px 8px', border: '1.5px solid #16161A', fontWeight: 800 }}>{row.category}</td>
                            <td style={{ padding: '7px 8px', border: '1.5px solid #16161A', fontFamily: 'var(--font-mono)', fontSize: '11.5px' }}>{row.scale}</td>
                            <td style={{ padding: '7px 8px', border: '1.5px solid #16161A' }}>{row.purpose}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {paperTab === 'regression' && (
              <div className="drawer-prose-box" style={{ display: 'grid', gap: '14px' }}>
                <div>
                  <strong style={{ color: '#FF6B2C', fontSize: '13.5px' }}>表 2 · 活动阶段相对非活动期回归结果（N=308，R²=.399，HC3）</strong>
                  <div style={{ overflowX: 'auto', marginTop: '8px' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12.5px' }}>
                      <thead>
                        <tr style={{ background: '#E8F4F8', textAlign: 'left' }}>
                          <th style={{ padding: '8px', border: '1.5px solid #16161A' }}>阶段</th>
                          <th style={{ padding: '8px', border: '1.5px solid #16161A' }}>系数</th>
                          <th style={{ padding: '8px', border: '1.5px solid #16161A' }}>95% CI</th>
                          <th style={{ padding: '8px', border: '1.5px solid #16161A' }}>p 值</th>
                          <th style={{ padding: '8px', border: '1.5px solid #16161A' }}>换算比例</th>
                          <th style={{ padding: '8px', border: '1.5px solid #16161A' }}>互动率(n=141)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {ARKNIGHTS_STAGES.filter((s) => s.ciLow !== null).map((s) => (
                          <tr key={s.id} style={{ background: s.significant ? '#FFF4E6' : '#FFFFFF' }}>
                            <td style={{ padding: '7px 8px', border: '1.5px solid #16161A', fontWeight: 800 }}>{s.name}</td>
                            <td style={{ padding: '7px 8px', border: '1.5px solid #16161A', fontFamily: 'var(--font-mono)' }}>{s.coef?.toFixed(3)}</td>
                            <td style={{ padding: '7px 8px', border: '1.5px solid #16161A', fontFamily: 'var(--font-mono)', fontSize: '11.5px' }}>
                              [{s.ciLow?.toFixed(3)}, {s.ciHigh?.toFixed(3)}]
                            </td>
                            <td style={{ padding: '7px 8px', border: '1.5px solid #16161A', fontFamily: 'var(--font-mono)', fontWeight: s.significant ? 900 : 600 }}>
                              {s.pValue?.toFixed(4)}
                            </td>
                            <td style={{ padding: '7px 8px', border: '1.5px solid #16161A', fontWeight: 900, color: s.significant ? '#FF6B2C' : '#2A8AB8' }}>
                              {s.pctChange}
                            </td>
                            <td style={{ padding: '7px 8px', border: '1.5px solid #16161A', fontFamily: 'var(--font-mono)' }}>
                              {s.engagementRate.toFixed(1)}%
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p style={{ margin: '8px 0 0', fontSize: '12.5px', color: 'var(--ink-muted)' }}>
                    注：活动窗口整体模型系数 0.359（+43.2%，p=.078 未达 .05），进一步印证流量红利高度集中在周年直播日与直播后预热。
                  </p>
                </div>
              </div>
            )}

            {paperTab === 'cases' && (
              <div className="drawer-prose-box" style={{ display: 'grid', gap: '10px' }}>
                <strong style={{ color: '#FF6B2C', fontSize: '13.5px' }}>表 3 · 代表性玩家二创成果与长尾案例</strong>
                {ARKNIGHTS_CASES.map((c) => (
                  <div
                    key={c.title}
                    style={{
                      padding: '10px 12px',
                      borderRadius: '10px',
                      background: '#F5FBFE',
                      border: '1.5px solid #16161A',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap', marginBottom: '2px' }}>
                      <span style={{ fontSize: '11px', fontWeight: 900, color: '#FF6B2C' }}>✦ {c.stage}</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 800 }}>
                        播放 {c.views} · 评 {c.comments} · 赞 {c.likes}
                      </span>
                    </div>
                    <div style={{ fontWeight: 800, fontSize: '13px' }}>{c.title}</div>
                    <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>{c.pathRole}</div>
                  </div>
                ))}
              </div>
            )}

            {paperTab === 'discussion' && (
              <div className="drawer-prose-box" style={{ display: 'grid', gap: '12px', fontSize: '13px', lineHeight: 1.72 }}>
                <div>
                  <strong style={{ color: '#FF6B2C' }}>核心讨论（三点运营启示）</strong>
                  <div>① 周年传播窗口高度集中在<strong>直播日与直播后预热（3–7 天）</strong>：官方集中释放角色/联动/剧情，投稿密度与单条播放同步走高；</div>
                  <div>② <strong>活动开启期</strong>供给井喷分散观众注意力，<strong>进行期</strong>转向攻略、卡池建议与舆论拆解；</div>
                  <div>③ <strong>播放规模与互动率须分开评价</strong>：直播日仅 5.2%，高精良手书/同人动画在强节点之外沉淀出 24.2%–29.2% 深度互动。</div>
                </div>
                <div>
                  <strong style={{ color: '#2A8AB8' }}>研究局限</strong>
                  <div>基于关键词搜索与严格标题规则（2026 样本占 44.2%），详情子样本覆盖 193 条清洗记录（核心 141 条），且未纳入粉丝基数与平台推荐权重，模型仅解释统计关联而非因果推断。</div>
                </div>
                <div>
                  <strong style={{ color: '#16161A' }}>校准参考周期（2022–2026 五届周年官网活动）</strong>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '6px' }}>
                    {ARKNIGHTS_ANNIVERSARIES.map((a) => (
                      <a
                        key={a.year}
                        href={a.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mini-tag-chip"
                        style={{ textDecoration: 'none' }}
                      >
                        {a.year} · {a.event} ↗
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </PopModalCard>
      </div>
    </SquishGiftPage>
  );
};
