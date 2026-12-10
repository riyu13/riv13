import { useRef } from "react";
import {
  motion, useAnimationFrame, useMotionValue, useReducedMotion,
  useScroll, useTransform, useVelocity,
} from "framer-motion";

// Pita teks yang bergerak lebih cepat dan berbalik arah mengikuti scroll
const Marquee = ({ items }) => {
  const still = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const pos = useMotionValue(0);
  const direction = useRef(-1);

  useAnimationFrame((_, delta) => {
    if (still) return;
    const v = velocity.get();
    if (v !== 0) direction.current = v > 0 ? -1 : 1;
    const speed = 2 + Math.min(Math.abs(v) / 150, 18);
    pos.set((pos.get() + direction.current * speed * (Math.min(delta, 50) / 1000)) % 50);
  });

  const x = useTransform(pos, (p) => `${p > 0 ? p - 50 : p}%`);

  return (
    <div className="marquee" aria-hidden="true">
      <motion.div style={{ x }}>
        {[0, 1].map((copy) => (
          <span key={copy}>
            {items.concat(items).map((item, i) => <b key={i}>{item}</b>)}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;
