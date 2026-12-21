# Error Log

A log of errors found in AI-generated output and in the AI assistant's own advice. The **Found by** column indicates whether an issue was identified by a human or a tool.

## A. Errors in Model Output (the Product)

| # | Component | What Was Wrong | Type | Found By | Fix / Status |
|---|---|---|---|---|---|
| 1 | Tutor (`/questions`) | Wrote "expected sum of points" for a single die roll. A single roll does not produce a sum. | Wrong concept | Human, reading output | Answers are now computed by SymPy (D5). |
| 2 | Tutor (`/questions`) | Claimed that the events "die shows 4" and "die shows odd" are dependent, despite stating that P(A ∩ B) = 0. This is incorrect reasoning: P(A ∩ B) = 0 is exactly why the events are dependent. | Wrong reasoning | Human, reading output | Same as above; answer key comes from code. |
| 3 | Tutor, question 109 | The 4×4 matrix `[[1,0,-3,-3],[6,4,6,6],[-6,-4,2,2],[6,4,0,1]]` has eigenvalues 4 and three roots of an irreducible cubic. Therefore, the question has no clean answer. | Unsolvable question | SymPy, after blind rating (the human rater marked it correct) | Counted as `math_ok = 0` in `analyze.py`. |
| 4 | Tutor, question 11 | Mixes notation Z with M(X) / D(X) (M = 1000, D = 20000). | Confusing statement (solvable) | SymPy check | Noted, not counted as an error. |
| 5 | Tutor, question 86 | A · X = X · D holds by construction, making the given vector v irrelevant. A = `[[-3,-4],[5,6]]`. | Badly posed question (solvable) | SymPy check | Noted, not counted as an error. |
| 6 | Data, video `LYTGddixYfw` | The transcript ends at 05:54, so the generated questions cover only the beginning of the video. | Truncated input | Human | Documented in REFLECTION limitations. |
| 7 | `/summary` | Duplicated name: "Христиан Кристиан Гюйгенс". | Language error | Human, spot check | Not fixed; prompt could ask to double-check names. |
| 8 | `/summary` | Wrote "Блеза Пакаля" instead of "Блеза Паскаля". | Spelling of a proper name | Human, spot check | Not fixed. |
| 9 | `/summary` | Started with a preamble ("Вот конспект видео…") although the prompt requested a list only. | Format violation | Human, spot check | Strip the preamble in code or tighten the prompt. |
| 10 | `/summary` | Defined a random variable as "a function of a random argument". A more exact definition is a function on the space of outcomes. | Informal definition | Human, spot check | Left as is; probably follows the lecture. |
| 11 | `/chips` | Answered "Why square in the variance?" with "it is convenient in further calculations", without explaining the actual reason. | Shallow answer | Human, spot check | Add "explain WHY, not just what" to the prompt. |
| 12 | `/ask` | Generated Russian grammar errors: "Возрасти в квадрат", "стрелы разлетелился". | Language error | Human, spot check | Not fixed. |

### Verified Correct

All formulas in `/chips`, `/summary`, and `/ask` for the test video `rGM_arqlFQA` were checked and found correct:

- Independence
- Expectation
- Variance
- Expected value of a die roll: 3.5

The `/check` endpoint also returned:

- `3.5` → correct
- `4` → incorrect

---

## B. Errors in the Assistant's Advice and Generated Code (the Process)

| # | What Was Wrong | Consequence | How We Found It | Fix |
|---|---|---|---|---|
| 13 | Suggested the model `gemini-2.5-flash`. | API returned 404. | Error message. | Model name moved to a `MODEL` constant (D3). |
| 14 | Left placeholders (`ВСТАВЬ_ID_ВИДЕО`) in test code. | Confusing `VideoUnavailable` errors. | Read the error text. | Replace with a real video ID (D8). |
| 15 | Showed a `/check` test with incorrect body fields. | 422 Unprocessable Entity. | Read the 422 error text. | Request body must contain `task_id` and `answer`. |
| 16 | Advised retrying with pauses during a YouTube IP block, then guessed it was a language problem. | Wasted time; the block did not clear by itself. | The block was lifted only after switching networks. | Cache, pauses, resume, and stop on block (D9). |
| 17 | Diagnostic script listed subtitles while the failing operation was downloading them. | The diagnostic did not reproduce the actual failure. | Compared it with the failing call. | Test the exact operation that fails. |
| 18 | Initial `collect.py` downloaded each transcript twice and had no resume functionality. | Doubled requests and lost progress. | Reading the code. | Added `lru_cache` and a progress file. |
| 19 | Code blocks for `/chips`, `/ask`, and `/summary` were provided but not added to `main.py`. | `/docs` showed only 4 endpoints. | Checked `/docs`. | Added the code blocks with imports; `/docs` now shows 7 endpoints. |
| 20 | Cyrillic CSV files were saved using `cp1251` / `cp1252` encodings. | Corrupted text, `UnicodeDecodeError`, and silently broken filtering. | Garbled text in output. | `read_text()` now tries several encodings (D10). |
| 21 | Lovable built a "video ID → questions" workflow instead of "topic → video → notes → questions". | Incorrect user flow. | Opened and tested the site. | Rewrote the prompt to specify the correct flow and screens. |
| 22 | Tutor (`/questions`) generated a Gaussian elimination matrix `[0, 0, 1, 3 | 5]` for variables x1, x2, x3, then asked about x4 = 2, a non-existent variable. | Wrong variable reference. | Human, testing on live frontend. | Logged; prompt must require checking the variable count before generating questions. |
| 23 | Frontend + `/ask`: KaTeX / Markdown rendering broke on `\begin{array}`, `\left(`, `\right)`, and block `$$...$$` matrices. | Formatting / rendering bug. | Human, testing live chat. | Instruct Gemini to output matrices as plain lines (`[2, 1 | 5]`) and use inline `$...$` only. |

---

## Summary

### Product Output

- **13 issues** were logged in AI-generated product output.
- Of the 120 rated questions, **1 had a real mathematical error**: question 109 in Tutor.
- This represents **1.7% overall**, or **3.3% within the Russian Tutor group**.
- Two additional questions were poorly stated but still solvable.
- The remaining issues were text-quality problems in `/summary`, `/chips`, and `/ask`, identified while checking one video.

### Assistant Advice and Code

- **10 issues** were identified in the assistant's advice or generated code.
- Every issue was discovered by running the code and reading the resulting errors, rather than relying on the assistant's claims.

### Main Lessons

1. **LLM-generated mathematics must be verified programmatically.** A human rater missed the only actual mathematical error, while SymPy detected it.
2. **Fluent text still requires human review.** Grammatically convincing output can contain incorrect names, awkward phrasing, and misleading explanations.
3. **Generated code must be tested in the actual environment.** Reading code alone is not enough; running the exact operation is essential.
4. **Error messages are valuable diagnostic evidence.** They should be examined before making assumptions about the cause of a failure.

**Overall conclusion:** AI can significantly speed up content generation and development, but its mathematical reasoning, language quality, and technical advice require independent verification.
