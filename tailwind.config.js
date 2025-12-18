/**
 * TailwindCSS configuration.
 *
 * The `content` property tells Tailwind where to look for class names
 * so it can tree‑shake unused styles. We include all `.js`, `.jsx`,
 * `.ts`, `.tsx` and `.mdx` files in the `pages` and `components`
 * directories. Custom colours and animations are defined under
 * `extend` to allow for a unique colour palette and keyframes used
 * throughout the Hyperverse Explorer. Feel free to tweak these
 * values to refine the look and feel of the site.
 */

module.exports = {
  content: [
    './pages/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Sora', 'sans-serif']
      },
      colors: {
        primary: '#0f0f23',
        accent: '#f72585',
        secondary: '#4361ee',
        highlight: '#4cc9f0'
      },
      keyframes: {
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' }
        }
      },
      animation: {
        gradient: 'gradient 8s ease infinite',
        float: 'float 6s ease-in-out infinite'
      }
    }
  },
  plugins: []
};