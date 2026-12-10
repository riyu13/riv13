import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence, motion, useInView, useMotionValue, useReducedMotion,
  useScroll, useSpring, useTransform,
} from "framer-motion";
import { FaGithub, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { projects } from "../data/projects";
import Title from "./Title";

const Project = ({ t, project }) => {
  const ref = useRef(null);
  const still = useReducedMotion();
  const seen = useInView(ref, { amount: 0.5 });
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [zoom, setZoom] = useState(false);
  const count = project.images.length;
  const go = (step) => setIndex((i) => (i + step + count) % count);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [still ? 1 : 0.82, 1]);
  const tiltScroll = useTransform(scrollYProgress, [0, 1], [still ? 0 : 18, 0]);

  // Miring mengikuti kursor
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(mx, { stiffness: 150, damping: 15 });
  const hoverX = useSpring(my, { stiffness: 150, damping: 15 });
  const rotateX = useTransform(() => hoverX.get() + tiltScroll.get());

  const move = (e) => {
    if (still || e.pointerType !== "mouse") return;
    const b = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - b.left) / b.width - 0.5) * 8);
    my.set(((e.clientY - b.top) / b.height - 0.5) * -8);
  };
  const leave = () => {
    mx.set(0);
    my.set(0);
    setPaused(false);
  };

  useEffect(() => {
    if (still || !seen || paused || zoom) return;
    const timer = setTimeout(() => go(1), 3200);
    return () => clearTimeout(timer);
  });

  useEffect(() => {
    if (!zoom) return;
    const key = (e) => {
      if (e.key === "Escape") setZoom(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  return (
    <article ref={ref} className="project">
      <motion.div
        className="screen"
        style={{ scale, rotateX, rotateY, transformPerspective: 1100 }}
        onPointerEnter={() => setPaused(true)}
        onPointerMove={move}
        onPointerLeave={leave}
      >
        <button className="shot" onClick={() => setZoom(true)} aria-label={t.zoom}>
          <AnimatePresence initial={false}>
            <motion.img
              key={index}
              src={project.images[index]}
              alt={`${project.name} ${index + 1}`}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.45 }}
            />
          </AnimatePresence>
        </button>
        <button className="arrow left" onClick={() => go(-1)} aria-label={t.prev}><FaChevronLeft /></button>
        <button className="arrow right" onClick={() => go(1)} aria-label={t.next}><FaChevronRight /></button>
      </motion.div>

      <div className="dots">
        {project.images.map((src, i) => (
          <button key={src} aria-label={`${i + 1}`} aria-current={i === index} onClick={() => setIndex(i)} />
        ))}
      </div>

      <div className="meta">
        <h3>{project.name}</h3>
        <ul>{project.stack.map((s) => <li key={s}>{s}</li>)}</ul>
        <div className="actions">
          {project.links.map(([label, url]) => (
            <a key={url} className="btn" href={url} target="_blank" rel="noreferrer">
              <FaGithub /> {label}
            </a>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {zoom && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoom(false)}
          >
            <motion.img
              src={project.images[index]}
              alt={project.name}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              onClick={(e) => { e.stopPropagation(); go(1); }}
            />
            <button className="btn" autoFocus>{t.close}</button>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
};

const Projects = ({ t }) => (
  <section id="proyek">
    <Title>{t.projectTitle}</Title>
    <div className="projects">
      {projects.map((p) => <Project key={p.name} t={t} project={p} />)}
    </div>
  </section>
);

export default Projects;
