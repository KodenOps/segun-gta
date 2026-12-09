/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ['./src/**/*.{js,jsx,ts,tsx}'],
	theme: {
		extend: {
			fontFamily: {
				display: ['Cinzel', 'serif'],
				serif: ['"Cormorant Garamond"', 'serif'],
				mono: ['"IBM Plex Mono"', 'monospace'],
			},
			colors: {
				sand: '#e6ceaa',
				spice: '#ff7a18',
				gold: '#c9a227',
				water: '#5cc8e6',
				blood: '#8d1f10',
				deep: '#050403',
			},
			keyframes: {
				'fade-up': {
					'0%': { opacity: 0, transform: 'translateY(24px)' },
					'100%': { opacity: 1, transform: 'translateY(0)' },
				},
				'pulse-ring': {
					'0%': { transform: 'scale(0.7)', opacity: 1 },
					'100%': { transform: 'scale(2.2)', opacity: 0 },
				},
			},
			animation: {
				'fade-up': 'fade-up 0.9s cubic-bezier(0.22,1,0.36,1) both',
				'pulse-ring': 'pulse-ring 2.6s ease-out infinite',
			},
		},
	},
	plugins: [],
};
