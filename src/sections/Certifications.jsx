import React from 'react';
import { Reveal, TiltCard, SectionTitle } from '../Components/Motion';
import { avatars } from '../Objects/avatars';
import { certifications, education } from '../Objects/cvData';
import { FiAward } from 'react-icons/fi';
import { IoSchoolOutline } from 'react-icons/io5';

const Certifications = () => (
	<section
		id='cert'
		className='relative w-full overflow-hidden border-t border-[var(--spice)]/15 bg-[#08021a] py-24 md:py-28'>
		<div className='relative mx-auto w-full max-w-[1240px] px-6 md:px-10'>
			<SectionTitle
				small='Trophies 07'
				large='Unlocked'
				note='Three trophies, earned the slow way. Plus the degree that started it.'
				avatar={avatars.cert}
			/>

			<div className='mt-12 grid gap-5 md:grid-cols-3'>
				{certifications.map((c, i) => (
					<Reveal key={c.id} delay={i * 0.1}>
						<TiltCard className='neon-frame h-full p-6'>
							<div className='flex items-start justify-between'>
								<span className='flex h-10 w-10 items-center justify-center rounded-full border border-[var(--gold)]/50 bg-[var(--gold)]/10'>
									<FiAward className='text-[var(--gold)]' size={18} />
								</span>
								<span className='font-mono text-[9px] uppercase tracking-[0.22em] text-[var(--sand-dark)]'>
									{c.year}
								</span>
							</div>
							<p className='mt-6 font-display text-3xl uppercase tracking-[0.06em] sunset-text'>
								{c.mark}
							</p>
							<p className='mt-3 font-mono text-[11px] leading-relaxed tracking-wide text-[var(--sand)]'>
								{c.name}
							</p>
							<p className='mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--sand-dark)]'>
								{c.issuer}
							</p>
							<div className='mt-5 flex items-center gap-2'>
								<span className='h-1.5 w-1.5 rounded-full bg-[var(--lime)]' />
								<span className='font-mono text-[8px] uppercase tracking-[0.22em] text-[var(--lime)]'>
									Unlocked
								</span>
								<span className='ml-auto font-mono text-[8px] uppercase tracking-[0.2em] text-[var(--sand-dark)]'>
									100%
								</span>
							</div>
							<div className='stat-bar mt-2'>
								<span style={{ width: '100%' }} />
							</div>
						</TiltCard>
					</Reveal>
				))}
			</div>

			<Reveal delay={0.15} className='mt-5'>
				<div className='flex flex-col items-start justify-between gap-4 border border-[#f6ecff]/10 bg-[#0d0420] p-6 md:flex-row md:items-center'>
					<div className='flex items-center gap-4'>
						<IoSchoolOutline className='text-[var(--water)]' size={24} />
						<div>
							<p className='font-display text-base uppercase tracking-[0.08em] text-[var(--sand)]'>
								{education.degree}
							</p>
							<p className='mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--sand-dark)]'>
								{education.school}
							</p>
						</div>
					</div>
					<span className='font-mono text-[9px] uppercase tracking-[0.22em] text-[var(--sand-dim)]'>
						{education.period}
					</span>
				</div>
			</Reveal>
		</div>
	</section>
);

export default Certifications;
