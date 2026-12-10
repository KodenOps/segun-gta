import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* "Mission passed" banner, shown once the visitor reaches the payphone. */
const MissionPassed = () => {
	const [show, setShow] = useState(false);
	const [fired, setFired] = useState(false);

	useEffect(() => {
		const check = () => {
			if (fired) return;
			const el = document.getElementById('contact');
			if (!el) return;
			if (el.getBoundingClientRect().top < window.innerHeight * 0.6) {
				setShow(true);
				setFired(true);
				setTimeout(() => setShow(false), 5200);
			}
		};
		check();
		window.addEventListener('scroll', check, { passive: true });
		return () => window.removeEventListener('scroll', check);
	}, [fired]);

	return (
		<AnimatePresence>
			{show && (
				<motion.div
					initial={{ opacity: 0, scale: 0.9 }}
					animate={{ opacity: 1, scale: 1 }}
					exit={{ opacity: 0, scale: 0.96 }}
					transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
					className='pointer-events-none fixed inset-x-0 top-1/2 z-[2147483644] flex -translate-y-1/2 flex-col items-center gap-3'>
					<p className='font-logo text-[clamp(2.4rem,8vw,5.6rem)] leading-none text-[var(--gold)] [text-shadow:0_0_40px_rgba(255,46,136,0.8),4px_4px_0_rgba(6,1,17,0.9)]'>
						Mission Passed
					</p>
					<div className='flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.4em] text-[var(--sand)]'>
						<span className='h-[1px] w-10 bg-[var(--spice)]' />
						Respect +
						<span className='h-[1px] w-10 bg-[var(--spice)]' />
					</div>
				</motion.div>
			)}
		</AnimatePresence>
	);
};

export default MissionPassed;
