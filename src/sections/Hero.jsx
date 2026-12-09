import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Typewriter from 'typewriter-effect';
import Navigation from '../Components/Navigation';
import { SplitText, Magnetic } from '../Components/Motion';
import { profile } from '../Objects/cvData';
import cv from '../assets/doc/Femi_Fadiya_Segun Pelumi _ CV _sre_devops.pdf';
import { MdCloudDownload } from 'react-icons/md';
import { FiArrowDownRight } from 'react-icons/fi';

const Dunes = ({ shift }) => (
	<div className='pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[62vh]'>
		<motion.svg
			style={{ y: shift }}
			viewBox='0 0 1440 420'
			preserveAspectRatio='none'
			className='absolute bottom-0 h-full w-full'>
			<defs>
				<linearGradient id='duneBack' x1='0' y1='0' x2='0' y2='1'>
					<stop offset='0%' stopColor='#2a1f14' />
					<stop offset='100%' stopColor='#0a0805' />
				</linearGradient>
				<linearGradient id='duneMid' x1='0' y1='0' x2='0' y2='1'>
					<stop offset='0%' stopColor='#4a3520' />
					<stop offset='100%' stopColor='#120d08' />
				</linearGradient>
				<linearGradient id='duneFront' x1='0' y1='0' x2='0' y2='1'>
					<stop offset='0%' stopColor='#8a6435' />
					<stop offset='55%' stopColor='#3a2817' />
					<stop offset='100%' stopColor='#0a0805' />
				</linearGradient>
			</defs>
			<path
				d='M0 250 C 180 180 300 300 470 262 C 640 224 720 150 900 196 C 1060 238 1180 300 1440 232 L1440 420 L0 420 Z'
				fill='url(#duneBack)'
			/>
			<path
				d='M0 320 C 200 262 340 356 520 318 C 700 280 820 226 1000 274 C 1160 316 1280 360 1440 306 L1440 420 L0 420 Z'
				fill='url(#duneMid)'
			/>
			<path
				d='M0 372 C 220 330 360 400 560 372 C 760 344 880 300 1080 340 C 1240 372 1340 398 1440 372 L1440 420 L0 420 Z'
				fill='url(#duneFront)'
			/>
			<path
				d='M0 372 C 220 330 360 400 560 372 C 760 344 880 300 1080 340 C 1240 372 1340 398 1440 372'
				fill='none'
				stroke='rgba(255,157,77,0.35)'
				strokeWidth='1'
			/>
		</motion.svg>
	</div>
);

const Vitals = () => {
	const rows = [
		{ k: 'SERVICES', v: '300+', w: '92%' },
		{ k: 'TELEMETRY', v: '200 GB/d', w: '78%' },
		{ k: 'MTTD', v: '-15%', w: '64%' },
		{ k: 'SLA', v: '100%', w: '100%' },
	];
	return (
		<motion.div
			initial={{ opacity: 0, y: 40, rotateY: -12 }}
			animate={{ opacity: 1, y: 0, rotateY: 0 }}
			transition={{ duration: 1.2, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
			className='hud hud-corners relative w-full max-w-[380px] p-6'>
			<div className='mb-5 flex items-center justify-between'>
				<span className='font-mono text-[9px] uppercase tracking-[0.3em] text-[var(--sand-dim)]'>
					System vitals
				</span>
				<span className='flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--spice)]'>
					<span className='h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--spice)]' />
					live
				</span>
			</div>

			<div className='space-y-4'>
				{rows.map((r, i) => (
					<div key={r.k}>
						<div className='mb-1.5 flex items-baseline justify-between font-mono text-[10px] uppercase tracking-[0.18em]'>
							<span className='text-[var(--sand-dark)]'>{r.k}</span>
							<span className='text-[var(--sand)]'>{r.v}</span>
						</div>
						<div className='meter'>
							<motion.span
								initial={{ width: 0 }}
								animate={{ width: r.w }}
								transition={{ duration: 1.6, delay: 1.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
							/>
						</div>
					</div>
				))}
			</div>

			<div className='mt-6 flex h-10 items-end gap-1'>
				{Array.from({ length: 26 }).map((_, i) => (
					<motion.span
						key={i}
						className='flex-1 bg-gradient-to-t from-[var(--spice)]/20 to-[var(--spice)]'
						initial={{ height: '12%' }}
						animate={{ height: [`${12 + ((i * 13) % 60)}%`, `${30 + ((i * 29) % 70)}%`, `${12 + ((i * 13) % 60)}%`] }}
						transition={{ duration: 2.4 + (i % 5) * 0.3, repeat: Infinity, ease: 'easeInOut' }}
					/>
				))}
			</div>

			<p className='mt-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-[var(--sand-dark)]'>
				Harvesting signals from OpenShift · Lagos
			</p>
		</motion.div>
	);
};

const Hero = ({ modalIsOn, setmodalIsOn }) => {
	const ref = useRef(null);
	const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
	const duneShift = useTransform(scrollYProgress, [0, 1], [0, 140]);
	const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
	const lift = useTransform(scrollYProgress, [0, 1], [0, -90]);

	return (
		<section
			ref={ref}
			id='home'
			className='relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-[var(--bg)]'>
			<Navigation modalIsOn={modalIsOn} setmodalIsOn={setmodalIsOn} />

			{/* sky */}
			<div className='absolute inset-0 z-0'>
				<div className='absolute inset-0 starfield opacity-70' />
				<div className='absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(255,122,24,0.16),transparent_60%)]' />
				<div className='sun-halo drift-1 hidden opacity-80 md:block md:right-[2%] md:top-[14%] md:h-[380px] md:w-[380px]' />
				<div className='sun-twin drift-1 -right-8 -top-4 h-[96px] w-[96px] opacity-40 md:right-[6%] md:top-[18%] md:h-[190px] md:w-[190px] md:opacity-90' />
				<div className='sun-twin drift-2 left-[4%] top-[5%] h-[38px] w-[38px] opacity-40 md:left-[6%] md:top-[12%] md:h-[76px] md:w-[76px] md:opacity-50' />
			</div>

			<Dunes shift={duneShift} />

			{/* content */}
			<motion.div
				style={{ opacity: fade, y: lift }}
				className='relative z-[5] mx-auto flex w-full max-w-[1240px] flex-1 flex-col justify-center gap-12 px-6 pb-28 pt-28 md:px-10 md:pt-32 lg:flex-row lg:items-center lg:gap-16'>
				<div className='flex-1'>
					<motion.div
						initial={{ opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.9, delay: 0.35 }}
						className='mb-6 flex items-center gap-3'>
						<span className='h-[1px] w-10 bg-[var(--spice)]' />
						<span className='eyebrow'>Arrakis · Production Desert</span>
					</motion.div>

					<h1 className='font-display text-[clamp(2.3rem,6.6vw,5.2rem)] font-black uppercase leading-[0.92] tracking-[0.02em]'>
						<span className='block whitespace-nowrap'>
							<SplitText text={profile.first} letterClassName='sand-text' delay={0.45} />
						</span>
						<span className='mt-1 block whitespace-nowrap text-transparent [-webkit-text-stroke:1px_rgba(230,206,170,0.55)]'>
							<SplitText text={profile.last} delay={0.75} step={0.035} />
						</span>
					</h1>

					<div className='mt-7 flex min-h-[2.2rem] items-center gap-3 font-mono text-[11px] uppercase tracking-[0.32em] text-[var(--spice-soft)] md:text-[13px]'>
						<span className='text-[var(--sand-dark)]'>{'//'}</span>
						<Typewriter
							options={{
								strings: [
									'Site Reliability Engineer',
									'Observability Architect',
									'Incident Commander',
									'Keeper of the Spice (telemetry)',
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
						transition={{ duration: 1.2, delay: 1.3 }}
						className='mt-7 max-w-xl font-serif-alt text-xl leading-relaxed text-[var(--sand-dim)] md:text-2xl'>
						I keep 300+ microservices alive on OpenShift and read about 200 GB of telemetry a
						day. When the desert shifts, I find the failing component and restore the flow.
					</motion.p>

					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.9, delay: 1.5 }}
						className='mt-10 flex flex-wrap items-center gap-4'>
						<Magnetic>
							<a href='#about' data-cursor='ENTER' className='btn-sietch'>
								Enter the Sietch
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
				</div>

				<div className='flex w-full justify-center lg:w-[380px] lg:justify-end'>
					<Vitals />
				</div>
			</motion.div>

			{/* bottom marquee */}
			<div className='relative z-[5] border-y border-[#241c12] bg-[#080604]/80 py-3 backdrop-blur-sm'>
				<div className='marquee-track'>
					{Array.from({ length: 2 }).map((_, dup) => (
						<div key={dup} className='flex shrink-0 items-center'>
							{[
								'The spice must flow',
								'SLI / SLO / Error budgets',
								'OpenShift · Kubernetes · Docker',
								'Elastic · Dynatrace · Grafana',
								'Incident response · Root cause',
								'Lagos, Nigeria',
							].map((t) => (
								<span
									key={`${dup}-${t}`}
									className='flex items-center gap-6 px-6 font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--sand-dark)]'>
									{t}
									<span className='text-[var(--spice)]'>✦</span>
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
