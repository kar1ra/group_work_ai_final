import { BookOpen, ArrowUpRight } from "lucide-react";
import { useApp } from "@/components/providers";
import { catalogSubjects, SUBJECT_KEYS } from "@/lib/catalog";

export function SubjectCards({ onSearch }: { onSearch: (topic: string) => void }) {
  const { t, language } = useApp();
  return <section className="mt-12" aria-labelledby="subjects-title">
    <h2 id="subjects-title" className="mb-5 text-2xl font-extrabold tracking-tight">{t("studyNow")}</h2>
    <div className="grid gap-5 md:grid-cols-2">
      {catalogSubjects(language).map(({ subject, topics }) => <article key={subject} className="surface-card p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-lg bg-secondary text-primary"><BookOpen className="size-5" /></span><div><h3 className="font-extrabold">{t(SUBJECT_KEYS[subject])}</h3><p className="mt-1 text-xs font-semibold text-muted-foreground">{topics.length} {t("catalogTopics")}</p></div></div>
        <div className="flex flex-wrap gap-2">{topics.map((video) => <button type="button" key={video.id} onClick={() => onSearch(video.topic)} className="inline-flex max-w-full items-center gap-1.5 rounded-md bg-secondary/60 px-3 py-2 text-left text-xs font-semibold leading-5 text-secondary-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring">{video.topic}<ArrowUpRight className="size-3 shrink-0" /></button>)}</div>
      </article>)}
    </div>
  </section>;
}
