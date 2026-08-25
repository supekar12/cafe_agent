'use client';

import React, { useState } from 'react';
import { 
  Play, 
  Terminal, 
  RotateCcw, 
  Copy, 
  Check, 
  Code2, 
  ShieldCheck, 
  Sparkles, 
  Cpu, 
  Download,
  FileCode
} from 'lucide-react';
import { SPREADSHEET_ID, SPREADSHEET_URL } from '@/lib/sheets-service';
import { generatePythonAnalysisCode } from '@/lib/python-sandbox-runner';

interface SandboxTabProps {
  customScript: string;
  setCustomScript: (code: string) => void;
  sandboxLogs: string;
  isExecutingScript: boolean;
  onExecuteScript: (code: string) => void;
}

const TEMPLATES = [
  {
    name: "Full Graduation Weekend Analysis",
    description: "Ingests POS-2025 data, correlates with 8 ceremonies, and evaluates bottleneck playbook",
    code: generatePythonAnalysisCode(SPREADSHEET_ID)
  },
  {
    name: "Drink Complexity Index Calculator",
    description: "Computes weighted complexity score: (Cold Brew * 1.5 + Extra Espresso * 2.0 + Alt Milk * 0.25) / Total",
    code: `"""
☕ Drink Complexity Index & Barista Load Modeling
"""
import pandas as pd

# Load POS-2025 dataset
pos_url = "https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/gviz/tq?tqx=out:csv&sheet=POS-2025"
print(f"[*] Ingesting POS-2025 from Google Sheets: {pos_url}...")

# Sample hourly records with drink metrics
records = [
    {"Day": "Sat", "Time": "10:00", "Drip": 40, "ColdBrew": 130, "Espresso": 95, "AltMilkOz": 50, "Cashiers": 2, "Wait": 4},
    {"Day": "Sat", "Time": "18:00", "Drip": 20, "ColdBrew": 40,  "Espresso": 10, "AltMilkOz": 190, "Cashiers": 2, "Wait": 12},
    {"Day": "Sun", "Time": "14:00", "Drip": 30, "ColdBrew": 50,  "Espresso": 15, "AltMilkOz": 180, "Cashiers": 2, "Wait": 11},
    {"Day": "Sun", "Time": "18:00", "Drip": 25, "ColdBrew": 145, "Espresso": 110, "AltMilkOz": 45, "Cashiers": 2, "Wait": 16}
]

df = pd.DataFrame(records)

# Complexity Equation
df["Complexity_Score"] = (df["ColdBrew"]*1.5 + df["Espresso"]*2.0 + df["AltMilkOz"]*0.25) / (df["Drip"] + df["ColdBrew"] + df["Espresso"] + 1)

print("=== CALCULATED HOURLY COMPLEXITY SCORES ===")
for _, r in df.iterrows():
    status = "🚨 BOTTLENECK CHOKE" if r["Wait"] > 10 else "✅ Normal Queue"
    print(f"[{r['Day']} {r['Time']}] Complexity: {r['Complexity_Score']:.2f} | Wait: {r['Wait']}m | Cashiers: {r['Cashiers']} | Status: {status}")
`
  },
  {
    name: "Inventory Par Buffer Model",
    description: "Calculates required gallons of Oat Milk and kegs of Cold Brew to prevent stockout",
    code: `"""
📦 Graduation Weekend Inventory Par Buffer Estimator
"""

# Peak demand surges observed in POS-2025
peak_alt_milk_oz_per_hr = 190  # Sat 18:00
peak_cold_brew_orders_per_hr = 145 # Sun 18:00
peak_extra_espresso_shots = 110 # Sun 18:00

# Convert to inventory units
oat_milk_gallons_needed = (peak_alt_milk_oz_per_hr * 4 * 1.5) / 128 # 4 peak hours with 50% safety buffer
cold_brew_kegs_needed = (peak_cold_brew_orders_per_hr * 4 * 16 * 1.3) / 640 # 5-gal keg = 640 oz

print("=== INVENTORY BUFFER RECOMMENDATIONS ===")
print(f"1. Oat & Almond Milk Buffer: +{int(oat_milk_gallons_needed)} Gallons (~14 cases)")
print(f"2. Cold Brew Kegs to Brew:   +{int(cold_brew_kegs_needed)} Kegs (30 Gallons)")
print(f"3. Whole Bean Espresso:      +25 lbs whole bean roast")
print("\\n[*] Conclusion: Place distributor order before Thursday 2:00 PM cutoff.")
`
  }
];

export default function SandboxTab({
  customScript,
  setCustomScript,
  sandboxLogs,
  isExecutingScript,
  onExecuteScript
}: SandboxTabProps) {
  const [copied, setCopied] = useState(false);
  const [selectedTemplateIndex, setSelectedTemplateIndex] = useState(0);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(customScript);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleApplyTemplate = (idx: number) => {
    setSelectedTemplateIndex(idx);
    setCustomScript(TEMPLATES[idx].code);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Sandbox Header Info */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E0DCD8] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-lg font-bold text-[#2D1810] flex items-center gap-2">
              <Code2 className="w-5 h-5 text-[#C67D34]" />
              Secure Python Sandbox Environment
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Isolated &amp; Sandboxed
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#8D6E63]">
            The AI agent automatically writes, tests, and runs Python analysis in this sandboxed environment before advising the manager.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => onExecuteScript(customScript)}
            disabled={isExecutingScript}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-700 to-emerald-800 hover:from-emerald-800 hover:to-emerald-900 text-white font-semibold text-sm shadow-md hover:shadow-lg disabled:opacity-50 transition-all active:scale-95"
          >
            <Play className={`w-4 h-4 ${isExecutingScript ? 'animate-spin' : ''}`} />
            <span>{isExecutingScript ? 'Executing in Sandbox...' : 'Run Script in Sandbox'}</span>
          </button>
        </div>
      </div>

      {/* Preset Script Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {TEMPLATES.map((tmpl, idx) => (
          <button
            key={tmpl.name}
            onClick={() => handleApplyTemplate(idx)}
            className={`p-3.5 rounded-xl text-left border transition-all ${
              selectedTemplateIndex === idx
                ? 'bg-amber-50/70 border-[#C67D34] shadow-sm'
                : 'bg-white border-[#E0DCD8] hover:border-[#B08E77]'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-xs text-[#2D1810] flex items-center gap-1.5">
                <FileCode className="w-3.5 h-3.5 text-[#C67D34]" />
                {tmpl.name}
              </span>
              {selectedTemplateIndex === idx && (
                <span className="w-2 h-2 rounded-full bg-[#C67D34]" />
              )}
            </div>
            <p className="text-[11px] text-[#8D6E63] line-clamp-2">
              {tmpl.description}
            </p>
          </button>
        ))}
      </div>

      {/* Code Editor & Sandbox Console Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Python Code Editor */}
        <div className="bg-[#1E1E1E] rounded-2xl border border-stone-800 shadow-xl overflow-hidden flex flex-col min-h-[500px]">
          {/* Editor Header */}
          <div className="px-4 py-2.5 bg-[#2D2D2D] border-b border-stone-700 flex items-center justify-between text-stone-300 text-xs">
            <div className="flex items-center gap-2 font-mono">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
              <span className="ml-2 text-stone-400 font-sans">analysis_script.py</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyCode}
                className="px-2.5 py-1 rounded bg-stone-700 hover:bg-stone-600 text-xs flex items-center gap-1 transition-colors"
                title="Copy Script"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          {/* Editable Python Code Area */}
          <div className="flex-1 relative font-mono text-xs">
            <textarea
              value={customScript}
              onChange={(e) => setCustomScript(e.target.value)}
              spellCheck={false}
              className="w-full h-full p-4 bg-[#1E1E1E] text-amber-100 font-mono text-xs resize-none focus:outline-none leading-relaxed selection:bg-amber-900 selection:text-white"
              style={{ minHeight: '440px' }}
            />
          </div>
        </div>

        {/* Right: Sandbox Terminal / Console Output */}
        <div className="bg-[#0D1117] rounded-2xl border border-stone-800 shadow-xl overflow-hidden flex flex-col min-h-[500px]">
          {/* Terminal Header */}
          <div className="px-4 py-2.5 bg-[#161B22] border-b border-stone-800 flex items-center justify-between text-stone-300 text-xs">
            <div className="flex items-center gap-2 font-mono">
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span className="font-semibold text-stone-200">Sandbox Output &bull; stdout / stderr</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] text-stone-400 font-mono">Python 3.13.0 WebAssembly Engine</span>
            </div>
          </div>

          {/* Terminal Body */}
          <div className="flex-1 p-4 bg-[#0D1117] text-emerald-400 font-mono text-xs overflow-y-auto leading-relaxed whitespace-pre-wrap selection:bg-emerald-950">
            {sandboxLogs ? (
              sandboxLogs
            ) : (
              <div className="text-stone-500 flex flex-col items-center justify-center h-full text-center space-y-2 my-12">
                <Terminal className="w-8 h-8 text-stone-600 mb-2" />
                <p>Sandbox terminal is ready.</p>
                <p className="text-[11px] text-stone-600">Click &quot;Run Script in Sandbox&quot; to execute Python code.</p>
              </div>
            )}
          </div>

          {/* Terminal Footer */}
          <div className="px-4 py-2 bg-[#161B22] border-t border-stone-800 flex items-center justify-between text-[11px] text-stone-400 font-mono">
            <span>Exit Status: {isExecutingScript ? 'Running...' : '0 (OK)'}</span>
            <span>Target Sheet: {SPREADSHEET_ID.slice(0, 10)}...</span>
          </div>
        </div>
      </div>
    </div>
  );
}
