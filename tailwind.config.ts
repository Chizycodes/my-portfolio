import type { Config } from 'tailwindcss';

const config: Config = {
	content: [
		'./src/pages/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/components/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/app/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/styles/**/*.{css}'
	],
	theme: {
		extend: {
			colors: {
				neon: '#52DEE5',
				violet: '#A78BFA',
				text: '#C7D3FF',
				textDark: '#A1ABBF',
				bgblue: '#030B2E',
				darkerBlue: '#0A192F',
				surface: 'rgba(199, 211, 255, 0.04)',
				stroke: 'rgba(82, 222, 229, 0.18)',
			},
			fontFamily: {
				sora: ['var(--font-sora)', 'sans-serif'],
				fira: ['var(--font-fira)', 'monospace'],
			},
			backgroundImage: {
				'gradient-accent': 'linear-gradient(120deg, #52DEE5 0%, #7DD3FC 40%, #A78BFA 100%)',
				'gradient-accent-soft':
					'linear-gradient(135deg, rgba(82,222,229,0.16) 0%, rgba(167,139,250,0.16) 100%)',
			},
			boxShadow: {
				glow: '0 0 24px rgba(82, 222, 229, 0.18)',
				'glow-violet': '0 0 28px rgba(167, 139, 250, 0.22)',
			},
			keyframes: {
				aurora: {
					'0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
					'33%': { transform: 'translate3d(4%, -6%, 0) scale(1.12)' },
					'66%': { transform: 'translate3d(-5%, 4%, 0) scale(0.94)' },
				},
				float: {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-8px)' },
				},
				'fade-up': {
					'0%': { opacity: '0', transform: 'translateY(16px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' },
				},
				blink: {
					'0%, 100%': { opacity: '1' },
					'50%': { opacity: '0' },
				},
			},
			animation: {
				aurora: 'aurora 18s ease-in-out infinite',
				'aurora-slow': 'aurora 26s ease-in-out infinite',
				float: 'float 6s ease-in-out infinite',
				'fade-up': 'fade-up 0.6s ease-out both',
				blink: 'blink 1.1s step-end infinite',
			},
		},
	},
	plugins: [],
};
export default config;
