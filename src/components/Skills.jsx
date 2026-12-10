import { useState } from "react";
import { motion } from "framer-motion";
import Title from "./Title";

const Skills = ({ t, groups }) => {
  const [tab, setTab] = useState(0);

  return (
    <section id="skill">
      <Title>{t.skillTitle}</Title>
      <div className="tabs">
        {groups.map((g, i) => (
          <button key={g.title} aria-pressed={tab === i} onClick={() => setTab(i)}>
            {tab === i && <motion.span layoutId="tab" className="pill" />}
            <span>{g.title}</span>
          </button>
        ))}
      </div>
      <ul className="bars" key={tab}>
        {groups[tab].skills.map(([name, value], i) => (
          <motion.li
            key={name}
            initial="off"
            whileInView="on"
            viewport={{ amount: 0.6 }}
          >
            <div>
              <span>{name}</span>
              <span>{value}%</span>
            </div>
            <i>
              <motion.b
                style={{ width: `${value}%` }}
                variants={{ off: { scaleX: 0 }, on: { scaleX: 1 } }}
                transition={{ duration: 0.9, delay: i * 0.06, ease: "easeOut" }}
              />
            </i>
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default Skills;
