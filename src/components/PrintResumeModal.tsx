import React from 'react';
import { Printer, X } from 'lucide-react';
import {
  MIHOYO_PILLARS,
  PRACTICES,
  PROFILE,
  SKILL_GROUPS,
} from '../data/portfolioData';

interface PrintResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const PrintResumeModal: React.FC<PrintResumeModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="个人简历速览">
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div
          className="no-print"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: '16px',
            marginBottom: '20px',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--ink-faint)' }}>
            RECRUITER QUICK-VIEW · 简历速览与打印模式
          </span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button type="button" className="btn btn-primary" onClick={() => window.print()}>
              <Printer size={14} />
              <span>打印 / 存为 PDF</span>
            </button>
            <button type="button" className="btn btn-ghost" onClick={onClose} aria-label="关闭">
              <X size={16} />
            </button>
          </div>
        </div>

        <div style={{ borderBottom: '2px solid var(--ink)', paddingBottom: '14px', marginBottom: '18px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '10px' }}>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '30px' }}>
              {PROFILE.name}{' '}
              <span style={{ fontSize: '15px', fontWeight: 500, color: 'var(--ink-muted)' }}>
                {PROFILE.englishName}
              </span>
            </h2>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--ink-muted)' }}>
              {PROFILE.location} · {PROFILE.phone} · {PROFILE.email}
            </div>
          </div>
          <div style={{ marginTop: '6px', fontSize: '13.5px', color: 'var(--cerulean)', fontWeight: 600 }}>
            意向方向：AI Agent 落地产品化 / 游戏创作者生态与策略运营 / 游戏系统与内容策划
          </div>
        </div>

        <section style={{ marginBottom: '18px' }}>
          <h3 style={{ margin: '0 0 8px', fontSize: '15px', color: 'var(--vermilion)', borderBottom: '1px solid var(--border)', paddingBottom: '4px' }}>
            教育背景
          </h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '14px' }}>
            <span>{PROFILE.university} · {PROFILE.major}</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 500 }}>{PROFILE.graduation}</span>
          </div>
          <p style={{ margin: '4px 0 0', fontSize: '13px', color: 'var(--ink-muted)' }}>
            核心课程：{PROFILE.courses.join('、')}
          </p>
        </section>

        <section style={{ marginBottom: '18px' }}>
          <h3 style={{ margin: '0 0 8px', fontSize: '15px', color: 'var(--vermilion)', borderBottom: '1px solid var(--border)', paddingBottom: '4px' }}>
            实习经历
          </h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '14px', marginBottom: '6px' }}>
            <span>米哈游 · 用户增长 - 创作者策略运营实习（AI Agent）</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 500 }}>2026.07 – 2026.11</span>
          </div>
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: 'var(--ink)', display: 'grid', gap: '5px' }}>
            {MIHOYO_PILLARS.map((p) => (
              <li key={p.id}>
                <strong>{p.title}：</strong>
                {p.bullets.join(' ')}
              </li>
            ))}
          </ul>
        </section>

        <section style={{ marginBottom: '18px' }}>
          <h3 style={{ margin: '0 0 8px', fontSize: '15px', color: 'var(--vermilion)', borderBottom: '1px solid var(--border)', paddingBottom: '4px' }}>
            核心项目经历
          </h3>
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', display: 'grid', gap: '7px' }}>
            <li>
              <strong>《未完的回忆》2D 人生主题卡牌构筑 Roguelite（Unity 6 / C# / WebGL / Codex，2026.11）：</strong>
              围绕童年/少年/青年三阶段设计双资源（生命继承+意志失能）、100 理智配牌与整组排牌结算机制，构建 10 流派 133 张参数化卡牌、60 件分级藏品与 47 种敌人；完成 21 轮数据驱动迭代（1200+800 局仿真修复余烬溢出与首章商店搬空率至 0/50）、310/310 EditMode 自动化测试及 WebGL / Windows 双端可玩 Demo 交付。
            </li>
            <li>
              <strong>企业活动运营辅助 Skill（个人项目，2026.06）：</strong>
              面向小红书、公众号、微博与私域渠道，独立构建 8 维百分制评价体系与 Python 加权评分工具（<code>score_campaign.py</code>），配套 KPI 框架、A/B 测试指南与 CSV 复盘模板。
            </li>
            <li>
              <strong>《明日方舟》周年活动周期与二创流量关联分析（Python / pandas / Matplotlib，2026.05）：</strong>
              清洗 23,793 条原始记录至 308 条核心玩家二创样本，OLS（HC3）回归识别直播后预热期播放量呈 +180.3% 显著正向关联（p&lt;0.001），形成 11 张图表、可复现 Notebook 与运营窗口建议。
            </li>
          </ul>
        </section>

        <section style={{ marginBottom: '18px' }}>
          <h3 style={{ margin: '0 0 8px', fontSize: '15px', color: 'var(--vermilion)', borderBottom: '1px solid var(--border)', paddingBottom: '4px' }}>
            实践与技能
          </h3>
          <ul style={{ margin: '0 0 10px', paddingLeft: '18px', fontSize: '13px', display: 'grid', gap: '5px' }}>
            {PRACTICES.map((pr) => (
              <li key={pr.org}>
                <strong>{pr.org}（{pr.role}，{pr.period}）：</strong>
                {pr.desc}
              </li>
            ))}
          </ul>
          <div style={{ fontSize: '12.5px', color: 'var(--ink-muted)', lineHeight: 1.7 }}>
            {SKILL_GROUPS.map((g) => (
              <div key={g.title}>
                <strong style={{ color: 'var(--ink)' }}>{g.title}：</strong>
                {g.items.join(' / ')}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
