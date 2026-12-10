import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import { MdSunny, MdModeNight } from "react-icons/md";

const Nav = ({ t, dark, onTheme }) => {
  const { scrollYProgress } = useScroll();
  const width = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [active, setActive] = useState("");

  const menu = useRef(null);

  // Di layar kecil, geser menu agar item aktif tetap terlihat
  useEffect(() => {
    const el = menu.current;
    const link = el.querySelector(".on");
    if (link) el.scrollTo({ left: link.offsetLeft - (el.clientWidth - link.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  // Menandai menu sesuai bagian yang sedang ada di tengah layar
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -54% 0px" }
    );
    document.querySelectorAll("main > [id]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <header className="nav">
      <motion.div className="progress" style={{ scaleX: width }} />
      <nav ref={menu}>
        {Object.entries(t.nav).map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? "on" : ""}>
            {active === id && <motion.span layoutId="pill" className="pill" />}
            <span>{label}</span>
          </a>
        ))}
      </nav>
      <div className="nav-actions">
        <Link to={t.switchTo} className="chip">{t.switchLabel}</Link>
        <button className="chip" onClick={onTheme} aria-label={t.theme}>
          {dark ? <MdSunny /> : <MdModeNight />}
        </button>
      </div>
    </header>
  );
};

export default Nav;
