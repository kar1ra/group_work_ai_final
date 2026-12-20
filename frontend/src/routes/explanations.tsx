import { createFileRoute } from "@tanstack/react-router";
import { PageHeading } from "@/components/shared";
import { useApp } from "@/components/providers";
import { VectorRotation } from "@/components/explanations/VectorRotation";
import { FunctionGraph } from "@/components/explanations/FunctionGraph";
import { ProbabilityLab } from "@/components/explanations/ProbabilityLab";

export const Route = createFileRoute("/explanations")({
  head: () => ({ meta: [
    { title: "Interactive Math Explanations — BrainPath" },
    { name: "description", content: "Explore vectors, function graphs, and probability through interactive math demos." },
    { property: "og:title", content: "Interactive Math Explanations — BrainPath" },
    { property: "og:description", content: "Change the inputs and see mathematical ideas respond live." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Explanations,
});
function Explanations() {
  const { t } = useApp();
  return <div className="page-container pb-16 pt-10 sm:pt-14"><PageHeading title={t("explanationsTitle")} description={t("explanationsText")} className="mb-9" /><div className="space-y-7"><VectorRotation /><FunctionGraph /><ProbabilityLab /></div></div>;
}
