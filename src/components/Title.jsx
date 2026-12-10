import { motion } from "framer-motion";

// Judul bagian: teks naik, lalu garis rel tergambar
const Title = ({ children }) => (
  <motion.div className="title" initial="off" whileInView="on" viewport={{ once: false, amount: 0.8 }}>
    <h2>
      <motion.span variants={{ off: { y: "105%" }, on: { y: 0 } }} transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}>
        {children}
      </motion.span>
    </h2>
    <motion.i variants={{ off: { scaleX: 0 }, on: { scaleX: 1 } }} transition={{ duration: 0.8, delay: 0.2 }} />
  </motion.div>
);

export default Title;
