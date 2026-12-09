import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionTitle, Reveal } from '../Components/Motion';
import { skillGroups } from '../Objects/cvData';
import skills from '../Objects/skillsArr';

const Skills = () => {
	const [active, setActive] = useState(skillGroups[0].id);
	const group = skillGroups.find((g) => g.id === active) || skillGroups[0];

	return (
		<section
			id='skills'
			className='relative w-full overflow-hidden bg-[var(--bg)] py-24 md:py-32'>
			<div className='pointer-events-none absolute right-0 top-1/3 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(255,122,24,0.08),transparent_70%)]' />

			<div className='relative mx-auto w-full max-w-[1240px] px-6 md:px-10'>
				<SectionTitle
					small='Disciplines'
					large='What I work with'
					note='Five schools of the desert. Pick one to see the tools and the depth.'
				/>

				<div className='mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14'>
					{/* group list */}
					<Reveal className='flex flex-col'>
						{skillGroups.map((g, i) => {
							const on = g.id === active;
							return (
								<button
									key={g.id}
									onClick={() => setActive(g.id)}
									data-cursor='OPEN'
									className={`group relative flex items-center justify-between border-b border-[#241c12] py-5 text-left transition-all duration-500 ${
										on ? 'pl-4' : 'pl-0 hover:pl-2'
									}`}>
									<span
										className={`absolute left-0 top-0 h-full w-[2px] transition-all duration-500 ${
											on ? 'bg-[var(--spice)]' : 'bg-transparent'
										}`}
									/>
									<span className='flex items-baseline gap-4'>
										<span
											className={`font-mono text-[10px] tracking-[0.2em] transition-colors ${
												on ? 'text-[var(--spice)]' : 'text-[var(--sand-dark)]'
											}`}>
											{g.mark}
										</span>
										<span className='flex flex-col'>
											<span
												className={`font-display text-lg uppercase tracking-[0.1em] transition-colors md:text-xl ${
													on ? 'text-[var(--sand)]' : 'text-[var(--sand-dim)] group-hover:text-[var(--sand)]'
												}`}>
												{g.title}
											</span>
											<span className='mt-1 font-serif-alt text-sm italic text-[var(--sand-dark)]'>
												{g.line}
											</span>
										</span>
									</span>
									<span
										className={`font-mono text-[10px] transition-all duration-500 ${
											on ? 'translate-x-0 text-[var(--spice)] opacity-100' : '-translate-x-2 opacity-0'
										}`}>
										→
									</span>
								</button>
							);
						})}
					</Reveal>

					{/* detail panel */}
					<Reveal delay={0.1}>
						<div className='hud hud-corners relative min-h-[420px] p-6 md:p-8'>
							<AnimatePresence mode='wait'>
								<motion.div
									key={group.id}
									initial={{ opacity: 0, y: 18 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0, y: -12 }}
									transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
									<div className='mb-6 flex items-center justify-between'>
										<h3 className='font-display text-xl uppercase tracking-[0.12em] text-[var(--sand)]'>
											{group.title}
										</h3>
										<span className='font-mono text-[9px] uppercase tracking-[0.24em] text-[var(--sand-dark)]'>
											{group.items.length} entries
										</span>
									</div>

									<div className='space-y-5'>
										{group.items.map((it, i) => (
											<motion.div
												key={it.name}
												initial={{ opacity: 0, x: -14 }}
												animate={{ opacity: 1, x: 0 }}
												transition={{ delay: 0.06 * i, duration: 0.5 }}>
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

				{/* tool belt */}
				<Reveal delay={0.15} className='mt-14'>
					<div className='mb-5 flex items-center gap-3'>
						<span className='eyebrow'>Tool belt</span>
						<span className='hairline flex-1' />
					</div>
					<div className='flex flex-wrap gap-2'>
						{skills.map((s) => {
							const Icon = s.icon;
							return (
								<div
									key={s.id}
									className='group flex items-center gap-2 border border-[#2b2115] bg-[#100c07] px-3 py-2 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--spice)]/60'>
									<Icon size={15} className='text-[var(--sand-dim)] transition-colors group-hover:text-[var(--spice)]' />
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
