import { createFileRoute } from "@tanstack/react-router";
import { CircleHelp, ScanSearch, Timer } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeading } from "@/components/shared";
import { useApp } from "@/components/providers";
import { QuizGame } from "@/components/games/QuizGame";
import { MistakeGame } from "@/components/games/MistakeGame";
import { SpeedGame } from "@/components/games/SpeedGame";

export const Route = createFileRoute("/games")({
  head: () => ({ meta: [
    { title: "Math Games & XP — BrainPath" },
    { name: "description", content: "Practice algebra, functions, probability, trigonometry, and geometry through quick games." },
    { property: "og:title", content: "Math Games — BrainPath" },
    { property: "og:description", content: "Build stronger math skills and collect XP through three quick challenges." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: Games,
});
function Games() {
  const { t } = useApp();
  return <div className="page-container pb-16 pt-10 sm:pt-14"><PageHeading title={t("gamesTitle")} description={t("gamesText")} className="mb-9" /><Tabs defaultValue="quiz"><TabsList className="grid h-auto w-full grid-cols-3 rounded-2xl bg-muted p-1.5 sm:inline-flex sm:w-auto"><TabsTrigger value="quiz" className="h-12 gap-2 rounded-xl px-3 text-xs font-bold sm:px-5 sm:text-sm"><CircleHelp className="size-4" />{t("quiz")}</TabsTrigger><TabsTrigger value="mistake" className="h-12 gap-2 rounded-xl px-3 text-xs font-bold sm:px-5 sm:text-sm"><ScanSearch className="size-4" />{t("findMistake")}</TabsTrigger><TabsTrigger value="speed" className="h-12 gap-2 rounded-xl px-3 text-xs font-bold sm:px-5 sm:text-sm"><Timer className="size-4" />{t("speedRound")}</TabsTrigger></TabsList><div className="surface-card mt-6 p-5 sm:p-8"><TabsContent value="quiz" className="mt-0"><QuizGame /></TabsContent><TabsContent value="mistake" className="mt-0"><MistakeGame /></TabsContent><TabsContent value="speed" className="mt-0"><SpeedGame /></TabsContent></div></Tabs></div>;
}
