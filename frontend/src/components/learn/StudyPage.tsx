import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useApp, useProgress } from "@/components/providers";
import type { VideoResult } from "@/lib/mock-data";
import { QuestionChips } from "./QuestionChips";
import { SummaryPanel } from "./SummaryPanel";
import { ReflectionPanel } from "./ReflectionPanel";
import { PracticePanel } from "./PracticePanel";

export function StudyPage({ video, onBack }: { video: VideoResult; onBack: () => void }) {
  const { t } = useApp();
  const { markStudied } = useProgress();
  useEffect(() => { markStudied({ videoId: video.video_id, title: video.title, topic: "practice" }); }, [video, markStudied]);

  return <div className="page-container pb-16 pt-6 sm:pt-8"><Button onClick={onBack} variant="ghost" className="mb-5 -ml-2 rounded-xl font-bold text-muted-foreground"><ArrowLeft />{t("backToLessons")}</Button><p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-muted-foreground">{t("nowLearning")}</p><h1 className="mb-7 max-w-4xl text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">{video.title}</h1><div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.45fr)_minmax(360px,0.8fr)]"><div><div className="overflow-hidden rounded-2xl border bg-foreground shadow-soft"><div className="aspect-video"><iframe className="size-full" src={`https://www.youtube.com/embed/${video.video_id}`} title={video.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div></div><QuestionChips videoId={video.video_id} /></div><section className="surface-card overflow-hidden"><Tabs defaultValue="summary"><div className="border-b p-3"><TabsList className="grid h-12 w-full grid-cols-3 rounded-xl bg-muted p-1"><TabsTrigger value="summary" className="h-10 rounded-lg text-xs font-bold sm:text-sm">{t("summary")}</TabsTrigger><TabsTrigger value="think" className="h-10 rounded-lg text-xs font-bold sm:text-sm">{t("thinkDeeper")}</TabsTrigger><TabsTrigger value="practice" className="h-10 rounded-lg text-xs font-bold sm:text-sm">{t("practice")}</TabsTrigger></TabsList></div><div className="p-5 sm:p-6"><TabsContent value="summary" className="mt-0"><SummaryPanel videoId={video.video_id} /></TabsContent><TabsContent value="think" className="mt-0"><ReflectionPanel videoId={video.video_id} /></TabsContent><TabsContent value="practice" className="mt-0"><PracticePanel video={video} /></TabsContent></div></Tabs></section></div></div>;
}
