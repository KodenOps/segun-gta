import React, { useEffect, useRef, useState } from 'react';

/* A spice-lit cursor: a small core dot, a lagging ring, and a label
   that reads data-cursor from the hovered element. */
const CursorHUD = () => {
	const dot = useRef(null);
	const ring = useRef(null);
	const [label, setLabel] = useState('');
	const [hot, setHot] = useState(false);
	const [enabled, setEnabled] = useState(false);

	useEffect(() => {
		if (!window.matchMedia('(pointer: fine)').matches) return;
		// The native cursor is only hidden while this HUD is on screen.
		document.documentElement.classList.add('cursor-hud-on');
		setEnabled(true);

		const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
		const pos = { ...target };
		let raf;

		const onMove = (e) => {
			if (e.pointerType === 'touch') return;
			target.x = e.clientX;
			target.y = e.clientY;
			const el = e.target.closest('a,button,[data-cursor]');
			if (el) {
				setHot(true);
				setLabel(el.getAttribute('data-cursor') || '');
			} else {
				setHot(false);
				setLabel('');
			}
		};

		const loop = () => {
			pos.x += (target.x - pos.x) * 0.18;
			pos.y += (target.y - pos.y) * 0.18;
			if (dot.current) dot.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
			if (ring.current) ring.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
			raf = requestAnimationFrame(loop);
		};

		window.addEventListener('mousemove', onMove, { passive: true });
		raf = requestAnimationFrame(loop);
		return () => {
			window.removeEventListener('mousemove', onMove);
			cancelAnimationFrame(raf);
			document.documentElement.classList.remove('cursor-hud-on');
		};
	}, []);

	if (!enabled) return null;

	return (
		<div className='pointer-events-none fixed inset-0 z-[2147483646]'>
			<div
				ref={ring}
				className='absolute left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-300'
				style={{
					width: hot ? 64 : 30,
					height: hot ? 64 : 30,
					borderColor: hot ? 'rgba(255,122,24,0.9)' : 'rgba(230,206,170,0.45)',
					backgroundColor: hot ? 'rgba(255,122,24,0.08)' : 'transparent',
					boxShadow: hot ? '0 0 30px -6px rgba(255,122,24,0.8)' : 'none',
				}}>
				{label && (
					<span className='font-mono text-[8px] uppercase tracking-[0.2em] text-[var(--spice-soft)]'>
						{label}
					</span>
				)}
			</div>
			<div
				ref={dot}
				className='absolute left-0 top-0 h-[5px] w-[5px] rounded-full bg-[var(--spice)]'
				style={{ boxShadow: '0 0 12px 2px rgba(255,122,24,0.9)' }}
			/>
		</div>
	);
};

export default CursorHUD;
