import React, { useEffect, useRef, useState } from 'react';

/* A GTA-style aiming reticle: four brackets, a centre dot and a lagging ring.
   The label shows data-cursor on the hovered element. */
const CursorHUD = () => {
	const ring = useRef(null);
	const cross = useRef(null);
	const [label, setLabel] = useState('');
	const [hot, setHot] = useState(false);
	const [enabled, setEnabled] = useState(false);
	const [down, setDown] = useState(false);

	useEffect(() => {
		if (!window.matchMedia('(pointer: fine)').matches) return;
		document.documentElement.classList.add('cursor-hud-on');
		setEnabled(true);

		const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
		const pos = { ...target };
		let raf;
		let moved = true;

		const onMove = (e) => {
			if (e.pointerType === 'touch') return;
			target.x = e.clientX;
			target.y = e.clientY;
			moved = true;
			const el = e.target.closest && e.target.closest('a,button,[data-cursor],input,textarea,select');
			if (el) {
				setHot(true);
				setLabel(el.getAttribute('data-cursor') || (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' ? 'TYPE' : ''));
			} else {
				setHot(false);
				setLabel('');
			}
		};

		/* the ring follows the pointer at once, with no trailing lag */
		const loop = () => {
			if (moved) {
				pos.x = target.x;
				pos.y = target.y;
				if (cross.current)
					cross.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
				if (ring.current)
					ring.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
				moved = false;
			}
			raf = requestAnimationFrame(loop);
		};

		const onDown = () => setDown(true);
		const onUp = () => setDown(false);

		window.addEventListener('mousemove', onMove, { passive: true });
		window.addEventListener('mousedown', onDown);
		window.addEventListener('mouseup', onUp);
		raf = requestAnimationFrame(loop);
		return () => {
			window.removeEventListener('mousemove', onMove);
			window.removeEventListener('mousedown', onDown);
			window.removeEventListener('mouseup', onUp);
			cancelAnimationFrame(raf);
			document.documentElement.classList.remove('cursor-hud-on');
		};
	}, []);

	if (!enabled) return null;

	return (
		<div className='pointer-events-none fixed inset-0 z-[2147483646]'>
			{/* lagging ring */}
			<div
				ref={ring}
				className='absolute left-0 top-0 rounded-full border transition-[width,height,border-color,background-color] duration-150'
				style={{
					width: hot ? 46 : 26,
					height: hot ? 46 : 26,
					borderColor: hot ? 'rgba(255,46,136,0.95)' : 'rgba(62,233,255,0.45)',
					backgroundColor: hot ? 'rgba(255,46,136,0.08)' : 'transparent',
					boxShadow: hot ? '0 0 26px -4px rgba(255,46,136,0.9)' : 'none',
				}}
			/>
			{/* reticle */}
			<div
				ref={cross}
				className='absolute left-0 top-0 flex items-center justify-center'
				style={{ transform: 'translate(-50%, -50%)' }}>
				<span
					className='absolute transition-all duration-100'
					style={{
						width: down ? 16 : 10,
						height: down ? 16 : 10,
						borderRadius: '999px',
						border: '1px solid rgba(246,236,255,0.9)',
						boxShadow: '0 0 10px rgba(62,233,255,0.9)',
					}}
				/>
				<span
					className='absolute h-[3px] w-[3px] rounded-full bg-[var(--spice)]'
					style={{ boxShadow: '0 0 10px 2px rgba(255,46,136,0.95)' }}
				/>
				{[0, 90, 180, 270].map((deg) => (
					<span
						key={deg}
						className='absolute'
						style={{
							width: 1,
							height: hot ? 8 : 5,
							background: hot ? '#ff2e88' : 'rgba(246,236,255,0.75)',
							transform: `rotate(${deg}deg) translateY(-${hot ? 15 : 10}px)`,
							transition: 'all .12s ease',
						}}
					/>
				))}
				{label && (
					<span className='absolute left-8 top-4 whitespace-nowrap font-mono text-[8px] uppercase tracking-[0.24em] text-[var(--gold)]'>
						{label}
					</span>
				)}
			</div>
		</div>
	);
};

export default CursorHUD;
