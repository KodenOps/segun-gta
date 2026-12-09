import React from 'react';
import { useState } from 'react';
import NewDevProject from '../sections/NewDevProject.jsx';
import { DevProjectData } from '../Objects/DevProjectData.js';
import { TiltCard } from './Motion';

const DesignProjects = ({ modalIsOn, setmodalIsOn }) => {
	const [popupDetails, setpopupDetails] = useState('default');

	return (
		<div className='flex flex-wrap justify-center gap-5 md:gap-6'>
			{modalIsOn ? (
				<NewDevProject popupDetails={popupDetails} modalIsOn={modalIsOn} setmodalIsOn={setmodalIsOn} />
			) : (
				''
			)}
			{DevProjectData.map((e, idx) => (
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
		</div>
	);
};

export default DesignProjects;
