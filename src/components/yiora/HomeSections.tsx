import { Link } from "@tanstack/react-router";
import founder from "@/assets/founder.webp";
import { CIRCLES } from "./circles";

/** Four tall doors, one per circle. The one you point at or focus opens wide. */
export function Doors() {
  return (
    <section className="doors" aria-labelledby="doors-heading">
      <h2 id="doors-heading" className="display">
        <span className="block">Four circles.</span> <span className="block">One community.</span>
      </h2>
      <div className="doors-row">
        {CIRCLES.map((c) => (
          <Link key={c.key} to="/offerings" hash={c.key} className={`door door--${c.key}`}>
            <img src={c.img} alt={c.alt} loading="lazy" decoding="async" />
            <span className="door-text">
              <span className="door-name">{c.label}</span>
              <span className="door-line">{c.line}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/** The house rule, set as large as the screen allows. */
export function Rule() {
  return (
    <section className="rule">
      <p>Nobody eats alone here. That&rsquo;s the whole rule.</p>
    </section>
  );
}

export function FounderTeaser() {
  return (
    <section className="founder" aria-labelledby="founder-heading">
      <div className="founder-photo petal-photo">
        <img src={founder} alt="Rabya, founder and CEO of Y'IORA" loading="lazy" />
      </div>
      <div className="founder-text">
        <h2 id="founder-heading" className="display">
          Women lifting women.
        </h2>
        <p>
          Rabya founded Y&rsquo;IORA in 2026 to create a space where women could grow, connect, and
          become all they were created to be.
        </p>
        <Link to="/about" className="btn btn--ink">
          Read our story
        </Link>
      </div>
    </section>
  );
}
