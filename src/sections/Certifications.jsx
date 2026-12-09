import React from 'react';
import { Reveal, TiltCard, SectionTitle } from '../Components/Motion';
import { certifications, education } from '../Objects/cvData';
import { FiAward } from 'react-icons/fi';
import { IoSchoolOutline } from 'react-icons/io5';

const Certifications = () => (
	<section className='relative w-full overflow-hidden bg-[var(--bg)] py-24 md:py-28'>
		<div className='relative mx-auto w-full max-w-[1240px] px-6 md:px-10'>
			<SectionTitle
				small='Proof of training'
				large='Seals & scrolls'
				note='Certified in the cloud-native and service-management arts.'
			/>

			<div className='mt-12 grid gap-5 md:grid-cols-3'>
				{certifications.map((c, i) => (
					<Reveal key={c.id} delay={i * 0.1}>
						<TiltCard className='hud hud-corners h-full p-6'>
							<div className='flex items-start justify-between'>
								<FiAward className='text-[var(--spice)]' size={22} />
								<span className='font-mono text-[9px] uppercase tracking-[0.24em] text-[var(--sand-dark)]'>
									{c.year}
								</span>
							</div>
							<p className='mt-6 font-display text-3xl uppercase tracking-[0.1em] spice-text'>
								{c.mark}
							</p>
							<p className='mt-3 font-mono text-[11px] leading-relaxed tracking-wide text-[var(--sand)]'>
								{c.name}
							</p>
							<p className='mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--sand-dark)]'>
								{c.issuer}
							</p>
						</TiltCard>
					</Reveal>
				))}
			</div>

			<Reveal delay={0.15} className='mt-5'>
				<div className='flex flex-col items-start justify-between gap-4 border border-[#241c12] bg-[#0b0906] p-6 md:flex-row md:items-center'>
					<div className='flex items-center gap-4'>
						<IoSchoolOutline className='text-[var(--gold)]' size={24} />
						<div>
							<p className='font-display text-base uppercase tracking-[0.1em] text-[var(--sand)]'>
								{education.degree}
							</p>
							<p className='mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--sand-dark)]'>
								{education.school}
							</p>
						</div>
					</div>
					<span className='font-mono text-[9px] uppercase tracking-[0.24em] text-[var(--sand-dim)]'>
						{education.period}
					</span>
				</div>
			</Reveal>
		</div>
	</section>
);

export default Certifications;
