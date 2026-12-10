import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { loadingTips } from '../Objects/viceData';

/* Boot screen: logo, loading bar, rotating tips, press-start prompt. */
const LoadingScreen = ({ onDone }) => {
	const [pct, setPct] = useState(0);
	const [gone, setGone] = useState(false);
	const [tip] = useState(() => loadingTips[Math.floor(Math.random() * loadingTips.length)]);

	useEffect(() => {
		const started = Date.now();
		const id = setInterval(() => {
			const p = Math.min(100, ((Date.now() - started) / 2100) * 100);
			setPct(p);
			if (p >= 100) {
				clearInterval(id);
				setTimeout(() => {
					setGone(true);
					onDone && onDone();
				}, 380);
			}
		}, 40);
		return () => clearInterval(id);
	}, [onDone]);

	useEffect(() => {
		document.body.style.overflow = gone ? '' : 'hidden';
		return () => {
			document.body.style.overflow = '';
		};
	}, [gone]);

	const skip = () => {
		setGone(true);
		onDone && onDone();
	};

	// A deep link like /#skills still lands after the boot screen closes.
	useEffect(() => {
		if (!gone) return;
		const id = window.location.hash.replace('#', '');
		if (!id) return;
		const el = document.getElementById(id);
		if (el) setTimeout(() => el.scrollIntoView({ behavior: 'auto', block: 'start' }), 120);
	}, [gone]);

	return (
		<AnimatePresence>
			{!gone && (
				<motion.div
					className='fixed inset-0 z-[2147483645] flex flex-col items-center justify-center overflow-hidden bg-[#060111] px-6'
					exit={{ opacity: 0, filter: 'blur(10px)' }}
					transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
					<div className='absolute inset-0 starfield opacity-50' />
					<div className='absolute inset-0 bg-[radial-gradient(ellipse_at_50%_78%,rgba(255,46,136,0.28),transparent_60%)]' />
					<div className='absolute inset-x-0 bottom-0 h-[36%] bg-[linear-gradient(180deg,#26083f,#060111)]' />

					<div className='relative z-10 flex w-full max-w-xl flex-col items-center'>
						<p className='font-mono text-[10px] uppercase tracking-[0.5em] text-[var(--water)]'>
							Leonida · 1986 → 2026
						</p>
						<h1 className='mt-3 text-center font-logo text-[clamp(3rem,12vw,7rem)] leading-[0.9] text-[var(--gold)] drop-shadow-[0_0_40px_rgba(255,46,136,0.6)]'>
							Vice&nbsp;City
						</h1>
						<p className='mt-1 font-display text-center text-[clamp(1.2rem,4vw,2rem)] tracking-[0.24em] text-[var(--sand)]'>
							Segun Femi-Fadiya
						</p>

						<div className='mt-10 w-full'>
							<div className='mb-2 flex items-baseline justify-between font-mono text-[9px] uppercase tracking-[0.24em] text-[var(--sand-dim)]'>
								<span>Loading the city</span>
								<span className='text-[var(--spice)]'>{Math.round(pct)}%</span>
							</div>
							<div className='h-[6px] w-full border border-[#f6ecff]/15 bg-black/70 p-[1px]'>
								<div
									className='h-full bg-gradient-to-r from-[var(--water)] via-[var(--gold)] to-[var(--spice)]'
									style={{ width: `${pct}%`, boxShadow: '0 0 18px rgba(255,46,136,0.9)' }}
								/>
							</div>
						</div>

						<p className='mt-6 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--sand-dark)]'>
							{tip}
						</p>

						<button
							onClick={skip}
							data-cursor='START'
							className='mt-8 font-mono text-[10px] uppercase tracking-[0.4em] text-[var(--sand)] transition-colors hover:text-[var(--spice)]'>
							<span className='animate-pulse'>▸</span> Press start
						</button>
					</div>
				</motion.div>
			)}
		</AnimatePresence>
	);
};

export default LoadingScreen;
