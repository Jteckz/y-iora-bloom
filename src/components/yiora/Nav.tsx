import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "@tanstack/react-router";
import mark from "@/assets/mark.webp";

const LINKS = [
  { to: "/about", label: "Our story" },
  { to: "/offerings", label: "Offerings" },
  { to: "/events", label: "Events" },
  { to: "/voices", label: "Voices" },
  { to: "/gallery", label: "Gallery" },
] as const;

/** Always-visible bar. Links sit in it on desktop, behind a labelled Menu button on phones. */
export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bar">
      <Link to="/" className="bar-brand" aria-label="Y'IORA home">
        <img src={mark} alt="" width={400} height={495} />
        <span>Y&rsquo;IORA</span>
      </Link>

      <nav aria-label="Site" className="bar-links">
        {LINKS.map((l) => (
          <Link key={l.to} to={l.to} activeProps={{ "aria-current": "page" }}>
            {l.label}
          </Link>
        ))}
      </nav>

      <div className="bar-actions">
        <Link to="/join" className="bar-join">
          Join
        </Link>
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger className="bar-menu">Menu</Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Content className="menu" aria-describedby={undefined}>
              <Dialog.Title className="sr-only">Menu</Dialog.Title>
              <Dialog.Close className="menu-close">Close</Dialog.Close>
              <nav aria-label="Menu">
                {[{ to: "/", label: "Home" } as const, ...LINKS].map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    activeOptions={{ exact: true }}
                    activeProps={{ "aria-current": "page" }}
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
              <Link to="/join" className="btn btn--honey" onClick={() => setOpen(false)}>
                Join the circle
              </Link>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
