import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionTitle, Reveal } from '../Components/Motion';
import { avatars } from '../Objects/avatars';
import { skillGroups } from '../Objects/cvData';
import skills from '../Objects/skillsArr';

/* Weapon wheel: five disciplines on a dial. Click a slot, or use the arrow keys. */
const Skills = () => {
	const [active, setActive] = useState(skillGroups[0].id);
	const index = Math.max(0, skillGroups.findIndex((g) => g.id === active));
	const group = skillGroups[index];

	const step = (dir) => {
		const next = (index + dir + skillGroups.length) % skillGroups.length;
		setActive(skillGroups[next].id);
	};

	useEffect(() => {
		const onKey = (e) => {
			if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
			if (e.key === 'ArrowRight' || e.key === 'ArrowDown') step(1);
			if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') step(-1);
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	});

	return (
		<section
			id='skills'
			className='relative w-full overflow-hidden bg-[var(--bg)] py-24 md:py-32'>
			<div className='pointer-events-none absolute right-0 top-1/3 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,46,136,0.1),transparent_70%)]' />

			<div className='relative mx-auto w-full max-w-[1240px] px-6 md:px-10'>
				<SectionTitle
					small='Loadout 04'
					large='Choose your weapon'
					note='Five classes. Spin the wheel or use the arrow keys. The panel shows what each one holds.'
					avatar={avatars.skills}
				/>

				<div className='mt-14 grid gap-10 lg:grid-cols-[440px_1fr] lg:items-center lg:gap-16'>
					{/* wheel */}
					<Reveal className='mx-auto w-full max-w-[360px] lg:max-w-none'>
						<div className='relative mx-auto aspect-square w-full max-w-[340px]'>
							{/* dial rings */}
							<div className='absolute inset-0 rounded-full border border-[#f6ecff]/10' />
							<div className='absolute inset-[14%] rounded-full border border-[var(--water)]/20' />
							<div className='absolute inset-[26%] rounded-full border border-[var(--spice)]/25' />
							<motion.div
								className='absolute inset-0 rounded-full'
								animate={{ rotate: -(index * 360) / skillGroups.length }}
								transition={{ type: 'spring', stiffness: 60, damping: 14 }}>
								<div className='absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[var(--gold)] shadow-[0_0_16px_4px_rgba(255,194,71,0.7)]' />
								<div className='absolute inset-[8%] rounded-full border border-dashed border-[var(--spice)]/30' />
							</motion.div>

							{/* slots */}
							{skillGroups.map((g, i) => {
								const a = (i / skillGroups.length) * Math.PI * 2 - Math.PI / 2;
								const on = g.id === active;
								return (
									<button
										key={g.id}
										onClick={() => setActive(g.id)}
										data-cursor={g.title}
										className='absolute flex h-[64px] w-[64px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-all duration-500'
										style={{
											left: `${50 + Math.cos(a) * 39}%`,
											top: `${50 + Math.sin(a) * 39}%`,
											borderColor: on ? 'rgba(255,46,136,0.95)' : 'rgba(246,236,255,0.16)',
											background: on ? 'rgba(255,46,136,0.16)' : 'rgba(16,6,34,0.9)',
											boxShadow: on ? '0 0 28px -4px rgba(255,46,136,0.9)' : 'none',
											transform: `translate(-50%,-50%) scale(${on ? 1.12 : 1})`,
										}}>
										<span
											className={`font-display text-sm tracking-[0.1em] ${
												on ? 'text-[var(--sand)]' : 'text-[var(--sand-dark)]'
											}`}>
											{g.mark}
										</span>
									</button>
								);
							})}

							{/* center */}
							<div className='absolute left-1/2 top-1/2 flex h-[112px] w-[112px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[var(--spice)]/50 bg-[#0b0220]/95 text-center'>
								<span className='font-mono text-[7px] uppercase tracking-[0.24em] text-[var(--water)]'>
									Class
								</span>
								<span className='mt-1 px-2 font-display text-[13px] uppercase leading-tight text-[var(--sand)]'>
									{group.title}
								</span>
								<span className='mt-1 font-mono text-[7px] uppercase tracking-[0.2em] text-[var(--sand-dark)]'>
									{group.items.length} skills
								</span>
							</div>
						</div>

						<div className='mt-6 flex items-center justify-center gap-3 font-mono text-[9px] uppercase tracking-[0.24em] text-[var(--sand-dark)]'>
							<button
								onClick={() => step(-1)}
								aria-label='Previous class'
								className='border border-[#f6ecff]/20 px-2 py-1 text-[var(--sand)] transition-colors hover:border-[var(--spice)] hover:text-[var(--spice)]'>
								←
							</button>
							<span>Arrow keys turn the wheel</span>
							<button
								onClick={() => step(1)}
								aria-label='Next class'
								className='border border-[#f6ecff]/20 px-2 py-1 text-[var(--sand)] transition-colors hover:border-[var(--spice)] hover:text-[var(--spice)]'>
								→
							</button>
						</div>
					</Reveal>

					{/* detail */}
					<Reveal delay={0.1}>
						<div className='hud hud-corners relative min-h-[420px] p-6 md:p-8'>
							<AnimatePresence mode='wait'>
								<motion.div
									key={group.id}
									initial={{ opacity: 0, y: 18 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0, y: -12 }}
									transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
									<div className='mb-1 flex items-center justify-between'>
										<h3 className='font-display text-xl uppercase tracking-[0.08em] text-[var(--sand)]'>
											{group.title}
										</h3>
										<span className='font-mono text-[9px] uppercase tracking-[0.24em] text-[var(--water)]'>
											{group.mark} / {skillGroups.length}
										</span>
									</div>
									<p className='mb-6 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--spice-soft)]'>
										{group.line}
									</p>

									<div className='space-y-4'>
										{group.items.map((it, i) => (
											<motion.div
												key={it.name}
												initial={{ opacity: 0, x: -14 }}
												animate={{ opacity: 1, x: 0 }}
												transition={{ delay: 0.05 * i, duration: 0.45 }}>
												<div className='mb-1.5 flex items-baseline justify-between gap-4'>
													<span className='font-mono text-[11px] leading-snug tracking-wide text-[var(--sand-dim)]'>
														{it.name}
													</span>
													<span className='font-mono text-[9px] text-[var(--sand-dark)]'>
														{it.level}
													</span>
												</div>
												<div className='meter'>
													<motion.span
														initial={{ width: 0 }}
														animate={{ width: `${it.level}%` }}
														transition={{ duration: 1.1, delay: 0.1 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
													/>
												</div>
											</motion.div>
										))}
									</div>
								</motion.div>
							</AnimatePresence>
						</div>
					</Reveal>
				</div>

				{/* inventory */}
				<Reveal delay={0.15} className='mt-14'>
					<div className='mb-5 flex items-center gap-3'>
						<span className='eyebrow'>Inventory</span>
						<span className='hairline flex-1' />
					</div>
					<div className='flex flex-wrap gap-2'>
						{skills.map((s) => {
							const Icon = s.icon;
							return (
								<div
									key={s.id}
									className='group flex items-center gap-2 border border-[#f6ecff]/10 bg-[#100622] px-3 py-2 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--water)]/60'>
									<Icon size={15} className='text-[var(--sand-dim)] transition-colors group-hover:text-[var(--water)]' />
									<span className='font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--sand-dim)] group-hover:text-[var(--sand)]'>
										{s.name}
									</span>
								</div>
							);
						})}
					</div>
				</Reveal>
			</div>
		</section>
	);
};

export default Skills;
