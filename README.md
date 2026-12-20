# Frontend (BrainPath)

The frontend for BrainPath is built and hosted with Lovable:
**Live URL:** [https://pixel-perfect-replay-29247.lovable.app](https://pixel-perfect-replay-29247.lovable.app)

The complete React/TypeScript source code is mirrored in this folder (excluding `.env`, `node_modules`, and `.lovable`). It connects to the local FastAPI backend running on `[http://127.0.0.1:8000](http://127.0.0.1:8000)`.

## How to run with the backend
1. Start the backend server from the repository root:
   ```powershell
   .\venv\Scripts\python.exe -m uvicorn main:app --reload
   ```
2. Open the live frontend URL in your browser and make sure **Demo mode** is turned **off**.
3. If the browser asks for permission to access the local network (`127.0.0.1:8000`), click **Allow**.
