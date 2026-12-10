import React, { useEffect, useRef } from 'react';

/* Neon dust that drifts over the page. The pointer pushes it away,
   and fast moves leave small sparks. */
const Particles = () => {
	const canvasRef = useRef(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext('2d');
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const dpr = Math.min(window.devicePixelRatio || 1, 2);

		let w = window.innerWidth;
		let h = window.innerHeight;
		canvas.width = w * dpr;
		canvas.height = h * dpr;
		ctx.scale(dpr, dpr);

		const palette = ['62,233,255', '255,46,136', '255,194,71', '246,236,255'];
		const count = w < 768 ? 55 : 120;
		const dots = Array.from({ length: count }, () => ({
			x: Math.random() * w,
			y: Math.random() * h,
			r: 0.6 + Math.random() * 1.8,
			vx: 0.1 + Math.random() * 0.45,
			vy: (Math.random() - 0.5) * 0.25,
			alpha: 0.12 + Math.random() * 0.5,
			c: palette[Math.floor(Math.random() * palette.length)],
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
			for (const d of dots) {
				if (!reduce) {
					d.x += d.vx;
					d.y += d.vy;
					const dx = d.x - mouse.x;
					const dy = d.y - mouse.y;
					const dist2 = dx * dx + dy * dy;
					if (dist2 < 16000) {
						const f = (16000 - dist2) / 16000;
						d.x += (dx / Math.sqrt(dist2 || 1)) * f * 3;
						d.y += (dy / Math.sqrt(dist2 || 1)) * f * 3;
					}
					if (d.x > w + 20) {
						d.x = -20;
						d.y = Math.random() * h;
					}
					if (d.y < -20) d.y = h + 20;
					if (d.y > h + 20) d.y = -20;
				}
				ctx.beginPath();
				ctx.fillStyle = `rgba(${d.c},${d.alpha})`;
				ctx.shadowColor = `rgba(${d.c},${d.alpha})`;
				ctx.shadowBlur = 10;
				ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
				ctx.fill();
				ctx.shadowBlur = 0;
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
			className='pointer-events-none fixed inset-0 z-[6] h-full w-full opacity-80'
		/>
	);
};

export default Particles;
