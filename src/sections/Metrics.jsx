import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Counter, Reveal } from '../Components/Motion';
import { metrics, caseStudy } from '../Objects/cvData';
import { avatars } from '../Objects/avatars';

const Metrics = () => {
	const [open, setOpen] = useState(0);

	return (
		<section
			id='metrics'
			className='relative w-full overflow-hidden border-y border-[var(--spice)]/15 bg-[#08021a] py-20 md:py-24'>
			<div className='pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,rgba(255,194,71,0.12),transparent_60%)]' />
			<div className='pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[repeating-linear-gradient(90deg,var(--spice)_0_18px,transparent_18px_36px)] opacity-40' />

			<div className='relative mx-auto w-full max-w-[1240px] px-6 md:px-10'>
				<Reveal className='mb-10 flex flex-col items-center gap-3 text-center'>
					<span className='avatar-badge'>
						<span className='avatar-frame'>
							<img
								src={avatars.metrics.src}
								alt={avatars.metrics.alt}
								width='96'
								height='96'
								decoding='async'
							/>
							<span className='avatar-scan' aria-hidden='true' />
						</span>
					</span>
					<span className='sticker sticker-pink'>High score</span>
					<h2 className='font-display chrome-text text-[clamp(1.9rem,4vw,3rem)] uppercase'>
						Numbers on the board
					</h2>
					<p className='max-w-xl text-[var(--sand-dim)]'>
						Six numbers from the CV. They are the score I keep on the city.
					</p>
				</Reveal>

				{/* scoreboard */}
				<div className='grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6'>
					{metrics.map((m, i) => (
						<Reveal key={m.label} delay={i * 0.06}>
							<div className='group neon-frame relative h-full overflow-hidden p-4 md:p-5'>
								<div className='whitespace-nowrap font-display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-none text-[var(--gold)] transition-colors group-hover:text-[var(--spice)]'>
									<Counter to={m.value} suffix={m.suffix} />
								</div>
								<p className='mt-3 font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-[var(--sand)]'>
									{m.label}
								</p>
								<p className='mt-1 font-mono text-[8px] uppercase leading-relaxed tracking-[0.12em] text-[var(--sand-dark)]'>
									{m.note}
								</p>
								<span className='absolute bottom-0 left-0 h-[2px] w-0 bg-[var(--spice)] transition-all duration-700 group-hover:w-full' />
							</div>
						</Reveal>
					))}
				</div>

				{/* case file */}
				<div className='mt-16 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14'>
					<Reveal>
						<div className='flex items-center gap-3'>
							<span className='eyebrow'>Case file 041</span>
							<span className='h-[1px] flex-1 bg-[var(--edge)]' />
						</div>
						<h3 className='mt-4 font-display text-[clamp(1.6rem,3vw,2.4rem)] uppercase leading-[1.05] text-[var(--sand)]'>
							{caseStudy.title}
						</h3>
						<p className='mt-3 text-lg text-[var(--spice-soft)]'>{caseStudy.subtitle}</p>
						<p className='mt-5 font-mono text-[10px] uppercase leading-loose tracking-[0.16em] text-[var(--sand-dark)]'>
							A transfer service went down. Seven steps from the first alert to the fix. Click a
							step to open the report.
						</p>
						<div className='mt-6 flex items-center gap-3'>
							<span className='h-2 w-2 animate-pulse rounded-full bg-[var(--lime)]' />
							<span className='font-mono text-[9px] uppercase tracking-[0.24em] text-[var(--sand-dim)]'>
								Status: resolved · 5 min back to baseline
							</span>
						</div>
					</Reveal>

					<div className='space-y-2'>
						{caseStudy.steps.map((s, i) => {
							const on = open === i;
							return (
								<Reveal key={s.k} delay={i * 0.05}>
									<button
										onClick={() => setOpen(on ? -1 : i)}
										data-cursor={on ? 'CLOSE' : 'OPEN'}
										className={`w-full border px-4 py-3 text-left transition-all duration-400 ${
											on
												? 'border-[var(--spice)]/70 bg-[var(--spice)]/10'
												: 'border-[#f6ecff]/10 bg-[#0d0420] hover:border-[var(--water)]/50'
										}`}>
										<div className='flex items-center justify-between gap-3'>
											<div className='flex items-center gap-3'>
												<span
													className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-[9px] ${
														on
															? 'border-[var(--spice)] text-[var(--spice)]'
															: 'border-[#f6ecff]/25 text-[var(--sand-dark)]'
													}`}>
													{String(i + 1).padStart(2, '0')}
												</span>
												<span className='font-mono text-[9px] uppercase tracking-[0.28em] text-[var(--sand)]'>
													{s.k}
												</span>
											</div>
											<span className={`font-mono text-[11px] ${on ? 'text-[var(--spice)]' : 'text-[var(--sand-dark)]'}`}>
												{on ? '−' : '+'}
											</span>
										</div>
										<motion.div
											initial={false}
											animate={{ height: on ? 'auto' : 0, opacity: on ? 1 : 0 }}
											transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
											className='overflow-hidden'>
											<p className='pt-3 text-sm leading-relaxed text-[var(--sand-dim)] md:text-base'>
												{s.t}
											</p>
										</motion.div>
									</button>
								</Reveal>
							);
						})}
					</div>
				</div>
			</div>
		</section>
	);
};

export default Metrics;
