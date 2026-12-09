import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionTitle, Reveal } from '../Components/Motion';
import { experience, selectedProjects } from '../Objects/cvData';
import { FiChevronDown } from 'react-icons/fi';

const Job = ({ job, index }) => {
	const [open, setOpen] = useState(index === 0);
	const shown = open ? job.points : job.points.slice(0, 3);

	return (
		<Reveal delay={index * 0.1} className='relative pl-8 md:pl-12'>
			<span className='node-pulse absolute left-0 top-2 h-[15px] w-[15px] rounded-full border border-[var(--spice)] bg-[#0b0906]'>
				<span className='absolute inset-[4px] rounded-full bg-[var(--spice)]' />
			</span>

			<div className='hud spice-border relative p-6 md:p-8'>
				<div className='flex flex-wrap items-start justify-between gap-4'>
					<div>
						<span className='font-mono text-[9px] uppercase tracking-[0.3em] text-[var(--spice)]'>
							{job.tag}
						</span>
						<h3 className='mt-2 font-display text-xl uppercase leading-tight tracking-[0.06em] text-[var(--sand)] md:text-2xl'>
							{job.role}
						</h3>
						<p className='mt-1 font-serif-alt text-lg italic text-[var(--sand-dim)]'>{job.focus}</p>
					</div>
					<div className='text-left md:text-right'>
						<p className='font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--sand)]'>
							{job.period}
						</p>
						<p className='mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--sand-dark)]'>
							{job.place}
						</p>
					</div>
				</div>

				<div className='mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-[#241c12] py-3'>
					<span className='font-display text-sm uppercase tracking-[0.12em] text-[var(--sand)]'>
						{job.company}
					</span>
					<span className='text-[var(--sand-dark)]'>·</span>
					<span className='font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--sand-dark)]'>
						{job.group}
					</span>
				</div>

				<p className='mt-5 font-serif-alt text-base leading-relaxed text-[var(--sand-dim)] md:text-lg'>
					{job.summary}
				</p>

				<ul className='mt-5 space-y-3'>
					<AnimatePresence initial={false}>
						{shown.map((p, i) => (
							<motion.li
								key={p}
								initial={{ opacity: 0, height: 0 }}
								animate={{ opacity: 1, height: 'auto' }}
								exit={{ opacity: 0, height: 0 }}
								transition={{ duration: 0.35, delay: i * 0.02 }}
								className='flex gap-3 overflow-hidden'>
								<span className='mt-[9px] h-[3px] w-[3px] shrink-0 rounded-full bg-[var(--spice)]' />
								<span className='font-mono text-[11px] leading-relaxed tracking-wide text-[var(--sand-dim)]'>
									{p}
								</span>
							</motion.li>
						))}
					</AnimatePresence>
				</ul>

				{job.points.length > 3 && (
					<button
						onClick={() => setOpen((v) => !v)}
						className='mt-5 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.26em] text-[var(--spice)] transition-opacity hover:opacity-70'>
						{open ? 'Collapse log' : `Read the full log (${job.points.length})`}
						<FiChevronDown
							size={13}
							className={`transition-transform duration-500 ${open ? 'rotate-180' : ''}`}
						/>
					</button>
				)}

				<div className='mt-6 flex flex-wrap gap-1.5'>
					{job.stack.map((s) => (
						<span
							key={s}
							className='border border-[#2b2115] px-2 py-1 font-mono text-[8px] uppercase tracking-[0.16em] text-[var(--sand-dark)]'>
							{s}
						</span>
					))}
				</div>
			</div>
		</Reveal>
	);
};

const Experience = () => (
	<section
		id='experience'
		className='relative w-full overflow-hidden border-t border-[#1d160e] bg-[#080604] py-24 md:py-32'>
		<div className='pointer-events-none absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,162,39,0.07),transparent_70%)]' />

		<div className='relative mx-auto w-full max-w-[1100px] px-6 md:px-10'>
			<SectionTitle
				small='Chronicle'
				large='The path walked'
				note='Two posts, one habit: find the truth in the data, then remove the cause.'
			/>

			<div className='relative mt-14'>
				<div className='absolute bottom-0 left-[7px] top-2 w-[1px] timeline-spine md:left-[11px]' />
				<div className='space-y-8'>
					{experience.map((job, i) => (
						<Job key={job.id} job={job} index={i} />
					))}
				</div>
			</div>

			{/* selected projects */}
			<div className='mt-20'>
				<Reveal className='mb-8 flex items-center gap-4'>
					<span className='eyebrow'>Selected builds</span>
					<span className='hairline flex-1' />
				</Reveal>

				<div className='grid gap-5 md:grid-cols-2'>
					{selectedProjects.map((p, i) => (
						<Reveal key={p.id} delay={i * 0.1}>
							<div className='group hud hud-corners h-full p-6 transition-colors duration-500 hover:bg-[#14100a]'>
								<div className='flex items-start justify-between gap-4'>
									<h4 className='font-display text-base uppercase leading-snug tracking-[0.08em] text-[var(--sand)]'>
										{p.title}
									</h4>
									<span className='shrink-0 font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--spice)]'>
										{p.period}
									</span>
								</div>
								<ul className='mt-4 space-y-2.5'>
									{p.points.map((pt) => (
										<li key={pt} className='flex gap-2.5'>
											<span className='mt-[8px] h-[3px] w-[3px] shrink-0 rounded-full bg-[var(--gold)]' />
											<span className='font-mono text-[10px] leading-relaxed tracking-wide text-[var(--sand-dim)]'>
												{pt}
											</span>
										</li>
									))}
								</ul>
								<div className='mt-5 flex flex-wrap gap-1.5'>
									{p.stack.map((s) => (
										<span
											key={s}
											className='border border-[#2b2115] px-2 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--sand-dark)]'>
											{s}
										</span>
									))}
								</div>
							</div>
						</Reveal>
					))}
				</div>
			</div>
		</div>
	</section>
);

export default Experience;
