import React, { useEffect, useState } from 'react';
import { AiOutlineMenu, AiOutlineClose } from 'react-icons/ai';
import { MdCloudDownload } from 'react-icons/md';
import { motion, AnimatePresence } from 'framer-motion';
import cv from '../assets/doc/Segun_Femi-Fadiya_SRE_support.pdf';
import { chapters } from '../Objects/viceData';

const Navigation = ({ modalIsOn, setmodalIsOn }) => {
	const [open, setOpen] = useState(false);
	const [solid, setSolid] = useState(false);
	const [active, setActive] = useState('home');

	useEffect(() => {
		const onScroll = () => {
			setSolid(window.scrollY > 40);

			let current = 'home';
			for (const c of chapters) {
				const el = document.getElementById(c.id);
				if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.42) current = c.id;
			}
			const max = document.documentElement.scrollHeight - window.innerHeight;
			if (max > 0 && window.scrollY >= max - 4) current = chapters[chapters.length - 1].id;
			setActive(current);
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll);
		return () => {
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
		};
	}, []);

	const closeModal = () => {
		if (modalIsOn) setmodalIsOn(!modalIsOn);
	};

	return (
		<>
			<motion.nav
				initial={{ y: -80, opacity: 0 }}
				animate={{ y: 0, opacity: 1 }}
				transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
				className={`fixed left-0 top-0 z-[180] flex h-[70px] w-full items-center justify-between px-5 transition-all duration-500 md:h-[84px] md:px-10 lg:px-14 ${
					solid
						? 'border-b border-[var(--spice)]/25 bg-[rgba(10,4,24,0.86)] backdrop-blur-xl'
						: 'border-b border-transparent bg-transparent'
				}`}>
				<a href='#home' onClick={closeModal} className='group flex items-center gap-3' data-cursor='HOME'>
					<span className='relative flex h-9 w-9 items-center justify-center'>
						<span className='absolute inset-0 rounded-full border border-[var(--water)]/50 transition-transform duration-700 group-hover:rotate-90' />
						<span className='absolute inset-[5px] rounded-full border border-[var(--spice)]/50' />
						<span className='h-1.5 w-1.5 rounded-full bg-[var(--spice)] shadow-[0_0_12px_2px_rgba(255,46,136,0.9)]' />
					</span>
					<span className='flex flex-col leading-none'>
						<span className='font-logo text-xl italic text-[var(--sand)] md:text-2xl'>Segun</span>
						<span className='font-mono text-[7px] uppercase tracking-[0.34em] text-[var(--water)]'>
							Portfolio
						</span>
					</span>
				</a>

				<ul className='hidden items-center gap-4 lg:flex xl:gap-6'>
					{chapters.map((l) => (
						<li key={l.id}>
							<a
								href={`#${l.id}`}
								onClick={closeModal}
								aria-current={active === l.id ? 'true' : undefined}
								className={`group relative flex items-baseline gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 ${
									active === l.id ? 'text-[var(--sand)]' : 'text-[var(--sand-dim)] hover:text-[var(--sand)]'
								}`}>
								<span
									className={`text-[8px] transition-colors ${
										active === l.id ? 'text-[var(--spice)]' : 'text-[var(--water)]/70 group-hover:text-[var(--spice)]'
									}`}>
									{l.mark || l.code.split('-')[1]}
								</span>
								{l.label}
								<span
									className={`absolute -bottom-2 left-0 h-[1px] bg-[var(--spice)] transition-all duration-500 ${
										active === l.id
											? 'w-full shadow-[0_0_8px_rgba(255,46,136,0.9)]'
											: 'w-0 group-hover:w-full'
									}`}
								/>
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
						transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
						className='fixed inset-0 z-[175] flex flex-col justify-center bg-[#08021a] px-8 pt-16 md:hidden'>
						<div className='pointer-events-none absolute inset-0 starfield opacity-40' />
						<div className='pointer-events-none absolute inset-x-0 bottom-0 h-[40%] bg-[radial-gradient(ellipse_at_50%_120%,rgba(255,46,136,0.4),transparent_65%)]' />
						<ul className='relative flex flex-col gap-1'>
							{chapters.map((l, i) => (
								<motion.li
									key={l.id}
									initial={{ opacity: 0, x: -30 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ delay: 0.1 + i * 0.05, duration: 0.45 }}>
									<a
										href={`#${l.id}`}
										onClick={() => {
											setOpen(false);
											closeModal();
										}}
										aria-current={active === l.id ? 'true' : undefined}
										className={`flex items-baseline gap-4 border-b py-3.5 transition-colors ${
											active === l.id
												? 'border-[var(--spice)]/60'
												: 'border-[#f6ecff]/10'
										}`}>
										<span className='font-mono text-[10px] text-[var(--spice)]'>{l.code}</span>
										<span
											className={`font-display text-2xl uppercase tracking-[0.08em] transition-colors ${
												active === l.id ? 'text-[var(--spice)]' : 'text-[var(--sand)]'
											}`}>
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
							className='btn-sietch relative mt-8 justify-center'>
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
