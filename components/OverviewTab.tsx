'use client';

import React from 'react';
import { 
  Coffee, 
  AlertTriangle, 
  Users, 
  Clock, 
  Sparkles, 
  Layers, 
  CheckCircle2, 
  ArrowRight, 
  Milk, 
  Flame, 
  ChevronRight,
  TrendingUp,
  BarChart3,
  CalendarDays
} from 'lucide-react';
import { POSRow, CeremonyEvent, AnalysisResult } from '@/types';
import { SPREADSHEET_URL, SPREADSHEET_ID } from '@/lib/sheets-service';

interface OverviewTabProps {
  posData: POSRow[];
  schedule: CeremonyEvent[];
  analysisResult: AnalysisResult | null;
  onTriggerAnalysis: () => void;
  onNavigateToTab: (tab: 'chat' | 'sandbox' | 'sheet') => void;
}

export default function OverviewTab({
  posData,
  schedule,
  analysisResult,
  onTriggerAnalysis,
  onNavigateToTab
}: OverviewTabProps) {
  // Calculate quick metrics
  const totalDrip = posData.reduce((acc, r) => acc + r.dripCoffee, 0);
  const totalColdBrew = posData.reduce((acc, r) => acc + r.coldBrew, 0);
  const totalEspresso = posData.reduce((acc, r) => acc + r.extraEspresso, 0);
  const totalAltMilk = posData.reduce((acc, r) => acc + r.altMilkOz, 0);
  const totalPastries = posData.reduce((acc, r) => acc + r.pastries, 0);
  const peakWaitTime = Math.max(...posData.map(r => r.waitTimeMinutes), 0);
  const bottlenecksCount = posData.filter(r => r.waitTimeMinutes > 10).length;

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner: Coffee Shop Scenario Context */}
      <div className="bg-gradient-to-r from-[#3E2723] via-[#4E342E] to-[#5D4037] text-white rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
        
        <div className="relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-4 border border-amber-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            Autonomous Operations Intelligence Agent
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-2">
            Graduation Weekend 2026 Operational Command
          </h2>
          <p className="text-[#D7C4B7] text-sm sm:text-base leading-relaxed mb-6">
            Cross-referencing raw Point-of-Sale (<span className="text-amber-200 font-mono">POS-2025</span>) metrics with the university ceremony schedule. Our agent writes and executes Python analysis in a secure sandbox to pinpoint whether wait spikes are caused by <strong>Cashier throughput</strong> or <strong>Drink complexity / Barista choke points</strong>.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onTriggerAnalysis}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#C67D34] to-[#B06B28] hover:from-[#B06B28] hover:to-[#9E5F24] text-white font-semibold text-sm shadow-lg hover:shadow-xl transition-all transform active:scale-95"
            >
              <Sparkles className="w-4 h-4" />
              <span>Run Agent Bottleneck Analysis</span>
            </button>

            <button
              onClick={() => onNavigateToTab('chat')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium text-sm border border-white/20 transition-colors"
            >
              <span>Open Owner Chat</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={SPREADSHEET_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-black/30 hover:bg-black/40 text-amber-200 hover:text-white font-mono text-xs border border-amber-400/20 transition-colors"
            >
              <span>Sheet: {SPREADSHEET_ID.slice(0, 12)}...</span>
              <ChevronRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div className="bg-white rounded-xl p-4 border border-[#E0DCD8] shadow-sm hover:shadow transition-all">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#8D6E63]">Peak Wait Time</span>
            <div className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-[#2D1810] flex items-baseline gap-1">
            <span>{peakWaitTime} min</span>
            <span className="text-xs font-medium text-red-600 bg-red-50 px-1.5 py-0.5 rounded">Severe</span>
          </div>
          <p className="text-xs text-[#8D6E63] mt-1">Spike during Sunday Commencement</p>
        </div>

        {/* Metric 2 */}
        <div className="bg-white rounded-xl p-4 border border-[#E0DCD8] shadow-sm hover:shadow transition-all">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#8D6E63]">Bottlenecks (&gt;10m)</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-[#2D1810] flex items-baseline gap-1">
            <span>{bottlenecksCount} Periods</span>
            <span className="text-xs font-medium text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded">All Barista Chokes</span>
          </div>
          <p className="text-xs text-[#8D6E63] mt-1">2 Cashiers active but 0 Support Baristas</p>
        </div>

        {/* Metric 3 */}
        <div className="bg-white rounded-xl p-4 border border-[#E0DCD8] shadow-sm hover:shadow transition-all">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#8D6E63]">Alt Milk Surge</span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Milk className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-[#2D1810] flex items-baseline gap-1">
            <span>{totalAltMilk.toLocaleString()} oz</span>
            <span className="text-xs font-medium text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded">+35 Gal Par</span>
          </div>
          <p className="text-xs text-[#8D6E63] mt-1">Peak 190 oz/hr on Sat 18:00</p>
        </div>

        {/* Metric 4 */}
        <div className="bg-white rounded-xl p-4 border border-[#E0DCD8] shadow-sm hover:shadow transition-all">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#8D6E63]">Cold Brew / Espresso</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Flame className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-[#2D1810] flex items-baseline gap-1">
            <span>{totalColdBrew + totalEspresso} items</span>
            <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">High Margin</span>
          </div>
          <p className="text-xs text-[#8D6E63] mt-1">Peak 145 Cold Brews / 110 Extra Shots</p>
        </div>
      </div>

      {/* Main 2-Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Ceremony Timeline & Correlation Mapping */}
        <div className="lg:col-span-2 space-y-6">
          {/* Ceremony Schedule vs POS Spike Correlation */}
          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E0DCD8] shadow-sm">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#F5EFEB]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#5D4037]/10 text-[#5D4037] flex items-center justify-center">
                  <CalendarDays className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#3E2723]">
                    2026 University Ceremony &amp; Beverage Spike Matrix
                  </h3>
                  <p className="text-xs text-[#8D6E63]">
                    Cross-referenced with 2025 hourly POS records to map drink profiles to graduation timings
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#EFEBE9] text-[#5D4037]">
                8 Ceremonies
              </span>
            </div>

            <div className="space-y-3">
              {schedule.map((c) => {
                const isRisk = c.expectedSpikeType === 'Alt_Milk_Pastries' || c.expectedSpikeType === 'Cold_Brew_Espresso';
                return (
                  <div
                    key={c.id}
                    className={`p-3.5 rounded-xl border transition-all ${
                      isRisk
                        ? 'border-amber-200 bg-gradient-to-r from-amber-50/50 to-white hover:border-amber-300'
                        : 'border-[#F0ECE9] bg-[#FAF8F6] hover:border-[#D7C4B7]'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-start sm:items-center gap-3">
                        <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                          c.day === 'Saturday' ? 'bg-[#5D4037] text-white' : 'bg-[#C67D34] text-white'
                        }`}>
                          {c.day} {c.time}
                        </span>
                        <div>
                          <div className="font-semibold text-sm text-[#2D1810] flex items-center gap-2">
                            <span>{c.college}</span>
                            {isRisk && (
                              <span className="inline-flex items-center text-[10px] font-bold text-amber-800 bg-amber-100 px-1.5 py-0.2 rounded border border-amber-200">
                                ⚠️ High Choke Risk
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-[#8D6E63] mt-0.5 flex flex-wrap items-center gap-3">
                            <span>🎓 ~{c.estimatedGrads.toLocaleString()} Grads</span>
                            <span>👥 ~{c.estimatedGuests.toLocaleString()} Guests</span>
                            <span className="text-[#3E2723] font-medium">&bull; Profile: {c.beverageProfile}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right flex-shrink-0">
                        <span className={`text-xs font-semibold px-2 py-1 rounded-md ${
                          c.expectedSpikeType === 'Alt_Milk_Pastries' 
                            ? 'bg-purple-100 text-purple-800'
                            : c.expectedSpikeType === 'Cold_Brew_Espresso'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-stone-100 text-stone-700'
                        }`}>
                          {c.expectedSpikeType.replace(/_/g, ' ')}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Diagnostic Playbook Rules Explained */}
          <div className="bg-[#FAF8F6] rounded-2xl p-5 sm:p-6 border border-[#E0DCD8]">
            <h3 className="font-bold text-sm text-[#3E2723] uppercase tracking-wider mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#C67D34]" />
              Agent Diagnostic Playbook: Cashier vs. Barista Logic
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-white p-4 rounded-xl border border-[#E0DCD8]">
                <div className="font-bold text-sm text-[#2D1810] mb-1 flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-blue-600" />
                  Scenario A: Cashier Throughput Choke
                </div>
                <p className="text-[#5D4037] mb-2 leading-relaxed">
                  <strong>Condition:</strong> Wait Time &gt; 10 min AND Cashiers Working &lt; 2.
                </p>
                <div className="p-2 rounded bg-blue-50 text-blue-900 font-medium">
                  ➡️ <strong>Resolution:</strong> Schedule +1 Cashier at the front register to handle line velocity.
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-[#E0DCD8]">
                <div className="font-bold text-sm text-[#2D1810] mb-1 flex items-center gap-1.5">
                  <Coffee className="w-4 h-4 text-amber-700" />
                  Scenario B: Barista Fulfillment Choke
                </div>
                <p className="text-[#5D4037] mb-2 leading-relaxed">
                  <strong>Condition:</strong> Wait Time &gt; 10 min AND Cashiers == 2 with surge in Cold Brew, Alt Milk (&gt;120oz), or Extra Espresso.
                </p>
                <div className="p-2 rounded bg-amber-50 text-amber-900 font-medium">
                  ➡️ <strong>Resolution:</strong> Adding cashiers won't help! Schedule a dedicated <strong>"Support Barista"</strong> for milk steaming &amp; tap pulling.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Identified Bottlenecks & Quick Recommendations */}
        <div className="space-y-6">
          {/* Identified Severe Bottlenecks */}
          <div className="bg-white rounded-2xl p-5 border border-[#E0DCD8] shadow-sm">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#F5EFEB]">
              <h3 className="font-bold text-sm text-[#3E2723] flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-600" />
                Severe Bottlenecks Found (2025)
              </h3>
              <span className="text-xs bg-red-100 text-red-800 font-bold px-2 py-0.5 rounded-full">
                3 Critical
              </span>
            </div>

            <div className="space-y-3">
              {/* Alert 1 */}
              <div className="p-3 rounded-xl bg-red-50/60 border border-red-200">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-red-900">Saturday 18:00:00</span>
                  <span className="text-xs font-mono font-bold text-red-700 bg-red-100 px-1.5 py-0.5 rounded">
                    12 min wait
                  </span>
                </div>
                <p className="text-xs text-red-800 leading-snug">
                  190 oz Alt Milk &amp; 65 pastries. 2 cashiers working. Choke at steam wand.
                </p>
                <div className="mt-2 text-[11px] font-semibold text-[#5D4037] bg-white/80 p-1.5 rounded">
                  💡 Action: Add Support Barista (17:00 - 19:30)
                </div>
              </div>

              {/* Alert 2 */}
              <div className="p-3 rounded-xl bg-red-50/60 border border-red-200">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-red-900">Sunday 14:00:00</span>
                  <span className="text-xs font-mono font-bold text-red-700 bg-red-100 px-1.5 py-0.5 rounded">
                    11 min wait
                  </span>
                </div>
                <p className="text-xs text-red-800 leading-snug">
                  180 oz Alt Milk surge during Business graduation. 2 cashiers working.
                </p>
                <div className="mt-2 text-[11px] font-semibold text-[#5D4037] bg-white/80 p-1.5 rounded">
                  💡 Action: Add Support Barista (13:30 - 15:30)
                </div>
              </div>

              {/* Alert 3 */}
              <div className="p-3 rounded-xl bg-red-50/60 border border-red-200">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-red-900">Sunday 18:00:00</span>
                  <span className="text-xs font-mono font-bold text-red-700 bg-red-100 px-1.5 py-0.5 rounded">
                    16 min wait
                  </span>
                </div>
                <p className="text-xs text-red-800 leading-snug">
                  145 Cold Brews + 110 Extra Shots during Commencement rush.
                </p>
                <div className="mt-2 text-[11px] font-semibold text-[#5D4037] bg-white/80 p-1.5 rounded">
                  💡 Action: Support Barista on continuous shot pulls (17:00 - 20:00)
                </div>
              </div>
            </div>
          </div>

          {/* Quick Inventory Stocking Checklist */}
          <div className="bg-white rounded-2xl p-5 border border-[#E0DCD8] shadow-sm">
            <h3 className="font-bold text-sm text-[#3E2723] mb-3 flex items-center gap-2">
              <Milk className="w-4 h-4 text-[#C67D34]" />
              Graduation Inventory Adjustments
            </h3>

            <ul className="space-y-2.5 text-xs text-[#5D4037]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#2D1810]">Oat &amp; Almond Milk (+35 Gal)</strong>
                  <p className="text-[11px] text-[#8D6E63]">Order 14 cases from dairy supplier by Thursday.</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#2D1810]">Cold Brew (+6 Kegs / 30 Gal)</strong>
                  <p className="text-[11px] text-[#8D6E63]">Brew Thursday night, 24hr steep for Friday kegging.</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#2D1810]">Espresso Beans (+25 lbs whole bean)</strong>
                  <p className="text-[11px] text-[#8D6E63]">Pre-portion into 500g hopper canisters.</p>
                </div>
              </li>
            </ul>

            <button
              onClick={() => onNavigateToTab('chat')}
              className="mt-4 w-full py-2 px-3 rounded-lg bg-[#5D4037] hover:bg-[#4E342E] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Chat with Agent to Approve &amp; Sync Sheet</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
