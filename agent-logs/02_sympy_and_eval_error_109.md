# Agent Log 02: Blind Evaluation & SymPy Catching Question 109

## Goal
Evaluate 120 generated questions (60 from Tutor Agent, 60 from plain ChatGPT across 20 videos) on relevance, depth, and mathematical correctness.

## What happened
1. **Blind rating setup:** `build_sheet.py` shuffled all 120 questions into `rating_sheet.csv` and stored the source mapping separately in `key.csv` until rating was finished.
2. **Human blind spot:** During manual reading, the human rater marked every single question as mathematically correct (`math_ok = 1`).
3. **SymPy verification:** We then ran symbolic checks using SymPy on roughly 20 computational questions.
4. **Error caught (Question 109):** For the 4×4 matrix `[[1,0,-3,-3],[6,4,6,6],[-6,-4,2,2],[6,4,0,1]]`, SymPy showed that the eigenvalues are `4` and three roots of an irreducible cubic polynomial—meaning the "nice" clean answer the question expected does not exist.
5. **Other quality issues noted:** Two more questions (#11 and #86) were solvable but badly posed (confusing notation and an irrelevant given vector).

## Result
Question 109 was updated to `math_ok = 0` in `analyze.py`, giving the Tutor Agent a 1.7% math error rate (3.3% inside the Russian Tutor group) and +1.30 higher depth than plain ChatGPT (4.02 vs 2.72).

## Lesson learned
Fluent math questions can fool a human reading quickly. Ground-truth math checks must be done by code (SymPy), not by the LLM or manual skimming alone.
