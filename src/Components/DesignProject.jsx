import React from 'react';
import { useState } from 'react';
import random from '../assets/random.png';
import NewDesignProject from '../sections/NewDesignProject.jsx';
import { DesignProjectData } from '../Objects/DesignProjectData';
import { TiltCard } from './Motion';

const DesignProjects = ({ modalIsOn, setmodalIsOn }) => {
	const [popupDetails, setpopupDetails] = useState('default');

	return (
		<div className='flex flex-wrap justify-center gap-5 md:gap-6'>
			{modalIsOn ? (
				<NewDesignProject popupDetails={popupDetails} modalIsOn={modalIsOn} setmodalIsOn={setmodalIsOn} />
			) : (
				''
			)}
			{DesignProjectData.map((e, idx) => (
				<TiltCard key={`${e.id}-${idx}`} strength={6} className='w-[calc(50%-10px)] sm:w-[240px]'>
					<div
						className='group cursor-pointer'
						data-cursor='VIEW'
						onClick={() => {
							setpopupDetails([e]);
							setmodalIsOn(!modalIsOn);
						}}>
						<div className='relative aspect-square overflow-hidden border border-[#2b2115] bg-[#100c07]'>
							<img
								src={e.coverImg}
								alt={e.title}
								className='h-full w-full object-cover opacity-80 grayscale-[0.3] transition-all duration-700 group-hover:scale-110 group-hover:opacity-100 group-hover:grayscale-0'
							/>
							<div className='absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(5,4,3,0.92))]' />
							<span className='absolute right-2 top-2 border border-[var(--spice)]/50 bg-[#050403]/80 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.18em] text-[var(--spice)]'>
								{e.category}
							</span>
							<div className='absolute inset-x-0 bottom-0 p-3'>
								<p className='font-display text-[11px] uppercase leading-snug tracking-[0.08em] text-[var(--sand)]'>
									{e.title}
								</p>
								<span className='mt-1 block h-[1px] w-0 bg-[var(--spice)] transition-all duration-500 group-hover:w-full' />
							</div>
						</div>
					</div>
				</TiltCard>
			))}

			{/* random designs */}
			<TiltCard strength={6} className='w-[calc(50%-10px)] sm:w-[240px]'>
				<a
					href='https://sprinkle-fern-c4b.notion.site/My-Random-Designs-37a8817e0b1744a89ef005f0a6ce389c'
					target='_blank'
					rel='noreferrer'
					className='group block'
					data-cursor='NOTION'>
					<div className='relative aspect-square overflow-hidden border border-[#2b2115] bg-[#100c07]'>
						<img
							src={random}
							alt='Random designs'
							className='h-full w-full object-cover opacity-80 grayscale-[0.3] transition-all duration-700 group-hover:scale-110 group-hover:opacity-100 group-hover:grayscale-0'
						/>
						<div className='absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(5,4,3,0.92))]' />
						<span className='absolute right-2 top-2 border border-[var(--gold)]/50 bg-[#050403]/80 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.18em] text-[var(--gold)]'>
							Notion
						</span>
						<div className='absolute inset-x-0 bottom-0 p-3'>
							<p className='font-display text-[11px] uppercase leading-snug tracking-[0.08em] text-[var(--sand)]'>
								Random designs
							</p>
							<span className='mt-1 block h-[1px] w-0 bg-[var(--gold)] transition-all duration-500 group-hover:w-full' />
						</div>
					</div>
				</a>
			</TiltCard>
		</div>
	);
};

export default DesignProjects;
