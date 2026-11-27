import React, { useState } from 'react';
import {
  BookOpen,
  Check,
  ExternalLink,
  Flame,
  Gamepad2,
  Heart,
  Image as ImageIcon,
  Layers,
  Maximize2,
  Play,
  RotateCcw,
  Shield,
  Sparkles,
  Swords,
  X,
  Zap,
} from 'lucide-react';
import {
  GameCard,
  ROGUELITE_CARDS,
  ROGUELITE_DEVLOG,
  ROGUELITE_GALLERY,
  ROGUELITE_SPECS,
  ROGUELITE_SYSTEMS,
} from '../data/portfolioData';
import { PopModalCard } from './PopModalCard';
import { SplitRevealStage } from './SplitRevealStage';
import { SquishGiftPage } from './SquishGiftPage';

const INITIAL_HAND_IDS = ['face-forward', 'courage', 'boundary', 'breathe', 'prepare'];
const WEBGL_DEMO_URL =
  (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_WEBGL_DEMO_URL ||
  'webgl-demo/index.html';
const EXTERNAL_DEMO_LINK =
  (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_WEBGL_DOWNLOAD_URL || '';

/**
 * STAGE 04 (左画右文 · Deck Card-Fan Blast):
 * - Tab 1: Instant zero-load React mini card battle with real watercolor cutouts & full-bleed cards
 * - Tab 2: Smart Unity 6 WebGL launcher (auto-checks availability; falls back cleanly without 404 when offline-only)
 * - Tab 3: Curated UI & Artbook Gallery with full-screen zoom lightbox
 * - Tab 4: System Architecture Breakdown + 21-Iteration Data-Driven Devlog
 */
export const RogueliteExhibit: React.FC = () => {
  const [mode, setMode] = useState<'play' | 'webgl' | 'gallery' | 'docs'>('play');
  const [docsSub, setDocsSub] = useState<'systems' | 'devlog'>('devlog');
  const [webglStatus, setWebglStatus] = useState<'idle' | 'checking' | 'ready' | 'unavailable'>('idle');
  const [selectedGalleryId, setSelectedGalleryId] = useState(ROGUELITE_GALLERY[0].id);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; title: string } | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleLaunchWebgl = async () => {
    if (WEBGL_DEMO_URL.startsWith('http://') || WEBGL_DEMO_URL.startsWith('https://')) {
      setWebglStatus('ready');
      return;
    }
    setWebglStatus('checking');
    try {
      const resp = await fetch(WEBGL_DEMO_URL, { method: 'GET' });
      const text = resp.ok ? await resp.text() : '';
      if (resp.ok && /unity|webgl|未完的回忆/i.test(text) && !text.includes('id="root"')) {
        setWebglStatus('ready');
      } else {
        setWebglStatus('unavailable');
      }
    } catch {
      setWebglStatus('unavailable');
    }
  };

  const [turn, setTurn] = useState(1);
  const [energy, setEnergy] = useState(3);
  const [reservedEnergy, setReservedEnergy] = useState(0);
  const [playerHp, setPlayerHp] = useState(36);
  const maxHp = 40;
  const [playerWill, setPlayerWill] = useState(10);
  const maxWill = 12;

  const [enemyOppress, setEnemyOppress] = useState(22);
  const maxOppress = 22;
  const [enemyAtk, setEnemyAtk] = useState(5);
  const [enemyChaos, setEnemyChaos] = useState(4);

  const [usedIndices, setUsedIndices] = useState<number[]>([]);
  const [handIds, setHandIds] = useState<string[]>(INITIAL_HAND_IDS);
  const [battleLog, setBattleLog] = useState<string>(
    '点击下方手牌迎战「堆成山的作业」，清零压迫感！（未用精力可储备 +1 带入下回合）'
  );
  const [enemyShake, setEnemyShake] = useState(false);
  const [playerShake, setPlayerShake] = useState(false);
  const [inspectedCard, setInspectedCard] = useState<GameCard | null>(null);

  const isVictory = enemyOppress <= 0;
  const isDefeat = playerHp <= 0;

  const handCards = handIds
    .map((id) => ROGUELITE_CARDS.find((c) => c.id === id))
    .filter((c): c is GameCard => Boolean(c));

  const triggerEnemyShake = () => {
    setEnemyShake(false);
    setTimeout(() => setEnemyShake(true), 10);
    setTimeout(() => setEnemyShake(false), 380);
  };

  const triggerPlayerShake = () => {
    setPlayerShake(false);
    setTimeout(() => setPlayerShake(true), 10);
    setTimeout(() => setPlayerShake(false), 380);
  };

  const playCard = (card: GameCard, idx: number) => {
    if (isVictory || isDefeat || usedIndices.includes(idx) || energy < card.cost) return;

    setEnergy((e) => e - card.cost);
    setUsedIndices((prev) => [...prev, idx]);

    const effects: string[] = [];

    if (card.oppressDelta) {
      setEnemyOppress((prev) => Math.max(0, prev + card.oppressDelta!));
      triggerEnemyShake();
      effects.push(`压迫 ${card.oppressDelta}`);
    }
    if (card.enemyAtkDelta) {
      const nextAtk = Math.max(1, enemyAtk + card.enemyAtkDelta);
      setEnemyAtk(nextAtk);
      triggerEnemyShake();
      effects.push(`敌攻→${nextAtk}`);
    }
    if (card.chaosDelta) {
      setEnemyChaos((prev) => Math.max(0, prev + card.chaosDelta!));
      effects.push(`混乱 ${card.chaosDelta}`);
    }
    if (card.willDelta) {
      const rawWill = playerWill + card.willDelta;
      const overflow = Math.max(0, rawWill - maxWill);
      setPlayerWill(Math.min(maxWill, rawWill));
      effects.push(`意志 +${card.willDelta}`);
      if (overflow > 0) {
        const ember = Math.ceil(overflow * 0.3);
        setEnemyOppress((prev) => Math.max(0, prev - ember));
        effects.push(`余烬 -${ember}`);
      }
    }
    if (card.prepHeal) {
      setPlayerHp((hp) => Math.min(maxHp, hp + card.prepHeal!));
      effects.push(`生命 +${card.prepHeal}`);
    }

    setBattleLog(`打出【${card.name}】→ ${effects.join(' · ')}`);
  };

  const endTurn = () => {
    if (isVictory || isDefeat) return;
    const carry = Math.min(1, energy);
    const incoming = enemyAtk + Math.floor(enemyChaos / 2);
    const absorbed = Math.min(playerWill, Math.ceil(incoming * 0.45));
    const hpLoss = Math.max(1, incoming - absorbed);

    setPlayerWill((w) => Math.max(0, w - absorbed));
    setPlayerHp((hp) => Math.max(0, hp - hpLoss));
    triggerPlayerShake();

    setEnemyAtk((atk) => atk + 1);
    setTurn((t) => t + 1);
    setReservedEnergy(carry);
    setEnergy(3 + carry);
    setUsedIndices([]);
    setHandIds(
      turn % 2 === 1
        ? ['face-forward', 'courage', 'boundary', 'help', 'breathe']
        : INITIAL_HAND_IDS
    );

    setBattleLog(
      `敌方「压塌书包」造成 ${incoming} 压力（意志抵挡 ${absorbed} / HP -${hpLoss}）${
        carry > 0 ? ' · 已储备 +1 精力' : ''
      }`
    );
  };

  const resetBattle = () => {
    setTurn(1);
    setEnergy(3);
    setReservedEnergy(0);
    setPlayerHp(36);
    setPlayerWill(10);
    setEnemyOppress(22);
    setEnemyAtk(5);
    setEnemyChaos(4);
    setUsedIndices([]);
    setHandIds(INITIAL_HAND_IDS);
    setBattleLog('重新翻开这一页：点击手牌迎战「堆成山的作业」！');
  };

  const activeShot =
    ROGUELITE_GALLERY.find((g) => g.id === selectedGalleryId) || ROGUELITE_GALLERY[0];

  const leftArtColumn = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div>
        <div className="section-eyebrow" style={{ background: '#6EC1E4', color: '#16161A' }}>
          <Gamepad2 size={13} />
          <span>独立游戏成品 · 310/310</span>
        </div>
        <h2 className="section-title" style={{ fontSize: 'clamp(19px, 1.85vw, 26px)', whiteSpace: 'nowrap' }}>
          《未完的回忆》卡牌肉鸽demo
        </h2>
      </div>

      <div className="stage-imagery-frame" style={{ boxShadow: '8px 8px 0px #FF6B2C' }}>
        <img
          src="assets/game/keyart-cover.jpg"
          alt="未完的回忆水彩绘本主视觉"
          style={{ aspectRatio: '16 / 10', objectPosition: 'center center', cursor: 'zoom-in' }}
          onClick={() => setLightboxImage({ src: 'assets/game/keyart-cover.jpg', title: '水彩绘本主视觉 · 没有存档点的第一页' })}
        />
        <div className="stage-imagery-caption" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div
            className="tab-bar"
            role="tablist"
            style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'play'}
              className={`tab-btn ${mode === 'play' ? 'active' : ''}`}
              onClick={() => setMode('play')}
              style={{ justifyContent: 'center', padding: '7px 8px', fontSize: '12.5px' }}
            >
              <Gamepad2 size={13} /> 快速试玩
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'webgl'}
              className={`tab-btn ${mode === 'webgl' ? 'active' : ''}`}
              onClick={() => setMode('webgl')}
              style={{ justifyContent: 'center', padding: '7px 8px', fontSize: '12.5px' }}
            >
              <Play size={13} /> Unity 完整版
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'gallery'}
              className={`tab-btn ${mode === 'gallery' ? 'active' : ''}`}
              onClick={() => setMode('gallery')}
              style={{ justifyContent: 'center', padding: '7px 8px', fontSize: '12.5px' }}
            >
              <ImageIcon size={13} /> UI与美术 ({ROGUELITE_GALLERY.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'docs'}
              className={`tab-btn ${mode === 'docs' ? 'active' : ''}`}
              onClick={() => setMode('docs')}
              style={{ justifyContent: 'center', padding: '7px 8px', fontSize: '12.5px' }}
            >
              <BookOpen size={13} /> 迭代与拆解
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
            <span className="mini-tag-chip">Unity 6 · WebGL / Win64</span>
            <button
              type="button"
              className="gift-unwrap-btn variant-orange"
              style={{ padding: '6px 12px', fontSize: '12px' }}
              onClick={() => setModalOpen(true)}
            >
              <ExternalLink size={13} />
              <span>弹出设计规格</span>
            </button>
          </div>
        </div>
      </div>

      <PopModalCard
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="《未完的回忆》设计手记与工程规格"
        tag="310/310 测试通过"
        accent="orange"
      >
        <div className="drawer-prose-box">
          <p style={{ margin: '0 0 12px', fontSize: '13.5px', lineHeight: 1.7, fontWeight: 600 }}>
            围绕童年、少年、青年人生阶段构建的 Unity 6 策略肉鸽。采用纯 C# 规则层与 uGUI 解耦架构，完成 21 轮数据驱动迭代与全量水彩绘本资产导入，支持浏览器 WebGL 直玩与 Windows 绿色包双端运行。
          </p>
          <div style={{ display: 'grid', gap: '8px', fontSize: '13px' }}>
            {ROGUELITE_SPECS.map((spec) => (
              <div
                key={spec.label}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '10px',
                  borderBottom: '1px dashed rgba(22,22,26,0.16)',
                  paddingBottom: '6px',
                }}
              >
                <span style={{ fontWeight: 800, color: '#FF6B2C', whiteSpace: 'nowrap' }}>
                  {spec.label}
                </span>
                <span style={{ fontWeight: 700, textAlign: 'right' }}>{spec.value}</span>
              </div>
            ))}
          </div>
        </div>
      </PopModalCard>
    </div>
  );

  let rightMainColumn: React.ReactNode;

  if (mode === 'play') {
    rightMainColumn = (
      <div className="battle-shell">
        <div
          className="battle-stage"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(232, 244, 248, 0.84) 0%, rgba(110, 193, 228, 0.45) 45%, rgba(232, 244, 248, 0.96) 86%), url('assets/game/keyart-cover.jpg')",
          }}
        >
          <div className="battle-hud-top">
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <span className="glass-pill">
                <span>第 {turn} 回合</span>
                <span style={{ opacity: 0.35 }}>|</span>
                <span style={{ color: '#2A8AB8' }}>童年章 · 桌面快验</span>
              </span>
              <span className="glass-pill">
                <Zap size={14} color="#FF6B2C" />
                <span>
                  精力 {energy} / {3 + reservedEnergy}
                  {reservedEnergy > 0 ? ' (含储备+1)' : ''}
                </span>
              </span>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={endTurn}
                disabled={isVictory || isDefeat}
                style={{ padding: '7px 14px', fontSize: '12.5px' }}
              >
                <Check size={14} /> 确认出牌
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={resetBattle}
                style={{ padding: '7px 12px', fontSize: '12.5px' }}
                title="重置战斗"
              >
                <RotateCcw size={14} />
              </button>
            </div>
          </div>

          <div className="battle-arena">
            <div className={`combatant-card ${playerShake ? 'hit-shake' : ''}`}>
              <div className="combatant-head" style={{ alignItems: 'center', gap: '10px' }}>
                <img
                  src="assets/game/actor-childhood.png"
                  alt="童年红围巾主角"
                  style={{ width: '54px', height: '72px', objectFit: 'contain', flexShrink: 0 }}
                />
                <div>
                  <div style={{ fontSize: '11px', color: '#2A8AB8', fontWeight: 800 }}>我方</div>
                  <div className="combatant-name">红围巾主角</div>
                </div>
              </div>

              <div className="stat-bar-group">
                <div className="stat-row">
                  <div className="stat-row-label">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Heart size={12} color="#FF6B2C" /> 生命
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)' }}>
                      {playerHp}/{maxHp}
                    </span>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${(playerHp / maxHp) * 100}%`, background: '#2EA67A' }} />
                  </div>
                </div>

                <div className="stat-row">
                  <div className="stat-row-label">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Shield size={12} color="#2A8AB8" /> 意志
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)' }}>
                      {playerWill}/{maxWill}
                    </span>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${(playerWill / maxWill) * 100}%`, background: '#6EC1E4' }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="battle-log-center">
              <div style={{ fontSize: '11px', color: '#FF8C42', fontWeight: 800, marginBottom: '4px' }}>
                战局日志
              </div>
              <div>{battleLog}</div>
              {isVictory && (
                <div style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px solid rgba(255,255,255,0.16)', color: '#9FE6C3', fontWeight: 700 }}>
                  <Sparkles size={13} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
                  胜利！经验 +2（低损 +1）· 理智上限 +2
                </div>
              )}
              <button
                type="button"
                onClick={() => setMode('webgl')}
                style={{
                  marginTop: '10px',
                  border: '1.5px solid rgba(255,255,255,0.35)',
                  background: 'rgba(255, 107, 44, 0.25)',
                  color: '#FFFDF6',
                  borderRadius: '999px',
                  padding: '4px 12px',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                想玩完整 33 节点？切到 Unity WebGL ▸
              </button>
            </div>

            <div className={`combatant-card enemy-card ${enemyShake ? 'hit-shake' : ''}`}>
              <div className="combatant-head" style={{ alignItems: 'center', gap: '10px' }}>
                <div>
                  <div style={{ fontSize: '11px', color: '#FF6B2C', fontWeight: 800 }}>敌方 · 童年章</div>
                  <div className="combatant-name">堆成山的作业</div>
                </div>
                <img
                  src="assets/game/enemy-homework.png"
                  alt="堆成山的作业折纸狼"
                  style={{ width: '68px', height: '68px', objectFit: 'contain', flexShrink: 0 }}
                />
              </div>

              <div className="stat-bar-group">
                <div className="stat-row">
                  <div className="stat-row-label">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Flame size={12} color="#FF6B2C" /> 压迫
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)' }}>
                      {enemyOppress}/{maxOppress}
                    </span>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${(enemyOppress / maxOppress) * 100}%`, background: '#FF6B2C' }} />
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11.5px', fontWeight: 800, color: 'var(--ink-muted)' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Swords size={12} /> 攻 {enemyAtk} · 混乱 {enemyChaos}
                  </span>
                  <span className="intent-badge">压塌书包</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="hand-dock">
              {handCards.map((card, idx) => {
                const isUsed = usedIndices.includes(idx);
                const disabled = isUsed || energy < card.cost || isVictory || isDefeat;

                return (
                  <button
                    key={`${card.id}-${idx}`}
                    type="button"
                    className="play-card"
                    disabled={disabled}
                    onClick={() => playCard(card, idx)}
                    onMouseEnter={() => setInspectedCard(card)}
                  >
                    <div className="play-card-head">
                      <span className="play-card-name">{card.name}</span>
                      <span className="play-card-cost">{card.cost}</span>
                    </div>
                    <div className="play-card-img">
                      <img src={card.image} alt={card.name} />
                    </div>
                    <div className="play-card-effect">{card.effectSummary}</div>
                    <div className="play-card-flavor">{isUsed ? '已打出' : card.flavor}</div>
                  </button>
                );
              })}
            </div>

            {inspectedCard && (
              <div
                style={{
                  marginTop: '10px',
                  padding: '9px 12px',
                  borderRadius: '12px',
                  background: '#FFFFFF',
                  border: '2px solid #16161A',
                  fontSize: '12px',
                }}
              >
                <strong>【{inspectedCard.name}】</strong>：{inspectedCard.detail}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  } else if (mode === 'webgl') {
    rightMainColumn = (
      <div className="surface-card" style={{ padding: '18px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '10px',
            marginBottom: '12px',
          }}
        >
          <div>
            <div style={{ fontSize: '11px', fontWeight: 900, color: '#FF6B2C', letterSpacing: '0.08em' }}>
              UNITY 6 WEBGL PLAYABLE DEMO · 310/310 EDITMODE VERIFIED
            </div>
            <h3 style={{ margin: '2px 0 0', fontFamily: 'var(--font-serif)', fontSize: '18px', fontWeight: 900 }}>
              《未完的回忆》浏览器实机完整版（含 133 张新卡面与中文字体）
            </h3>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            {webglStatus === 'ready' && (
              <>
                <a
                  href={WEBGL_DEMO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost"
                  style={{ padding: '7px 13px', fontSize: '12px', textDecoration: 'none' }}
                >
                  <Maximize2 size={13} /> 新窗口全屏
                </a>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setWebglStatus('idle')}
                  style={{ padding: '7px 12px', fontSize: '12px' }}
                >
                  收起画布
                </button>
              </>
            )}
          </div>
        </div>

        <div
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '16 / 10',
            borderRadius: '16px',
            overflow: 'hidden',
            border: '2.5px solid #16161A',
            background: '#1E332D',
            boxShadow: '6px 6px 0px #16161A',
          }}
        >
          {webglStatus === 'ready' ? (
            <iframe
              src={WEBGL_DEMO_URL}
              title="未完的回忆 Unity 6 WebGL 实机试玩"
              style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
              allow="fullscreen"
            />
          ) : webglStatus === 'unavailable' ? (
            <div
              style={{
                width: '100%',
                height: '100%',
                background: 'linear-gradient(155deg, #FFFDF8 0%, #E8F4F8 100%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '24px',
                textAlign: 'center',
                gap: '12px',
              }}
            >
              <span className="mini-tag-chip" style={{ background: '#FF6B2C', color: '#FFFFFF' }}>
                LIGHTWEIGHT PORTFOLIO MODE · 197 MiB 完整客户端未随静站托管
              </span>
              <h4 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '20px', fontWeight: 900, color: '#16161A' }}>
                当前为纯静态作品集托管环境，完整包体支持本地/面试实时演示
              </h4>
              <p style={{ margin: 0, maxWidth: '520px', fontSize: '13px', color: 'var(--ink-muted)', lineHeight: 1.65 }}>
                为确保网页秒开与稳定托管，完整 197 MiB Unity WebGL / Windows 客户端未随静态站点部署。您可以直接在上方「快速试玩」体验回合制核心机制，或查看放大版美术设定与 21 轮数值迭代拆解。
              </p>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '4px' }}>
                <button type="button" className="btn btn-primary" onClick={() => setMode('play')} style={{ padding: '9px 18px', fontSize: '13px' }}>
                  <Gamepad2 size={14} /> 回到「快速试玩」
                </button>
                <button type="button" className="btn btn-sky" onClick={() => setMode('gallery')} style={{ padding: '9px 18px', fontSize: '13px' }}>
                  <ImageIcon size={14} /> 看怪物与卡牌设计 ({ROGUELITE_GALLERY.length})
                </button>
                {EXTERNAL_DEMO_LINK && (
                  <a
                    href={EXTERNAL_DEMO_LINK}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost"
                    style={{ padding: '9px 18px', fontSize: '13px', textDecoration: 'none' }}
                  >
                    <ExternalLink size={14} /> 获取完整试玩包
                  </a>
                )}
              </div>
            </div>
          ) : (
            <div style={{ position: 'relative', width: '100%', height: '100%' }}>
              <img
                src="assets/game/screen-webgl-live.jpg"
                alt="Unity WebGL 实机画面预览"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: 'brightness(0.76)' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '14px',
                  padding: '20px',
                  textAlign: 'center',
                  background: 'radial-gradient(circle, rgba(22,36,32,0.35), rgba(22,36,32,0.72))',
                }}
              >
                <button
                  type="button"
                  onClick={handleLaunchWebgl}
                  disabled={webglStatus === 'checking'}
                  className="btn btn-primary"
                  style={{
                    padding: '14px 30px',
                    fontSize: '15px',
                    fontWeight: 800,
                    boxShadow: '5px 5px 0px #16161A',
                  }}
                >
                  <Play size={16} /> {webglStatus === 'checking' ? '正在检测完整 Demo 环境…' : '点击加载 Unity 6 WebGL 完整试玩'}
                </button>
                <p style={{ margin: 0, maxWidth: '520px', fontSize: '12.5px', color: '#F8F4EA', lineHeight: 1.65 }}>
                  包含首次启程教学、11 节点分支路线、100 理智配牌与绘本馆 8 结局 CG（本地/全栈节点自动内嵌加载；轻量静态站点自动切换为本地演示指引）。
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  } else if (mode === 'gallery') {
    rightMainColumn = (
      <div className="surface-card">
        <div className="gallery-stage">
          <div className="gallery-main-frame">
            <img
              src={activeShot.image}
              alt={activeShot.title}
              style={{ cursor: 'zoom-in' }}
              onClick={() => setLightboxImage({ src: activeShot.image, title: activeShot.title })}
            />
            <div className="gallery-caption-bar">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '11px', color: '#FF6B2C', fontWeight: 900 }}>{activeShot.tag}</span>
                <button
                  type="button"
                  onClick={() => setLightboxImage({ src: activeShot.image, title: activeShot.title })}
                  style={{
                    border: '1.5px solid #16161A',
                    background: '#FFFDF8',
                    borderRadius: '999px',
                    padding: '2px 10px',
                    fontSize: '11px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <Maximize2 size={11} /> 放大原图
                </button>
              </div>
              <h3 style={{ margin: '3px 0 4px', fontFamily: 'var(--font-serif)', fontSize: '18px', fontWeight: 900 }}>
                {activeShot.title}
              </h3>
              <p style={{ margin: 0, fontSize: '13px', color: 'var(--ink-muted)' }}>{activeShot.caption}</p>
            </div>
          </div>

          <div className="gallery-thumbs" style={{ maxHeight: '470px', overflowY: 'auto', paddingRight: '4px' }}>
            {ROGUELITE_GALLERY.map((shot) => (
              <button
                key={shot.id}
                type="button"
                className={`gallery-thumb-btn ${shot.id === activeShot.id ? 'active' : ''}`}
                onClick={() => setSelectedGalleryId(shot.id)}
              >
                <img src={shot.image} alt={shot.title} />
                <div>
                  <div style={{ fontWeight: 800, fontSize: '12.5px' }}>{shot.title}</div>
                  <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--ink-faint)' }}>
                    {shot.tag}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  } else {
    rightMainColumn = (
      <div className="surface-card" style={{ padding: '20px 22px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '10px',
            marginBottom: '16px',
            paddingBottom: '12px',
            borderBottom: '2px dashed rgba(22,22,26,0.16)',
          }}
        >
          <div>
            <div style={{ fontSize: '11px', fontWeight: 900, color: '#2A8AB8', letterSpacing: '0.08em' }}>
              DESIGN CASE STUDY · 21 ITERATIONS · G001–G120
            </div>
            <h3 style={{ margin: '2px 0 0', fontFamily: 'var(--font-serif)', fontSize: '19px', fontWeight: 900 }}>
              {docsSub === 'devlog' ? '真实数据驱动迭代日志（v0.1 → v0.21）' : '四层解耦架构与差异化系统拆解'}
            </h3>
          </div>
          <div className="tab-bar" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={docsSub === 'devlog'}
              className={`tab-btn ${docsSub === 'devlog' ? 'active' : ''}`}
              onClick={() => setDocsSub('devlog')}
              style={{ fontSize: '12px', padding: '6px 12px' }}
            >
              <BookOpen size={13} /> 迭代日志 (4案例)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={docsSub === 'systems'}
              className={`tab-btn ${docsSub === 'systems' ? 'active' : ''}`}
              onClick={() => setDocsSub('systems')}
              style={{ fontSize: '12px', padding: '6px 12px' }}
            >
              <Layers size={13} /> 系统拆解
            </button>
          </div>
        </div>

        {docsSub === 'devlog' ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '14px' }}>
            {ROGUELITE_DEVLOG.map((item) => (
              <div
                key={item.title}
                style={{
                  background: '#FFFDF8',
                  border: '2px solid #16161A',
                  borderRadius: '14px',
                  padding: '14px 16px',
                  boxShadow: '4px 4px 0px rgba(22,22,26,0.14)',
                }}
              >
                <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', fontWeight: 900, color: '#FF6B2C' }}>
                  {item.version}
                </div>
                <h4 style={{ margin: '4px 0 8px', fontFamily: 'var(--font-serif)', fontSize: '15.5px', fontWeight: 900 }}>
                  {item.title}
                </h4>
                <div style={{ fontSize: '12.5px', lineHeight: 1.65, color: 'var(--ink-muted)', display: 'grid', gap: '5px' }}>
                  <div><strong style={{ color: '#16161A' }}>暴露问题：</strong>{item.problem}</div>
                  <div><strong style={{ color: '#16161A' }}>机制改动：</strong>{item.change}</div>
                  <div style={{ color: '#1F6D52', fontWeight: 700 }}><strong>数据结果：</strong>{item.result}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '14px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
              {ROGUELITE_SYSTEMS.map((sys) => (
                <div
                  key={sys.title}
                  style={{
                    background: '#FFFDF8',
                    border: '2px solid #16161A',
                    borderRadius: '14px',
                    padding: '14px 16px',
                  }}
                >
                  <span style={{ fontSize: '10.5px', fontWeight: 900, color: '#2A8AB8', letterSpacing: '0.06em' }}>
                    {sys.tag}
                  </span>
                  <h4 style={{ margin: '4px 0 6px', fontFamily: 'var(--font-serif)', fontSize: '15.5px', fontWeight: 900 }}>
                    {sys.title}
                  </h4>
                  <p style={{ margin: 0, fontSize: '12.5px', lineHeight: 1.65, color: 'var(--ink-muted)' }}>{sys.desc}</p>
                </div>
              ))}
            </div>
            <div
              style={{
                background: '#1E332D',
                color: '#F6F0E4',
                borderRadius: '14px',
                padding: '14px 18px',
                border: '2px solid #16161A',
                fontSize: '12.5px',
                lineHeight: 1.7,
              }}
            >
              <strong style={{ color: '#F0C05A' }}>四层 Clean Architecture：</strong>
              uGUI 表现层 → 纯 C# 规则引擎层（<code>CombatEngine / TurnPlanEngine / StoryRouteGraph / RunEngine</code>，严禁 <code>UnityEngine.UI</code>，支撑 310 项 EditMode 单测与千局策略仿真）→ ScriptableObject 只读数据层（133 卡复用 34 种参数枚举，新增 20 卡 0 新增代码）→ JSON 原子存档与可重放随机源。
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      <SquishGiftPage id="roguelite" index={3} surfaceColor="#E8F4F8">
        <SplitRevealStage
          className="tabletop-stage-bg"
          artSide="left"
          ratio="36-64"
          entrance="cardfan"
          artContent={leftArtColumn}
          mainContent={rightMainColumn}
        />
      </SquishGiftPage>

      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 999,
            background: 'rgba(20, 30, 28, 0.90)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            cursor: 'zoom-out',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#FFFDF6', fontSize: '14px', fontWeight: 700 }}>
            <span>{lightboxImage.title}</span>
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              style={{
                border: '1.5px solid rgba(255,255,255,0.5)',
                background: 'rgba(255,255,255,0.12)',
                color: '#FFFDF6',
                borderRadius: '999px',
                padding: '4px 10px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <X size={14} /> 关闭
            </button>
          </div>
          <img
            src={lightboxImage.src}
            alt={lightboxImage.title}
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '94vw',
              maxHeight: '86vh',
              borderRadius: '14px',
              boxShadow: '0 24px 70px rgba(0,0,0,0.6)',
              border: '2px solid rgba(255,253,246,0.45)',
              cursor: 'default',
            }}
          />
        </div>
      )}
    </>
  );
};
