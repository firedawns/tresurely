import { createFileRoute } from "@tanstack/react-router";
import { PublicExpense } from "@/components/steward/public";

export const Route = createFileRoute("/spend/$programId")({
  component: SpendRoute,
});

function SpendRoute() {
  const { programId } = Route.useParams();
  return <PublicExpense programId={programId} />;
}
