import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

// Latar titik terhubung yang mengikuti kursor / sentuhan
const Network = () => {
  const ref = useRef(null);
  const still = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const mouse = { x: -999, y: -999 };
    let w, h, dots, frame;

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      dots = Array.from({ length: Math.min(80, Math.round((w * h) / 16000)) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const color = getComputedStyle(canvas).color;
      ctx.fillStyle = ctx.strokeStyle = color;
      dots.forEach((d, i) => {
        if (!still) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.x < 0 || d.x > w) d.vx *= -1;
          if (d.y < 0 || d.y > h) d.vy *= -1;
        }
        ctx.globalAlpha = 0.7;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.8, 0, 7);
        ctx.fill();
        const near = (p, max) => {
          const dist = Math.hypot(d.x - p.x, d.y - p.y);
          if (dist > max) return;
          ctx.globalAlpha = (1 - dist / max) * 0.5;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        };
        dots.slice(i + 1).forEach((o) => near(o, 130));
        near(mouse, 190);
      });
      if (!still) frame = requestAnimationFrame(draw);
    };

    const move = (e) => {
      const box = canvas.getBoundingClientRect();
      mouse.x = e.clientX - box.left;
      mouse.y = e.clientY - box.top;
    };
    const onResize = () => {
      resize();
      if (still) draw();
    };

    resize();
    draw();
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", move);
    };
  }, [still]);

  return <canvas ref={ref} className="network" aria-hidden="true" />;
};

export default Network;
