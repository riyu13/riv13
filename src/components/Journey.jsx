import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Title from "./Title";

const Journey = ({ t, items }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.55", "end 0.55"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  const top = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <section id="perjalanan">
      <Title>{t.journeyTitle}</Title>
      <p className="hint">{t.journeyHint}</p>
      <ol className="route" ref={ref}>
        <div className="track" aria-hidden="true">
          <motion.div className="filled" style={{ scaleY: progress }} />
          <motion.div className="train" style={{ top }} />
        </div>
        {items.map((job, i) => {
          const jp = /(Jepang|日本)$/.test(job.location);
          const right = i % 2 === 1;
          return (
            <li key={job.company + job.date} className={`${jp ? "jp" : ""} ${right ? "right" : ""}`}>
              <motion.span
                className="station"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ margin: "0px 0px -45% 0px" }}
                transition={{ type: "spring", stiffness: 400, damping: 14 }}
              />
              <motion.article
                initial={{ opacity: 0, x: right ? 80 : -80, rotate: right ? 2 : -2 }}
                whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                viewport={{ amount: 0.3 }}
                transition={{ type: "spring", damping: 18 }}
              >
                <time>{job.date}</time>
                <h3>{job.company}</h3>
                <p>{job.position}</p>
                <small>{job.location}</small>
              </motion.article>
            </li>
          );
        })}
      </ol>
    </section>
  );
};

export default Journey;
