import React, { useEffect, useRef } from 'react';

/* A light sandstorm: thin grains that blow across the screen.
   The pointer pushes them away, so the page feels alive. */
const SandStorm = () => {
	const canvasRef = useRef(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext('2d');
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		let w = (canvas.width = window.innerWidth);
		let h = (canvas.height = window.innerHeight);
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		canvas.width = w * dpr;
		canvas.height = h * dpr;
		ctx.scale(dpr, dpr);

		const count = window.innerWidth < 768 ? 70 : 150;
		const grains = Array.from({ length: count }, () => ({
			x: Math.random() * w,
			y: Math.random() * h,
			vx: 0.25 + Math.random() * 0.9,
			vy: (Math.random() - 0.5) * 0.28,
			len: 6 + Math.random() * 26,
			alpha: 0.05 + Math.random() * 0.28,
			hue: Math.random() > 0.72 ? '255,122,24' : '230,206,170',
		}));

		const mouse = { x: -999, y: -999 };
		const onMove = (e) => {
			mouse.x = e.clientX;
			mouse.y = e.clientY;
		};
		window.addEventListener('mousemove', onMove, { passive: true });

		const onResize = () => {
			w = window.innerWidth;
			h = window.innerHeight;
			canvas.width = w * dpr;
			canvas.height = h * dpr;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		};
		window.addEventListener('resize', onResize);

		let raf;
		const draw = () => {
			ctx.clearRect(0, 0, w, h);
			for (const g of grains) {
				if (!reduce) {
					g.x += g.vx;
					g.y += g.vy;

					const dx = g.x - mouse.x;
					const dy = g.y - mouse.y;
					const d2 = dx * dx + dy * dy;
					if (d2 < 14000) {
						const f = (14000 - d2) / 14000;
						g.x += (dx / Math.sqrt(d2 || 1)) * f * 2.4;
						g.y += (dy / Math.sqrt(d2 || 1)) * f * 2.4;
					}

					if (g.x > w + 40) {
						g.x = -40;
						g.y = Math.random() * h;
					}
					if (g.y < -20) g.y = h + 20;
					if (g.y > h + 20) g.y = -20;
				}
				ctx.strokeStyle = `rgba(${g.hue},${g.alpha})`;
				ctx.lineWidth = 1;
				ctx.beginPath();
				ctx.moveTo(g.x, g.y);
				ctx.lineTo(g.x - g.len, g.y - g.len * 0.12);
				ctx.stroke();
			}
			raf = requestAnimationFrame(draw);
		};
		draw();

		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener('mousemove', onMove);
			window.removeEventListener('resize', onResize);
		};
	}, []);

	return (
		<canvas
			ref={canvasRef}
			aria-hidden='true'
			className='pointer-events-none fixed inset-0 z-[6] h-full w-full opacity-70'
		/>
	);
};

export default SandStorm;
