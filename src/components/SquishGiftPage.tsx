import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SquishGiftPageProps {
  id: string;
  index: number;
  surfaceColor?: string;
  className?: string;
  isFirst?: boolean;
  children: React.ReactNode;
}

/**
 * Taiyo LINKS × Goodpatch "Strong Cushion-Squish & Jelly Arch" Page Layer:
 * - Because detail prose now pops out into overlay cards (`PopModalCard`), each section fits
 *   tightly near viewport height (~86–98vh), so the viewer sees the ENTIRE previous page visibly
 *   cushion-squish downward (`scaleY: 0.86`, rubbery `scaleX` bulge, `46px` corners, subtle shadow)
 *   while THIS incoming page rises with a pronounced elastic quadratic SVG arch snap.
 * - Clears all inline transforms/clip-paths once settled so inner `position: sticky` columns remain active.
 */
export const SquishGiftPage: React.FC<SquishGiftPageProps> = ({
  id,
  index,
  surfaceColor = '#E8F4F8',
  className = '',
  isFirst = false,
  children,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const archPathRef = useRef<SVGPathElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || isFirst) return;

    const prevSection = section.previousElementSibling as HTMLElement | null;
    const prevInner = prevSection?.querySelector<HTMLElement>(':scope > .squish-page-inner');
    const archPath = archPathRef.current;
    const currInner = innerRef.current;

    const ctx = gsap.context(() => {
      // 1. Pronounced Taiyo-LINKS-inspired cushion squish on the PREVIOUS page
      if (prevInner) {
        ScrollTrigger.create({
          trigger: section,
          start: 'top 90%',
          end: 'top 14%',
          scrub: 0.22,
          onUpdate: (self) => {
            const p = self.progress;
            if (p <= 0.01) {
              prevInner.style.transform = '';
              prevInner.style.borderRadius = '';
              prevInner.style.filter = '';
              prevInner.style.transformOrigin = '';
              prevInner.style.boxShadow = '';
              return;
            }
            const eased = gsap.parseEase('power2.out')(p);
            const scaleY = 1 - eased * 0.14; // Strong 14% vertical squash
            const bulge = Math.sin(eased * Math.PI) * 0.036;
            const scaleX = 1 + bulge - eased * 0.045; // Jelly horizontal bulge -> tuck
            const translateY = eased * 64;
            const radius = Math.round(eased * 48);
            const brightness = 1 - eased * 0.11;

            prevInner.style.transformOrigin = 'center bottom';
            prevInner.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)})`;
            prevInner.style.borderRadius = `${radius}px`;
            prevInner.style.filter = `brightness(${brightness.toFixed(3)})`;
            prevInner.style.boxShadow = `0 18px 42px rgba(22, 22, 26, ${(eased * 0.32).toFixed(2)})`;
          },
          onLeaveBack: () => {
            prevInner.style.transform = '';
            prevInner.style.borderRadius = '';
            prevInner.style.filter = '';
            prevInner.style.transformOrigin = '';
            prevInner.style.boxShadow = '';
          },
        });
      }

      // 2. Dynamic Elastic Arch Bulge + Jelly Rebound on THIS page's rising top edge
      if (archPath) {
        ScrollTrigger.create({
          trigger: section,
          start: 'top 96%',
          end: 'top 30%',
          scrub: 0.18,
          onUpdate: (self) => {
            const p = self.progress;
            // Domes strongly up, then dips slightly past baseline for Q-bounce feel
            const wave = p < 0.78
              ? Math.sin((p / 0.78) * Math.PI)
              : -Math.sin(((p - 0.78) / 0.22) * Math.PI) * 0.16;
            const ctrlY = Math.max(1, Math.min(54, 48 - wave * 46));
            archPath.setAttribute(
              'd',
              `M0 48 Q 720 ${ctrlY.toFixed(1)} 1440 48 L 1440 54 L 0 54 Z`
            );
          },
          onLeave: () => {
            archPath.setAttribute('d', 'M0 48 Q 720 48 1440 48 L 1440 54 L 0 54 Z');
          },
        });
      }

      // 3. Soft-unveil side inset that finishes well before navbar settle
      if (currInner) {
        ScrollTrigger.create({
          trigger: section,
          start: 'top 96%',
          end: 'top 66%',
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            if (p >= 0.96 || p <= 0.01) {
              currInner.style.clipPath = '';
              return;
            }
            const rem = 1 - gsap.parseEase('power2.out')(p);
            const sideInset = (rem * 2.6).toFixed(2);
            const rad = Math.round(rem * 40);
            currInner.style.clipPath = `inset(0% ${sideInset}% 0% ${sideInset}% round ${rad}px ${rad}px 0px 0px)`;
          },
          onLeave: () => {
            currInner.style.clipPath = '';
          },
          onLeaveBack: () => {
            currInner.style.clipPath = '';
          },
        });
      }
    }, sectionRef);

    return () => {
      if (prevInner) {
        prevInner.style.transform = '';
        prevInner.style.borderRadius = '';
        prevInner.style.filter = '';
        prevInner.style.transformOrigin = '';
        prevInner.style.boxShadow = '';
      }
      if (currInner) {
        currInner.style.clipPath = '';
      }
      ctx.revert();
    };
  }, [isFirst]);

  const isSplitFooter = surfaceColor === 'split-footer';
  const resolvedFill = isSplitFooter ? 'url(#squish-split-footer)' : surfaceColor;

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`squish-gift-layer ${isFirst ? 'is-first' : ''} ${className}`}
      style={{ zIndex: 10 + index }}
    >
      {!isFirst && (
        <div className="squish-elastic-cap" aria-hidden="true">
          <svg viewBox="0 0 1440 54" preserveAspectRatio="none">
            {isSplitFooter && (
              <defs>
                <linearGradient id="squish-split-footer" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="50%" stopColor="#6EC1E4" />
                  <stop offset="50%" stopColor="#FF6B2C" />
                </linearGradient>
              </defs>
            )}
            <path
              ref={archPathRef}
              d="M0 48 Q 720 48 1440 48 L 1440 54 L 0 54 Z"
              fill={resolvedFill}
              stroke="#16161A"
              strokeWidth="3.5"
            />
          </svg>
        </div>
      )}

      <div ref={innerRef} className="squish-page-inner">
        {children}
      </div>
    </section>
  );
};
