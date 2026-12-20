import { describe, expect, it } from "vitest";
import { extractVideoId } from "@/lib/video";
import { contentLanguageFor } from "@/lib/translations";
import { applyAttempt, accuracyFor, currentStreak, EMPTY_PROGRESS, totalXp } from "@/lib/progress";
import { checkAnswer } from "@/lib/api";
import { generateSpeedQuestion } from "@/components/games/SpeedGame";

describe("BrainPath rules", () => {
  it("extracts video IDs from watch, short, and embed links", () => {
    expect(extractVideoId("https://www.youtube.com/watch?v=rGM_arqlFQA")).toBe("rGM_arqlFQA");
    expect(extractVideoId("https://youtu.be/rGM_arqlFQA")).toBe("rGM_arqlFQA");
    expect(extractVideoId("https://www.youtube.com/embed/rGM_arqlFQA")).toBe("rGM_arqlFQA");
    expect(extractVideoId("probability theory")).toBeNull();
    expect(extractVideoId("probability")).toBeNull();
    expect(extractVideoId("rGM_arqlFQA")).toBe("rGM_arqlFQA");
  });

  it("sends Russian content for the Kazakh interface", () => {
    expect(contentLanguageFor("kz")).toBe("ru");
    expect(contentLanguageFor("en")).toBe("en");
  });

  it("accepts 3.5, 3,5 and 7/2 in demo mode and awards 10 XP", async () => {
    for (const answer of ["3.5", "3,5", "7/2"]) {
      const result = await checkAnswer("9d676d84-9879-4837-a4f3-313d74ce11ad", answer, true);
      expect(result.xp).toBe(10);
    }
    const wrong = await checkAnswer("9d676d84-9879-4837-a4f3-313d74ce11ad", "4", true);
    expect(wrong.correct).toBe(false);
    expect(wrong.right_answer).toBe("7/2");
  }, 10000);

  it("tracks XP, accuracy and a two-day streak", () => {
    const yesterday = new Date(2026, 11, 14, 12);
    const today = new Date(2026, 11, 15, 12);
    let state = applyAttempt(EMPTY_PROGRESS, { xp: 5, correct: true, topic: "algebra" }, yesterday);
    state = applyAttempt(state, { xp: 0, correct: false, topic: "algebra" }, today);
    state = applyAttempt(state, { xp: 10, correct: true, topic: "geometry" }, today);
    expect(totalXp(state)).toBe(15);
    expect(accuracyFor(state.activities)).toBe(67);
    expect(currentStreak(state.activities, today)).toBe(2);
  });

  it("generates speed questions with a correct numeric answer", () => {
    const question = generateSpeedQuestion(() => 0);
    expect(question.text).toBe("$5+2$");
    expect(question.answer).toBe(7);
  });
});
