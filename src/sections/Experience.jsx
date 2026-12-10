import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionTitle, Reveal, Stars } from '../Components/Motion';
import { avatars } from '../Objects/avatars';
import { experience, selectedProjects } from '../Objects/cvData';
import { FiChevronDown } from 'react-icons/fi';

const MEDALS = ['Gold', 'Silver'];

const Job = ({ job, index }) => {
	const [open, setOpen] = useState(index === 0);
	const shown = open ? job.points : job.points.slice(0, 3);

	return (
		<Reveal delay={index * 0.1} className='relative pl-7 md:pl-12'>
			<span className='node-pulse absolute left-0 top-6 h-[13px] w-[13px] rounded-full border border-[var(--spice)] bg-[#0b0220]'>
				<span className='absolute inset-[4px] rounded-full bg-[var(--spice)]' />
			</span>

			<div className='neon-frame relative overflow-hidden p-5 md:p-7'>
				<div className='absolute right-0 top-0 h-[1px] w-full bg-[linear-gradient(90deg,transparent,var(--spice),transparent)]' />

				<div className='flex flex-wrap items-start justify-between gap-4'>
					<div>
						<div className='flex flex-wrap items-center gap-2'>
							<span className='sticker sticker-pink'>{job.tag}</span>
							<span className='tag'>{MEDALS[index] || 'Bronze'} medal</span>
						</div>
						<h3 className='mt-3 font-display text-xl uppercase leading-tight tracking-[0.04em] text-[var(--sand)] md:text-2xl'>
							{job.role}
						</h3>
						<p className='mt-1 text-base text-[var(--water)]'>{job.focus}</p>
					</div>
					<div className='text-left md:text-right'>
						<p className='font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--gold)]'>
							{job.period}
						</p>
						<p className='mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--sand-dark)]'>
							{job.place}
						</p>
						<div className='mt-2 flex md:justify-end'>
							<Stars count={index === 0 ? 5 : 4} size={10} />
						</div>
					</div>
				</div>

				<div className='mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-[#f6ecff]/10 py-2.5'>
					<span className='font-display text-sm uppercase tracking-[0.08em] text-[var(--sand)]'>
						{job.company}
					</span>
					<span className='text-[var(--sand-dark)]'>/</span>
					<span className='font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--sand-dark)]'>
						{job.group}
					</span>
				</div>

				<p className='mt-4 text-base leading-relaxed text-[var(--sand-dim)] md:text-lg'>
					{job.summary}
				</p>

				<ul className='mt-4 space-y-2.5'>
					<AnimatePresence initial={false}>
						{shown.map((p, i) => (
							<motion.li
								key={p}
								initial={{ opacity: 0, height: 0 }}
								animate={{ opacity: 1, height: 'auto' }}
								exit={{ opacity: 0, height: 0 }}
								transition={{ duration: 0.35, delay: i * 0.02 }}
								className='flex gap-3 overflow-hidden'>
								<span className='mt-[3px] font-mono text-[9px] text-[var(--lime)]'>✓</span>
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
						data-cursor={open ? 'CUT' : 'BRIEF'}
						className='mt-5 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.24em] text-[var(--spice)] transition-opacity hover:opacity-70'>
						{open ? 'Hide briefing' : `Full briefing (${job.points.length})`}
						<FiChevronDown
							size={13}
							className={`transition-transform duration-500 ${open ? 'rotate-180' : ''}`}
						/>
					</button>
				)}

				<div className='mt-5 flex flex-wrap gap-1.5'>
					{job.stack.map((s) => (
						<span key={s} className='tag'>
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
		className='relative w-full overflow-hidden border-t border-[var(--spice)]/15 bg-[#08021a] py-24 md:py-32'>
		<div className='pointer-events-none absolute left-1/2 top-0 h-[620px] w-[620px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,194,71,0.08),transparent_70%)]' />

		<div className='relative mx-auto w-full max-w-[1120px] px-6 md:px-10'>
			<SectionTitle
				small='Missions 05'
				large='Job history'
				note='Two missions, one rule: find the truth in the data, then remove the cause.'
				avatar={avatars.experience}
			/>

			<div className='relative mt-14'>
				<div className='absolute bottom-0 left-[6px] top-2 w-[2px] timeline-spine md:left-[10px]' />
				<div className='space-y-6'>
					{experience.map((job, i) => (
						<Job key={job.id} job={job} index={i} />
					))}
				</div>
			</div>

			{/* selected builds */}
			<div className='mt-20'>
				<Reveal className='mb-8 flex items-center gap-4'>
					<span className='eyebrow'>Side missions</span>
					<span className='hairline flex-1' />
				</Reveal>

				<div className='grid gap-5 md:grid-cols-2'>
					{selectedProjects.map((p, i) => (
						<Reveal key={p.id} delay={i * 0.1}>
							<div className='group neon-frame h-full p-6'>
								<div className='flex items-start justify-between gap-4'>
									<h4 className='font-display text-base uppercase leading-snug tracking-[0.06em] text-[var(--sand)]'>
										{p.title}
									</h4>
									<span className='shrink-0 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--gold)]'>
										{p.period}
									</span>
								</div>
								<ul className='mt-4 space-y-2.5'>
									{p.points.map((pt) => (
										<li key={pt} className='flex gap-2.5'>
											<span className='mt-[3px] font-mono text-[9px] text-[var(--water)]'>▸</span>
											<span className='font-mono text-[10px] leading-relaxed tracking-wide text-[var(--sand-dim)]'>
												{pt}
											</span>
										</li>
									))}
								</ul>
								<div className='mt-5 flex flex-wrap gap-1.5'>
									{p.stack.map((s) => (
										<span key={s} className='tag'>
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
