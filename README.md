# ☕ BrewOps AI - Coffee Shop Graduation Weekend Optimization Agent

An autonomous AI operations agent and interactive command center for coffee shop managers facing high-volume university graduation weekends.

The agent cross-references raw Point-of-Sale (**`POS-2025`**) data with university graduation ceremonies, executes Python scripts in a secure sandbox to analyze **Drink Complexity vs. Cashier Headcount**, diagnoses operational bottlenecks, and awaits explicit manager approval before updating the Google Spreadsheet (**`TODO-2026`**).

---

## 🎯 Key Features & Scenario Implementation

1. **Google Sheets Integration**:
   - Live target Google Sheet: [`https://docs.google.com/spreadsheets/d/1Zu4JU7jMeR26sddNsnDt8W_x1E4rr9AaNhGofBV3scU/edit?usp=sharing`](https://docs.google.com/spreadsheets/d/1Zu4JU7jMeR26sddNsnDt8W_x1E4rr9AaNhGofBV3scU/edit?usp=sharing)
   - Reads historical sales data from the **`POS-2025`** tab (hourly drip, cold brew, alt milk oz, extra espresso, wait times, cashier count).
   - Writes targeted operational TODOs to the **`TODO-2026`** tab upon explicit owner approval.

2. **Secure Python Sandbox Analysis**:
   - Executes Pandas correlation scripts that calculate the **Drink Complexity Index**:
     $$\text{Complexity Score} = \frac{(\text{Cold Brew} \times 1.5) + (\text{Extra Espresso} \times 2.0) + (\text{Alt Milk} \times 0.25)}{\text{Total Drinks} + 1}$$
   - Includes an interactive in-browser Python IDE & sandbox terminal with multiple preset diagnostic templates.

3. **Bottleneck Diagnostics Playbook**:
   - **Cashier Chokepoint**: When $\text{Wait Time} > 10\text{ min}$ and $\text{Cashiers} < 2 \rightarrow$ Recommend scheduling $+1\text{ Cashier}$.
   - **Barista / Production Chokepoint**: When $\text{Wait Time} > 10\text{ min}$ and $\text{Cashiers} = 2$ with drink surges (Alt Milk $> 120\text{ oz}$ or Cold Brew $> 80$) $\rightarrow$ Deduced that the bottleneck is espresso pulling / steam wand fulfillment, not registers. Recommends adding a **Support Barista** role.

4. **Human-in-the-Loop Mock Chat UI**:
   - Clean, coffee-themed interactive chat interface.
   - Summarizes data discoveries and targeted inventory/staffing tasks.
   - Enforces an explicit permission gate before committing any changes to the spreadsheet.

5. **Full Multi-Tab Management Dashboard**:
   - **Overview & Bottlenecks**: High-level KPIs, ceremony timeline correlation matrix, and playbook rules.
   - **Agent Chat**: Real-time conversation with the AI agent and interactive action cards.
   - **Python Sandbox**: Live code editor and console output viewer.
   - **Spreadsheet Sync**: Live viewer and task manager for `TODO-2026` and `POS-2025`.

---

## 🚀 Running Locally

### 1. Next.js Web App (Vercel Ready)
```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the web dashboard.

### 2. Python FastAPI Backend (Optional Local Runner)
```bash
# Install Python dependencies
pip install -r requirements.txt

# Run the FastAPI server
python main.py
```

---

## 🌐 Deploying to Vercel

1. Push this repository to GitHub or GitLab.
2. Import the project in [Vercel](https://vercel.com).
3. The build command (`npm run build`) and framework preset (`Next.js`) are pre-configured in [`vercel.json`](./vercel.json).
4. (Optional) Set environment variable `SPREADSHEET_ID` to `1Zu4JU7jMeR26sddNsnDt8W_x1E4rr9AaNhGofBV3scU`.
5. Click **Deploy**.
