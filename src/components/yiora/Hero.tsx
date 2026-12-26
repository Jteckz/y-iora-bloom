import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { Flower } from "./Flower";

const ramp = (p: number, from: number, to: number) => {
  const t = Math.min(1, Math.max(0, (p - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/**
 * The opening scene. The flower blooms on arrival (CSS), then scrolling walks
 * you into it: it centres and grows, and its heart opens onto the next field.
 * With reduced motion both halves are simply stacked.
 */
export function Hero() {
  const scene = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = scene.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const paint = () => {
      const r = el.getBoundingClientRect();
      const p = -r.top / Math.max(1, r.height - window.innerHeight);
      el.style.setProperty("--travel", ramp(p, 0, 0.5).toFixed(4));
      el.style.setProperty("--copy", ramp(p, 0.05, 0.3).toFixed(4));
      el.style.setProperty("--iris", ramp(p, 0.46, 0.76).toFixed(4));
      el.style.setProperty("--inside", ramp(p, 0.64, 0.82).toFixed(4));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={scene} className="hero" aria-labelledby="hero-heading">
      <div className="hero-stage">
        <div className="hero-flower">
          <Flower />
        </div>

        <div className="hero-copy">
          <h1 id="hero-heading">
            <span className="hero-small">Life is not about existing.</span>{" "}
            <span className="hero-big">It&rsquo;s about blooming.</span>
          </h1>
          <div className="hero-actions">
            <Link to="/join" className="btn btn--ink">
              Join the circle
            </Link>
            <Link to="/offerings" className="btn btn--line">
              See what we do
            </Link>
          </div>
        </div>

        <div aria-hidden className="hero-iris" />

        <div className="hero-inside">
          <p className="hero-inside-line">
            Brunches, sunrise circles and supper clubs where strangers become friends.
          </p>
          <p>More than 600 women connected so far, with a new gathering every month.</p>
        </div>
      </div>
    </section>
  );
}
