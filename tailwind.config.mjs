/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			// Tokens del sistema de diseño (valores en src/styles/global.css, :root).
			colors: {
			  fondo: 'rgb(var(--c-fondo) / <alpha-value>)',
			  superficie: 'rgb(var(--c-superficie) / <alpha-value>)',
			  'superficie-alta': 'rgb(var(--c-superficie-alta) / <alpha-value>)',
			  borde: 'rgb(var(--c-borde) / <alpha-value>)',
			  texto: 'rgb(var(--c-texto) / <alpha-value>)',
			  'texto-suave': 'rgb(var(--c-texto-suave) / <alpha-value>)',
			  titulo: 'rgb(var(--c-titulo) / <alpha-value>)',
			  'titulo-pagina': 'rgb(var(--c-titulo-pagina) / <alpha-value>)',
			  acento: 'rgb(var(--c-acento) / <alpha-value>)',
			  'acento-hover': 'rgb(var(--c-acento-hover) / <alpha-value>)',
			  'acento-claro': 'rgb(var(--c-acento-claro) / <alpha-value>)',
			  'sobre-acento': 'rgb(var(--c-sobre-acento) / <alpha-value>)',
			  'borde-fuerte': 'rgb(var(--c-borde-fuerte) / <alpha-value>)',
			  'fondo-hondo': 'rgb(var(--c-fondo-hondo) / <alpha-value>)',
			  'borde-suave': 'rgb(var(--c-borde-suave) / <alpha-value>)',
			  'texto-tenue': 'rgb(var(--c-texto-tenue) / <alpha-value>)',
			  sello: 'rgb(var(--c-sello) / <alpha-value>)',
			  white: '#ffffff',
			  gray: {
				100: '#f3f4f6',
				200: '#e5e7eb',
				300: '#d1d5db',
				400: '#9ca3af',
				500: '#6b7280',
			  },
			  celeste: {
				100: '#e0f2fe',
				200: '#bae6fd',
				300: '#7dd3fc',
				400: '#38bdf8',
				500: '#0ea5e9',
				600: '#0284c7',
			  },
			},
			fontFamily: { sans: 'var(--fuente-texto)', titulo: 'var(--fuente-titulo)' },
			maxWidth: { texto: 'var(--ancho-texto)', amplio: 'var(--ancho-amplio)' },
			borderRadius: { tarjeta: 'var(--radio)' },
		},
	},
	plugins: [
		require('@tailwindcss/aspect-ratio'),
	],
}
