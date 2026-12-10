import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';

/* ------------------------------------------------------------------ */
/* Reveal: fade + rise when the block enters the viewport              */
/* ------------------------------------------------------------------ */
export const Reveal = ({ children, delay = 0, y = 34, className = '', once = true }) => (
	<motion.div
		className={className}
		initial={{ opacity: 0, y, filter: 'blur(6px)' }}
		whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
		viewport={{ once, amount: 0.25 }}
		transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}>
		{children}
	</motion.div>
);

/* ------------------------------------------------------------------ */
/* SplitText: letter-by-letter reveal for display headings             */
/* ------------------------------------------------------------------ */
export const SplitText = ({ text, className = '', letterClassName = '', delay = 0, step = 0.045 }) => (
	<span className={className} aria-label={text}>
		{text.split('').map((ch, i) => (
			<motion.span
				key={`${ch}-${i}`}
				aria-hidden='true'
				className={`inline-block ${letterClassName}`}
				initial={{ opacity: 0, y: '0.6em', rotateX: -75, scale: 0.85 }}
				animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
				transition={{ duration: 0.9, delay: delay + i * step, ease: [0.22, 1, 0.36, 1] }}>
				{ch === ' ' ? '\u00A0' : ch}
			</motion.span>
		))}
	</span>
);

/* ------------------------------------------------------------------ */
/* TiltCard: 3D tilt that follows the pointer                          */
/* ------------------------------------------------------------------ */
export const TiltCard = ({ children, className = '', strength = 9, glare = true }) => {
	const ref = useRef(null);
	const [style, setStyle] = useState({});
	const [glarePos, setGlarePos] = useState({ x: 50, y: 50, on: false });

	const onMove = (e) => {
		const el = ref.current;
		if (!el) return;
		const r = el.getBoundingClientRect();
		const px = (e.clientX - r.left) / r.width;
		const py = (e.clientY - r.top) / r.height;
		setStyle({
			transform: `rotateY(${(px - 0.5) * strength * 2}deg) rotateX(${(0.5 - py) * strength * 2}deg) translateZ(0)`,
		});
		setGlarePos({ x: px * 100, y: py * 100, on: true });
	};

	const onLeave = () => {
		setStyle({ transform: 'rotateY(0deg) rotateX(0deg)' });
		setGlarePos((g) => ({ ...g, on: false }));
	};

	return (
		<div className='tilt-wrap' onMouseMove={onMove} onMouseLeave={onLeave}>
			<div ref={ref} className={`tilt-card relative ${className}`} style={style}>
				{children}
				{glare && (
					<div
						className='pointer-events-none absolute inset-0 transition-opacity duration-500'
						style={{
							opacity: glarePos.on ? 1 : 0,
							background: `radial-gradient(320px circle at ${glarePos.x}% ${glarePos.y}%, rgba(62,233,255,0.16), transparent 65%)`,
						}}
					/>
				)}
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Counter: counts up when visible                                     */
/* ------------------------------------------------------------------ */
export const Counter = ({ to = 0, suffix = '', duration = 1600, className = '' }) => {
	const ref = useRef(null);
	const inView = useInView(ref, { once: true, amount: 0.6 });
	const [n, setN] = useState(0);

	useEffect(() => {
		if (!inView) return;
		let raf;
		const start = performance.now();
		const tick = (now) => {
			const p = Math.min((now - start) / duration, 1);
			const eased = 1 - Math.pow(1 - p, 3);
			setN(Math.round(to * eased));
			if (p < 1) raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	}, [inView, to, duration]);

	return (
		<span ref={ref} className={className}>
			{n}
			{suffix}
		</span>
	);
};

/* ------------------------------------------------------------------ */
/* Magnetic: element leans toward the pointer                          */
/* ------------------------------------------------------------------ */
export const Magnetic = ({ children, className = '', pull = 14 }) => {
	const ref = useRef(null);
	const x = useMotionValue(0);
	const y = useMotionValue(0);
	const sx = useSpring(x, { stiffness: 220, damping: 18 });
	const sy = useSpring(y, { stiffness: 220, damping: 18 });

	const move = (e) => {
		const el = ref.current;
		if (!el) return;
		const r = el.getBoundingClientRect();
		x.set(((e.clientX - (r.left + r.width / 2)) / r.width) * pull * 2);
		y.set(((e.clientY - (r.top + r.height / 2)) / r.height) * pull * 2);
	};

	return (
		<motion.div
			ref={ref}
			className={`inline-block ${className}`}
			style={{ x: sx, y: sy }}
			onMouseMove={move}
			onMouseLeave={() => {
				x.set(0);
				y.set(0);
			}}>
			{children}
		</motion.div>
	);
};

/* ------------------------------------------------------------------ */
/* Glossary: term with a hover note                                    */
/* ------------------------------------------------------------------ */
export const Glossary = ({ word, note }) => (
	<span className='gloss'>
		{word}
		<span className='gloss-body'>{note}</span>
	</span>
);

/* ------------------------------------------------------------------ */
/* SectionTitle: eyebrow + display heading + rule                      */
/* ------------------------------------------------------------------ */
export const SectionTitle = ({ small, large, note, align = 'center', avatar }) => {
	const alignCls =
		align === 'left'
			? 'items-center text-center md:items-start md:text-left'
			: 'items-center text-center';
	return (
		<Reveal className={`flex flex-col ${alignCls} gap-4`}>
			{avatar && (
				<span className='avatar-badge'>
					<span className='avatar-frame'>
						<img src={avatar.src} alt={avatar.alt} width='96' height='96' decoding='async' />
						<span className='avatar-scan' aria-hidden='true' />
					</span>
				</span>
			)}
			<div className='flex items-center gap-3'>
				<span className='h-[1px] w-8 bg-[var(--water)]/70' />
				<span className='eyebrow'>{small}</span>
				<span className='h-[1px] w-8 bg-[var(--spice)]/70' />
			</div>
			<h2 className='font-display chrome-text text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.02] uppercase'>
				{large}
			</h2>
			{note && (
				<p className='font-sans text-[var(--sand-dim)] text-base md:text-lg max-w-2xl leading-relaxed'>
					{note}
				</p>
			)}
		</Reveal>
	);
};

/* ------------------------------------------------------------------ */
/* Stars: wanted level                                                 */
/* ------------------------------------------------------------------ */
export const Stars = ({ count = 5, size = 12, className = '' }) => (
	<span className={`inline-flex items-center gap-1 ${className}`} aria-hidden='true'>
		{Array.from({ length: 5 }).map((_, i) => (
			<svg key={i} width={size} height={size} viewBox='0 0 24 24'>
				<path
					d='M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z'
					fill={i < count ? '#ffc247' : 'rgba(246,236,255,0.16)'}
					stroke={i < count ? '#ffc247' : 'rgba(246,236,255,0.3)'}
					strokeWidth='1'
				/>
			</svg>
		))}
	</span>
);

/* ------------------------------------------------------------------ */
/* Parallax helper                                                     */
/* ------------------------------------------------------------------ */
export const useParallax = (value, distance) => {
	const y = useTransform(value, [0, 1], [0, distance]);
	return y;
};
