import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DesignProjects from '../Components/DesignProject';
import DevProject from '../Components/DevProject';
import DevOpsProjects from '../Components/DevOpsProjects';
import { SectionTitle, Reveal } from '../Components/Motion';
import { garageTabs, radioStations } from '../Objects/viceData';
import { FiFigma } from 'react-icons/fi';
import { FaCode } from 'react-icons/fa';
import { IoInfinite } from 'react-icons/io5';

const ICONS = { dev: FaCode, design: FiFigma, devops: IoInfinite };

const Project = ({ modalIsOn, setmodalIsOn }) => {
	const [tab, setTab] = useState('dev');
	const station = radioStations.find((s) => s.id === tab) || radioStations[0];
	const Icon = ICONS[tab];

	return (
		<section
			id='project'
			className='relative w-full overflow-hidden border-t border-[var(--spice)]/15 bg-[var(--bg)] py-24 md:py-32'>
			<div className='pointer-events-none absolute left-0 top-1/4 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(62,233,255,0.1),transparent_70%)]' />

			<div className='relative mx-auto w-full max-w-[1240px] px-6 md:px-10'>
				<SectionTitle
					small='Garage 06'
					large='Pick a station'
					note='Three stations: builds, design work and logs. Tune one and the garage fills.'
				/>

				{/* radio dial */}
				<Reveal delay={0.1} className='mt-12'>
					<div className='radio-panel mx-auto max-w-[760px] p-4 md:p-5'>
						<div className='flex items-center justify-between gap-4'>
							<div className='flex items-center gap-3'>
								<span className='flex h-9 w-9 items-center justify-center rounded-full border border-[var(--spice)]/60 text-[var(--spice)]'>
									<Icon size={15} />
								</span>
								<div>
									<p className='font-mono text-[8px] uppercase tracking-[0.28em] text-[var(--water)]'>
										Now tuned
									</p>
									<p className='font-display text-sm uppercase tracking-[0.08em] text-[var(--sand)]'>
										{station.name} · {station.freq}
									</p>
								</div>
							</div>
							<div className='hidden items-end gap-[3px] sm:flex'>
								{Array.from({ length: 14 }).map((_, i) => (
									<motion.span
										key={i}
										className='w-[3px] bg-[var(--spice)]'
										animate={{ height: [`${5 + ((i * 7) % 20)}px`, `${12 + ((i * 11) % 22)}px`, `${5 + ((i * 7) % 20)}px`] }}
										transition={{ duration: 1.1 + (i % 4) * 0.2, repeat: Infinity, ease: 'easeInOut' }}
									/>
								))}
							</div>
						</div>

						<div className='radio-scan mt-4 h-[1px] w-full' />

						<div className='mt-4 grid gap-2 sm:grid-cols-3'>
							{garageTabs.map((t) => {
								const TIcon = ICONS[t.id];
								const on = tab === t.id;
								return (
									<button
										key={t.id}
										onClick={() => setTab(t.id)}
										data-cursor='TUNE'
										className={`group flex items-center justify-between border px-3 py-2.5 transition-all duration-400 ${
											on
												? 'border-[var(--spice)] bg-[var(--spice)]/12 text-[var(--sand)]'
												: 'border-[#f6ecff]/12 text-[var(--sand-dim)] hover:border-[var(--water)]/60 hover:text-[var(--sand)]'
										}`}>
										<span className='flex items-center gap-2'>
											<TIcon size={13} className={on ? 'text-[var(--spice)]' : 'text-[var(--water)]'} />
											<span className='font-mono text-[10px] uppercase tracking-[0.2em]'>{t.label}</span>
										</span>
										<span className='font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--sand-dark)]'>
											{on ? '▶ live' : t.note}
										</span>
									</button>
								);
							})}
						</div>

						<p className='mt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--sand-dark)]'>
							{station.line}
						</p>
					</div>
				</Reveal>

				<AnimatePresence mode='wait'>
					<motion.div
						key={tab}
						initial={{ opacity: 0, y: 18 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -12 }}
						transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
						className='mt-8'>
						{tab === 'dev' && <DevProject modalIsOn={modalIsOn} setmodalIsOn={setmodalIsOn} />}
						{tab === 'design' && <DesignProjects modalIsOn={modalIsOn} setmodalIsOn={setmodalIsOn} />}
						{tab === 'devops' && <DevOpsProjects />}
					</motion.div>
				</AnimatePresence>
			</div>
		</section>
	);
};

export default Project;
