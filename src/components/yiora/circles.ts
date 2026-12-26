import gather from "@/assets/gallery-1.jpg";
import move from "@/assets/gallery-2.jpg";
import create from "@/assets/gallery-5.jpg";
import grow from "@/assets/gallery-6.jpg";

/** The WhatsApp number every form on the site opens a chat with. */
export const WHATSAPP = "255676235773";

export const whatsappUrl = (message: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

export const CIRCLES = [
  {
    key: "gather",
    label: "Gather",
    img: gather,
    alt: "Three women laughing together at a long table set for brunch",
    line: "Long tables, candlelight, rooftops.",
    body: "Long-table brunches, candlelit dinners and rooftop sundowners. Seats are limited on purpose, because small rooms make real friendships.",
    detail: ["Monthly supper club", "Curated seating", "No-phone first hour"],
  },
  {
    key: "move",
    label: "Move",
    img: move,
    alt: "Women sitting in a circle on yoga mats in a sunlit garden",
    line: "Sunrise yoga, hikes, dance socials.",
    body: "Sunrise yoga, hikes and dance socials. Movement as celebration, never punishment. Come exactly as fit as you are.",
    detail: ["Sunrise flow", "City trail walks", "Afrobeat dance socials"],
  },
  {
    key: "create",
    label: "Create",
    img: create,
    alt: "Hands around a table of pottery, dried flowers and open journals",
    line: "Pottery, florals, journaling.",
    body: "Pottery, floral styling, journaling and photography workshops led by women who make their living making things.",
    detail: ["Hands-on studios", "Take your work home", "Small-group tutoring"],
  },
  {
    key: "grow",
    label: "Grow",
    img: grow,
    alt: "A smiling woman in a pink linen shirt leaning on a pink wall",
    line: "Money circles, mentors, career salons.",
    body: "Money circles, career salons and mentorship evenings. The unglamorous conversations that quietly change everything.",
    detail: ["Mentor pairing", "Money literacy circles", "Founder salons"],
  },
] as const;

export type CircleKey = (typeof CIRCLES)[number]["key"];
