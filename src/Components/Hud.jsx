import React, { useEffect, useState } from 'react';
import { chapters } from '../Objects/viceData';
import { Stars } from './Motion';

/* Sticky GTA HUD: chapter progress, section rail, player bars,
   wanted level, clock and a radar with blips. */
const Hud = () => {
	const [pct, setPct] = useState(0);
	const [active, setActive] = useState('home');
	const [clock, setClock] = useState('');
	const [health, setHealth] = useState(100);
	const [armor, setArmor] = useState(100);

	useEffect(() => {
		const onScroll = () => {
			const max = document.documentElement.scrollHeight - window.innerHeight;
			const p = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
			setPct(p);
			setHealth(Math.max(38, 100 - p * 0.28));
			setArmor(Math.max(20, 100 - p * 0.5));

			let current = 'home';
			for (const c of chapters) {
				const el = document.getElementById(c.id);
				if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.42) current = c.id;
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
				})
			);
		tick();
		const id = setInterval(tick, 10000);
		return () => clearInterval(id);
	}, []);

	// keys 1..8 jump between chapters
	useEffect(() => {
		const onKey = (e) => {
			if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
			const n = parseInt(e.key, 10);
			if (n >= 1 && n <= chapters.length) {
				const el = document.getElementById(chapters[n - 1].id);
				if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
			}
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, []);

	const chapter = chapters.find((c) => c.id === active) || chapters[0];
	const wanted = Math.min(5, Math.max(1, Math.ceil(pct / 20)));

	return (
		<>
			{/* top chapter bar */}
			<div className='fixed left-0 top-0 z-[200] h-[3px] w-full bg-[#1b1030]'>
				<div
					className='h-full bg-gradient-to-r from-[var(--water)] via-[var(--spice)] to-[var(--gold)]'
					style={{ width: `${pct}%`, boxShadow: '0 0 16px rgba(255,46,136,0.95)' }}
				/>
			</div>

			{/* right rail */}
			<div className='fixed right-4 top-1/2 z-[150] hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex'>
				{chapters.map((c) => (
					<a key={c.id} href={`#${c.id}`} data-cursor={c.code} className='group flex items-center gap-3'>
						<span
							className={`font-mono text-[9px] uppercase tracking-[0.24em] transition-all duration-300 ${
								active === c.id
									? 'text-[var(--spice)] opacity-100'
									: 'text-[var(--sand-dim)] opacity-0 group-hover:opacity-100'
							}`}>
							{c.label}
						</span>
						<span
							className={`block h-[2px] transition-all duration-500 ${
								active === c.id
									? 'w-8 bg-[var(--spice)] shadow-[0_0_10px_rgba(255,46,136,0.9)]'
									: 'w-4 bg-[var(--sand-dark)] group-hover:w-6 group-hover:bg-[var(--water)]'
							}`}
						/>
					</a>
				))}
			</div>

			{/* bottom-left: player bars */}
			<div className='pointer-events-none fixed bottom-4 left-4 z-[150] hidden w-[190px] flex-col gap-1.5 md:flex'>
				<div className='flex items-center gap-2'>
					<span className='font-mono text-[8px] uppercase tracking-[0.24em] text-[var(--water)]'>SEGUN</span>
					<Stars count={wanted} size={9} />
				</div>
				<div className='flex items-center gap-2'>
					<span className='font-mono text-[8px] text-[var(--sand-dark)]'>HP</span>
					<div className='h-[6px] flex-1 border border-[#f6ecff]/20 bg-black/60'>
						<div
							className='h-full bg-gradient-to-r from-[#59f0c8] to-[var(--water)] transition-all duration-500'
							style={{ width: `${health}%` }}
						/>
					</div>
				</div>
				<div className='flex items-center gap-2'>
					<span className='font-mono text-[8px] text-[var(--sand-dark)]'>AR</span>
					<div className='h-[6px] flex-1 border border-[#f6ecff]/20 bg-black/60'>
						<div
							className='h-full bg-gradient-to-r from-[var(--gold)] to-[var(--spice)] transition-all duration-500'
							style={{ width: `${armor}%` }}
						/>
					</div>
				</div>
				<p className='mt-1 font-mono text-[8px] uppercase tracking-[0.22em] text-[var(--sand-dark)]'>
					{chapter.code} · {clock} · LEONIDA
				</p>
			</div>

			{/* bottom-right: radar */}
			<div className='fixed bottom-4 right-4 z-[150] hidden items-end gap-3 md:flex'>
				<div className='text-right'>
					<p className='font-mono text-[8px] uppercase tracking-[0.24em] text-[var(--sand-dim)]'>
						{chapter.mission}
					</p>
					<p className='font-mono text-[8px] uppercase tracking-[0.24em] text-[var(--spice)]'>
						{Math.round(pct)}% done
					</p>
				</div>
				<div className='radar h-[92px] w-[92px]'>
					<div className='radar-grid' />
					{chapters.map((c, i) => {
						const angle = (i / chapters.length) * Math.PI * 2 - Math.PI / 2;
						const on = active === c.id;
						return (
							<span
								key={c.id}
								className={`absolute h-[6px] w-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-500 ${
									on ? 'bg-[var(--spice)] shadow-[0_0_12px_3px_rgba(255,46,136,0.9)]' : 'bg-[var(--water)]/70'
								}`}
								style={{
									left: `${50 + Math.cos(angle) * 32}%`,
									top: `${50 + Math.sin(angle) * 32}%`,
								}}
							/>
						);
					})}
					<span className='absolute left-1/2 top-1/2 h-[10px] w-[10px] -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[var(--gold)] shadow-[0_0_14px_3px_rgba(255,194,71,0.8)]' />
					<span className='absolute left-1/2 top-1/2 h-[2px] w-[2px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white' />
				</div>
			</div>
		</>
	);
};

export default Hud;
