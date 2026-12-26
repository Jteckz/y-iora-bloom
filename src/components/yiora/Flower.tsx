import type { CSSProperties } from "react";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";
import mark from "@/assets/mark.webp";
import { cn } from "@/lib/utils";

/* Clockwise from lower left. `at` keeps the subject inside the petal. */
const PETALS = [
  { a: -150, img: g5, at: "60% 60%" },
  { a: -90, img: g4, at: "52% 40%" },
  { a: -30, img: g6, at: "50% 12%" },
  { a: 30, img: g1, at: "46% 22%" },
  { a: 90, img: g3, at: "50% 40%" },
  { a: 150, img: g2, at: "50% 60%" },
];

/**
 * The Y'IORA bloom: six photo petals over six colour petals, with the brand
 * mark at the heart. `--open` (0 = bud, 1 = full bloom) drives every petal,
 * so callers animate one number. Decorative; pages carry their own text.
 */
export function Flower({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div aria-hidden className={cn("flower", className)} style={style}>
      {PETALS.map((p, i) => (
        <span
          key={`c${p.a}`}
          className={`flower-petal flower-petal--colour flower-petal--c${i % 3}`}
          style={{ "--a": p.a + 30 } as CSSProperties}
        />
      ))}
      {PETALS.map((p) => (
        <span
          key={p.a}
          className="flower-petal flower-petal--photo"
          style={{ "--a": p.a } as CSSProperties}
        >
          <span className="flower-photo">
            <img src={p.img} alt="" decoding="async" style={{ objectPosition: p.at }} />
          </span>
        </span>
      ))}
      <span className="flower-heart">
        <img src={mark} alt="" />
      </span>
    </div>
  );
}

/** Clip path shared by every petal-shaped photo on the site. Rendered once. */
export function PetalClip() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <defs>
        <clipPath id="petal" clipPathUnits="objectBoundingBox">
          <path d="M.5 1C.2 .84 0 .58 0 .35C0 .13 .2 0 .5 0C.8 0 1 .13 1 .35C1 .58 .8 .84 .5 1Z" />
        </clipPath>
      </defs>
    </svg>
  );
}
