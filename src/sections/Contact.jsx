import React from 'react';
import Form from '../Components/Form';
import { SectionTitle, Reveal, Magnetic } from '../Components/Motion';
import { profile } from '../Objects/cvData';
import { FaWhatsapp, FaLinkedinIn, FaMedium, FaBehance } from 'react-icons/fa';
import { FiMail, FiPhone } from 'react-icons/fi';

const CHANNELS = [
	{ label: 'E-mail', value: profile.email, href: `mailto:${profile.email}`, icon: FiMail, note: 'Best for work' },
	{ label: 'Phone', value: profile.phone, href: profile.whatsapp, icon: FaWhatsapp, note: 'Lagos hours' },
	{ label: 'LinkedIn', value: 'femi-fadiya-segun-pelumi', href: profile.linkedin, icon: FaLinkedinIn, note: 'Full history' },
	{ label: 'Medium', value: '@femifadiya.segun', href: profile.medium, icon: FaMedium, note: 'Field notes' },
	{ label: 'Behance', value: 'segunfadiya', href: profile.behance, icon: FaBehance, note: 'Design work' },
];

const Contact = () => (
	<section
		id='contact'
		className='relative w-full overflow-hidden border-t border-[var(--spice)]/15 bg-[var(--bg)] py-24 md:py-32'>
		<div className='pointer-events-none absolute inset-x-0 bottom-0 h-[460px] bg-[radial-gradient(ellipse_at_50%_120%,rgba(255,46,136,0.24),transparent_65%)]' />
		<div className='pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[repeating-linear-gradient(90deg,var(--water)_0_18px,transparent_18px_36px)] opacity-40' />

		<div className='relative mx-auto w-full max-w-[1120px] px-6 md:px-10'>
			<SectionTitle
				small='Payphone 08'
				large='Make the call'
				note='All lines lead to me. Pick a channel, or drop a message in the box.'
			/>

			<div className='mt-14 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16'>
				{/* contacts */}
				<div className='space-y-2'>
					{CHANNELS.map((c, i) => {
						const Icon = c.icon;
						return (
							<Reveal key={c.label} delay={i * 0.06}>
								<a
									href={c.href}
									target={c.href.startsWith('mailto') ? undefined : '_blank'}
									rel='noreferrer'
									data-cursor='CALL'
									className='group flex items-center justify-between border border-[#f6ecff]/10 bg-[#0d0420] px-4 py-3.5 transition-all duration-300 hover:border-[var(--spice)]/60 hover:bg-[#150a2a]'>
									<span className='flex items-center gap-4'>
										<span className='flex h-8 w-8 items-center justify-center rounded-full border border-[var(--water)]/30 text-[var(--water)] transition-colors group-hover:border-[var(--spice)]/60 group-hover:text-[var(--spice)]'>
											<Icon size={14} />
										</span>
										<span className='flex flex-col'>
											<span className='font-mono text-[8px] uppercase tracking-[0.26em] text-[var(--sand-dark)]'>
												{c.label} · {c.note}
											</span>
											<span className='mt-0.5 font-mono text-[11px] tracking-wide text-[var(--sand-dim)] group-hover:text-[var(--sand)]'>
												{c.value}
											</span>
										</span>
									</span>
									<span className='font-mono text-[11px] text-[var(--sand-dark)] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[var(--spice)]'>
										↗
									</span>
								</a>
							</Reveal>
						);
					})}

					<Reveal delay={0.32} className='pt-3'>
						<div className='border-l-2 border-[var(--spice)] pl-4'>
							<p className='text-lg italic leading-relaxed text-[var(--sand-dim)]'>
								“Every problem is a door. The logs usually hold the key.”
							</p>
							<p className='mt-2 font-mono text-[9px] uppercase tracking-[0.24em] text-[var(--sand-dark)]'>
								Tell me what you want to build.
							</p>
						</div>
					</Reveal>
				</div>

				{/* message box */}
				<Reveal delay={0.15}>
					<div className='hud hud-corners relative p-6 md:p-8'>
						<div className='mb-2 flex items-center justify-between'>
							<h3 className='font-display text-base uppercase tracking-[0.1em] text-[var(--sand)]'>
								Answering machine
							</h3>
							<span className='flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--lime)]'>
								<span className='h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--lime)]' />
								recording
							</span>
						</div>
						<p className='mb-5 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--sand-dark)]'>
							Leave your name, address and the job.
						</p>
						<Form />
						<p className='mt-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-[var(--sand-dark)]'>
							Your message goes straight to my inbox. No middlemen.
						</p>
					</div>
				</Reveal>
			</div>

			<Reveal delay={0.2} className='mt-16 flex justify-center'>
				<Magnetic>
					<a href={`mailto:${profile.email}`} data-cursor='CALL' className='btn-sietch'>
						<FiPhone size={14} />
						Start a conversation
					</a>
				</Magnetic>
			</Reveal>
		</div>
	</section>
);

export default Contact;
