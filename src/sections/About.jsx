import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionTitle, Reveal, TiltCard, Glossary } from '../Components/Motion';
import { profile, glossary, education } from '../Objects/cvData';
import me from '../assets/me.png';
import me2 from '../assets/me2.png';
import me3 from '../assets/me3.png';
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { FaMedium, FaLinkedinIn } from 'react-icons/fa';

const FACTS = [
	{ top: 'Base', bottom: 'Lagos, Nigeria', link: undefined },
	{ top: 'Post', bottom: 'SRE / DevOps', link: undefined },
	{ top: 'Origin', bottom: 'Self taught dev', link: undefined },
	{ top: 'Open to', bottom: 'Web & dev gigs', link: undefined },
	{ top: 'Writes', bottom: 'Medium blog', link: profile.medium },
	{ top: 'Designs', bottom: 'Behance', link: profile.behance },
];

const About = () => {
	const [img, setImg] = useState(0);
	const images = [me, me2, me3];

	return (
		<section
			id='about'
			className='relative w-full overflow-hidden border-t border-[#1d160e] bg-[var(--bg)] py-24 md:py-32'>
			<div className='pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,122,24,0.10),transparent_70%)]' />

			<div className='relative mx-auto grid w-full max-w-[1240px] gap-14 px-6 md:px-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-20'>
				{/* portrait */}
				<Reveal className='order-2 lg:order-1'>
					<TiltCard className='hud hud-corners overflow-hidden p-3'>
						<div className='relative overflow-hidden'>
							<div className='absolute inset-0 z-[2] bg-[linear-gradient(180deg,transparent_55%,rgba(10,8,5,0.9))]' />
							<motion.img
								key={img}
								src={images[img]}
								alt='Segun Femi-Fadiya'
								initial={{ opacity: 0, scale: 1.06 }}
								animate={{ opacity: 1, scale: 1 }}
								transition={{ duration: 0.8 }}
								className='h-[420px] w-full object-cover object-top sepia-[0.35] saturate-[0.85] md:h-[520px]'
							/>
							<div className='absolute bottom-0 left-0 z-[3] w-full p-5'>
								<p className='font-mono text-[9px] uppercase tracking-[0.3em] text-[var(--spice)]'>
									Subject 001
								</p>
								<p className='font-display text-xl uppercase tracking-[0.14em] text-[var(--sand)]'>
									{profile.name}
								</p>
							</div>
						</div>
						<div className='mt-3 flex items-center justify-between px-1'>
							<div className='flex gap-2'>
								{images.map((_, i) => (
									<button
										key={i}
										onClick={() => setImg(i)}
										aria-label={`Portrait ${i + 1}`}
										className={`h-[3px] w-8 transition-all duration-500 ${
											img === i ? 'bg-[var(--spice)]' : 'bg-[#3a2d1c] hover:bg-[var(--sand-dim)]'
										}`}
									/>
								))}
							</div>
							<span className='font-mono text-[9px] uppercase tracking-[0.24em] text-[var(--sand-dark)]'>
								{String(img + 1).padStart(2, '0')} / 03
							</span>
						</div>
					</TiltCard>
				</Reveal>

				{/* text */}
				<div className='order-1 lg:order-2'>
					<SectionTitle small='About me' large='The Sietch' align='left' />

					<Reveal delay={0.1}>
						<p className='mt-8 font-serif-alt text-lg leading-[1.85] text-[var(--sand-dim)] md:text-xl'>
							I am a <span className='text-[var(--sand)]'>Site Reliability Engineer</span> at
							Stanbic IBTC Bank, part of the Standard Bank Group. I look after the reliability of
							300+ microservices on OpenShift and about 200 GB of telemetry a day. I correlate
							metrics, traces and logs to isolate the failing component, restore service fast and
							remove the cause.
						</p>
						<p className='mt-5 font-serif-alt text-lg leading-[1.85] text-[var(--sand-dim)] md:text-xl'>
							I pair <Glossary word='SLI / SLO' note={glossary.spice} /> practice with CI/CD and
							infrastructure automation. My record shows faster detection, fewer change-related
							incidents and less manual work. Before this I supported digital banking channels at
							Access Bank, where I learned to read the{' '}
							<Glossary word='records' note='SQL and Oracle transaction records. The desert keeps its own history.' />{' '}
							until the story was clear.
						</p>
					</Reveal>

					<Reveal delay={0.2} className='mt-8 grid gap-3 sm:grid-cols-2'>
						<a
							href={`mailto:${profile.email}`}
							className='group flex items-center gap-3 border border-[#2b2115] px-4 py-3 transition-colors hover:border-[var(--spice)]/60'>
							<FiMail className='text-[var(--spice)]' size={16} />
							<span className='truncate font-mono text-[11px] tracking-wide text-[var(--sand-dim)] group-hover:text-[var(--sand)]'>
								{profile.email}
							</span>
						</a>
						<a
							href={profile.linkedin}
							target='_blank'
							rel='noreferrer'
							className='group flex items-center gap-3 border border-[#2b2115] px-4 py-3 transition-colors hover:border-[var(--spice)]/60'>
							<FaLinkedinIn className='text-[var(--spice)]' size={15} />
							<span className='truncate font-mono text-[11px] tracking-wide text-[var(--sand-dim)] group-hover:text-[var(--sand)]'>
								LinkedIn profile
							</span>
						</a>
						<div className='flex items-center gap-3 border border-[#2b2115] px-4 py-3'>
							<FiPhone className='text-[var(--spice)]' size={15} />
							<span className='font-mono text-[11px] tracking-wide text-[var(--sand-dim)]'>
								{profile.phone}
							</span>
						</div>
						<div className='flex items-center gap-3 border border-[#2b2115] px-4 py-3'>
							<FiMapPin className='text-[var(--spice)]' size={15} />
							<span className='font-mono text-[11px] tracking-wide text-[var(--sand-dim)]'>
								{profile.location}
							</span>
						</div>
					</Reveal>

					<Reveal delay={0.3} className='mt-10'>
						<div className='mb-4 flex items-center gap-3'>
							<span className='eyebrow'>Field notes</span>
							<span className='hairline flex-1' />
						</div>
						<div className='grid grid-cols-2 gap-2 sm:grid-cols-3'>
							{FACTS.map((f) => {
								const inner = (
									<div className='group relative h-full border border-[#2b2115] bg-[#100c07] px-3 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--spice)]/60'>
										<p className='font-mono text-[8px] uppercase tracking-[0.24em] text-[var(--sand-dark)]'>
											{f.top}
										</p>
										<p className='mt-1 font-display text-[11px] uppercase tracking-[0.1em] text-[var(--sand)]'>
											{f.bottom}
										</p>
									</div>
								);
								return f.link ? (
									<a key={f.top} href={f.link} target='_blank' rel='noreferrer'>
										{inner}
									</a>
								) : (
									<div key={f.top}>{inner}</div>
								);
							})}
						</div>
					</Reveal>

					<Reveal delay={0.35} className='mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--sand-dark)]'>
						<span className='flex items-center gap-2'>
							<FaMedium size={12} className='text-[var(--spice)]' />
							<a href={profile.medium} target='_blank' rel='noreferrer' className='hover:text-[var(--sand)]'>
								Medium
							</a>
						</span>
						<span>{education.degree}</span>
						<span className='text-[var(--sand-dark)]/60'>{education.school}</span>
					</Reveal>
				</div>
			</div>
		</section>
	);
};

export default About;
