/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./index.html'],
    theme: {
        extend: {
            fontFamily: {
                'display': ['"Bebas Neue"', 'sans-serif'], // Para títulos grandes
                'body': ['Poppins', 'sans-serif'],       // Para textos normales
            },
            colors: {
                'retro-blue': '#0b3cdb',
                'retro-pink': '#ff4c8b',
                'retro-yellow': '#ffc107',
                'retro-green': '#00c853',
                'retro-lightblue': '#4fc3f7',
            },
            boxShadow: {
                'brutal': '8px 8px 0px 0px rgba(0,0,0,1)',
                'brutal-sm': '4px 4px 0px 0px rgba(0,0,0,1)',
                'brutal-lg': '12px 12px 0px 0px rgba(0,0,0,1)',
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-out',
                'slide-up': 'slideUp 0.5s ease-out forwards',
                'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'bounce-brutal': 'bounceBrutal 1s infinite'
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                bounceBrutal: {
                    '0%, 100%': { transform: 'translateY(-10px)' },
                    '50%': { transform: 'translateY(0)' },
                }
            }
        }
    },
    plugins: [],
};
