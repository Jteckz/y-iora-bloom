import { Link } from "@tanstack/react-router";
import { CIRCLES } from "./circles";

/** Each circle is a full field of colour; on large screens they slide over one another. */
export function Offerings() {
  return (
    <>
      <section className="offer-head">
        <h1 className="display">
          <span className="block">Four circles.</span> <span className="block">One community.</span>
        </h1>
        <nav aria-label="Circles" className="offer-jump">
          {CIRCLES.map((c) => (
            <a key={c.key} href={`#${c.key}`} className={`field--${c.key}`}>
              {c.label}
            </a>
          ))}
        </nav>
      </section>
      <div className="offer-stack">
        {CIRCLES.map((c) => (
          <section key={c.key} id={c.key} className={`offer field--${c.key}`}>
            <div className="offer-photo petal-photo">
              <img src={c.img} alt={c.alt} decoding="async" />
            </div>
            <div className="offer-text">
              <h2>{c.label}</h2>
              <p>{c.body}</p>
              <ul>
                {c.detail.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <Link to="/join" search={{ circle: c.key }} className="btn btn--paper">
                Join for {c.label}
              </Link>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
