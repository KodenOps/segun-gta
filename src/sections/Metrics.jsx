import React from 'react';
import { Counter, Reveal } from '../Components/Motion';
import { metrics, caseStudy } from '../Objects/cvData';

const Metrics = () => (
	<section
		id='metrics'
		className='relative w-full overflow-hidden border-y border-[#1d160e] bg-[#080604] py-20 md:py-24'>
		<div className='pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(201,162,39,0.10),transparent_60%)]' />

		<div className='relative mx-auto w-full max-w-[1240px] px-6 md:px-10'>
			<Reveal className='mb-12 flex flex-col items-center gap-3 text-center'>
				<span className='eyebrow'>The harvest</span>
				<h2 className='font-display text-[clamp(1.6rem,3.4vw,2.6rem)] uppercase tracking-[0.08em] text-[var(--sand)]'>
					Numbers from the desert
				</h2>
			</Reveal>

			<div className='grid grid-cols-2 gap-px overflow-hidden border border-[#241c12] bg-[#241c12] md:grid-cols-3 lg:grid-cols-6'>
				{metrics.map((m, i) => (
					<Reveal
						key={m.label}
						delay={i * 0.07}
						className='group relative bg-[#0b0906] p-5 transition-colors duration-500 hover:bg-[#14100a] md:p-6'>
						<div className='whitespace-nowrap font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-bold leading-none spice-text'>
							<Counter to={m.value} suffix={m.suffix} />
						</div>
						<p className='mt-3 font-mono text-[9px] uppercase leading-relaxed tracking-[0.18em] text-[var(--sand)]'>
							{m.label}
						</p>
						<p className='mt-1 font-mono text-[8px] uppercase leading-relaxed tracking-[0.14em] text-[var(--sand-dark)]'>
							{m.note}
						</p>
						<span className='absolute bottom-0 left-0 h-[1px] w-0 bg-[var(--spice)] transition-all duration-700 group-hover:w-full' />
					</Reveal>
				))}
			</div>

			{/* case study */}
			<div className='mt-16 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16'>
				<Reveal>
					<span className='eyebrow'>Field report</span>
					<h3 className='mt-4 font-display text-[clamp(1.5rem,3vw,2.3rem)] uppercase leading-tight text-[var(--sand)]'>
						{caseStudy.title}
					</h3>
					<p className='mt-3 font-serif-alt text-lg italic text-[var(--sand-dim)]'>
						{caseStudy.subtitle}
					</p>
					<p className='mt-6 font-mono text-[10px] uppercase leading-loose tracking-[0.18em] text-[var(--sand-dark)]'>
						A transfer service degraded. Here is the path from alert to prevention, in the order it
						happened.
					</p>
				</Reveal>

				<div className='relative'>
					<div className='absolute left-[7px] top-2 bottom-2 w-[1px] timeline-spine' />
					<div className='space-y-6'>
						{caseStudy.steps.map((s, i) => (
							<Reveal key={s.k} delay={i * 0.06} className='relative pl-8'>
								<span className='node-pulse absolute left-0 top-[6px] h-[15px] w-[15px] rounded-full border border-[var(--spice)] bg-[#0b0906]'>
									<span className='absolute inset-[4px] rounded-full bg-[var(--spice)]' />
								</span>
								<p className='font-mono text-[9px] uppercase tracking-[0.3em] text-[var(--spice)]'>
									{s.k}
								</p>
								<p className='mt-1.5 font-serif-alt text-base leading-relaxed text-[var(--sand-dim)] md:text-lg'>
									{s.t}
								</p>
							</Reveal>
						))}
					</div>
				</div>
			</div>
		</div>
	</section>
);

export default Metrics;
