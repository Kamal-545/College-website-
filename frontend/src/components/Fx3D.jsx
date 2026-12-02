import { useEffect, useRef, useState } from "react";

// Reveal-on-scroll + mouse tilt for any element inside `ref`
// mark elements with data-r (reveal) and data-tilt (3D tilt)
export function useFx(ref) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }),
      { threshold: 0.12 }
    );
    root.querySelectorAll("[data-r]").forEach((el) => io.observe(el));
    const move = (e) => {
      const t = e.target.closest("[data-tilt]");
      if (!t) return;
      const r = t.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      t.style.setProperty("--rx", `${(-y * 14).toFixed(1)}deg`);
      t.style.setProperty("--ry", `${(x * 14).toFixed(1)}deg`);
      t.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(0)}%`);
      t.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(0)}%`);
    };
    const leave = (e) => {
      const t = e.target.closest && e.target.closest("[data-tilt]");
      if (t && !t.contains(e.relatedTarget)) {
        t.style.setProperty("--rx", "0deg");
        t.style.setProperty("--ry", "0deg");
      }
    };
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerout", leave);
    return () => {
      io.disconnect();
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerout", leave);
    };
  }, [ref]);
}

// floating blue 3D cubes / orbs behind a section
export function Bg3D() {
  return (
    <div className="bg3d" aria-hidden="true">
      <i className="orb o1" /><i className="orb o2" />
      <i className="cube c1" /><i className="cube c2" /><i className="cube c3" /><i className="cube c4" />
    </div>
  );
}

// number that counts up when scrolled into view ("25+", "5000+")
export function Count({ value }) {
  const m = String(value).match(/^(\d+)(.*)$/);
  const end = m ? parseInt(m[1], 10) : 0;
  const [n, setN] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min((t - t0) / 1400, 1);
        setN(Math.round(end * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [end]);
  return <span ref={ref}>{n}{m ? m[2] : ""}</span>;
}
