import React from 'react';
import { profile } from '../Objects/cvData';
import { FaMedium, FaLinkedinIn, FaBehance, FaGithub } from 'react-icons/fa';

const Footer = () => {
	const year = new Date().getFullYear();
	return (
		<footer className='relative w-full overflow-hidden border-t border-[#241c12] bg-[#050403]'>
			<div className='mx-auto flex w-full max-w-[1240px] flex-col gap-8 px-6 py-12 md:px-10'>
				<div className='flex flex-col items-start justify-between gap-6 md:flex-row md:items-end'>
					<div>
						<p className='font-display text-[clamp(1.6rem,4vw,2.6rem)] uppercase leading-none tracking-[0.08em] sand-text'>
							The spice must flow
						</p>
						<p className='mt-3 font-mono text-[9px] uppercase tracking-[0.28em] text-[var(--sand-dark)]'>
							{profile.name} · {profile.role} · {profile.location}
						</p>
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
									className='flex h-10 w-10 items-center justify-center border border-[#2b2115] text-[var(--sand-dim)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--spice)] hover:text-[var(--spice)]'>
									<Icon size={15} />
								</a>
							);
						})}
					</div>
				</div>

				<div className='hairline' />

				<div className='flex flex-col items-start justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.24em] text-[var(--sand-dark)] md:flex-row md:items-center'>
					<p>© {year} {profile.name}. All rights reserved.</p>
					<p className='flex items-center gap-2'>
						<span className='h-1 w-1 rounded-full bg-[var(--spice)]' />
						Built in the desert · React · Tailwind · Framer Motion
					</p>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
