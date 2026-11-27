import React, { useEffect, useState } from 'react';

const VINE_STOPS = [
  { id: 'top', label: '首屏', pct: 4, symbol: '✦' },
  { id: 'about-comic', label: '星球档案', pct: 18, symbol: '✿' },
  { id: 'dossier', label: '实习档案', pct: 33, symbol: '✦' },
  { id: 'roguelite', label: '游戏Demo', pct: 49, symbol: '✿' },
  { id: 'arknights-lab', label: '方舟分析', pct: 64, symbol: '✦' },
  { id: 'skill-lab', label: 'AI Skill', pct: 78, symbol: '✿' },
  { id: 'gamer-vault', label: '玩家库', pct: 89, symbol: '✦' },
  { id: 'contact-footer', label: '联系', pct: 97, symbol: '◉' },
];

export const ScrollVineProgress: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (top / max) * 100)) : 0;
      setProgress(pct);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const totalLen = 840;
  const dashOffset = totalLen - (totalLen * progress) / 100;

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <aside className="scroll-vine-rail" aria-label="页面滚动藤蔓进度">
      <svg viewBox="0 0 44 800" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M22 10 C 34 80, 10 150, 22 220 C 34 290, 10 360, 22 430 C 34 500, 10 570, 22 640 C 34 710, 14 755, 22 790"
          fill="none"
          stroke="#16161A"
          strokeOpacity="0.18"
          strokeWidth="3"
          strokeDasharray="5 6"
        />
        <path
          d="M22 10 C 34 80, 10 150, 22 220 C 34 290, 10 360, 22 430 C 34 500, 10 570, 22 640 C 34 710, 14 755, 22 790"
          fill="none"
          stroke="#16161A"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeDasharray={totalLen}
          strokeDashoffset={dashOffset}
        />
        <path
          d="M22 10 C 34 80, 10 150, 22 220 C 34 290, 10 360, 22 430 C 34 500, 10 570, 22 640 C 34 710, 14 755, 22 790"
          fill="none"
          stroke="#FF6B2C"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={totalLen}
          strokeDashoffset={dashOffset}
        />
      </svg>

      {VINE_STOPS.map((stop) => {
        const bloomed = progress + 5 >= stop.pct;
        return (
          <button
            key={stop.id}
            type="button"
            className={`vine-node-btn ${bloomed ? 'bloomed' : ''}`}
            style={{ top: `${stop.pct}%` }}
            onClick={() => jumpTo(stop.id)}
            aria-label={`跳转到 ${stop.label}`}
          >
            <span style={{ fontSize: '12px', lineHeight: 1 }}>{stop.symbol}</span>
            <span className="vine-node-tooltip">{stop.label}</span>
          </button>
        );
      })}
    </aside>
  );
};
