import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Title from "./Title";

// Kartu menumpuk: kartu lama mengecil saat kartu berikutnya naik
const Card = ({ item, index, total, progress }) => {
  const still = useReducedMotion();
  const scale = useTransform(progress, [index / total, 1], [1, still ? 1 : 1 - (total - 1 - index) * 0.035]);
  return (
    <motion.li style={{ scale, top: `calc(6.5rem + ${index * 14}px)` }}>
      <time>{item.date}</time>
      <h3>{item.school}</h3>
      <p>{item.major}</p>
    </motion.li>
  );
};

const Education = ({ t, items }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.2", "end 0.8"] });

  return (
    <section id="pendidikan">
      <Title>{t.educationTitle}</Title>
      <ol className="stack" ref={ref}>
        {items.map((item, i) => (
          <Card key={item.school} item={item} index={i} total={items.length} progress={scrollYProgress} />
        ))}
      </ol>
    </section>
  );
};

export default Education;
