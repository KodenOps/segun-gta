import React from 'react';
import { Link } from 'react-router-dom';
import { FiActivity, FiArrowUpRight, FiCode, FiCoffee } from 'react-icons/fi';
import { Reveal, SectionTitle, TiltCard } from '../Components/Motion';
import { avatars } from '../Objects/avatars';
import { garageProjects, sideGigs } from '../Objects/garageProjects';

export const ProjectArt = ({ project }) => {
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

const ProjectCard = ({ project, delay = 0 }) => {
	const Icon = project.icon;
	return (
		<Reveal delay={delay} className='h-full'>
			<TiltCard strength={4} className='h-full'>
				<Link
					to={`/projects/${project.id}`}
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
							<span className='text-[var(--spice)]'>
								{project.status === 'SIDE GIG' ? 'Read the story' : 'Read case file'}
							</span>
						</div>
					</div>
				</Link>
			</TiltCard>
		</Reveal>
	);
};

const Project = () => {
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
					{garageProjects.map((project, index) => (
						<ProjectCard key={project.id} project={project} delay={index * 0.08} />
					))}
				</div>

				{/* Side gigs */}
				<div id='side-gigs' className='relative mt-24 scroll-mt-24 border-t border-[var(--spice)]/15 pt-16'>
					<div className='flex flex-col gap-6 md:flex-row md:items-end md:justify-between'>
						<div>
							<div className='flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.24em] text-[var(--water)]'>
								<FiCode size={14} />
								Side gigs · Web development
							</div>
							<h2 className='mt-3 font-display text-[clamp(1.8rem,4.5vw,3rem)] uppercase leading-tight tracking-[0.04em] text-[var(--sand)]'>
								For fun, and for people
							</h2>
						</div>
						<p className='max-w-md text-sm leading-relaxed text-[var(--sand-dim)]'>
							By the side, I build websites for people. It keeps my front-end skills sharp and
							it is how I have fun outside of reliability work. Open any card for the story,
							the build steps, the live site and the repo.
						</p>
					</div>

					<div className='mt-8 flex flex-wrap items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--sand-dark)]'>
						<FiCoffee size={13} className='text-[var(--gold)]' />
						What I do for fun: design, code, ship, then tweak the small details.
					</div>

					<div className='mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3'>
						{sideGigs.map((project, index) => (
							<ProjectCard key={project.id} project={project} delay={index * 0.08} />
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default Project;
