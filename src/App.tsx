import React, { useState } from 'react';
import { GazingBallCursor } from './components/GazingBallCursor';
import { ScrollVineProgress } from './components/ScrollVineProgress';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ComicAboutSection } from './components/ComicAboutSection';
import { ResumeDossier } from './components/ResumeDossier';
import { SkillExhibit } from './components/SkillExhibit';
import { RogueliteExhibit } from './components/RogueliteExhibit';
import { ArknightsExhibit } from './components/ArknightsExhibit';
import { GamerVault } from './components/GamerVault';
import { PopFooter } from './components/PopFooter';
import { PrintResumeModal } from './components/PrintResumeModal';

export const App: React.FC = () => {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const handleCopyContact = (label: string, value: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setToastMsg(`已复制${label}：${value}`);
    window.setTimeout(() => setToastMsg(null), 2600);
  };

  return (
    <>
      <GazingBallCursor />
      <ScrollVineProgress />

      <Navbar
        onOpenResume={() => setResumeOpen(true)}
        onCopyContact={handleCopyContact}
      />

      {/* Every section is a direct sibling SquishGiftPage so each page turn gently unveils and squishes the previous one */}
      <main className="squish-stack-main">
        <HeroSection
          onOpenResume={() => setResumeOpen(true)}
          onCopyContact={handleCopyContact}
        />

        {/* 01 · Pop Ringed Planet Slingshot & Editorial Manifesto */}
        <ComicAboutSection />

        {/* 02 · miHoYo Internship — Pure Scroll-Triggered Radial Explosion Pop-Out */}
        <ResumeDossier />

        {/* 03 · Unfinished Memories — Card-Deck Fan Deal */}
        <RogueliteExhibit />

        {/* 04 · Arknights Empirical Study — Broadsheet Roll-In */}
        <ArknightsExhibit />

        {/* 05 · Enterprise AI Skill — 3D Pop-Up Lid Unfold */}
        <SkillExhibit />

        {/* 06 · Representative Player Telemetry — Soft Cascade Drop */}
        <GamerVault />

        {/* 07 · Split Curtain Contact & Attitude Orb Footer */}
        <PopFooter
          onOpenResume={() => setResumeOpen(true)}
          onCopyContact={handleCopyContact}
        />
      </main>

      <PrintResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {toastMsg && (
        <div className="toast" role="status">
          {toastMsg}
        </div>
      )}
    </>
  );
};

export default App;
