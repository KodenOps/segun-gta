import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
	FiAlertTriangle,
	FiArrowLeft,
	FiArrowRight,
	FiArrowUpRight,
	FiBookOpen,
	FiCheck,
	FiCheckCircle,
	FiClock,
	FiGitBranch,
	FiGithub,
	FiLayers,
	FiServer,
	FiShield,
	FiTarget,
	FiTrendingUp,
	FiZap,
} from 'react-icons/fi';
import { MdCloudDownload } from 'react-icons/md';
import { motion } from 'framer-motion';
import CursorHUD from '../Components/CursorHUD';
import Particles from '../Components/Particles';
import cv from '../assets/doc/Segun_Femi-Fadiya_SRE_support.pdf';
import { projectDiagram } from '../Components/projectArt';
import { ProjectArt } from './Project';
import { allProjects } from '../Objects/garageProjects';

const BRIEFS = [
	{ key: 'problem', label: 'The problem', icon: FiTarget, tone: 'gold' },
	{ key: 'brainstorming', label: 'Brainstorming', icon: FiZap, tone: 'water' },
	{ key: 'decisions', label: 'Key decisions', icon: FiShield, tone: 'spice' },
];

const TONES = {
	gold: 'text-[var(--gold)] border-[var(--gold)]/30',
	water: 'text-[var(--water)] border-[var(--water)]/30',
	spice: 'text-[var(--spice)] border-[var(--spice)]/30',
};

const SectionHead = ({ icon: Icon, label, title }) => (
	<div className='mb-5'>
		<div className='flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.22em] text-[var(--water)]'>
			<Icon size={14} />
			{label}
		</div>
		{title && (
			<h2 className='mt-2 font-display text-xl uppercase tracking-[0.06em] text-[var(--sand)] sm:text-2xl'>
				{title}
			</h2>
		)}
	</div>
);

const ProjectPage = () => {
	const { projectId } = useParams();
	const project = allProjects.find((item) => item.id === projectId);

	useEffect(() => {
		window.scrollTo(0, 0);
	}, [projectId]);

	if (!project) {
		return (
			<div className='vice-grain crt-lines relative flex min-h-screen w-full flex-col items-center justify-center bg-[var(--bg)] px-6 text-center'>
				<CursorHUD />
				<Particles />
				<p className='font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--water)]'>
					Garage archive // file not found
				</p>
				<h1 className='mt-4 font-display text-3xl uppercase tracking-[0.06em] text-[var(--sand)] sm:text-5xl'>
					This case file is missing
				</h1>
				<p className='mt-4 max-w-md text-sm leading-relaxed text-[var(--sand-dim)]'>
					The project you asked for is not in the garage. Go back to the case files and pick
					another one.
				</p>
				<a
					href='/#project'
					className='btn-sietch mt-8'
					data-cursor='BACK'>
					<FiArrowLeft size={16} />
					Back to projects
				</a>
			</div>
		);
	}

	const ProjectIcon = project.icon;
	const index = allProjects.findIndex((item) => item.id === project.id);
	const nextProject = allProjects[(index + 1) % allProjects.length];
	const isSideGig = project.status === 'SIDE GIG';

	return (
		<div className='vice-grain crt-lines relative min-h-screen w-full overflow-x-hidden bg-[var(--bg)]'>
			<CursorHUD />
			<Particles />

			<header className='sticky top-0 z-[180] border-b border-[var(--spice)]/25 bg-[rgba(10,4,24,0.86)] backdrop-blur-xl'>
				<div className='mx-auto flex h-[70px] w-full max-w-[1180px] items-center justify-between gap-4 px-5 md:px-8'>
					<a href='/#project' className='group flex items-center gap-3' data-cursor='BACK'>
						<span className='relative flex h-9 w-9 items-center justify-center'>
							<span className='absolute inset-0 rounded-full border border-[var(--water)]/50 transition-transform duration-700 group-hover:rotate-90' />
							<span className='absolute inset-[5px] rounded-full border border-[var(--spice)]/50' />
							<span className='h-1.5 w-1.5 rounded-full bg-[var(--spice)] shadow-[0_0_12px_2px_rgba(255,46,136,0.9)]' />
						</span>
						<span className='flex flex-col leading-none'>
							<span className='font-logo text-xl italic text-[var(--sand)]'>Segun</span>
							<span className='font-mono text-[7px] uppercase tracking-[0.34em] text-[var(--water)]'>
								{isSideGig ? 'Side gig' : 'Case file'} {project.code}
							</span>
						</span>
					</a>
					<div className='flex items-center gap-3'>
						{project.repo && (
							<a
								href={project.repo}
								target='_blank'
								rel='noreferrer'
								className='btn-ghost !px-4 !py-2.5 !text-[10px]'
								data-cursor='REPO'>
								<FiGithub size={15} />
								Repo
							</a>
						)}
						<a
							href={cv}
							target='_blank'
							rel='noreferrer'
							className='btn-sietch hidden !px-4 !py-2.5 !text-[10px] sm:inline-flex'
							data-cursor='CV'>
							<MdCloudDownload size={15} />
							Download CV
						</a>
					</div>
				</div>
			</header>

			<main className='relative mx-auto w-full max-w-[1180px] px-5 pb-24 pt-10 md:px-8 md:pt-14'>
				<div className='pointer-events-none absolute -left-40 top-0 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(62,233,255,0.12),transparent_70%)]' />
				<div className='pointer-events-none absolute -right-40 top-[40%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(255,46,136,0.1),transparent_70%)]' />

				<motion.div
					initial={{ opacity: 0, y: 18 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
					className='relative'>
					<a
						href={isSideGig ? '/#side-gigs' : '/#project'}
						className='inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.22em] text-[var(--sand-dim)] transition-colors hover:text-[var(--spice)]'>
						<FiArrowLeft size={13} />
						{isSideGig ? 'Back to side gigs' : 'All case files'}
					</a>

					<div className='mt-6 grid gap-8 md:grid-cols-[1.15fr_0.85fr] md:items-center'>
						<div>
							<div className='mb-4 flex flex-wrap items-center gap-2'>
								<span className='sticker sticker-pink'>
									{isSideGig ? 'Side gig' : 'Case file'} {project.code}
								</span>
								<span className='tag'>{project.status}</span>
								<span className='tag flex items-center gap-1.5'>
									<FiClock size={11} />
									{project.period}
								</span>
							</div>
							<h1 className='font-display text-[clamp(1.8rem,5.2vw,3.4rem)] uppercase leading-tight tracking-[0.04em] text-[var(--sand)]'>
								{project.title}
							</h1>
							<p className='mt-5 max-w-2xl text-base leading-relaxed text-[var(--sand-dim)]'>
								{project.summary}
							</p>
							<div className='mt-6 flex flex-wrap items-center gap-3'>
								{project.live && (
									<a
										href={project.live}
										target='_blank'
										rel='noreferrer'
										className='btn-sietch'
										data-cursor='LIVE'>
										<FiArrowUpRight size={16} />
										Visit live site
									</a>
								)}
								{project.repo && (
									<a
										href={project.repo}
										target='_blank'
										rel='noreferrer'
										className={project.live ? 'btn-ghost' : 'btn-sietch'}
										data-cursor='REPO'>
										<FiGithub size={16} />
										View repo
									</a>
								)}
								{project.showDiagram !== false && (
									<a href='#architecture' className='btn-ghost' data-cursor='FLOW'>
										<FiGitBranch size={15} />
										See the flow
									</a>
								)}
							</div>
						</div>

						<div className='hud hud-corners relative p-4'>
							<ProjectArt project={project} />
							<div className='mt-4 grid grid-cols-3 gap-2'>
								{project.outcome.map((item) => (
									<div
										key={item.label}
										className='border border-[#f6ecff]/10 bg-[#09031a]/70 p-2.5 text-center'>
										<p className='font-display text-lg leading-none text-[var(--spice)]'>
											{item.value}
										</p>
										<p className='mt-1 font-mono text-[7px] uppercase tracking-[0.14em] text-[var(--sand)]'>
											{item.label}
										</p>
										<p className='mt-0.5 font-mono text-[6px] uppercase tracking-[0.1em] text-[var(--sand-dark)]'>
											{item.note}
										</p>
									</div>
								))}
							</div>
						</div>
					</div>
				</motion.div>

				{/* Mission brief strip */}
				<div className='relative mt-10 grid gap-3 border-y border-[#f6ecff]/10 py-5 sm:grid-cols-3'>
					<div className='flex items-start gap-3'>
						<span className='flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--water)]/40 text-[var(--water)]'>
							<ProjectIcon size={16} />
						</span>
						<div>
							<p className='font-mono text-[8px] uppercase tracking-[0.22em] text-[var(--sand-dark)]'>
								Mission focus
							</p>
							<p className='mt-1 text-sm text-[var(--sand-dim)]'>{project.focus}</p>
						</div>
					</div>
					<div className='flex items-start gap-3'>
						<span className='flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--spice)]/40 text-[var(--spice)]'>
							<FiClock size={16} />
						</span>
						<div>
							<p className='font-mono text-[8px] uppercase tracking-[0.22em] text-[var(--sand-dark)]'>
								Timeline
							</p>
							<p className='mt-1 text-sm text-[var(--sand-dim)]'>{project.period}</p>
						</div>
					</div>
					<div className='flex items-start gap-3'>
						<span className='flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--gold)]/40 text-[var(--gold)]'>
							<FiLayers size={16} />
						</span>
						<div>
							<p className='font-mono text-[8px] uppercase tracking-[0.22em] text-[var(--sand-dark)]'>
								Tools used
							</p>
							<p className='mt-1 text-sm text-[var(--sand-dim)]'>
								{project.tools.length} tools across the build
							</p>
						</div>
					</div>
				</div>

				{/* Problem, brainstorming, decisions */}
				<section className='relative mt-12'>
					<SectionHead
						icon={FiTarget}
						label='The story'
						title='Why this mission exists'
					/>
					<div className='grid gap-4 md:grid-cols-3'>
						{BRIEFS.map(({ key, label, icon: BriefIcon, tone }) => (
							<motion.section
								key={key}
								initial={{ opacity: 0, y: 16 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, margin: '-60px' }}
								transition={{ duration: 0.45 }}
								className='hud hud-corners min-h-full p-5'>
								<div
									className={`mb-3 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] ${TONES[tone] || ''}`}>
									<BriefIcon size={14} />
									{label}
								</div>
								<p className='text-sm leading-relaxed text-[var(--sand-dim)]'>
									{project[key]}
								</p>
							</motion.section>
						))}
					</div>
				</section>

				{/* Architecture / process flow */}
				{project.showDiagram !== false && (
				<section id='architecture' className='relative mt-12 scroll-mt-24'>
					<SectionHead
						icon={FiGitBranch}
						label='Architecture / process flow'
						title='How the pieces fit together'
					/>
					<div className='border border-[var(--water)]/20 bg-[#09031a]/80 p-4 sm:p-6'>
						<div className='overflow-x-auto border border-[var(--water)]/15 bg-[#05010d] p-2'>
							<img
								src={projectDiagram}
								alt={`Architecture and process flow diagram for ${project.title}`}
								className='h-auto w-full'
								width='1120'
								height='605'
								loading='lazy'
							/>
						</div>
						<p className='mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--sand-dark)]'>
							High-level view of the system parts and how data moves between them.
						</p>
					</div>
				</section>
				)}

				{/* Implementation route */}
				<section className='relative mt-12'>
					<SectionHead
						icon={FiServer}
						label='Implementation route'
						title='Steps that made it real'
					/>
					<ol className='relative space-y-4 border-l border-[var(--spice)]/25 pl-6'>
						{project.implementation.map((step, stepIndex) => (
							<li key={step} className='relative'>
								<span className='absolute -left-[37px] flex h-7 w-7 items-center justify-center border border-[var(--spice)]/50 bg-[#0b0319] font-mono text-[9px] text-[var(--spice)]'>
									{String(stepIndex + 1).padStart(2, '0')}
								</span>
								<div className='border border-[#f6ecff]/10 bg-[#10051a]/70 p-4'>
									<p className='text-sm leading-relaxed text-[var(--sand-dim)]'>{step}</p>
								</div>
							</li>
						))}
					</ol>
				</section>

				{/* Challenges and lesson */}
				<div className='relative mt-12 grid gap-4 md:grid-cols-2'>
					<section className='border border-[var(--gold)]/25 bg-[#10091a] p-5 sm:p-6'>
						<div className='mb-4 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--gold)]'>
							<FiAlertTriangle size={14} />
							Challenges
						</div>
						<ul className='space-y-3'>
							{project.challenges.map((challenge) => (
								<li
									key={challenge}
									className='flex gap-2 text-sm leading-relaxed text-[var(--sand-dim)]'>
									<FiCheck className='mt-1 shrink-0 text-[var(--gold)]' size={13} />
									{challenge}
								</li>
							))}
						</ul>
					</section>

					<section className='border border-[var(--spice)]/25 bg-[#10051a] p-5 sm:p-6'>
						<div className='mb-4 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--spice)]'>
							<FiBookOpen size={14} />
							Lesson learned
						</div>
						<p className='text-sm leading-relaxed text-[var(--sand-dim)]'>{project.lesson}</p>
					</section>
				</div>

				{/* Bigger problem solved */}
				<section className='relative mt-6 flex gap-4 border-l-2 border-[var(--water)] bg-[var(--water)]/[0.04] p-5 sm:p-6'>
					<FiTrendingUp className='mt-1 shrink-0 text-[var(--water)]' size={20} />
					<div>
						<h3 className='flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--water)]'>
							<FiCheckCircle size={14} />
							Bigger problem solved
						</h3>
						<p className='mt-2 text-sm leading-relaxed text-[var(--sand-dim)]'>
							{project.biggerProblem}
						</p>
					</div>
				</section>

				{/* Tools loadout */}
				<section className='relative mt-12'>
					<SectionHead icon={FiLayers} label='Tools in the loadout' title='What was used' />
					<div className='flex flex-wrap gap-2'>
						{project.tools.map((tool) => (
							<span key={tool} className='tag flex items-center gap-1.5'>
								<FiCheck size={11} />
								{tool}
							</span>
						))}
					</div>
				</section>

				{/* CTA + next project */}
				<div className='relative mt-14 flex flex-col gap-4 border-t border-[#f6ecff]/10 pt-8 sm:flex-row sm:items-center sm:justify-between'>
					<div className='flex flex-wrap gap-3'>
						{project.live && (
							<a
								href={project.live}
								target='_blank'
								rel='noreferrer'
								className='btn-sietch'
								data-cursor='LIVE'>
								<FiArrowUpRight size={16} />
								Visit live site
							</a>
						)}
						{project.repo && (
							<a
								href={project.repo}
								target='_blank'
								rel='noreferrer'
								className={project.live ? 'btn-ghost' : 'btn-sietch'}
								data-cursor='REPO'>
								<FiGithub size={16} />
								View repo
							</a>
						)}
						<a href='/#project' className='btn-ghost' data-cursor='BACK'>
							<FiArrowLeft size={15} />
							{isSideGig ? 'Back to side gigs' : 'Back to projects'}
						</a>
					</div>
					<Link
						to={`/projects/${nextProject.id}`}
						className='group flex items-center gap-3 text-right'
						data-cursor='NEXT'>
						<div>
							<p className='font-mono text-[8px] uppercase tracking-[0.22em] text-[var(--sand-dark)]'>
								Next case file
							</p>
							<p className='mt-1 font-display text-sm uppercase tracking-[0.08em] text-[var(--sand)] transition-colors group-hover:text-[var(--spice)]'>
								{nextProject.title}
							</p>
						</div>
						<span className='flex h-9 w-9 items-center justify-center rounded-full border border-[var(--spice)]/40 text-[var(--spice)] transition-transform duration-300 group-hover:translate-x-1'>
							<FiArrowRight size={15} />
						</span>
					</Link>
				</div>
			</main>
		</div>
	);
};

export default ProjectPage;
