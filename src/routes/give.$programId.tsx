import { createFileRoute } from "@tanstack/react-router";
import { PublicGift } from "@/components/steward/public";

export const Route = createFileRoute("/give/$programId")({
  component: GiftRoute,
});

function GiftRoute() {
  const { programId } = Route.useParams();
  return <PublicGift programId={programId} />;
}
