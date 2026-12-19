import csv, json, os, random, time
from main import get_transcript, tutor_agent, VideoRequest

N_PER_LANG = 10
YES = {"да", "yes", "true", "1", "y"}


def fix(s):
    try:
        return s.encode("cp1251").decode("utf-8")  # чинит «РґР°» -> «да»
    except Exception:
        return s


with open("dataset.csv", encoding="utf-8-sig") as f:
    rows = [r for r in csv.DictReader(f) if fix(r["has_subs"]).strip().lower() in YES]

random.seed(42)
chosen = []
for lang in ("ru", "en"):
    group = [r for r in rows if r["language"].strip().lower() == lang]
    random.shuffle(group)
    chosen += group[:N_PER_LANG]

os.makedirs("prompts", exist_ok=True)

# продолжаем с того места, где остановились
tutor = {}
if os.path.exists("tutor_questions.json"):
    tutor = json.load(open("tutor_questions.json", encoding="utf-8"))

for r in chosen:
    vid, lang = r["video_id"].strip(), r["language"].strip().lower()
    if vid in tutor:
        print("SKIP (уже есть)", vid)
        continue
    for attempt in range(3):
        try:
            text = get_transcript(vid)[:15000]
            res = tutor_agent(VideoRequest(video_id=vid, language=lang))
            tutor[vid] = {"language": lang, "questions": [q["text"] for q in res["questions"]]}
            head = "Составь 3 вопроса по этому видео." if lang == "ru" else "Write 3 questions about this video."
            with open(f"prompts/{vid}.txt", "w", encoding="utf-8") as p:
                p.write(f"{head}\n\nТранскрипт / Transcript:\n{text}")
            json.dump(tutor, open("tutor_questions.json", "w", encoding="utf-8"), ensure_ascii=False, indent=2)
            print("OK", vid)
            break
        except Exception as e:
            print(f"FAIL {vid} (попытка {attempt + 1}): {type(e).__name__}")
            if type(e).__name__ in ("IpBlocked", "RequestBlocked"):
                print("YouTube заблокировал IP. Останавливаюсь, прогресс сохранён.")
                raise SystemExit
            time.sleep(30)
    time.sleep(15)

with open("chatgpt_questions.csv", "w", newline="", encoding="utf-8-sig") as f:
    w = csv.writer(f)
    w.writerow(["video_id", "language", "q1", "q2", "q3"])
    for vid, d in tutor.items():
        w.writerow([vid, d["language"], "", "", ""])
print("Готово:", len(tutor), "видео из", len(chosen))