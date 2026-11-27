import React, { useEffect, useState } from 'react';
import {
  Briefcase,
  Cpu,
  FileText,
  Gamepad2,
  Mail,
  Newspaper,
  Orbit,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { PlanetIcon } from './PlanetIcon';

interface NavbarProps {
  onOpenResume: () => void;
  onCopyContact: (label: string, value: string) => void;
}

const NAV_ITEMS = [
  { href: '#about-comic', label: '关于', icon: Orbit },
  { href: '#dossier', label: '实习', icon: Briefcase },
  { href: '#roguelite', label: '游戏Demo', icon: Gamepad2 },
  { href: '#arknights-lab', label: '方舟分析', icon: Newspaper },
  { href: '#skill-lab', label: 'Skill', icon: Cpu },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, onCopyContact }) => {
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

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="navbar-wrap">
      <div className="container navbar">
        <a
          href="#top"
          className="brand-mark"
          onClick={(e) => handleNavClick(e, '#top')}
        >
          <span className="brand-seal" aria-hidden="true">
            <PlanetIcon size={24} />
          </span>
          <span className="brand-text">
            <span className="brand-name">{PROFILE.name}</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="主导航">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                className="nav-link"
                onClick={(e) => handleNavClick(e, item.href)}
              >
                <Icon size={14} />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => onCopyContact('邮箱', PROFILE.email)}
            title="复制邮箱"
          >
            <Mail size={15} />
            <span>联系</span>
          </button>
          <button type="button" className="btn btn-orange" onClick={onOpenResume}>
            <FileText size={15} />
            <span>简历</span>
          </button>
        </div>
      </div>
      <div className="scroll-thread" style={{ width: `${progress}%` }} />
    </header>
  );
};
