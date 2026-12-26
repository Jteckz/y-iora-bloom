import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Flower } from "./Flower";

/** Events page while the calendar is empty: a closed bud the visitor can open. */
export function ComingSoon() {
  const [open, setOpen] = useState(false);

  return (
    <section id="events" className="soon">
      <button
        type="button"
        className="soon-bud"
        aria-pressed={open}
        aria-label={open ? "Close the flower" : "Open the flower"}
        onClick={() => setOpen((o) => !o)}
      >
        <Flower style={{ "--open": open ? 1 : 0.1 } as React.CSSProperties} />
      </button>
      <div className="soon-text">
        <h1 className="display">Something beautiful is being prepared.</h1>
        <p className="lede">
          The next gathering will be announced soon. Women in the circle get early seats before they
          go public.
        </p>
        <Link to="/join" className="btn btn--honey">
          Get early seats
        </Link>
      </div>
    </section>
  );
}
