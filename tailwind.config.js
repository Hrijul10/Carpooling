/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
        './resources/js/**/*.js',
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    DEFAULT: '#00C853',
                    light: '#69F0AE',
                    dark: '#00A844',
                    muted: 'rgba(0,200,83,0.10)',
                    'muted-strong': 'rgba(0,200,83,0.18)',
                },
                warm: {
                    50: '#FFFBF5',
                    100: '#FFF3E0',
                    200: '#FFE0B2',
                },
                surface: {
                    DEFAULT: '#FFFFFF',
                    soft: '#FAFAF8',
                    muted: '#F3F3F0',
                    dark: '#0C0C0C',
                    'dark-soft': '#141414',
                    'dark-muted': '#1E1E1E',
                },
                ink: {
                    DEFAULT: '#0C0C0C',
                    secondary: '#4A4A4A',
                    muted: '#8C8C8C',
                    faint: '#BFBFBF',
                    inverse: '#FAFAFA',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['"Inter Tight"', 'system-ui', 'sans-serif'],
            },
            fontSize: {
                'hero': ['clamp(2.8rem, 6vw, 5rem)', { lineHeight: '1.05', letterSpacing: '-0.025em', fontWeight: '800' }],
                'section': ['clamp(1.8rem, 3.5vw, 2.8rem)', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '700' }],
                'card-title': ['1.25rem', { lineHeight: '1.35', fontWeight: '600' }],
                'body-lg': ['1.0625rem', { lineHeight: '1.7', fontWeight: '400' }],
            },
            borderRadius: {
                '2xl': '1rem',
                '3xl': '1.5rem',
                '4xl': '2rem',
                '5xl': '2.5rem',
            },
            boxShadow: {
                'soft': '0 2px 16px rgba(0,0,0,0.05)',
                'card': '0 4px 24px rgba(0,0,0,0.07)',
                'card-hover': '0 12px 40px rgba(0,0,0,0.12)',
                'elevated': '0 20px 60px rgba(0,0,0,0.10)',
                'glow': '0 0 48px rgba(0,200,83,0.12)',
                'inner-soft': 'inset 0 2px 4px rgba(0,0,0,0.04)',
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'float-slow': 'float 8s ease-in-out infinite',
                'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
                'slide-up': 'slide-up 0.5s ease-out forwards',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                'pulse-soft': {
                    '0%, 100%': { opacity: 1 },
                    '50%': { opacity: 0.6 },
                },
                'slide-up': {
                    from: { opacity: 0, transform: 'translateY(20px)' },
                    to: { opacity: 1, transform: 'translateY(0)' },
                },
            },
            transitionTimingFunction: {
                'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
                'smooth': 'cubic-bezier(0.25, 0.1, 0.25, 1)',
            },
        },
    },
    plugins: [
        require('@tailwindcss/forms'),
        require('@tailwindcss/typography'),
    ],
};
