import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/yiora/SiteShell";
import { CIRCLES, type CircleKey } from "@/components/yiora/circles";
import { JoinCircle } from "@/components/yiora/JoinCircle";

export const Route = createFileRoute("/join")({
  validateSearch: (search: Record<string, unknown>): { circle?: CircleKey } => {
    const match = CIRCLES.find((c) => c.key === search["circle"]);
    return match ? { circle: match.key } : {};
  },
  head: () => ({
    meta: [
      { title: "Join the Circle — Y'IORA" },
      {
        name: "description",
        content:
          "Plant yourself in the garden: one warm letter a month with what's coming, who's hosting, and early seats before they go public.",
      },
    ],
  }),
  component: JoinPage,
});

function JoinPage() {
  const { circle } = Route.useSearch();
  return (
    <SiteShell>
      <JoinCircle as="h1" initial={circle} />
    </SiteShell>
  );
}
