import csv, json, random

tutor = json.load(open("tutor_questions.json", encoding="utf-8"))
gpt = {r["video_id"]: r for r in csv.DictReader(open("chatgpt_questions.csv", encoding="utf-8-sig"))}

items = []
for vid, d in tutor.items():
    g = gpt.get(vid)
    if not g or not g["q1"].strip():
        continue  # нет пары, не сравниваем
    for q in d["questions"]:
        items.append((vid, d["language"], "tutor", q))
    for k in ("q1", "q2", "q3"):
        if g[k].strip():
            items.append((vid, d["language"], "chatgpt", g[k].strip()))

random.seed(7)
random.shuffle(items)

with open("rating_sheet.csv", "w", newline="", encoding="utf-8-sig") as f1, \
     open("key.csv", "w", newline="", encoding="utf-8-sig") as f2:
    w1, w2 = csv.writer(f1), csv.writer(f2)
    w1.writerow(["q_id", "video_id", "question", "relevance", "depth", "math_ok", "rater"])
    w2.writerow(["q_id", "system", "language"])
    for i, (vid, lang, system, q) in enumerate(items, 1):
        w1.writerow([i, vid, q, "", "", "", ""])
        w2.writerow([i, system, lang])
print("Вопросов для оценки:", len(items))