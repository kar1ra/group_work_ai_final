# Frontend (BrainPath)

The frontend for BrainPath is built and hosted with Lovable:
**Live URL:** https://pixel-perfect-replay-29247.lovable.app

Due to Lovable workspace export restrictions on the free plan, this folder mirrors the key integration files (`api.ts`, `catalog.ts`, `index.tsx`, `providers.tsx`, `package.json`) connecting the UI to the local FastAPI backend (`http://127.0.0.1:8000`).

## How to run with the backend
1. Start the backend server from the repository root:
   ```powershell
   .\venv\Scripts\python.exe -m uvicorn main:app --reload
