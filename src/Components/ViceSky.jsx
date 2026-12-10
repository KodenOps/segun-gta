import React, { useEffect, useState } from 'react';

/* The Vice City sky: stars, a banded sunset sun, ocean glints,
   swaying palms and gulls. The whole scene leans with the pointer. */
const Palm = ({ x, scale = 1, delay = 0, flip = false }) => (
	<g transform={`translate(${x} 0) scale(${flip ? -scale : scale} ${scale})`}>
		<g className={delay ? 'sway-slow' : 'sway'}>
			<path d='M0 0 C -10 -60 -18 -120 -14 -170' stroke='rgba(255,111,176,0.3)' strokeWidth='9' fill='none' />
			{[
				'M -14 -170 C -50 -196 -92 -192 -118 -168',
				'M -14 -170 C -44 -206 -86 -216 -120 -206',
				'M -14 -170 C -30 -216 -58 -240 -92 -248',
				'M -14 -170 C 6 -214 36 -232 70 -238',
				'M -14 -170 C 16 -200 56 -202 92 -184',
				'M -14 -170 C 10 -178 42 -170 70 -152',
			].map((d, i) => (
				<path key={i} d={d} stroke='rgba(255,111,176,0.3)' strokeWidth='7' fill='none' strokeLinecap='round' />
			))}
			<circle cx='-14' cy='-172' r='7' fill='rgba(255,111,176,0.32)' />
		</g>
	</g>
);

const ViceSky = ({ shift = 0, compact = false }) => {
	const [lean, setLean] = useState({ x: 0, y: 0 });

	useEffect(() => {
		const onMove = (e) => {
			const x = (e.clientX / window.innerWidth - 0.5) * 2;
			const y = (e.clientY / window.innerHeight - 0.5) * 2;
			setLean({ x, y });
		};
		window.addEventListener('mousemove', onMove, { passive: true });
		return () => window.removeEventListener('mousemove', onMove);
	}, []);

	return (
		<div className={`pointer-events-none absolute inset-0 overflow-hidden ${compact ? '' : 'z-0'}`}>
			{/* night sky */}
			<div className='absolute inset-0 starfield opacity-60' />
			<div className='absolute inset-0 bg-[linear-gradient(180deg,#0a0418_0%,#1b0838_38%,#3b0f52_62%,#7a1a58_78%,#12061f_100%)]' />
			<div className='absolute inset-0 bg-[radial-gradient(ellipse_at_50%_88%,rgba(255,46,136,0.28),transparent_62%)]' />

			{/* gulls */}
			{[
				{ top: '18%', size: 14, dur: '30s', d: '0s' },
				{ top: '26%', size: 10, dur: '38s', d: '-8s' },
				{ top: '12%', size: 8, dur: '46s', d: '-20s' },
			].map((g, i) => (
				<svg
					key={i}
					className='gull absolute text-[#f6ecff]/70'
					style={{ top: g.top, animationDuration: g.dur, animationDelay: g.d }}
					width={g.size * 2}
					height={g.size}
					viewBox='0 0 40 20'>
					<path d='M2 14 Q 10 4 20 12 Q 30 4 38 14' fill='none' stroke='currentColor' strokeWidth='2' />
				</svg>
			))}

			{/* sun + halo */}
			<div
				className='sun-halo drift-1 hidden md:block'
				style={{ right: '8%', top: '16%', width: 520, height: 520 }}
			/>
			<div
				className='vice-sun drift-1'
				style={{
					right: `${16 + lean.x * 1.2}%`,
					top: `${compact ? 18 : 20}%`,
					width: compact ? 200 : 'clamp(190px, 30vw, 420px)',
					height: compact ? 200 : 'clamp(190px, 30vw, 420px)',
					transform: `translate3d(${lean.x * 8}px, ${shift * 0.35 + lean.y * 6}px, 0)`,
				}}
			/>

			{/* clouds */}
			<div className='absolute inset-x-0 top-[28%] h-[80px] bg-[linear-gradient(180deg,rgba(255,46,136,0.22),transparent)] blur-2xl' />

			{/* ocean */}
			<div className='absolute inset-x-0 bottom-0 h-[38%] bg-[linear-gradient(180deg,#2b0b46_0%,#12061f_45%,#060111_100%)]'>
				<div className='ocean-shimmer absolute inset-x-0 top-0 h-[40%] opacity-70' />
				<div
					className='absolute inset-x-0 top-0 h-[70%] bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,46,136,0.5),transparent_58%)]'
					style={{ transform: `translateX(${lean.x * -14}px)` }}
				/>
			</div>

			{/* palms */}
			<svg
				className='absolute inset-x-0 bottom-0 h-full w-full'
				viewBox='0 0 1440 900'
				preserveAspectRatio='xMidYMax slice'
				style={{ transform: `translate3d(${lean.x * -18}px, ${shift * 0.15}px, 0)` }}>
				<Palm x={120} scale={1.15} />
				<Palm x={1320} scale={1.35} flip />
				<Palm x={380} scale={0.7} delay />
				<Palm x={1100} scale={0.8} delay flip />
			</svg>
			<div className='absolute inset-x-0 bottom-0 h-[18%] bg-[linear-gradient(180deg,transparent,#0a0418)]' />
		</div>
	);
};

export default ViceSky;
