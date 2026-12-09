import React, { useEffect, useState } from 'react';
import { AiOutlineMenu, AiOutlineClose } from 'react-icons/ai';
import { MdCloudDownload } from 'react-icons/md';
import { motion, AnimatePresence } from 'framer-motion';
import cv from '../assets/doc/Femi_Fadiya_Segun Pelumi _ CV _sre_devops.pdf';

const LINKS = [
	{ id: 'home', label: 'Landing', mark: '01' },
	{ id: 'about', label: 'The Sietch', mark: '02' },
	{ id: 'skills', label: 'Disciplines', mark: '03' },
	{ id: 'experience', label: 'Chronicle', mark: '04' },
	{ id: 'project', label: 'Works', mark: '05' },
	{ id: 'contact', label: 'Signal', mark: '06' },
];

const Navigation = ({ modalIsOn, setmodalIsOn }) => {
	const [open, setOpen] = useState(false);
	const [solid, setSolid] = useState(false);

	useEffect(() => {
		const onScroll = () => setSolid(window.scrollY > 40);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	const closeModal = () => {
		if (modalIsOn) setmodalIsOn(!modalIsOn);
	};

	return (
		<>
			<motion.nav
				initial={{ y: -80, opacity: 0 }}
				animate={{ y: 0, opacity: 1 }}
				transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
				className={`fixed left-0 top-0 z-[180] flex h-[70px] w-full items-center justify-between px-5 transition-all duration-500 md:h-[86px] md:px-10 lg:px-16 ${
					solid
						? 'border-b border-[#2b2115] bg-[rgba(10,8,5,0.86)] backdrop-blur-xl'
						: 'border-b border-transparent bg-transparent'
				}`}>
				<a href='#home' onClick={closeModal} className='group flex items-center gap-3' data-cursor='HOME'>
					<span className='relative flex h-8 w-8 items-center justify-center'>
						<span className='absolute inset-0 rotate-45 border border-[var(--spice)]/60 transition-transform duration-700 group-hover:rotate-[135deg]' />
						<span className='h-1.5 w-1.5 rounded-full bg-[var(--spice)] shadow-[0_0_12px_2px_rgba(255,122,24,0.9)]' />
					</span>
					<span className='font-display text-lg font-bold tracking-[0.22em] text-[var(--sand)] md:text-xl'>
						SEGUN
					</span>
					<span className='hidden font-mono text-[9px] uppercase tracking-[0.3em] text-[var(--sand-dark)] sm:block'>
						/ sre
					</span>
				</a>

				<ul className='hidden items-center gap-7 lg:flex'>
					{LINKS.map((l) => (
						<li key={l.id}>
							<a
								href={`#${l.id}`}
								onClick={closeModal}
								className='group relative flex items-baseline gap-1.5 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--sand-dim)] transition-colors duration-300 hover:text-[var(--sand)]'>
								<span className='text-[8px] text-[var(--sand-dark)] transition-colors group-hover:text-[var(--spice)]'>
									{l.mark}
								</span>
								{l.label}
								<span className='absolute -bottom-2 left-0 h-[1px] w-0 bg-[var(--spice)] transition-all duration-500 group-hover:w-full' />
							</a>
						</li>
					))}
				</ul>

				<div className='hidden items-center gap-4 md:flex'>
					<a
						href={cv}
						target='_blank'
						rel='noreferrer'
						data-cursor='CV'
						className='btn-ghost !px-5 !py-2.5 !text-[10px]'>
						<MdCloudDownload size={16} />
						Download CV
					</a>
				</div>

				<button
					onClick={() => setOpen((v) => !v)}
					aria-label='Toggle menu'
					className='relative z-[190] text-[var(--sand)] md:hidden'>
					{open ? <AiOutlineClose size={26} /> : <AiOutlineMenu size={26} />}
				</button>
			</motion.nav>

			<AnimatePresence>
				{open && (
					<motion.div
						initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
						animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
						exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
						transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
						className='fixed inset-0 z-[175] flex flex-col justify-center bg-[#080604] px-8 pt-16 md:hidden'>
						<div className='pointer-events-none absolute inset-0 starfield opacity-40' />
						<ul className='relative flex flex-col gap-2'>
							{LINKS.map((l, i) => (
								<motion.li
									key={l.id}
									initial={{ opacity: 0, x: -30 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ delay: 0.12 + i * 0.06, duration: 0.5 }}>
									<a
										href={`#${l.id}`}
										onClick={() => {
											setOpen(false);
											closeModal();
										}}
										className='flex items-baseline gap-4 border-b border-[#241c12] py-4'>
										<span className='font-mono text-[10px] text-[var(--spice)]'>{l.mark}</span>
										<span className='font-display text-2xl uppercase tracking-[0.12em] text-[var(--sand)]'>
											{l.label}
										</span>
									</a>
								</motion.li>
							))}
						</ul>
						<a
							href={cv}
							target='_blank'
							rel='noreferrer'
							className='btn-sietch relative mt-10 justify-center'>
							<MdCloudDownload size={18} />
							Download CV
						</a>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
};

export default Navigation;
