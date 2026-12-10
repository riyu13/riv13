import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import me from "../assets/images/me.jpg";
import Network from "./Network";

const clock = (now, zone) =>
  now.toLocaleTimeString("en-GB", { timeZone: zone, hour: "2-digit", minute: "2-digit" });

const Hero = ({ t }) => {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : 180]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : -90]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : 140]);
  const fade = useTransform(scrollYProgress, [0.3, 0.9], [1, 0]);

  const [role, setRole] = useState(0);
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const a = setInterval(() => setRole((r) => (r + 1) % t.roles.length), 2400);
    const b = setInterval(() => setNow(new Date()), 1000);
    return () => {
      clearInterval(a);
      clearInterval(b);
    };
  }, [t.roles.length]);

  // Nama dipecah per kata (Indonesia) agar tidak terpotong di tengah kata
  const words = t.name.split(" ");

  return (
    <div ref={ref} id="beranda" className="hero">
      <Network />
      <motion.div className="hero-text" style={{ y: textY, opacity: fade }}>
        <h1 aria-label={t.name} className={words.length === 1 ? "long" : ""}>
          {words.map((word, w) => (
            <span className="word" key={word} aria-hidden="true">
              {[...word].map((c, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "110%", rotate: 8 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ delay: w * 0.18 + i * 0.035, type: "spring", damping: 16 }}
                >
                  {c}
                </motion.span>
              ))}
            </span>
          ))}
        </h1>
        <p className="role" aria-live="off">
          <AnimatePresence mode="wait">
            <motion.span
              key={role}
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
            >
              {t.roles[role]}
            </motion.span>
          </AnimatePresence>
        </p>
        <div className="actions">
          <a className="btn solid" href="#proyek">{t.seeProjects}</a>
          <a className="btn" href="#kontak">{t.contactMe}</a>
        </div>
        <dl className="clocks">
          <div><dt>Blitar</dt><dd>{clock(now, "Asia/Jakarta")}</dd></div>
          <div className="jp"><dt>Tokyo</dt><dd>{clock(now, "Asia/Tokyo")}</dd></div>
        </dl>
      </motion.div>

      <motion.div className="portrait" style={{ y: photoY }}>
        <motion.div className="ring" style={{ rotate }} />
        <motion.img
          src={me}
          alt={t.name}
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring", damping: 14 }}
        />
      </motion.div>

      <a href="#tentang" className="cue">{t.scroll}<i /></a>
    </div>
  );
};

export default Hero;
