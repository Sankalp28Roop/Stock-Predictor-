# NEON CAPITAL // Advanced Quantitative & Risk Terminal

![Neon Capital Workstation Dashboard](dashboard.png)

An institutional-grade, real-time multi-asset AI forecasting, factor attribution, and risk telemetry platform built with a high-fidelity cybernetic visual aesthetic.

---

## 🚀 Key Features

*   **Global Visual Matrix Backdrop:** An optimized HTML5 Canvas dynamic binary rain background in `JetBrains Mono` with soft opacity transitions and a radial gradient vignette to protect text legibility.
*   **Crypto Market Overview & Heatmap:** Squarified, capitalization-weighted treemap rendering the entire crypto market. Integrates a custom mouse-tracking tooltip portal and dynamic color shifting based on 24H price changes.
*   **Sticky Footer positioning & visibility control:** A stateful navigation ticker showing Trending, Gainers, and Undervalued assets. Offers real-time viewport shifting (`fixed-bottom`, `fixed-top`, and `relative` flow) and dynamic toggle restore controls in the Navbar.
*   **High-Frequency WebSockets Feed:** Real-time stock spreads and NumPy-calculated technical indicators (RSI-14, SMA-14) running on an exponential backoff connection manager with dual-buffer rendering throttle to avoid frame lag.
*   **Secure Admin AI Simulation Sandbox:** Multi-horizon LSTM and Random Forest projections (+1 Month / +1 Year) restricted to verified administrator owners.

---

## 🛠️ Technology Stack

*   **Frontend:** Next.js 15+, React 19, TypeScript, Tailwind CSS, Recharts, Lucide React
*   **Backend:** FastAPI, Python 3.10+, Uvicorn, NumPy, Scikit-learn, yfinance, JWT Auth
*   **State & Storage:** LocalStorage sync, WebSockets, HTML5 Canvas

---

## 📂 Project Structure

```text
├── backend/                       # Python FastAPI backend server
│   ├── app/
│   │   ├── analytics/             # Quantitative & AI engines (DVM, Backtesting)
│   │   ├── api/                   # REST Endpoints (Predict, Sentiment, WebSockets)
│   │   ├── core/                  # Middleware, Security, WebSockets, Cache layers
│   │   └── ml_models/             # LSTM networks, Feature Pipeline, Random Forest
│   ├── main.py                    # Server ASGI entrypoint
│   └── requirements.txt           # Python package dependencies
│
├── frontend/                      # Next.js frontend application
│   ├── src/
│   │   ├── app/                   # App Router pages (/hotspot, /tools, etc.)
│   │   ├── components/            # UI components, layouts, charts, navigation
│   │   └── hooks/                 # Custom React hooks (useWebSocket)
│   ├── package.json               # Frontend dependencies & npm scripts
│   └── tsconfig.json              # TypeScript compilation settings
```

---

## ⚙️ Setup & Installation

### 1. Backend Server Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a Python virtual environment:
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the FastAPI ASGI server:
   ```bash
   uvicorn main:app --port 8000 --reload
   ```

### 2. Frontend Application Setup
1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install npm packages:
   ```bash
   npm install
   ```
3. Start the Next.js development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your web browser.

---

## 🧪 Build & Compilation Validation

To build the static optimized production bundle of the client app, run:
```bash
cd frontend
npm run build
```
The application compiles cleanly with zero TypeScript check warnings or package schema errors.
