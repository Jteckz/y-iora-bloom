import { useState, type FormEvent } from "react";
import { whatsappUrl } from "./circles";

/* Brand-voice notes, not testimonials. Swap in real guests' words as they arrive. */
const NOTES = [
  { text: "Women lifting women isn't a slogan. It's a seating plan.", tone: "hibiscus" },
  { text: "Come for brunch. Stay for the circle afterwards.", tone: "paper" },
  { text: "Nobody eats alone here. That's the whole rule.", tone: "ink" },
  { text: "Sunrise, stretch, laugh, repeat.", tone: "bloom" },
  { text: "Walk in a stranger. Leave inside a group chat.", tone: "olive" },
  { text: "Fun, affordable, meaningful. Finally, all three.", tone: "paper" },
];

export function Testimonials() {
  const [sentUrl, setSentUrl] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const url = whatsappUrl(
      `Hello Y'IORA, here is my story.\n\n${String(data.get("story")).trim()}\n\n${String(data.get("name")).trim()}`,
    );
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
  };

  return (
    <section id="voices" className="voices">
      <div className="voices-head">
        <h1 className="display">Small notes from the table.</h1>
        <p className="lede">How we want every gathering to feel. Your words can go here next.</p>
      </div>

      <ul className="notes">
        {NOTES.map((n) => (
          <li key={n.text} className={`note note--${n.tone}`}>
            {n.text}
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit} className="voice-form">
        <h2>Add your voice</h2>
        <p>Tell us what stayed with you after the room grew quiet.</p>
        <label htmlFor="voice-name">Your name</label>
        <input id="voice-name" name="name" type="text" required autoComplete="name" />
        <label htmlFor="voice-story">Your story</label>
        <textarea id="voice-story" name="story" rows={4} required maxLength={1200} />
        <button type="submit" className="btn btn--ink">
          Send on WhatsApp
        </button>
        <p role="status" className="join-note">
          {sentUrl ? (
            <>
              Press send in WhatsApp to finish.{" "}
              <a href={sentUrl} target="_blank" rel="noopener noreferrer">
                Open WhatsApp again
              </a>
            </>
          ) : (
            "WhatsApp opens with your story ready. You press send."
          )}
        </p>
      </form>
    </section>
  );
}
