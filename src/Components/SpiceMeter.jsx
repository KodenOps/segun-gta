import React, { useEffect, useState } from 'react';

const SECTIONS = [
	{ id: 'home', label: 'Landing' },
	{ id: 'about', label: 'The Sietch' },
	{ id: 'metrics', label: 'Harvest' },
	{ id: 'skills', label: 'Disciplines' },
	{ id: 'experience', label: 'Chronicle' },
	{ id: 'project', label: 'Works' },
	{ id: 'contact', label: 'Signal' },
];

/* Top spice bar + right-side section rail + live readout. */
const SpiceMeter = () => {
	const [pct, setPct] = useState(0);
	const [active, setActive] = useState('home');
	const [clock, setClock] = useState('');

	useEffect(() => {
		const onScroll = () => {
			const max = document.documentElement.scrollHeight - window.innerHeight;
			setPct(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);

			let current = 'home';
			for (const s of SECTIONS) {
				const el = document.getElementById(s.id);
				if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = s.id;
			}
			setActive(current);
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	useEffect(() => {
		const tick = () =>
			setClock(
				new Date().toLocaleTimeString('en-GB', {
					hour: '2-digit',
					minute: '2-digit',
					second: '2-digit',
				})
			);
		tick();
		const id = setInterval(tick, 1000);
		return () => clearInterval(id);
	}, []);

	return (
		<>
			<div className='fixed left-0 top-0 z-[200] h-[2px] w-full bg-[#1b150e]'>
				<div
					className='h-full bg-gradient-to-r from-[var(--gold)] via-[var(--spice)] to-[var(--blood)]'
					style={{ width: `${pct}%`, boxShadow: '0 0 14px rgba(255,122,24,0.9)' }}
				/>
			</div>

			<div className='fixed right-5 top-1/2 z-[150] hidden -translate-y-1/2 flex-col items-end gap-4 xl:flex'>
				{SECTIONS.map((s) => (
					<a
						key={s.id}
						href={`#${s.id}`}
						data-cursor={s.label}
						className='group flex items-center gap-3'>
						<span
							className={`font-mono text-[9px] uppercase tracking-[0.25em] transition-all duration-300 ${
								active === s.id
									? 'text-[var(--spice)] opacity-100'
									: 'text-[var(--sand-dim)] opacity-0 group-hover:opacity-100'
							}`}>
							{s.label}
						</span>
						<span
							className={`block h-[1px] transition-all duration-500 ${
								active === s.id
									? 'w-8 bg-[var(--spice)]'
									: 'w-4 bg-[var(--sand-dark)] group-hover:w-6 group-hover:bg-[var(--sand)]'
							}`}
						/>
					</a>
				))}
			</div>

			<div className='fixed bottom-4 left-5 z-[150] hidden items-center gap-3 font-mono text-[9px] uppercase tracking-[0.28em] text-[var(--sand-dim)] md:flex'>
				<span className='h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--spice)]' />
				<span>ARRAKIS · 37°N 122°E</span>
				<span className='text-[var(--sand-dark)]'>|</span>
				<span>{clock}</span>
				<span className='text-[var(--sand-dark)]'>|</span>
				<span className='text-[var(--spice-soft)]'>{Math.round(pct)}% SPICE</span>
			</div>
		</>
	);
};

export default SpiceMeter;
