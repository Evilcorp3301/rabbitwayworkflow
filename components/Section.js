import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useEffect, useRef } from 'react';

/**
 * Section component
 *
 * Each panel of our site uses this component to animate into view
 * when scrolled into the viewport. The `children` are wrapped in
 * a `motion.div` which plays a simple fade/slide animation when
 * the element becomes visible. Additional props can be passed to
 * customise the heading and styling of each panel.
 */

export default function Section({ id, className = '', children }) {
  const ref = useRef(null);
  const controls = useAnimation();
  const inView = useInView(ref, { margin: '-40% 0px -40% 0px', once: true });

  useEffect(() => {
    if (inView) {
      controls.start({ opacity: 1, y: 0, transition: { duration: 1.0, ease: 'easeOut' } });
    }
  }, [inView, controls]);

  return (
    <section id={id} ref={ref} className={`panel ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={controls}
        className="w-full max-w-4xl"
      >
        {children}
      </motion.div>
    </section>
  );
}