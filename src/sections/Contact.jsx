import React from 'react';
import Form from '../Components/Form';
import { SectionTitle, Reveal, Magnetic } from '../Components/Motion';
import { profile } from '../Objects/cvData';
import { FaWhatsapp, FaLinkedinIn, FaMedium, FaBehance } from 'react-icons/fa';
import { FiMail, FiPhone } from 'react-icons/fi';

const CHANNELS = [
	{ label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: FiMail },
	{ label: 'WhatsApp', value: profile.phone, href: profile.whatsapp, icon: FaWhatsapp },
	{ label: 'LinkedIn', value: 'femi-fadiya-segun-pelumi', href: profile.linkedin, icon: FaLinkedinIn },
	{ label: 'Medium', value: '@femifadiya.segun', href: profile.medium, icon: FaMedium },
	{ label: 'Behance', value: 'segunfadiya', href: profile.behance, icon: FaBehance },
];

const Contact = () => (
	<section
		id='contact'
		className='relative w-full overflow-hidden border-t border-[#1d160e] bg-[#080604] py-24 md:py-32'>
		<div className='pointer-events-none absolute inset-x-0 bottom-0 h-[420px] bg-[radial-gradient(ellipse_at_50%_120%,rgba(255,122,24,0.16),transparent_65%)]' />

		<div className='relative mx-auto w-full max-w-[1100px] px-6 md:px-10'>
			<SectionTitle
				small='Signal'
				large='Send a message'
				note='All roads lead to me. Use a channel below, or leave a note in the form.'
			/>

			<div className='mt-14 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16'>
				{/* channels */}
				<div className='space-y-2'>
					{CHANNELS.map((c, i) => {
						const Icon = c.icon;
						return (
							<Reveal key={c.label} delay={i * 0.06}>
								<a
									href={c.href}
									target={c.href.startsWith('mailto') ? undefined : '_blank'}
									rel='noreferrer'
									data-cursor='OPEN'
									className='group flex items-center justify-between border border-[#241c12] bg-[#0b0906] px-5 py-4 transition-all duration-400 hover:border-[var(--spice)]/60 hover:bg-[#14100a]'>
									<span className='flex items-center gap-4'>
										<Icon size={16} className='text-[var(--spice)]' />
										<span className='flex flex-col'>
											<span className='font-mono text-[9px] uppercase tracking-[0.26em] text-[var(--sand-dark)]'>
												{c.label}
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

					<Reveal delay={0.35} className='pt-4'>
						<p className='font-serif-alt text-lg italic leading-relaxed text-[var(--sand-dim)]'>
							“A beginning is the time for taking the most delicate care.”
						</p>
						<p className='mt-2 font-mono text-[9px] uppercase tracking-[0.26em] text-[var(--sand-dark)]'>
							Tell me what you want to build.
						</p>
					</Reveal>
				</div>

				{/* form */}
				<Reveal delay={0.15}>
					<div className='hud hud-corners relative p-6 md:p-8'>
						<div className='mb-6 flex items-center justify-between'>
							<h3 className='font-display text-base uppercase tracking-[0.14em] text-[var(--sand)]'>
								Transmission
							</h3>
							<span className='flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--spice)]'>
								<span className='h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--spice)]' />
								open
							</span>
						</div>
						<Form />
						<p className='mt-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-[var(--sand-dark)]'>
							Your message goes straight to my inbox. No middlemen, no worms.
						</p>
					</div>
				</Reveal>
			</div>

			<Reveal delay={0.2} className='mt-16 flex justify-center'>
				<Magnetic>
					<a href={`mailto:${profile.email}`} data-cursor='MAIL' className='btn-sietch'>
						<FiPhone size={14} />
						Start a conversation
					</a>
				</Magnetic>
			</Reveal>
		</div>
	</section>
);

export default Contact;
