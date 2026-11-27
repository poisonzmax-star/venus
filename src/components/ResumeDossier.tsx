import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  Cpu,
  ExternalLink,
  FolderOpen,
  GraduationCap,
  Paperclip,
  Sparkles,
} from 'lucide-react';
import {
  MIHOYO_PILLARS,
  PRACTICES,
  PROFILE,
  SKILL_GROUPS,
} from '../data/portfolioData';
import { PopModalCard } from './PopModalCard';
import { SplitRevealStage } from './SplitRevealStage';
import { SquishGiftPage } from './SquishGiftPage';

const FOLDER_TAB_LABELS: Record<string, string> = {
  'ai-tools': 'AI Agent',
  'creator-strategy': '策略 Brief',
  'user-tiering': 'New Face',
  'beta-feedback': 'Beta 反哺',
};

/**
 * STAGE 01 (左画右文 · Pure Scroll-Triggered Radial Explosion Pop-Out):
 * - Automatically explodes radially outward when scrolled into view
 * - Full details & education/practice/tool stack pop out via <PopModalCard> without shifting scroll height
 */
export const ResumeDossier: React.FC = () => {
  const [activePillarId, setActivePillarId] = useState(MIHOYO_PILLARS[0].id);
  const [subDrawer, setSubDrawer] = useState<'edu' | 'practice' | 'skills'>('edu');
  const [modalOpen, setModalOpen] = useState(false);

  const activePillar =
    MIHOYO_PILLARS.find((p) => p.id === activePillarId) || MIHOYO_PILLARS[0];

  const primaryBullet = activePillar.bullets[0];
  const restBullets = activePillar.bullets.slice(1);

  const artColumn = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div>
        <div className="section-eyebrow" style={{ background: '#16161A', color: '#FFFFFF' }}>
          <Briefcase size={13} color="#FF8C42" />
          <span>2026.07 – 2026.11</span>
        </div>
        <h2 className="section-title" style={{ fontSize: 'clamp(22px, 2.4vw, 33px)' }}>
          米哈游 · 创作者策略运营
        </h2>
      </div>

      <div className="stage-imagery-frame" style={{ boxShadow: '9px 9px 0px #FF6B2C' }}>
        <img
          src="assets/pop/cover-mihoyo.jpg"
          alt="黄铜指南针与未画完的地图波普插画"
          style={{ aspectRatio: '4 / 4.1' }}
        />
        <div className="stage-imagery-caption">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span className="mini-tag-chip" style={{ background: '#FF6B2C', color: '#FFFFFF' }}>
              <Cpu size={12} /> 用户增长 · AI 提效
            </span>
            <span className="mini-tag-chip">创作者策略运营</span>
          </div>
        </div>
      </div>
    </div>
  );

  const mainColumn = (
    <div>
      {/* Protruding Top Folder Tabs */}
      <div className="folder-tabs-row" role="tablist" aria-label="米哈游实习核心板块书签">
        {MIHOYO_PILLARS.map((pillar, idx) => {
          const isActive = pillar.id === activePillar.id;
          const tabColors = ['#FF6B2C', '#6EC1E4', '#FF8C42', '#D9E2EC'];
          return (
            <button
              key={pillar.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`folder-tab-btn ${isActive ? 'active' : ''}`}
              style={{
                background: isActive ? '#FFFFFF' : tabColors[idx % tabColors.length],
                color: isActive ? '#16161A' : idx === 0 ? '#FFFFFF' : '#16161A',
              }}
              onClick={() => setActivePillarId(pillar.id)}
            >
              <span className="folder-tab-num">0{idx + 1}</span>
              <span>{FOLDER_TAB_LABELS[pillar.id] || pillar.title}</span>
            </button>
          );
        })}
      </div>

      {/* Main Classified Folder Body */}
      <div className="classified-folder-body">
        <div className="folder-meta-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span className="folder-badge-stamp">
              <Briefcase size={13} />
              <span>核心实习档案</span>
            </span>
          </div>
          <div className="confidential-stamp" aria-hidden="true">
            一线实战
          </div>
        </div>

        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', background: '#FFFDF9' }}>
          <div className="folder-main-sheet" key={activePillar.id}>
            <div className="paperclip-badge" aria-hidden="true">
              <Paperclip size={17} />
            </div>

            <div className="icon-meta-chip" style={{ marginBottom: '10px', background: '#16161A', color: '#FF8C42' }}>
              <Sparkles size={12} /> {activePillar.tag}
            </div>

            <h3 style={{ margin: '0 0 10px', fontFamily: 'var(--font-serif)', fontSize: '23px', fontWeight: 900 }}>
              {activePillar.title}
            </h3>

            <p
              style={{
                margin: '0 0 14px',
                fontSize: '14.5px',
                fontWeight: 700,
                color: '#2A8AB8',
                paddingLeft: '12px',
                borderLeft: '4px solid #FF6B2C',
              }}
            >
              {activePillar.summary}
            </p>

            {primaryBullet && (
              <div
                style={{
                  padding: '10px 13px',
                  borderRadius: '12px',
                  background: '#F5FBFE',
                  border: '2px solid #16161A',
                  fontSize: '13.5px',
                  fontWeight: 600,
                  marginBottom: '14px',
                }}
              >
                <span style={{ color: '#FF6B2C', fontWeight: 900, marginRight: '6px' }}>✦</span>
                {primaryBullet}
              </div>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
              {['视频打标 Agent', '数据看板', '词条工坊', '策略 Brief', 'New Face 分层', 'Beta 反哺'].map(
                (chip) => (
                  <span key={chip} className="work-metric-pill">
                    {chip}
                  </span>
                )
              )}
            </div>
          </div>

          <div>
            <button
              type="button"
              className="gift-unwrap-btn variant-orange"
              onClick={() => setModalOpen(true)}
            >
              <span className="gift-unwrap-icon">
                <ExternalLink size={14} />
              </span>
              <span className="gift-unwrap-text">弹出业务明细与随卷附件</span>
              <span className="gift-unwrap-badge">+{restBullets.length} 条 · 3 附件</span>
            </button>
          </div>
        </div>
      </div>

      {/* Q-Bounce Pop-Out Collector Modal */}
      <PopModalCard
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={`米哈游实战 · ${activePillar.title}`}
        tag="业务明细 & 随卷附件"
        accent="orange"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="drawer-prose-box">
            <div style={{ fontSize: '12px', fontWeight: 900, color: '#FF6B2C', marginBottom: '8px' }}>
              全部执行细节
            </div>
            <ul
              style={{
                margin: 0,
                paddingLeft: '18px',
                display: 'grid',
                gap: '8px',
                fontSize: '13.5px',
                lineHeight: 1.68,
              }}
            >
              {activePillar.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>

          <div className="folder-side-pocket">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '12px', fontWeight: 900 }}>
                <FolderOpen size={14} color="#FF6B2C" />
                <span>随卷附件</span>
              </div>

              <div className="pocket-switch-row" style={{ marginBottom: 0 }}>
                <button
                  type="button"
                  className={`pocket-pill ${subDrawer === 'edu' ? 'active' : ''}`}
                  onClick={() => setSubDrawer('edu')}
                >
                  <GraduationCap size={13} /> 教育
                </button>
                <button
                  type="button"
                  className={`pocket-pill ${subDrawer === 'practice' ? 'active' : ''}`}
                  onClick={() => setSubDrawer('practice')}
                >
                  <BookOpen size={13} /> 调研写作
                </button>
                <button
                  type="button"
                  className={`pocket-pill ${subDrawer === 'skills' ? 'active' : ''}`}
                  onClick={() => setSubDrawer('skills')}
                >
                  <Cpu size={13} /> 工具栈
                </button>
              </div>
            </div>

            <div className="pocket-card" key={subDrawer}>
              {subDrawer === 'edu' && (
                <div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', fontWeight: 900, marginBottom: '4px' }}>
                    {PROFILE.university} · {PROFILE.major}
                  </div>
                  <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#FF6B2C', marginBottom: '10px' }}>
                    {PROFILE.graduation} · {PROFILE.age} 岁 · 核心课程：
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {PROFILE.courses.map((course) => (
                      <span key={course} className="mini-tag-chip">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {subDrawer === 'practice' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
                  {PRACTICES.map((item) => (
                    <div
                      key={item.org}
                      style={{
                        padding: '10px 12px',
                        borderRadius: '12px',
                        background: '#FFFFFF',
                        border: '2px solid #16161A',
                      }}
                    >
                      <strong style={{ fontSize: '13.5px' }}>{item.org}</strong>
                      <div style={{ fontSize: '11px', fontWeight: 800, color: '#FF6B2C', margin: '2px 0 4px' }}>
                        {item.role} · {item.period}
                      </div>
                      <p style={{ margin: 0, fontSize: '12px', color: 'var(--ink-muted)' }}>{item.desc}</p>
                    </div>
                  ))}
                </div>
              )}

              {subDrawer === 'skills' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '9px' }}>
                  {SKILL_GROUPS.map((group) => (
                    <div
                      key={group.title}
                      style={{
                        padding: '9px 11px',
                        borderRadius: '12px',
                        background: '#FFFFFF',
                        border: '1.5px solid #16161A',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 900, fontSize: '12.5px', marginBottom: '4px' }}>
                        <Award size={13} color="#FF6B2C" />
                        <span>{group.title}</span>
                      </div>
                      <div style={{ fontSize: '11.5px', color: 'var(--ink-muted)', fontWeight: 600 }}>
                        {group.items.join(' · ')}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </PopModalCard>
    </div>
  );

  return (
    <SquishGiftPage
      id="dossier"
      index={2}
      surfaceColor="#E8F4F8"
    >
      <SplitRevealStage
        className="dossier-stage-bg"
        artSide="left"
        ratio="40-60"
        entrance="explode"
        artContent={artColumn}
        mainContent={mainColumn}
      />
    </SquishGiftPage>
  );
};
