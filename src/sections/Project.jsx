import React, { useState } from 'react';
import DesignProjects from '../Components/DesignProject';
import DevProject from '../Components/DevProject';
import DevOpsProjects from '../Components/DevOpsProjects';
import { SectionTitle, Reveal } from '../Components/Motion';
import { FiFigma } from 'react-icons/fi';
import { FaCode } from 'react-icons/fa';
import { IoInfinite } from 'react-icons/io5';

const TABS = [
	{ id: 'dev', label: 'Dev', icon: FaCode, note: 'Frontend builds' },
	{ id: 'design', label: 'Design', icon: FiFigma, note: 'UI / UX work' },
	{ id: 'devops', label: 'DevOps', icon: IoInfinite, note: 'Logs & labs' },
];

const Project = ({ modalIsOn, setmodalIsOn }) => {
	const [tab, setTab] = useState('dev');

	return (
		<section
			id='project'
			className='relative w-full overflow-hidden border-t border-[#1d160e] bg-[var(--bg)] py-24 md:py-32'>
			<div className='pointer-events-none absolute left-0 top-1/4 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(255,122,24,0.08),transparent_70%)]' />

			<div className='relative mx-auto w-full max-w-[1240px] px-6 md:px-10'>
				<SectionTitle
					small='Works & writings'
					large="What I've done"
					note='Products, interfaces and field notes. Choose a gate below.'
				/>

				<Reveal delay={0.1} className='mt-12 flex flex-wrap justify-center gap-3'>
					{TABS.map((t) => {
						const Icon = t.icon;
						const on = tab === t.id;
						return (
							<button
								key={t.id}
								onClick={() => setTab(t.id)}
								data-cursor='OPEN'
								className={`group relative flex items-center gap-3 border px-5 py-3 transition-all duration-500 ${
									on
										? 'border-[var(--spice)] bg-[var(--spice)]/10 text-[var(--sand)]'
										: 'border-[#2b2115] text-[var(--sand-dim)] hover:border-[var(--sand-dark)] hover:text-[var(--sand)]'
								}`}>
								<Icon size={14} className={on ? 'text-[var(--spice)]' : ''} />
								<span className='font-mono text-[10px] uppercase tracking-[0.24em]'>{t.label}</span>
								<span className='hidden font-mono text-[8px] uppercase tracking-[0.16em] text-[var(--sand-dark)] sm:block'>
									{t.note}
								</span>
							</button>
						);
					})}
				</Reveal>

				<div className='mt-6'>
					{tab === 'dev' && <DevProject modalIsOn={modalIsOn} setmodalIsOn={setmodalIsOn} />}
					{tab === 'design' && <DesignProjects modalIsOn={modalIsOn} setmodalIsOn={setmodalIsOn} />}
					{tab === 'devops' && <DevOpsProjects />}
				</div>
			</div>
		</section>
	);
};

export default Project;
