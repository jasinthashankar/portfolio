import { useRef, type ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

/**
 * Staggered character-by-character editorial reveal for display names & indices.
 */
export function RevealLetters({
  text,
  className = '',
  delayOffset = 0,
}: {
  text: string;
  className?: string;
  delayOffset?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <span className={`inline-flex overflow-hidden align-bottom ${className}`} aria-label={text}>
      {text.split('').map((char, idx) => (
        <motion.span
          key={`${char}-${idx}`}
          aria-hidden="true"
          initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: '100%' }}
          animate={{ opacity: 1, y: '0%' }}
          transition={{
            duration: 0.52,
            delay: prefersReduced ? 0 : delayOffset + idx * 0.032,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block whitespace-pre"
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

/**
 * Masked word-by-word editorial text reveal.
 */
export function RevealWords({
  text,
  className = '',
  delayOffset = 0,
}: {
  text: string;
  className?: string;
  delayOffset?: number;
}) {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');

  return (
    <span className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: '105%' }}
            animate={{ opacity: 1, y: '0%' }}
            transition={{
              duration: 0.65,
              delay: prefersReduced ? 0 : delayOffset + idx * 0.065,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/**
 * Magnetic wrapper using spring physics on desktop fine-pointer devices.
 */
export function MagneticWrap({
  children,
  strength = 0.28,
  className = '',
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 320, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 320, damping: 22, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * strength);
    y.set((e.clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * 3D perspective tilt + dynamic pointer sheen container for flagship case studies.
 */
export function PerspectiveCaseStudyCard({
  children,
  accentGlow,
  className = '',
}: {
  children: ReactNode;
  accentGlow: string;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [3.2, -3.2]), {
    stiffness: 220,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-3.2, 3.2]), {
    stiffness: 220,
    damping: 26,
  });

  const sheenX = useTransform(mouseX, [0, 1], ['0%', '100%']);
  const sheenY = useTransform(mouseY, [0, 1], ['0%', '100%']);
  const radialSheen = useMotionTemplate`radial-gradient(520px circle at ${sheenX} ${sheenY}, ${accentGlow}, transparent 70%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div style={{ perspective: 1200 }} className="w-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={
          prefersReduced
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className={`relative overflow-hidden ${className}`}
      >
        {!prefersReduced && (
          <motion.div
            style={{ background: radialSheen }}
            className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            aria-hidden="true"
          />
        )}
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Architectural section divider with index + animated hairline sweep.
 */
export function SectionDivider({
  index,
  label,
}: {
  index: string;
  label: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="mb-10 flex items-center gap-4">
      <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#42D9FF]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#695CFF]" />
        {index} // {label}
      </span>
      <div className="relative h-px flex-1 overflow-hidden bg-[#B9A9FF]/12">
        <motion.div
          initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'left' }}
          className="h-full w-full bg-gradient-to-r from-[#695CFF] via-[#42D9FF]/60 to-transparent"
        />
      </div>
    </div>
  );
}

const CONSTELLATION_NODES = [
  { left: '12%', top: '18%', size: 3, color: '#695CFF', delay: 0 },
  { left: '28%', top: '42%', size: 2, color: '#42D9FF', delay: 1.4 },
  { left: '46%', top: '14%', size: 2.5, color: '#B9A9FF', delay: 0.7 },
  { left: '68%', top: '26%', size: 3, color: '#42D9FF', delay: 2.1 },
  { left: '84%', top: '52%', size: 2, color: '#695CFF', delay: 1.1 },
  { left: '19%', top: '76%', size: 2.5, color: '#B9A9FF', delay: 1.8 },
  { left: '58%', top: '72%', size: 2, color: '#42D9FF', delay: 0.4 },
  { left: '78%', top: '84%', size: 3, color: '#695CFF', delay: 2.5 },
];

/**
 * Animated ambient midnight navy background with subtle parallax lighting & floating geometric grid nodes.
 */
export function AmbientBackdrop() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const orbY1 = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const orbY2 = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Precision architectural grid with subtle scroll parallax */}
      <motion.div
        style={prefersReduced ? undefined : { y: gridY }}
        className="bg-midnight-grid absolute -inset-y-24 inset-x-0 opacity-75"
      />
      <div className="bg-grain absolute inset-0" />

      {/* Subtle floating luminous particles */}
      {CONSTELLATION_NODES.map((node, i) => (
        <motion.span
          key={i}
          style={{
            left: node.left,
            top: node.top,
            width: node.size,
            height: node.size,
            backgroundColor: node.color,
            boxShadow: `0 0 12px ${node.color}`,
          }}
          animate={
            prefersReduced
              ? undefined
              : {
                  y: [0, -14, 0],
                  opacity: [0.25, 0.75, 0.25],
                }
          }
          transition={{
            duration: 7 + (i % 3) * 2,
            delay: node.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute rounded-full"
        />
      ))}

      {/* Top-left electric indigo atmospheric bloom */}
      <motion.div
        style={prefersReduced ? undefined : { y: orbY1 }}
        animate={
          prefersReduced
            ? undefined
            : {
                scale: [1, 1.08, 1],
                opacity: [0.16, 0.23, 0.16],
              }
        }
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full bg-[#695CFF] blur-[160px]"
      />

      {/* Mid-right vivid cyan atmospheric bloom */}
      <motion.div
        style={prefersReduced ? undefined : { y: orbY2 }}
        animate={
          prefersReduced
            ? undefined
            : {
                scale: [1.05, 0.96, 1.05],
                opacity: [0.1, 0.16, 0.1],
              }
        }
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-48 top-[32%] h-[520px] w-[520px] rounded-full bg-[#42D9FF] blur-[170px]"
      />

      {/* Bottom soft lavender glow */}
      <div className="absolute -bottom-48 left-1/3 h-[420px] w-[620px] rounded-full bg-[#695CFF]/15 blur-[160px]" />
    </div>
  );
}
