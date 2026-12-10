/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ['./src/**/*.{js,jsx,ts,tsx}'],
	theme: {
		extend: {
			fontFamily: {
				display: ['Anton', 'sans-serif'],
				logo: ['"Playfair Display"', 'serif'],
				sans: ['"Space Grotesk"', 'sans-serif'],
				serif: ['"Space Grotesk"', 'sans-serif'],
				mono: ['"IBM Plex Mono"', 'monospace'],
			},
			colors: {
				sand: '#f6ecff',
				spice: '#ff2e88',
				gold: '#ffc247',
				water: '#3ee9ff',
				lime: '#a6ff4d',
				blood: '#d81b60',
				deep: '#060111',
				vice: '#150a2a',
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
				'tape-wobble': {
					'0%, 100%': { transform: 'rotate(-1deg)' },
					'50%': { transform: 'rotate(1deg)' },
				},
			},
			animation: {
				'fade-up': 'fade-up 0.9s cubic-bezier(0.22,1,0.36,1) both',
				'pulse-ring': 'pulse-ring 2.6s ease-out infinite',
				'tape-wobble': 'tape-wobble 6s ease-in-out infinite',
			},
		},
	},
	plugins: [],
};
