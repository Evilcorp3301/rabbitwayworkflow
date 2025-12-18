import Head from 'next/head';
import { useEffect, useRef } from 'react';
import Section from '../components/Section';
import { motion } from 'framer-motion';

/**
 * Home page of the Hyperverse Explorer.
 *
 * This page is structured as a sequence of full‑screen sections. Each
 * section uses the `Section` component which triggers an entrance
 * animation when scrolled into view. The design emphasises a sense
 * of exploration through generative backgrounds and minimal copy.
 */

export default function Home() {
  // Ref for generative canvas in the second section
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const resize = () => {
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
    };
    resize();
    window.addEventListener('resize', resize);
    // Create an array of random circles
    const circles = Array.from({ length: 30 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 20 + Math.random() * 40,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      hue: Math.floor(Math.random() * 360)
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      circles.forEach(c => {
        c.x += c.vx;
        c.y += c.vy;
        // bounce off edges
        if (c.x - c.r < 0 || c.x + c.r > canvas.width) c.vx *= -1;
        if (c.y - c.r < 0 || c.y + c.r > canvas.height) c.vy *= -1;
        ctx.beginPath();
        const gradient = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.r);
        gradient.addColorStop(0, `hsla(${c.hue}, 80%, 60%, 0.8)`);
        gradient.addColorStop(1, `hsla(${(c.hue + 60) % 360}, 80%, 60%, 0.1)`);
        ctx.fillStyle = gradient;
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(draw);
    };
    draw();
    return () => {
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <>
      <Head>
        <title>Hyperverse Explorer</title>
        <meta name="description" content="An experimental, generative digital experience" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      {/* Intro Section */}
      <Section id="intro" className="bg-animated-gradient">
        <h1 className="font-display text-6xl md:text-8xl font-bold mb-6">
          Hyperverse Explorer
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-2xl text-gray-200">
          Погрузитесь в мир генеративных пейзажей, где каждый скролл
          открывает новую вселенную.
        </p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.0, duration: 1.0 }}
          className="mt-12"
        >
          <div className="animate-bounce text-accent text-3xl">↓</div>
        </motion.div>
      </Section>
      {/* Generative Circles Section */}
      <Section id="genesis" className="relative overflow-hidden bg-primary">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-60"></canvas>
        <h2 className="font-display text-5xl md:text-7xl font-semibold mb-4 relative z-10">
          Genesis
        </h2>
        <p className="max-w-2xl mx-auto text-gray-300 relative z-10">
          Здесь начинается рождение форм. Алгоритмы создают круги и ритмы,
          отражая бесконечную эволюцию цифровой материи.
        </p>
      </Section>
      {/* Flux Section */}
      <Section id="flux" className="bg-gradient-to-b from-secondary via-primary to-primary">
        <h2 className="font-display text-5xl md:text-7xl font-semibold mb-4">
          Flux
        </h2>
        <p className="max-w-2xl mx-auto text-gray-300 mb-8">
          Переходы — это движение. Мы осознанно играем со временем и
          пространством, создавая непредсказуемые течения и переливы.
        </p>
        <motion.div
          className="grid grid-cols-2 gap-4 w-full max-w-4xl"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
        >
          {[...Array(4)].map((_, idx) => (
            <motion.div
              key={idx}
              className="aspect-square rounded-2xl backdrop-blur-md bg-white/5 border border-white/10 hover:bg-accent/20 transition-colors"
              variants={{
                hidden: { opacity: 0, scale: 0.8 },
                visible: { opacity: 1, scale: 1 }
              }}
              whileHover={{ scale: 1.1 }}
            />
          ))}
        </motion.div>
      </Section>
      {/* Horizon Section */}
      <Section id="horizon" className="bg-primary">
        <h2 className="font-display text-5xl md:text-7xl font-semibold mb-4">
          Horizon
        </h2>
        <p className="max-w-2xl mx-auto text-gray-300 mb-8">
          За горизонтом — неизведанное. Этот раздел вдохновляет
          исследовать дальше, позволяя вам перемещаться свободно и
          самостоятельно выбирать путь, подобно навигации без
          линейных ограничений.
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          {['Контакты', 'Карта', 'Исследовать'].map((label, idx) => (
            <motion.a
              key={idx}
              href={`#${label.toLowerCase()}`}
              className="px-6 py-3 border border-accent rounded-full hover:bg-accent hover:text-primary transition-colors"
              whileHover={{ scale: 1.05 }}
            >
              {label}
            </motion.a>
          ))}
        </div>
      </Section>
      {/* Footer Section */}
      <footer className="py-8 text-center text-gray-500">
        © 2025 Hyperverse Explorer. Создано как digital art эксперимент.
      </footer>
    </>
  );
}