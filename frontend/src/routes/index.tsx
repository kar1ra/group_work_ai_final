
import { createFileRoute } from "@tanstack/react-router";
import { LearnHome } from "@/components/learn/LearnHome";
import { StudyPage } from "@/components/learn/StudyPage";
import type { VideoResult } from "@/lib/mock-data";
import { useApp, useAuth } from "@/components/providers";
import { LoadingState } from "@/components/shared";
import { CATALOG, catalogToVideo } from "@/lib/catalog";
import { GUEST_CAN_OPEN_VIDEO, validVideoId } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { video?: string } => {
    const video = validVideoId(search["video"]);
    return video ? { video } : {};
  },
  head: () => ({ meta: [
    { title: "Learn with YouTube & AI — BrainPath" },
    { name: "description", content: "Find a math or IT lesson, take notes, ask questions, and practice with BrainPath." },
    { property: "og:title", content: "Learn actively with BrainPath" },
    { property: "og:description", content: "Turn YouTube lessons into active learning with notes, questions, and practice." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  const { video: videoId } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { user, loading } = useAuth();
  const { t } = useApp();
  const openVideo = (video: VideoResult) => {
    if (!user && !GUEST_CAN_OPEN_VIDEO) {
      void navigate({ to: "/auth", search: { redirect: "/", video: video.video_id } });
    } else void navigate({ to: "/", search: { video: video.video_id } });
  };
  if (videoId && loading) return <div className="page-container py-16"><LoadingState label={t("loading")} /></div>;
  if (videoId && !user && !GUEST_CAN_OPEN_VIDEO) return <div className="page-container py-16"><p className="mb-4 font-semibold">{t("signInToOpen")}</p><Button asChild><Link to="/auth" search={{ redirect: "/", video: videoId }}>{t("signInSignUp")}</Link></Button></div>;
  const item = CATALOG.find((video) => video.videoId === videoId);
  const selected = videoId ? (item ? catalogToVideo(item) : { video_id: videoId, title: t("customVideo"), channel: t("customChannel"), duration_min: 0, subject: "other" }) : null;
  return selected ? <StudyPage video={selected} onBack={() => { void navigate({ to: "/", search: {} }); }} /> : <LearnHome onOpen={openVideo} />;
}
