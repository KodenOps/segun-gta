import React from 'react';
import { profile } from '../Objects/cvData';
import { FaMedium, FaLinkedinIn, FaBehance, FaGithub } from 'react-icons/fa';
import { Stars } from '../Components/Motion';

const Footer = () => {
	const year = new Date().getFullYear();
	return (
		<footer className='relative w-full overflow-hidden border-t border-[var(--spice)]/25 bg-[#060111]'>
			<div className='pointer-events-none absolute inset-x-0 bottom-0 h-[220px] bg-[radial-gradient(ellipse_at_50%_130%,rgba(255,46,136,0.35),transparent_65%)]' />

			<div className='relative mx-auto flex w-full max-w-[1240px] flex-col gap-8 px-6 py-12 md:px-10'>
				<div className='flex flex-col items-start justify-between gap-6 md:flex-row md:items-end'>
					<div>
						<p className='font-logo flicker text-[clamp(2rem,5vw,3.4rem)] italic leading-none text-[var(--gold)] [text-shadow:0_0_34px_rgba(255,194,71,0.55),0_0_70px_rgba(255,46,136,0.35)]'>
							Mission complete
						</p>
						<p className='mt-3 font-mono text-[9px] uppercase tracking-[0.26em] text-[var(--sand-dark)]'>
							{profile.name} · {profile.role} · {profile.location}
						</p>
						<div className='mt-3'>
							<Stars count={5} size={12} />
						</div>
					</div>

					<div className='flex items-center gap-3'>
						{[
							{ href: profile.linkedin, icon: FaLinkedinIn, label: 'LinkedIn' },
							{ href: profile.medium, icon: FaMedium, label: 'Medium' },
							{ href: profile.behance, icon: FaBehance, label: 'Behance' },
							{ href: 'https://github.com/KodenOps', icon: FaGithub, label: 'GitHub' },
						].map((s) => {
							const Icon = s.icon;
							return (
								<a
									key={s.label}
									href={s.href}
									target='_blank'
									rel='noreferrer'
									aria-label={s.label}
									data-cursor={s.label}
									className='flex h-10 w-10 items-center justify-center border border-[#f6ecff]/15 text-[var(--sand-dim)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--spice)] hover:text-[var(--spice)]'>
									<Icon size={15} />
								</a>
							);
						})}
					</div>
				</div>

				<div className='hairline' />

				<div className='flex flex-col items-start justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.22em] text-[var(--sand-dark)] md:flex-row md:items-center'>
					<p>© {year} {profile.name}. All rights reserved.</p>
					<p className='flex items-center gap-2'>
						<span className='h-1 w-1 rounded-full bg-[var(--spice)]' />
						Built in Leonida · React · Tailwind · Framer Motion
					</p>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
