import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Title from "./Title";

const Piece = ({ progress, range, children }) => {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
};

const About = ({ t, paragraphs }) => {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  // Bahasa Jepang tidak memakai spasi, jadi dipecah per huruf
  const parts = t.lang === "ja" ? [...t.aboutLead] : t.aboutLead.split(/(?<= )/);

  return (
    <section id="tentang">
      <Title>{t.aboutTitle}</Title>
      <p className="lead" ref={ref}>
        {still
          ? t.aboutLead
          : parts.map((p, i) => (
              <Piece key={i} progress={scrollYProgress} range={[i / parts.length, (i + 1) / parts.length]}>
                {p}
              </Piece>
            ))}
      </p>
      <div className="story">
        {paragraphs.map((p, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, x: i % 2 ? 60 : -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            {p}
          </motion.p>
        ))}
      </div>
    </section>
  );
};

export default About;
