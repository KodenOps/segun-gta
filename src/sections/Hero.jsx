import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Typewriter from 'typewriter-effect';
import Navigation from '../Components/Navigation';
import ViceSky from '../Components/ViceSky';
import { SplitText, Magnetic, Stars } from '../Components/Motion';
import { profile } from '../Objects/cvData';
import { playerStats } from '../Objects/viceData';
import cv from '../assets/doc/Femi_Fadiya_Segun Pelumi _ CV _sre_devops.pdf';
import { MdCloudDownload } from 'react-icons/md';
import { FiArrowDownRight } from 'react-icons/fi';

const PlayerCard = () => (
	<motion.div
		initial={{ opacity: 0, y: 40, rotate: -2 }}
		animate={{ opacity: 1, y: 0, rotate: -1.2 }}
		transition={{ duration: 1.1, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
		className='hud hud-corners w-full max-w-[360px] p-5'>
		<div className='mb-4 flex items-center justify-between'>
			<span className='font-mono text-[9px] uppercase tracking-[0.3em] text-[var(--water)]'>
				Player card
			</span>
			<Stars count={5} size={10} />
		</div>

		<div className='flex items-center gap-3 border-b border-[#f6ecff]/10 pb-4'>
			<div className='flex h-12 w-12 items-center justify-center border border-[var(--spice)]/60 bg-[var(--spice)]/10 font-display text-xl text-[var(--spice)]'>
				SF
			</div>
			<div>
				<p className='font-display text-base uppercase tracking-[0.1em] text-[var(--sand)]'>
					{profile.first} {profile.last.split('-')[0]}
				</p>
				<p className='font-mono text-[8px] uppercase tracking-[0.2em] text-[var(--sand-dark)]'>
					{profile.role} · {profile.location}
				</p>
			</div>
		</div>

		<div className='mt-4 space-y-2.5'>
			{playerStats.map((s, i) => (
				<div key={s.label}>
					<div className='mb-1 flex items-baseline justify-between font-mono text-[9px] uppercase tracking-[0.16em]'>
						<span className='text-[var(--sand-dim)]'>{s.label}</span>
						<span className='text-[var(--sand)]'>{s.value}</span>
					</div>
					<div className='stat-bar'>
						<motion.span
							initial={{ width: 0 }}
							animate={{ width: `${s.value}%` }}
							transition={{ duration: 1.3, delay: 1.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
						/>
					</div>
				</div>
			))}
		</div>

		<p className='mt-4 font-mono text-[8px] uppercase tracking-[0.2em] text-[var(--sand-dark)]'>
			Save slot 01 · 300+ services online
		</p>
	</motion.div>
);

const Hero = ({ modalIsOn, setmodalIsOn }) => {
	const ref = useRef(null);
	const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
	const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
	const lift = useTransform(scrollYProgress, [0, 1], [0, -110]);

	return (
		<section
			ref={ref}
			id='home'
			className='relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-[var(--bg)]'>
			<Navigation modalIsOn={modalIsOn} setmodalIsOn={setmodalIsOn} />
			<ViceSky shift={160} />

			<motion.div
				style={{ opacity: fade, y: lift }}
				className='relative z-[5] mx-auto flex w-full max-w-[1240px] flex-1 flex-col justify-center gap-12 px-6 pb-28 pt-28 md:px-10 md:pt-32 lg:flex-row lg:items-center lg:gap-16'>
				<div className='flex-1'>
					<motion.div
						initial={{ opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.9, delay: 0.3 }}
						className='mb-6 flex flex-wrap items-center gap-3'>
						<span className='sticker'>Now playing</span>
						<span className='eyebrow'>Vice City · Leonida · 2026</span>
					</motion.div>

					<h1 className='font-logo text-[clamp(3.1rem,10vw,7rem)] leading-[0.82] text-[var(--sand)]'>
						<span className='block drop-shadow-[0_0_50px_rgba(255,46,136,0.65)]'>
							<SplitText text={profile.first} letterClassName='chrome-text' delay={0.4} step={0.06} />
						</span>
						<span className='mt-1 block text-[clamp(1.5rem,4.4vw,3rem)] italic tracking-[0.02em] text-[var(--spice)] [text-shadow:0_0_30px_rgba(255,46,136,0.7)]'>
							<SplitText text={profile.last} delay={0.7} step={0.03} />
						</span>
					</h1>

					<div className='mt-6 flex min-h-[2.2rem] items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--gold)] md:text-[13px]'>
						<span className='text-[var(--water)]'>{'//'}</span>
						<Typewriter
							options={{
								strings: [
									'Site Reliability Engineer',
									'Incident Commander',
									'Observability Architect',
									'On-call at 3 a.m.',
								],
								autoStart: true,
								loop: true,
								delay: 45,
								deleteSpeed: 22,
							}}
						/>
					</div>

					<motion.p
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 1.2, delay: 1.15 }}
						className='mt-7 max-w-xl text-lg leading-relaxed text-[var(--sand-dim)] md:text-xl'>
						I keep 300+ microservices alive on OpenShift and read about 200 GB of telemetry a
						day. When the city goes dark, I find the failing part and bring it back.
					</motion.p>

					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.9, delay: 1.35 }}
						className='mt-9 flex flex-wrap items-center gap-4'>
						<Magnetic>
							<a href='#about' data-cursor='DRIVE' className='btn-sietch'>
								Start the game
								<FiArrowDownRight size={16} />
							</a>
						</Magnetic>
						<Magnetic>
							<a href={cv} target='_blank' rel='noreferrer' data-cursor='CV' className='btn-ghost'>
								<MdCloudDownload size={16} />
								Download CV
							</a>
						</Magnetic>
					</motion.div>

					<div className='mt-8 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.24em] text-[var(--sand-dark)]'>
						<span className='h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--lime)]' />
						Online · press 1–8 to move between chapters
					</div>
				</div>

				<div className='flex w-full justify-center lg:w-[360px] lg:justify-end'>
					<PlayerCard />
				</div>
			</motion.div>

			{/* tape strip */}
			<div className='relative z-[5] border-y border-[var(--spice)]/30 bg-[#0b0220]/85 py-2.5 backdrop-blur-sm'>
				<div className='marquee-track'>
					{Array.from({ length: 2 }).map((_, dup) => (
						<div key={dup} className='flex shrink-0 items-center'>
							{[
								'Welcome to Leonida',
								'SLI · SLO · Error budgets',
								'OpenShift · Kubernetes · Docker',
								'Elastic · Dynatrace · Grafana',
								'Incident response · Root cause',
								'Lagos, Nigeria',
							].map((t) => (
								<span
									key={`${dup}-${t}`}
									className='flex items-center gap-5 px-5 font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--sand-dim)]'>
									{t}
									<span className='text-[var(--spice)]'>★</span>
								</span>
							))}
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default Hero;
