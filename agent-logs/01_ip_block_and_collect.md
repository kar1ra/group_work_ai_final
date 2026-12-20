# Agent Log 01: Fixing YouTube IpBlocked in collect.py

## Goal
Collect transcripts for 20 dataset videos (10 RU, 10 EN) using collect.py to compare Tutor Agent questions against plain ChatGPT questions.

## What happened
1. *Batch failure mid-run:* The first 8 videos succeeded, then every remaining video failed with "Could not retrieve a transcript". Because most failing videos were English, we first suspected a language issue.
2. *Misleading diagnostic:* The AI assistant generated diag.py, which listed available subtitle languages and succeeded—even for videos that failed to download. Listing subtitles and downloading them are different requests, so the diagnostic did not reproduce the real error.
3. *Real root cause:* Printing the exact exception type revealed IpBlocked. YouTube temporarily blocked our IP after rapid requests (the initial script downloaded each transcript twice and waited only 4 seconds between videos).
4. *Wrong agent advice:* The assistant first suggested retrying with 30-second pauses. Retrying while blocked only produced repeated IpBlocked errors.

## Fixes applied
- Added @lru_cache so each transcript is downloaded once per video.
- Increased the pause between videos from 4 s to 15 s.
- Saved progress after every video so finished videos are skipped on re-run.
- Printed the exact exception class instead of truncated error messages.
- Stopped the script and switched to a different network (mobile hotspot) to lift the IP block immediately.

## Result
20/20 transcripts collected successfully (one video hit a one-off TypeError on the first try and passed on the second).
