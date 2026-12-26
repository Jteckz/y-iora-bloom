import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import founder from "@/assets/founder.webp";

const STORY = [
  {
    when: "2026",
    title: "Where it all began",
    body: "Y'IORA began with a vision: to create a space where women could grow, connect, and become all they were created to be.",
  },
  {
    when: "The idea",
    title: "Fun, affordable, meaningful",
    body: "We refused the choice between beautiful and reachable. Every gathering is designed to feel rare, and still be within reach.",
  },
  {
    when: "The belief",
    title: "Women lifting women",
    body: "When women empower one another we build a rooted, supportive network that accelerates growth and celebrates shared experience.",
  },
  {
    when: "Now",
    title: "A living community",
    body: "Brunches, retreats, movement mornings and late candlelit dinners: a rhythm of belonging you can plan your year around.",
  },
];

export function About() {
  const stem = useRef<HTMLOListElement>(null);

  /* The stem grows with the reader; each bud opens as the stem reaches it. */
  useEffect(() => {
    const el = stem.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = Array.from(el.children) as HTMLElement[];
    let raf = 0;
    const paint = () => {
      const r = el.getBoundingClientRect();
      const reach = window.innerHeight * 0.72 - r.top;
      el.style.setProperty("--grow", Math.min(1, Math.max(0, reach / r.height)).toFixed(4));
      items.forEach((li) => li.style.setProperty("--bud", li.offsetTop + 40 < reach ? "1" : "0"));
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
    <>
      <section className="story-head">
        <div className="story-text">
          <h1 className="display">We believe life is better witnessed together.</h1>
          <p className="lede">
            Y&rsquo;IORA is a lifestyle organisation curating fun, affordable and meaningful events
            that bring people together: connecting, building friendships, staying active, and
            creating unforgettable memories.
          </p>
        </div>
        <figure>
          <div className="petal-photo">
            <img src={founder} alt="Rabya, seated and smiling, in a grey patterned scarf" />
          </div>
          <figcaption>Rabya, founder and CEO</figcaption>
        </figure>
      </section>

      <section className="stem" aria-label="How Y'IORA grew">
        <ol ref={stem}>
          {STORY.map((s) => (
            <li key={s.title}>
              <span aria-hidden className="bud">
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
              <div>
                <p className="stem-when">{s.when}</p>
                <h2>{s.title}</h2>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <Link to="/join" className="btn btn--ink">
          Join the circle
        </Link>
      </section>
    </>
  );
}
