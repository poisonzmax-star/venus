import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Sliders,
  Sparkles,
} from 'lucide-react';
import {
  SKILL_CHANNELS,
  SKILL_DIMENSIONS,
  SKILL_PRESETS,
  ScoreMap,
} from '../data/portfolioData';
import { PopModalCard } from './PopModalCard';
import { SplitRevealStage } from './SplitRevealStage';
import { SquishGiftPage } from './SquishGiftPage';

function computeCampaignResult(scores: ScoreMap) {
  const weighted = SKILL_DIMENSIONS.reduce(
    (sum, dim) => sum + scores[dim.key] * dim.weight,
    0
  );
  const total = Math.floor(weighted * 10 + 0.5) / 10;

  let level = '不建议直接执行';
  let tone = '#FF6B2C';
  let advice = '存在多处高风险缺口，需先重构目标、行动路径与渠道方案。';

  if (total >= 85) {
    level = '可执行';
    tone = '#1F7D5B';
    advice = '方案完整度与传播合理性优秀，可直接进入小流量测试或上线排期。';
  } else if (total >= 70) {
    level = '基本可行，修正后测试';
    tone = '#2A8AB8';
    advice = '主体逻辑成立，优先补齐下方得分最低的三项缺口后再启动投放。';
  } else if (total >= 50) {
    level = '需要补充 brief';
    tone = '#FF8C42';
    advice = '关键传播要素仍有明显缺失，需补充受众阻力、规则边界或追踪口径。';
  }

  const weakest = [...SKILL_DIMENSIONS]
    .sort((a, b) => scores[a.key] - scores[b.key])
    .slice(0, 3);

  return { total, level, tone, advice, weakest };
}

/**
 * STAGE 02 (左文右画 · 3D Pop-Up Lid Unfold):
 * - Top 4 Core Sliders + Live 8-Axis Radar on page
 * - Remaining 4 sliders + Diagnostic Details + Multi-Channel Rewrite pop out in <PopModalCard>
 */
export const SkillExhibit: React.FC = () => {
  const [activePresetId, setActivePresetId] = useState<string>(SKILL_PRESETS[0].id);
  const [scores, setScores] = useState<ScoreMap>({ ...SKILL_PRESETS[0].scores });
  const [activeChannelId, setActiveChannelId] = useState<string>(SKILL_CHANNELS[0].id);
  const [modalOpen, setModalOpen] = useState(false);

  const result = useMemo(() => computeCampaignResult(scores), [scores]);

  const applyPreset = (presetId: string) => {
    const found = SKILL_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setActivePresetId(found.id);
    setScores({ ...found.scores });
  };

  const updateScore = (key: keyof ScoreMap, value: number) => {
    setActivePresetId('custom');
    setScores((prev) => ({ ...prev, [key]: value }));
  };

  const cx = 160;
  const cy = 152;
  const radius = 104;
  const count = SKILL_DIMENSIONS.length;

  const getPoint = (idx: number, ratio: number) => {
    const angle = (Math.PI * 2 * idx) / count - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * radius * ratio,
      y: cy + Math.sin(angle) * radius * ratio,
    };
  };

  const dataPolygon = SKILL_DIMENSIONS.map((dim, idx) => {
    const pt = getPoint(idx, scores[dim.key] / 100);
    return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
  }).join(' ');

  const activeChannel =
    SKILL_CHANNELS.find((c) => c.id === activeChannelId) || SKILL_CHANNELS[0];

  const primaryDims = SKILL_DIMENSIONS.slice(0, 4);
  const extraDims = SKILL_DIMENSIONS.slice(4);

  const renderSlider = (dim: (typeof SKILL_DIMENSIONS)[number]) => {
    const val = scores[dim.key];
    return (
      <div key={dim.key} className="slider-item">
        <div className="slider-head">
          <span style={{ fontWeight: 800, fontSize: '12.5px' }}>
            {dim.label}{' '}
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#2A8AB8' }}>
              {(dim.weight * 100).toFixed(0)}%
            </span>
          </span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontWeight: 900,
              fontSize: '13.5px',
              color: val >= 80 ? '#1F7D5B' : val >= 60 ? '#2A8AB8' : '#FF6B2C',
            }}
          >
            {val}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          step={5}
          value={val}
          aria-label={dim.label}
          onChange={(e) => updateScore(dim.key, Number(e.target.value))}
        />
      </div>
    );
  };

  // RIGHT COLUMN: Sticky Pop Art Imagery + Live 8-Axis Radar
  const rightArtColumn = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div className="stage-imagery-frame" style={{ boxShadow: '8px 8px 0px #6EC1E4' }}>
        <img
          src="assets/pop/cover-skill.jpg"
          alt="AI 营销传播诊断引擎超现实波普插画"
          style={{ aspectRatio: '16 / 9' }}
        />
        <div
          style={{
            padding: '10px 14px',
            borderTop: '3px solid #16161A',
            background: '#FFFFFF',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontSize: '12px', fontWeight: 900, color: '#16161A' }}>
            八维传播雷达
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', fontWeight: 900, color: '#FF6B2C' }}>
            {result.total.toFixed(1)} / 100
          </span>
        </div>

        <div style={{ background: '#E8F4F8', padding: '8px', display: 'flex', justifyContent: 'center' }}>
          <svg viewBox="0 0 320 304" style={{ width: '100%', maxWidth: '286px', height: 'auto' }}>
            {[0.25, 0.5, 0.75, 1].map((ring) => {
              const pts = SKILL_DIMENSIONS.map((_, idx) => {
                const p = getPoint(idx, ring);
                return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
              }).join(' ');
              return (
                <polygon
                  key={ring}
                  points={pts}
                  fill="none"
                  stroke="#16161A"
                  strokeOpacity={ring === 1 ? 0.35 : 0.14}
                  strokeDasharray={ring === 1 ? undefined : '3 3'}
                />
              );
            })}

            {SKILL_DIMENSIONS.map((dim, idx) => {
              const edge = getPoint(idx, 1);
              const lbl = getPoint(idx, 1.24);
              return (
                <g key={dim.key}>
                  <line x1={cx} y1={cy} x2={edge.x} y2={edge.y} stroke="#16161A" strokeOpacity="0.16" />
                  <text x={lbl.x} y={lbl.y} textAnchor="middle" dominantBaseline="middle" fontSize="10.5" fontWeight="800" fill="#16161A">
                    {dim.label}
                  </text>
                </g>
              );
            })}

            <polygon
              points={dataPolygon}
              fill="rgba(110, 193, 228, 0.48)"
              stroke="#16161A"
              strokeWidth="2.8"
              style={{ transition: 'all 0.25s ease' }}
            />

            {SKILL_DIMENSIONS.map((dim, idx) => {
              const p = getPoint(idx, scores[dim.key] / 100);
              return (
                <circle
                  key={dim.key}
                  cx={p.x}
                  cy={p.y}
                  r="5.2"
                  fill="#FF6B2C"
                  stroke="#16161A"
                  strokeWidth="2"
                  style={{ transition: 'all 0.25s ease' }}
                />
              );
            })}
          </svg>
        </div>
      </div>

      {/* Compact Top-3 Weakest Pill Bar */}
      <div
        style={{
          background: '#FFF4E6',
          border: '2.5px solid #16161A',
          borderRadius: '16px',
          padding: '12px 14px',
          boxShadow: '5px 5px 0px #FF6B2C',
        }}
      >
        <div style={{ fontSize: '12px', fontWeight: 900, color: '#16161A', marginBottom: '7px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Sparkles size={13} color="#FF6B2C" />
          <span>前三项短板预警</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {result.weakest.map((dim, idx) => (
            <span key={dim.key} className="mini-tag-chip" style={{ background: '#FFFFFF' }}>
              <strong style={{ color: '#FF6B2C', marginRight: '3px' }}>0{idx + 1}</strong>
              {dim.label} {scores[dim.key]}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  // LEFT COLUMN: Retro-Pop OS Desktop Window
  const leftMainColumn = (
    <div>
      <div style={{ marginBottom: '18px' }}>
        <div className="section-eyebrow" style={{ background: '#FF6B2C', color: '#FFFFFF' }}>
          <Cpu size={13} />
          <span>八维传播诊断</span>
        </div>
        <h2 className="section-title" style={{ fontSize: 'clamp(28px, 3vw, 38px)' }}>
          活动运营 AI Skill 诊断窗
        </h2>
      </div>

      <div className="pop-os-window">
        <div className="pop-os-titlebar">
          <div className="os-traffic-lights" aria-hidden="true">
            <span style={{ background: '#FF6B2C' }} />
            <span style={{ background: '#FF8C42' }} />
            <span style={{ background: '#6EC1E4' }} />
          </div>
        </div>

        <div className="pop-os-toolbar">
          <span style={{ fontSize: '11.5px', fontWeight: 900, color: '#16161A' }}>
            案例预设
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
            {SKILL_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.id)}
                className={`os-preset-chip ${activePresetId === preset.id ? 'active' : ''}`}
              >
                {preset.name}
              </button>
            ))}
          </div>
        </div>

        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="score-hero-box">
            <div>
              <div style={{ fontSize: '11px', color: '#6EC1E4', fontWeight: 800 }}>
                加权诊断总分
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '3px' }}>
                <span className="score-big-num">{result.total.toFixed(1)}</span>
                <span style={{ fontFamily: 'var(--font-mono)', opacity: 0.7 }}>/ 100</span>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '5px 13px',
                  borderRadius: '999px',
                  background: result.tone,
                  color: '#fff',
                  fontSize: '12px',
                  fontWeight: 800,
                  border: '2px solid #FFFFFF',
                }}
              >
                {result.total >= 70 ? <CheckCircle2 size={14} /> : <AlertTriangle size={14} />}
                {result.level}
              </span>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '7px', fontWeight: 900, fontSize: '13px', marginBottom: '10px' }}>
              <Sliders size={14} color="#FF6B2C" />
              <span>核心四维实时调参</span>
            </div>
            <div className="slider-list">{primaryDims.map(renderSlider)}</div>
          </div>

          <div>
            <button
              type="button"
              className="gift-unwrap-btn variant-sky"
              onClick={() => setModalOpen(true)}
            >
              <span className="gift-unwrap-icon">
                <ExternalLink size={14} />
              </span>
              <span className="gift-unwrap-text">弹出全量八维调参 · 建议与多渠道改写</span>
              <span className="gift-unwrap-badge">8 维 + 改写</span>
            </button>
          </div>
        </div>
      </div>

      {/* Q-Bounce Pop-Out Collector Modal */}
      <PopModalCard
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="企业活动运营 AI Skill · 完整诊断与渠道改写"
        tag="八维全量调参"
        accent="sky"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="drawer-prose-box">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
              <strong style={{ fontSize: '14px' }}>补充四维参数（与页面雷达实时同步）</strong>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, color: '#FF6B2C' }}>
                当前总分：{result.total.toFixed(1)} · {result.level}
              </span>
            </div>
            <div className="slider-list">{extraDims.map(renderSlider)}</div>
          </div>

          <div className="drawer-prose-box">
            <p style={{ margin: '0 0 8px', fontSize: '13.5px', fontWeight: 700 }}>{result.advice}</p>
            {result.weakest.map((dim, idx) => (
              <div key={dim.key} style={{ fontSize: '13px', color: 'var(--ink-muted)', marginTop: '5px' }}>
                <strong style={{ color: '#FF6B2C' }}>0{idx + 1}. {dim.label}（{scores[dim.key]}分）</strong>：{dim.tip}
              </div>
            ))}
          </div>

          <div>
            <div className="tab-bar" style={{ marginBottom: '10px' }}>
              {SKILL_CHANNELS.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  className={`tab-btn ${activeChannel.id === ch.id ? 'active' : ''}`}
                  onClick={() => setActiveChannelId(ch.id)}
                >
                  {ch.name.split(' · ')[0]}
                </button>
              ))}
            </div>

            <div
              style={{
                background: '#E8F4F8',
                border: '2.5px solid #16161A',
                borderRadius: '14px',
                padding: '15px',
              }}
            >
              <div style={{ fontSize: '12px', fontWeight: 800, color: '#FF6B2C', marginBottom: '4px' }}>
                {activeChannel.name} — {activeChannel.role}
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', fontWeight: 900, marginBottom: '6px' }}>
                “{activeChannel.headline}”
              </div>
              <p style={{ margin: '0 0 8px', fontSize: '13.5px', lineHeight: 1.68 }}>{activeChannel.copy}</p>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', fontWeight: 900, color: '#2A8AB8' }}>
                核心指标：{activeChannel.kpi}
              </div>
            </div>
          </div>
        </div>
      </PopModalCard>
    </div>
  );

  return (
    <SquishGiftPage
      id="skill-lab"
      index={5}
      surfaceColor="#FFF4E6"
    >
      <SplitRevealStage
        className="pop-os-stage-bg"
        artSide="right"
        ratio="60-40"
        entrance="popup3d"
        artContent={rightArtColumn}
        mainContent={leftMainColumn}
      />
    </SquishGiftPage>
  );
};
