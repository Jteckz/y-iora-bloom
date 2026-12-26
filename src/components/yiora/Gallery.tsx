import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

const STORAGE_KEY = "yiora-gallery";

/* Mood photos shown until real event photos are uploaded from /admin. */
const MOOD = [
  { src: g1, alt: "Three women laughing together at a long table set for brunch" },
  { src: g2, alt: "Women sitting in a circle on yoga mats in a sunlit garden" },
  { src: g6, alt: "A smiling woman in a pink linen shirt leaning on a pink wall" },
  { src: g3, alt: "Friends raising glasses over a candlelit table" },
  { src: g4, alt: "A woman in a pink dress dancing on a beach at sunset" },
  { src: g5, alt: "Hands around a table of pottery, dried flowers and open journals" },
];

export function Gallery() {
  const [uploads, setUploads] = useState<string[]>([]);
  const [at, setAt] = useState<number | null>(null);

  useEffect(() => {
    try {
      const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      if (Array.isArray(parsed)) setUploads(parsed.filter((s) => typeof s === "string"));
    } catch {
      /* ignore malformed data */
    }
  }, []);

  const real = uploads.length > 0;
  const photos = real
    ? uploads.map((src, i) => ({ src, alt: `Photo ${i + 1} from a Y'IORA gathering` }))
    : MOOD;
  const step = (d: number) =>
    setAt((i) => (i === null ? i : (i + d + photos.length) % photos.length));
  const current = at === null ? undefined : photos[at];

  return (
    <section id="gallery" className="gallery">
      <div className="gallery-head">
        <h1 className="display">The memories we keep making.</h1>
        <p className="lede">
          {real
            ? "Moments from past gatherings. Tap a photo to see it full size."
            : "This is the mood we're planting. Photos from our own gatherings will grow here."}
        </p>
      </div>

      <ul className="mosaic">
        {photos.map((p, i) => (
          <li key={`${p.src.slice(-24)}-${i}`}>
            <button type="button" onClick={() => setAt(i)} aria-label={`View photo: ${p.alt}`}>
              <img src={p.src} alt="" loading={i > 2 ? "lazy" : "eager"} decoding="async" />
            </button>
          </li>
        ))}
      </ul>

      <Dialog.Root open={at !== null} onOpenChange={(o) => !o && setAt(null)}>
        <Dialog.Portal>
          <Dialog.Content
            className="lightbox"
            aria-describedby={undefined}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") step(1);
              if (e.key === "ArrowLeft") step(-1);
            }}
          >
            <Dialog.Title className="sr-only">{current?.alt ?? "Photo"}</Dialog.Title>
            {current && <img src={current.src} alt={current.alt} />}
            <div className="lightbox-bar">
              <button type="button" onClick={() => step(-1)}>
                Previous
              </button>
              <button type="button" onClick={() => step(1)}>
                Next
              </button>
              <Dialog.Close>Close</Dialog.Close>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
