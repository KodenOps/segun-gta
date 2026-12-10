import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { SectionTitle, Reveal, TiltCard, Glossary, Stars } from '../Components/Motion';
import { profile, education, metrics } from '../Objects/cvData';
import { playerStats } from '../Objects/viceData';
import { avatars } from '../Objects/avatars';
import me from '../assets/me.png';
import me2 from '../assets/me2.png';
import me3 from '../assets/me3.png';
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { FaMedium, FaLinkedinIn } from 'react-icons/fa';

const FACTS = [
	{ top: 'Base', bottom: 'Lagos, Nigeria' },
	{ top: 'Class', bottom: 'SRE / DevOps' },
	{ top: 'Origin', bottom: 'Self taught dev' },
	{ top: 'Open to', bottom: 'Web & dev gigs' },
	{ top: 'Writes', bottom: 'Medium blog', link: profile.medium },
	{ top: 'Designs', bottom: 'Behance', link: profile.behance },
];

const About = () => {
	const [img, setImg] = useState(0);
	const images = [me, me2, me3];

	/* change the portrait by itself every 5 seconds */
	useEffect(() => {
		const id = setInterval(() => setImg((i) => (i + 1) % images.length), 5000);
		return () => clearInterval(id);
	}, [img, images.length]);

	return (
		<section
			id='about'
			className='relative w-full overflow-hidden border-t border-[var(--spice)]/15 bg-[var(--bg)] py-24 md:py-32'>
			<div className='pointer-events-none absolute -left-40 top-10 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(62,233,255,0.12),transparent_70%)]' />
			<div className='pointer-events-none absolute -right-32 bottom-0 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(255,46,136,0.14),transparent_70%)]' />

			<div className='relative mx-auto grid w-full max-w-[1240px] gap-14 px-6 md:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-20'>
				{/* mugshot */}
				<Reveal className='order-2 lg:order-1'>
					<TiltCard className='hud overflow-hidden p-3'>
						<div className='mb-2 flex items-center justify-between px-1'>
							<span className='font-mono text-[8px] uppercase tracking-[0.28em] text-[var(--water)]'>
								Mugshot 001
							</span>
							<span className='font-mono text-[8px] uppercase tracking-[0.28em] text-[var(--sand-dark)]'>
								Leonida PD
							</span>
						</div>
						<div className='relative overflow-hidden border border-[#f6ecff]/10'>
							<div className='absolute inset-0 z-[2] bg-[linear-gradient(180deg,transparent_58%,rgba(6,1,17,0.94))]' />
							<div className='pointer-events-none absolute inset-x-0 top-0 z-[2] h-[3px] bg-[repeating-linear-gradient(90deg,var(--sand)_0_14px,transparent_14px_28px)] opacity-40' />
							<motion.img
								key={img}
								src={images[img]}
								alt='Segun Femi-Fadiya'
								initial={{ opacity: 0, scale: 1.06 }}
								animate={{ opacity: 1, scale: 1 }}
								transition={{ duration: 0.8 }}
								className='h-[420px] w-full object-cover object-top saturate-[1.05] md:h-[520px]'
							/>
							<div className='absolute bottom-0 left-0 z-[3] w-full p-5'>
								<p className='font-mono text-[9px] uppercase tracking-[0.3em] text-[var(--spice)]'>
									{profile.role}
								</p>
								<p className='font-display text-xl uppercase tracking-[0.06em] text-[var(--sand)]'>
									{profile.name}
								</p>
							</div>
							<span className='absolute bottom-3 right-3 z-[3] plate'>VC 1986</span>
						</div>
						<div className='mt-3 flex items-center justify-between px-1'>
							<div className='flex gap-2'>
								{images.map((_, i) => (
									<button
										key={i}
										onClick={() => setImg(i)}
										aria-label={`Portrait ${i + 1}`}
										className={`h-[3px] w-8 transition-all duration-500 ${
											img === i ? 'bg-[var(--spice)]' : 'bg-[#f6ecff]/20 hover:bg-[var(--sand-dim)]'
										}`}
									/>
								))}
							</div>
							<span className='font-mono text-[9px] uppercase tracking-[0.24em] text-[var(--sand-dark)]'>
								{String(img + 1).padStart(2, '0')} / 03
							</span>
						</div>
					</TiltCard>

					{/* stats */}
					<Reveal delay={0.12} className='hud mt-4 p-5'>
						<div className='mb-3 flex items-center justify-between'>
							<span className='font-mono text-[9px] uppercase tracking-[0.28em] text-[var(--gold)]'>
								Character stats
							</span>
							<Stars count={5} size={10} />
						</div>
						<div className='space-y-2.5'>
							{playerStats.map((s) => (
								<div key={s.label}>
									<div className='mb-1 flex items-baseline justify-between font-mono text-[9px] uppercase tracking-[0.14em]'>
										<span className='text-[var(--sand-dim)]'>{s.label}</span>
										<span className='text-[var(--sand)]'>{s.value}</span>
									</div>
									<div className='stat-bar'>
										<motion.span
											initial={{ width: 0 }}
											whileInView={{ width: `${s.value}%` }}
											viewport={{ once: true }}
											transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
										/>
									</div>
								</div>
							))}
						</div>
					</Reveal>
				</Reveal>

				{/* text */}
				<div className='order-1 lg:order-2'>
					<SectionTitle
						small='Character 02'
						large='Meet the operator'
						align='left'
						avatar={avatars.about}
					/>

					<Reveal delay={0.1}>
						<p className='mt-7 text-lg leading-[1.8] text-[var(--sand-dim)] md:text-xl'>
							I am a <span className='text-[var(--sand)]'>Site Reliability Engineer</span> at
							Stanbic IBTC Bank, part of the Standard Bank Group. I look after 300+ microservices
							on OpenShift and about 200 GB of telemetry a day. I read metrics, traces and logs
							to find the broken part, fix it fast and remove the cause.
						</p>
						<p className='mt-5 text-lg leading-[1.8] text-[var(--sand-dim)] md:text-xl'>
							I pair <Glossary word='SLI / SLO' note='Service level indicators and objectives: the promise that the city keeps running. Error budgets tell me when to slow down.' /> practice with
							CI/CD and infrastructure automation. Before this I supported digital banking
							channels at Access Bank, where I learned to read the{' '}
							<Glossary word='records' note='SQL and Oracle transaction records. The city keeps its own history.' />{' '}
							until the story was clear.
						</p>
					</Reveal>

					<Reveal delay={0.18} className='mt-8 grid gap-2 sm:grid-cols-2'>
						<a
							href={`mailto:${profile.email}`}
							className='group flex items-center gap-3 border border-[#f6ecff]/10 bg-[#130828] px-4 py-3 transition-colors hover:border-[var(--spice)]/60'>
							<FiMail className='text-[var(--spice)]' size={16} />
							<span className='truncate font-mono text-[11px] tracking-wide text-[var(--sand-dim)] group-hover:text-[var(--sand)]'>
								{profile.email}
							</span>
						</a>
						<a
							href={profile.linkedin}
							target='_blank'
							rel='noreferrer'
							className='group flex items-center gap-3 border border-[#f6ecff]/10 bg-[#130828] px-4 py-3 transition-colors hover:border-[var(--spice)]/60'>
							<FaLinkedinIn className='text-[var(--water)]' size={15} />
							<span className='truncate font-mono text-[11px] tracking-wide text-[var(--sand-dim)] group-hover:text-[var(--sand)]'>
								LinkedIn profile
							</span>
						</a>
						<div className='flex items-center gap-3 border border-[#f6ecff]/10 bg-[#130828] px-4 py-3'>
							<FiPhone className='text-[var(--gold)]' size={15} />
							<span className='font-mono text-[11px] tracking-wide text-[var(--sand-dim)]'>
								{profile.phone}
							</span>
						</div>
						<div className='flex items-center gap-3 border border-[#f6ecff]/10 bg-[#130828] px-4 py-3'>
							<FiMapPin className='text-[var(--lime)]' size={15} />
							<span className='font-mono text-[11px] tracking-wide text-[var(--sand-dim)]'>
								{profile.location}
							</span>
						</div>
					</Reveal>

					{/* rap sheet facts */}
					<Reveal delay={0.24} className='mt-10'>
						<div className='mb-4 flex items-center gap-3'>
							<span className='eyebrow'>Rap sheet</span>
							<span className='hairline flex-1' />
						</div>
						<div className='grid grid-cols-2 gap-2 sm:grid-cols-3'>
							{FACTS.map((f) => {
								const inner = (
									<div className='group relative h-full border border-[#f6ecff]/10 bg-[#100622] px-3 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--water)]/60'>
										<p className='font-mono text-[8px] uppercase tracking-[0.24em] text-[var(--sand-dark)]'>
											{f.top}
										</p>
										<p className='mt-1 font-display text-[11px] uppercase tracking-[0.08em] text-[var(--sand)]'>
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

					<Reveal delay={0.3} className='mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--sand-dark)]'>
						<span className='flex items-center gap-2'>
							<FaMedium size={12} className='text-[var(--spice)]' />
							<a href={profile.medium} target='_blank' rel='noreferrer' className='hover:text-[var(--sand)]'>
								Medium
							</a>
						</span>
						<span>{education.degree}</span>
						<span className='text-[var(--sand-dark)]/70'>{education.school}</span>
					</Reveal>

					{/* quick numbers */}
					<Reveal delay={0.34} className='mt-8 grid grid-cols-3 gap-2'>
						{metrics.slice(0, 3).map((m) => (
							<div key={m.label} className='border border-[#f6ecff]/10 bg-[#0d0420] px-3 py-3 text-center'>
								<p className='font-display text-xl text-[var(--gold)]'>
									{m.value}
									{m.suffix}
								</p>
								<p className='mt-1 font-mono text-[7px] uppercase leading-tight tracking-[0.14em] text-[var(--sand-dark)]'>
									{m.label}
								</p>
							</div>
						))}
					</Reveal>
				</div>
			</div>
		</section>
	);
};

export default About;
