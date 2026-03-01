#  QUICK START - Copy & Paste Commands

##  Start Backend (Terminal 1)

```bash
cd backend-20260220T130131Z-1-001/backend
python -m uvicorn main:app --reload
```

**Wait for:** `Uvicorn running on http://127.0.0.1:8000`

---

##  Start Frontend (Terminal 2 - NEW WINDOW)

```bash
cd frontend-20260220T130153Z-1-001/frontend
npm start
```

**Wait for:** Browser opens at `http://localhost:3000`

---

##  Test It Works

1. **Drag nodes** from toolbar onto canvas
2. **Type in Text node:** `Hello {{name}}`
3. **Watch handles appear** on the left
4. **Connect nodes** by dragging from handles
5. **Click "Submit Pipeline"** button
6. **See the alert** with node count, edge count, and DAG status

---

##  You're Done!

All 4 parts are working:
-  Part 1: Node Abstraction (9 node types using BaseNode)
-  Part 2: Styling (gradient headers, animations)
-  Part 3: Text Node (variables + dynamic sizing)
-  Part 4: Backend (FastAPI + NetworkX for DAG detection)

---


##  If Something Breaks

**Backend error?**
```bash
pip install fastapi uvicorn networkx pydantic
```

**Frontend error?**
```bash
cd frontend-20260220T130153Z-1-001/frontend
npm install
```

**"Network Error" when clicking Submit?**
- Make sure backend terminal shows "Uvicorn running"
- Check backend is on port 8000

---

##  Quick Demo Checklist

Before you start the demo:
- [ ] Both terminals are running
- [ ] Browser shows the app at localhost:3000
- [ ] You can drag nodes onto canvas
- [ ] Text node creates handles when you type {{name}}
- [ ] Submit button shows an alert


