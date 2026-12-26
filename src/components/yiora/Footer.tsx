import { Link } from "@tanstack/react-router";
import { WHATSAPP } from "./circles";

/** Site footer. Add Instagram and TikTok here once their profile links are known. */
export function Footer() {
  return (
    <footer className="foot">
      <div className="foot-row">
        <p>Curated events for women who want more.</p>
        <nav aria-label="Footer">
          <Link to="/about">Our story</Link>
          <Link to="/offerings">Offerings</Link>
          <Link to="/events">Events</Link>
          <Link to="/voices">Voices</Link>
          <Link to="/gallery">Gallery</Link>
          <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <Link to="/admin">Admin</Link>
        </nav>
      </div>
      <p aria-hidden className="foot-word">
        Y&rsquo;IORA
      </p>
    </footer>
  );
}
