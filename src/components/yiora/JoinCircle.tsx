import { useState, type FormEvent } from "react";
import portrait from "@/assets/gallery-4.jpg";
import { CIRCLES, whatsappUrl, type CircleKey } from "./circles";

/**
 * Join form. It hands over to WhatsApp with the message written, so the
 * visitor's number arrives with the chat and we never ask for it here.
 */
export function JoinCircle({
  initial,
  as: Heading = "h2",
}: {
  initial?: CircleKey | undefined;
  as?: "h1" | "h2";
}) {
  const [name, setName] = useState("");
  const [picked, setPicked] = useState<CircleKey[]>(initial ? [initial] : []);
  const [sentUrl, setSentUrl] = useState("");

  const toggle = (key: CircleKey) =>
    setPicked((p) => (p.includes(key) ? p.filter((k) => k !== key) : [...p, key]));

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const who = name.trim();
    if (!who) return;
    const wants = CIRCLES.filter((c) => picked.includes(c.key)).map((c) => c.label);
    const url = whatsappUrl(
      `Hello, I want to join Y'IORA. My name is ${who}.` +
        (wants.length ? ` I'm interested in: ${wants.join(", ")}.` : ""),
    );
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
  };

  return (
    <section id="join" className="join" aria-labelledby="join-heading">
      <div className="join-photo petal-photo">
        <img src={portrait} alt="A woman in a pink dress dancing on a beach at sunset" />
      </div>
      <div className="join-text">
        <Heading id="join-heading" className="display">
          Plant yourself in the garden.
        </Heading>
        <p className="lede">
          One warm letter a month: what&rsquo;s coming, who&rsquo;s hosting, and early seats before
          they go public.
        </p>

        <form onSubmit={handleSubmit} className="join-form">
          <label htmlFor="join-name">Your name</label>
          <input
            id="join-name"
            type="text"
            required
            pattern=".*\S.*"
            title="Enter your name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <fieldset>
            <legend>What are you coming for? Pick any.</legend>
            <div className="join-picks">
              {CIRCLES.map((c) => (
                <label key={c.key} className={`pick pick--${c.key}`}>
                  <input
                    type="checkbox"
                    checked={picked.includes(c.key)}
                    onChange={() => toggle(c.key)}
                  />
                  <span>{c.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <button type="submit" className="btn btn--honey">
            Join on WhatsApp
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
              "WhatsApp opens with your message ready. You press send."
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
