import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from '../assets/project-diagram.png';
import { AnimatePresence, motion } from 'framer-motion';
import {
	FiActivity,
	FiAlertTriangle,
	FiArrowUpRight,
	FiBookOpen,
	FiCheck,
	FiGitBranch,
	FiLayers,
	FiServer,
	FiShield,
	FiTarget,
	FiX,
	FiZap,
} from 'react-icons/fi';
import { Reveal, SectionTitle, TiltCard } from '../Components/Motion';
import { avatars } from '../Objects/avatars';
import { garageProjects } from '../Objects/garageProjects';

const SECTIONS = [
	{ key: 'problem', label: 'The problem', icon: FiTarget },
	{ key: 'brainstorming', label: 'Brainstorming', icon: FiZap },
	{ key: 'decisions', label: 'Key decisions', icon: FiShield },
];

const ProjectArt = ({ project }) => {
	const Icon = project.icon;

	return (
		<div className={`relative flex h-44 items-center justify-center overflow-hidden border border-[var(--water)]/20 bg-[#09031a] ${project.artClass}`}>
			<div className='starfield absolute inset-0 opacity-30' />
			<div className='absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(62,233,255,0.12),transparent_58%)]' />
			<div className='absolute left-4 top-4 font-mono text-[8px] uppercase tracking-[0.24em] text-[var(--water)]'>
				{project.code} {'//'} SYSTEM FILE
			</div>
			<div className='relative flex h-20 w-20 items-center justify-center rounded-full border border-[var(--spice)]/60 bg-[#10051e]/90 text-[var(--spice)] shadow-[0_0_34px_rgba(255,46,136,0.22)]'>
				<Icon size={34} strokeWidth={1.2} />
				<span className='absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border border-[var(--water)]/60 bg-[#08021a] text-[var(--water)]'>
					<FiActivity size={13} />
				</span>
			</div>
			<div className='absolute bottom-4 left-4 right-4 flex items-center gap-1.5'>
				{project.tools.slice(0, 5).map((tool, index) => (
					<span
						key={tool}
						className={`h-1 flex-1 ${index % 2 === 0 ? 'bg-[var(--spice)]/70' : 'bg-[var(--water)]/50'}`}
					/>
				))}
			</div>
			<span className='absolute bottom-7 right-4 font-mono text-[7px] uppercase tracking-[0.2em] text-[var(--sand-dark)]'>
				{project.status}
			</span>
		</div>
	);
};

const ProjectPreview = ({ project, onClose }) => {
	const dialogRef = useRef(null);
	const ProjectIcon = project.icon;

	useEffect(() => {
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		dialogRef.current?.focus();

		const onKeyDown = (event) => {
			if (event.key === 'Escape') onClose();
		};
		window.addEventListener('keydown', onKeyDown);

		return () => {
			document.body.style.overflow = previousOverflow;
			window.removeEventListener('keydown', onKeyDown);
		};
	}, [onClose]);

	return createPortal(
		<AnimatePresence>
			<motion.div
				className='fixed inset-0 z-[10000] overflow-y-auto bg-[#05010d]/95 px-4 py-5 backdrop-blur-md sm:px-8 sm:py-8'
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				exit={{ opacity: 0 }}
				onMouseDown={(event) => {
					if (event.target === event.currentTarget) onClose();
				}}>
				<motion.div
					ref={dialogRef}
					role='dialog'
					aria-modal='true'
					aria-labelledby='project-preview-title'
					tabIndex={-1}
					className='hud hud-corners relative mx-auto min-h-full w-full max-w-[1080px] overflow-hidden outline-none'
					initial={{ opacity: 0, y: 28, scale: 0.98 }}
					animate={{ opacity: 1, y: 0, scale: 1 }}
					exit={{ opacity: 0, y: 18, scale: 0.98 }}
					transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
					<div className='sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[var(--spice)]/25 bg-[#0b0319]/95 px-5 py-4 backdrop-blur-xl sm:px-8'>
						<div className='flex items-center gap-3'>
							<span className='flex h-9 w-9 items-center justify-center border border-[var(--water)]/40 text-[var(--water)]'>
								<ProjectIcon size={17} />
							</span>
							<div>
								<p className='font-mono text-[8px] uppercase tracking-[0.26em] text-[var(--water)]'>
									Garage file {project.code}
								</p>
								<p className='font-mono text-[8px] uppercase tracking-[0.16em] text-[var(--sand-dark)]'>
									{project.status}
								</p>
							</div>
						</div>
						<button
							type='button'
							onClick={onClose}
							aria-label='Close project preview'
							className='flex h-10 items-center gap-2 border border-[var(--spice)]/50 px-3 font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--sand)] transition-colors hover:bg-[var(--spice)]/15'>
							<FiX size={15} />
							Close file
						</button>
					</div>

					<div className='px-5 py-8 sm:px-8 md:px-12 md:py-12'>
						<div className='grid gap-8 md:grid-cols-[1fr_0.85fr] md:items-center'>
							<div>
								<div className='mb-4 flex flex-wrap items-center gap-2'>
									<span className='sticker sticker-pink'>Project outline</span>
									<span className='tag'>{project.period}</span>
								</div>
								<h2
									id='project-preview-title'
									className='font-display text-[clamp(1.7rem,5vw,3.2rem)] uppercase leading-tight tracking-[0.04em] text-[var(--sand)]'>
									{project.title}
								</h2>
								<p className='mt-4 max-w-2xl leading-relaxed text-[var(--sand-dim)]'>
									{project.summary}
								</p>
							</div>
							<ProjectArt project={project} />
						</div>

						<div className='mt-8 border-y border-[#f6ecff]/10 py-5'>
							<div className='mb-3 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.22em] text-[var(--water)]'>
								<FiLayers size={13} />
								Tools in the loadout
							</div>
							<div className='flex flex-wrap gap-2'>
								{project.tools.map((tool) => (
									<span key={tool} className='tag'>
										{tool}
									</span>
								))}
							</div>
						</div>

						<div className='mt-8 grid gap-4 md:grid-cols-3'>
							{SECTIONS.map(({ key, label, icon: SectionIcon }) => (
								<section key={key} className='hud hud-corners min-h-full p-5'>
									<div className='mb-3 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--spice)]'>
										<SectionIcon size={14} />
										{label}
									</div>
									<p className='text-sm leading-relaxed text-[var(--sand-dim)]'>
										{project[key]}
									</p>
								</section>
							))}
						</div>

						<section className='mt-4 border border-[var(--water)]/20 bg-[#09031a]/80 p-5 sm:p-6'>
							<div className='mb-5 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.22em] text-[var(--water)]'>
								<FiGitBranch size={14} />
								Implementation route
							</div>
							<ol className='grid gap-4 sm:grid-cols-2'>
								{project.implementation.map((step, index) => (
									<li key={step} className='flex gap-3'>
										<span className='flex h-7 w-7 shrink-0 items-center justify-center border border-[var(--spice)]/50 font-mono text-[9px] text-[var(--spice)]'>
											{String(index + 1).padStart(2, '0')}
										</span>
										<p className='pt-1 text-sm leading-relaxed text-[var(--sand-dim)]'>
											{step}
										</p>
									</li>
								))}
							</ol>
						</section>

						<section className='mt-4 border border-[#f6ecff]/10 bg-[#09031a] p-5 sm:p-6'>
							<div className='mb-5 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.22em] text-[var(--water)]'>
								<FiLayers size={14} />
								Architecture / process flow
							</div>
							<div className='overflow-x-auto border border-[var(--water)]/15 bg-[#05010d] p-2'>
								<img
									src={Image}
									alt='Architecture or process flow diagram for this project'
									className='h-auto w-full'
									width='1120'
									height='605'
									loading='lazy'
									onContextMenu={(event) => event.preventDefault()}
								/>
							</div>
							<p className='mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--sand-dark)]'>
								High-level view of the system parts and how data moves between them.
							</p>
						</section>

						<div className='mt-4 grid gap-4 md:grid-cols-2'>
							<section className='border border-[var(--gold)]/25 bg-[#10091a] p-5'>
								<div className='mb-3 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--gold)]'>
									<FiAlertTriangle size={14} />
									Challenges
								</div>
								<ul className='space-y-2'>
									{project.challenges.map((challenge) => (
										<li key={challenge} className='flex gap-2 text-sm leading-relaxed text-[var(--sand-dim)]'>
											<FiCheck className='mt-1 shrink-0 text-[var(--gold)]' size={13} />
											{challenge}
										</li>
									))}
								</ul>
							</section>
							<section className='border border-[var(--spice)]/25 bg-[#10051a] p-5'>
								<div className='mb-3 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--spice)]'>
									<FiBookOpen size={14} />
									Lesson learned
								</div>
								<p className='text-sm leading-relaxed text-[var(--sand-dim)]'>
									{project.lesson}
								</p>
							</section>
						</div>

						<div className='mt-4 flex gap-4 border-l-2 border-[var(--water)] bg-[var(--water)]/[0.04] p-5'>
							<FiServer className='mt-1 shrink-0 text-[var(--water)]' size={18} />
							<div>
								<h3 className='font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--water)]'>
									Bigger problem solved
								</h3>
								<p className='mt-2 text-sm leading-relaxed text-[var(--sand-dim)]'>
									{project.biggerProblem}
								</p>
							</div>
						</div>
					</div>
				</motion.div>
			</motion.div>
		</AnimatePresence>,
		document.body
	);
};

const Project = ({ modalIsOn, setmodalIsOn }) => {
	const [activeProject, setActiveProject] = useState(null);
	const closePreview = () => setmodalIsOn(false);

	return (
		<section
			id='project'
			className='relative w-full overflow-hidden border-t border-[var(--spice)]/15 bg-[var(--bg)] py-24 md:py-32'>
			<div className='pointer-events-none absolute left-0 top-1/4 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(62,233,255,0.1),transparent_70%)]' />
			<div className='pointer-events-none absolute right-0 top-2/3 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,46,136,0.09),transparent_70%)]' />

			<div className='relative mx-auto w-full max-w-[1240px] px-6 md:px-10'>
				<SectionTitle
					small='Garage 06 · Case files'
					large='Built for the mission'
					note='Two production projects and one clearly marked release-pipeline concept. Open a file for the problem, decisions, build steps and lessons.'
					avatar={avatars.project}
				/>

				<div className='mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3'>
					{garageProjects.map((project, index) => {
						const Icon = project.icon;
						return (
							<Reveal key={project.id} delay={index * 0.08} className='h-full'>
								<TiltCard strength={4} className='h-full'>
									<button
										type='button'
										onClick={() => {
											setActiveProject(project);
											setmodalIsOn(true);
										}}
										data-cursor='OPEN FILE'
										className='neon-frame group flex h-full w-full flex-col p-3 text-left transition-colors hover:border-[var(--spice)]/60'>
										<ProjectArt project={project} />
										<div className='flex flex-1 flex-col p-3 pb-2'>
											<div className='mb-3 flex items-center justify-between gap-3'>
												<span className='font-mono text-[8px] uppercase tracking-[0.2em] text-[var(--water)]'>
													{project.code} / {project.status}
												</span>
												<span className='flex h-8 w-8 items-center justify-center rounded-full border border-[var(--spice)]/30 text-[var(--spice)] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1'>
													<FiArrowUpRight size={15} />
												</span>
											</div>
											<h3 className='font-display text-lg uppercase leading-snug tracking-[0.06em] text-[var(--sand)]'>
												{project.title}
											</h3>
											<p className='mt-3 flex-1 text-sm leading-relaxed text-[var(--sand-dim)]'>
												{project.summary}
											</p>
											<div className='mt-5 flex flex-wrap gap-1.5'>
												{project.tools.slice(0, 3).map((tool) => (
													<span key={tool} className='tag'>
														{tool}
													</span>
												))}
												{project.tools.length > 3 && (
													<span className='tag'>+{project.tools.length - 3}</span>
												)}
											</div>
											<div className='mt-5 flex items-center justify-between border-t border-[#f6ecff]/10 pt-3 font-mono text-[8px] uppercase tracking-[0.2em]'>
												<span className='flex items-center gap-2 text-[var(--sand-dark)]'>
													<Icon size={12} />
													{project.period}
												</span>
												<span className='text-[var(--spice)]'>Read case file</span>
											</div>
										</div>
									</button>
								</TiltCard>
							</Reveal>
						);
					})}
				</div>
			</div>

			{modalIsOn && activeProject && (
				<ProjectPreview project={activeProject} onClose={closePreview} />
			)}
		</section>
	);
};

export default Project;
