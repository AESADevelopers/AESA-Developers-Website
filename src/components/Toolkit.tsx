import { motion, useReducedMotion } from 'framer-motion';

const tools = [
  { name: 'Linux', note: 'Build environment', detail: 'Vercel builds the static site in its Linux build environment.' },
  { name: 'GSAP', note: 'Scroll & image motion', detail: 'Small, purposeful reveals for architectural imagery and page transitions.' },
  { name: 'Framer Motion', note: 'Interface motion', detail: 'State-based transitions in the interactive React interface.' },
];

export default function Toolkit() {
  const reduceMotion = useReducedMotion();
  return <div className="toolkit-grid">
    {tools.map((tool, index) => <motion.article className="toolkit-item" key={tool.name} initial={reduceMotion ? false : { opacity: 0, y: 12 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.45, delay: index * 0.08 }}>
      <canvas className="glass-layer" data-glass aria-hidden="true" />
      <span className="toolkit-index">0{index + 1}</span>
      <div><h3>{tool.name}</h3><p>{tool.note}</p><small>{tool.detail}</small></div>
    </motion.article>)}
  </div>;
}
