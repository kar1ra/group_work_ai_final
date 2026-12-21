errors.md

A log of errors found in AI output and in the AI assistant's own advice. "Found by" shows whether a human or a tool caught the error.

A. Errors in model output (the product)
#	Component	What was wrong	Type	Found by	Fix / status
1	Tutor (/questions)	Wrote "expected sum of points" for a single die roll	Wrong concept (a single roll has no sum)	Human, reading output	Answers are now computed by SymPy (D5)
2	Tutor (/questions)	Claimed events "die shows 4" and "die shows odd" are dependent "despite" P(A∩B)=0; P(A∩B)=0 is exactly why they are dependent	Wrong reasoning	Human, reading output	Same as above; answer key comes from code
3	Tutor, question 109	4×4 matrix [[1,0,-3,-3],[6,4,6,6],[-6,-4,2,2],[6,4,0,1]]: eigenvalues are 4 and three roots of an irreducible cubic, so the question has no clean answer	Unsolvable question	SymPy, after blind rating (the human rater marked it correct)	Counted as math_ok = 0 in analyze.py
4	Tutor, question 11	Mixes notation Z with M(X) / D(X) (M = 1000, D = 20000)	Confusing statement (solvable)	SymPy check	Noted, not counted as an error
5	Tutor, question 86	A·X = X·D holds by construction, the given vector v is irrelevant; A = [[-3,-4],[5,6]]	Badly posed question (solvable)	SymPy check	Noted, not counted as an error
6	Data, video LYTGddixYfw	Transcript ends at 05:54, so questions cover only the start of the video	Truncated input	Human	Documented in REFLECTION limitations
7	/summary	Name duplicated: "Христиан Кристиан Гюйгенс"	Language error	Human, spot check	Not fixed; prompt could ask to double-check names
8	/summary	"Блеза Пакаля" instead of "Блеза Паскаля"	Spelling of a proper name	Human, spot check	Not fixed
9	/summary	Started with a preamble ("Вот конспект видео…") although the prompt asked for a list only	Format violation	Human, spot check	Strip the preamble in code or tighten the prompt
10	/summary	"Random variable is a function of a random argument"	Informal definition (more exact: a function on the space of outcomes)	Human, spot check	Left as is, probably follows the lecture
11	/chips	"Why square in the variance?" answered with "it is convenient in further calculations"	Shallow answer, no real reason	Human, spot check	Add "explain WHY, not just what" to the prompt
12	/ask	"Возрасти в квадрат", "стрелы разлетелился"	Russian grammar	Human, spot check	Not fixed

Checked and correct: all formulas in /chips, /summary, /ask for the test video rGM_arqlFQA (independence, expectation, variance, 3.5 for a die); /check returned "correct" for 3.5 and "incorrect" for 4 in the test task.

B. Errors in the assistant's advice and generated code (the process)
#	What was wrong	Consequence	How we found it	Fix
13	Suggested model gemini-2.5-flash	API returned 404	Error message	Model name moved to a MODEL constant (D3)
14	Left placeholders (ВСТАВЬ_ID_ВИДЕО) in test code	Confusing VideoUnavailable errors	Read the error text	Replace with a real ID (D8)
15	Showed a /check test with wrong body fields	422 Unprocessable Entity	Read the 422 text	Body must be task_id + answer
16	Advised retrying with pauses during a YouTube IP block, then guessed a language problem	Wasted time; the block did not clear by itself	Block only lifted after switching networks	Cache, pauses, resume, stop on block (D9)
17	Diagnostic script listed subtitles while the failing operation was downloading them	The diagnostic did not reproduce the failure	Compared with the failing call	Test the exact operation that fails
18	First collect.py downloaded each transcript twice and had no resume	Doubled requests, lost progress	Reading the code	lru_cache and progress file
19	Pasted code blocks for /chips, /ask, /summary were not added to main.py	/docs showed only 4 endpoints	Looked at /docs	Pasted the block with imports, /docs now shows 7 endpoints
20	Cyrillic CSVs saved in cp1251/cp1252	Corrupted text, UnicodeDecodeError, filter silently broken	Garbled text in output	read_text() tries several encodings (D10)
21	Lovable built "video ID → questions" instead of "topic → video → notes → questions"	Wrong user flow	Opened the site	Rewrote the prompt with the flow and screens
| 22 | Tutor (/questions) | Generated a Gaussian elimination matrix `[0, 0, 1, 3 \| 5]` for variables `x1, x2, x3`, then asked about `x4 = 2` (non-existent variable) | Wrong variable reference | Human, testing on live frontend | Logged; prompt must require checking variable count before generating questions |
| 23 | Frontend + `/ask` | KaTeX/Markdown rendering broke on `\begin{array}`, `\left(`, `\right)` and block `$$...$$` matrices | Formatting / render bug | Human, testing live chat | Instruct Gemini to output matrices as plain lines (`[2, 1 \| 5]`) and use inline `$...$` only |
Summary
Product output: 12 issues logged. Of the 120 rated questions, 1 had a real math error (question 109, Tutor: 1.7%, or 3.3% inside the Russian Tutor group). Two more questions were poorly stated but solvable. The other issues are text-quality problems in /summary, /chips and /ask, found on one video.
Process: 9 issues in the assistant's advice or code; every one was found by running the code and reading the error, not by trusting the assistant.
Main lesson: the human rater missed the only real math error, and code found it. LLM math must be checked by code, and fluent text still needs a human reading.
