import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { X } from 'lucide-react';

interface PopModalCardProps {
  open: boolean;
  onClose: () => void;
  title: string;
  tag?: string;
  accent?: 'orange' | 'sky' | 'dark';
  maxWidth?: number;
  children: React.ReactNode;
}

/**
 * Q-Bounce Pop-Art Collector Overlay Modal:
 * - Rendered via React Portal so inner scrolling and squished page layers never clip it
 * - Pops open from center with spring overshoot (`back.out(1.65)`) without pushing vertical page height
 */
export const PopModalCard: React.FC<PopModalCardProps> = ({
  open,
  onClose,
  title,
  tag,
  accent = 'orange',
  maxWidth = 780,
  children,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (backdropRef.current) {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.24, ease: 'power2.out' }
      );
    }
    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { scale: 0.68, y: 36, rotate: -2, opacity: 0 },
        {
          scale: 1,
          y: 0,
          rotate: 0,
          opacity: 1,
          duration: 0.46,
          ease: 'back.out(1.65)',
          clearProps: 'transform',
        }
      );
    }

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const headerBg =
    accent === 'sky' ? '#6EC1E4' : accent === 'dark' ? '#16161A' : '#FF6B2C';
  const headerFg = accent === 'sky' ? '#16161A' : '#FFFFFF';

  return createPortal(
    <div
      ref={backdropRef}
      className="pop-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        ref={cardRef}
        className="pop-modal-card"
        style={{ maxWidth: `${maxWidth}px` }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="pop-modal-header"
          style={{ background: headerBg, color: headerFg }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            {tag && <span className="pop-modal-tag">{tag}</span>}
            <h3 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '20px', fontWeight: 900 }}>
              {title}
            </h3>
          </div>
          <button
            type="button"
            className="pop-modal-close"
            onClick={onClose}
            aria-label="关闭弹窗"
          >
            <X size={18} />
          </button>
        </div>

        <div className="pop-modal-body">{children}</div>
      </div>
    </div>,
    document.body
  );
};
