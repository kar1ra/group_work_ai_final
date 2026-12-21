# Agent Log 03: Lovable Frontend Integration & Repo Upload

## Goal
Connect the Lovable-generated React/TypeScript frontend (`https://pixel-perfect-replay-29247.lovable.app`) to our local FastAPI backend (`http://127.0.0.1:8000`) and mirror the frontend code inside the main GitHub repository.

## What happened
1. **Wrong initial flow from Lovable:** The first generated UI asked the user to paste a raw YouTube video ID to get questions. Our prompt had only described API shapes, not the full student flow.
2. **Fix:** Rewrote the prompt with the exact user journey (`topic -> video selection -> notes/summary/chips -> questions -> practice task -> tutor chat`) and explicit API contracts.
3. **Local backend connection:** Started `uvicorn main:app --reload` locally, turned off **Demo mode** in the browser, and allowed the browser's Local Network Access prompt. Confirmed `200 OK` responses on `/context`, `/summary`, `/chips`, `/task`, `/questions`, and `/ask`.
4. **Export & GitHub upload restrictions:**
   - Lovable does not allow connecting directly to an existing GitHub repo, so we created a temporary repo, downloaded it as a ZIP, and copied the files into `frontend/`.
   - Removed `.env`, skipped `node_modules`, and skipped the hidden `.lovable/` folder because GitHub's web uploader blocks hidden files.
   - Uploaded the remaining files in batches to stay under GitHub's 100-file web upload limit.

## Lesson learned
Always describe the end-to-end user flow—not just JSON schemas—when prompting UI generators, and double-check that secrets (`.env`) and hidden editor folders (`.lovable`) are excluded before committing.
