import csv
from statistics import mean

key = {r["q_id"]: r for r in csv.DictReader(open("key.csv", encoding="utf-8-sig"))}
rows = list(csv.DictReader(open("rating_sheet.csv", encoding="utf-8-sig")))

stats = {}
for r in rows:
    if not r["relevance"].strip():
        continue
    k = key[r["q_id"]]
    for g in (k["system"], f'{k["system"]}-{k["language"]}'):
        s = stats.setdefault(g, {"rel": [], "dep": [], "ok": []})
        s["rel"].append(float(r["relevance"]))
        s["dep"].append(float(r["depth"]))
        s["ok"].append(int(r["math_ok"]))

print(f'{"group":<14}{"n":>4}{"relevance":>11}{"depth":>8}{"error %":>9}')
for g in sorted(stats):
    s = stats[g]
    print(f'{g:<14}{len(s["rel"]):>4}{mean(s["rel"]):>11.2f}{mean(s["dep"]):>8.2f}{100 * (1 - mean(s["ok"])):>9.1f}')