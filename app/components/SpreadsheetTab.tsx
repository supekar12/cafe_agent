'use client';

import React, { useState } from 'react';
import { 
  FileSpreadsheet, 
  ExternalLink, 
  Plus, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  RefreshCw, 
  Search, 
  Filter, 
  Layers, 
  Check, 
  Trash2, 
  Download,
  Calendar,
  Sparkles
} from 'lucide-react';
import { POSRow, TaskItem } from '@/types';
import { SPREADSHEET_ID, SPREADSHEET_URL } from '@/lib/sheets-service';

interface SpreadsheetTabProps {
  posData: POSRow[];
  tasks: TaskItem[];
  onAddTask: (task: Partial<TaskItem>) => void;
  onUpdateTaskStatus: (taskId: string, status: TaskItem['status']) => void;
  onRefreshData: () => void;
  isLoading: boolean;
}

export default function SpreadsheetTab({
  posData,
  tasks,
  onAddTask,
  onUpdateTaskStatus,
  onRefreshData,
  isLoading
}: SpreadsheetTabProps) {
  const [activeSheetTab, setActiveSheetTab] = useState<'TODO-2026' | 'POS-2025'>('TODO-2026');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  
  // Add task modal / form
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState<'Staffing' | 'Inventory' | 'Operations' | 'Equipment'>('Staffing');
  const [newTaskCeremony, setNewTaskCeremony] = useState('Graduation Weekend');
  const [newTaskPriority, setNewTaskPriority] = useState<'High' | 'Medium' | 'Critical'>('High');
  const [newTaskRationale, setNewTaskRationale] = useState('');

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    onAddTask({
      task: newTaskTitle.trim(),
      category: newTaskCategory,
      ceremony: newTaskCeremony,
      priority: newTaskPriority,
      rationale: newTaskRationale,
      dateAdded: new Date().toISOString().split('T')[0],
      status: 'Approved'
    });

    setNewTaskTitle('');
    setNewTaskRationale('');
    setShowAddForm(false);
  };

  const filteredTasks = tasks.filter(t => {
    const matchesSearch = t.task.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          t.ceremony.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || t.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const filteredPos = posData.filter(r => {
    return r.day.toLowerCase().includes(searchTerm.toLowerCase()) || 
           r.time.includes(searchTerm);
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner / Spreadsheet Connection Header */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E0DCD8] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0">
            <FileSpreadsheet className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-[#2D1810]">
                Google Sheets Operational Sync
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-200">
                Connected
              </span>
            </div>
            <p className="text-xs text-[#8D6E63] mt-0.5">
              Spreadsheet ID: <code className="font-mono text-[#5D4037] bg-[#FAF8F6] px-1.5 py-0.5 rounded">{SPREADSHEET_ID}</code>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onRefreshData}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF8F6] hover:bg-[#F5EFEB] text-[#5D4037] text-xs font-semibold border border-[#D7C4B7] shadow-sm transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Sync Sheet</span>
          </button>

          <a
            href={SPREADSHEET_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold shadow transition-all active:scale-95"
          >
            <span>Open in Google Sheets</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Tabs Switcher: TODO-2026 vs POS-2025 */}
      <div className="flex items-center justify-between border-b border-[#E0DCD8] pb-1">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveSheetTab('TODO-2026')}
            className={`px-4 py-2 text-sm font-bold rounded-t-xl transition-all border-b-2 flex items-center gap-2 ${
              activeSheetTab === 'TODO-2026'
                ? 'border-[#C67D34] text-[#3E2723] bg-white shadow-sm'
                : 'border-transparent text-[#8D6E63] hover:text-[#3E2723]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>TODO-2026 (Manager Operational Tasks)</span>
            <span className="w-5 h-5 rounded-full bg-[#EFEBE9] text-[#5D4037] text-xs flex items-center justify-center font-bold">
              {tasks.length}
            </span>
          </button>

          <button
            onClick={() => setActiveSheetTab('POS-2025')}
            className={`px-4 py-2 text-sm font-bold rounded-t-xl transition-all border-b-2 flex items-center gap-2 ${
              activeSheetTab === 'POS-2025'
                ? 'border-[#C67D34] text-[#3E2723] bg-white shadow-sm'
                : 'border-transparent text-[#8D6E63] hover:text-[#3E2723]'
            }`}
          >
            <Layers className="w-4 h-4 text-[#C67D34]" />
            <span>POS-2025 (Historical Raw Sales Data)</span>
            <span className="w-5 h-5 rounded-full bg-[#EFEBE9] text-[#5D4037] text-xs flex items-center justify-center font-bold">
              {posData.length}
            </span>
          </button>
        </div>

        {activeSheetTab === 'TODO-2026' && (
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#5D4037] hover:bg-[#4E342E] text-white text-xs font-semibold shadow-sm transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Manual Task</span>
          </button>
        )}
      </div>

      {/* Manual Task Add Form Modal / Expandable */}
      {showAddForm && activeSheetTab === 'TODO-2026' && (
        <form onSubmit={handleCreateTask} className="bg-white rounded-2xl p-5 border border-amber-200 bg-amber-50/40 shadow-sm space-y-4 animate-in fade-in">
          <div className="font-bold text-sm text-[#3E2723]">
            ➕ Add Operational Task to &apos;TODO-2026&apos;
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#5D4037] mb-1">Task Description</label>
              <input
                type="text"
                required
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="e.g. Schedule Support Barista for Sunday 17:00 rush"
                className="w-full px-3 py-2 text-xs rounded-lg border border-[#D7C4B7] bg-white focus:outline-none focus:ring-1 focus:ring-[#C67D34]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5D4037] mb-1">Category</label>
              <select
                value={newTaskCategory}
                onChange={(e) => setNewTaskCategory(e.target.value as any)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-[#D7C4B7] bg-white focus:outline-none focus:ring-1 focus:ring-[#C67D34]"
              >
                <option value="Staffing">Staffing</option>
                <option value="Inventory">Inventory</option>
                <option value="Operations">Operations</option>
                <option value="Equipment">Equipment</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5D4037] mb-1">Priority</label>
              <select
                value={newTaskPriority}
                onChange={(e) => setNewTaskPriority(e.target.value as any)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-[#D7C4B7] bg-white focus:outline-none focus:ring-1 focus:ring-[#C67D34]"
              >
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#5D4037] mb-1">Ceremony / Timeframe</label>
              <input
                type="text"
                value={newTaskCeremony}
                onChange={(e) => setNewTaskCeremony(e.target.value)}
                placeholder="e.g. University-Wide Commencement"
                className="w-full px-3 py-2 text-xs rounded-lg border border-[#D7C4B7] bg-white focus:outline-none focus:ring-1 focus:ring-[#C67D34]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5D4037] mb-1">Rationale / Notes</label>
              <input
                type="text"
                value={newTaskRationale}
                onChange={(e) => setNewTaskRationale(e.target.value)}
                placeholder="e.g. 16-min wait bottleneck recorded during 2025"
                className="w-full px-3 py-2 text-xs rounded-lg border border-[#D7C4B7] bg-white focus:outline-none focus:ring-1 focus:ring-[#C67D34]"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#8D6E63] hover:bg-[#EFEBE9]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-[#5D4037] hover:bg-[#4E342E] text-white shadow-sm"
            >
              Save to Sheet
            </button>
          </div>
        </form>
      )}

      {/* Filter / Search Bar */}
      <div className="bg-white rounded-xl p-3 border border-[#E0DCD8] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#8D6E63]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={activeSheetTab === 'TODO-2026' ? 'Search operational tasks or ceremonies...' : 'Filter by Day or Time...'}
            className="w-full pl-9 pr-4 py-1.5 rounded-lg border border-[#D7C4B7] bg-[#FAF8F6] text-xs focus:outline-none focus:bg-white focus:ring-1 focus:ring-[#C67D34]"
          />
        </div>

        {activeSheetTab === 'TODO-2026' && (
          <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto">
            {['All', 'Staffing', 'Inventory', 'Operations'].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                  categoryFilter === cat
                    ? 'bg-[#5D4037] text-white'
                    : 'bg-[#FAF8F6] text-[#5D4037] hover:bg-[#EFEBE9] border border-[#D7C4B7]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* CONTENT FOR TAB: TODO-2026 */}
      {activeSheetTab === 'TODO-2026' && (
        <div className="bg-white rounded-2xl border border-[#E0DCD8] shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F5EFEB] text-[#3E2723] uppercase font-bold tracking-wider border-b border-[#E0DCD8]">
                <tr>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Task</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Ceremony</th>
                  <th className="py-3 px-4">Priority</th>
                  <th className="py-3 px-4">Date Added</th>
                  <th className="py-3 px-4">Rationale</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5EFEB]">
                {filteredTasks.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-[#8D6E63]">
                      No tasks found in TODO-2026 tab.
                    </td>
                  </tr>
                ) : (
                  filteredTasks.map((t) => (
                    <tr key={t.id} className="hover:bg-[#FAF8F6] transition-colors">
                      <td className="py-3 px-4 whitespace-nowrap">
                        <select
                          value={t.status}
                          onChange={(e) => onUpdateTaskStatus(t.id, e.target.value as any)}
                          className={`text-[11px] font-semibold px-2 py-1 rounded-md border ${
                            t.status === 'Completed'
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                              : t.status === 'In Progress'
                              ? 'bg-blue-50 text-blue-800 border-blue-300'
                              : 'bg-amber-50 text-amber-800 border-amber-300'
                          }`}
                        >
                          <option value="Pending Approval">Pending Approval</option>
                          <option value="Approved">Approved</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </td>
                      <td className="py-3 px-4 font-semibold text-[#2D1810]">
                        {t.task}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          t.category === 'Staffing' 
                            ? 'bg-blue-100 text-blue-800' 
                            : t.category === 'Inventory'
                            ? 'bg-purple-100 text-purple-800'
                            : 'bg-stone-100 text-stone-700'
                        }`}>
                          {t.category}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-[#5D4037] whitespace-nowrap">
                        {t.ceremony}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          t.priority === 'Critical'
                            ? 'bg-red-100 text-red-800'
                            : t.priority === 'High'
                            ? 'bg-orange-100 text-orange-800'
                            : 'bg-stone-100 text-stone-700'
                        }`}>
                          {t.priority}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-[#8D6E63] font-mono text-[11px] whitespace-nowrap">
                        {t.dateAdded}
                      </td>
                      <td className="py-3 px-4 text-[#5D4037] max-w-xs truncate" title={t.rationale}>
                        {t.rationale || '—'}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CONTENT FOR TAB: POS-2025 */}
      {activeSheetTab === 'POS-2025' && (
        <div className="bg-white rounded-2xl border border-[#E0DCD8] shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F5EFEB] text-[#3E2723] uppercase font-bold tracking-wider border-b border-[#E0DCD8]">
                <tr>
                  <th className="py-3 px-4">Day</th>
                  <th className="py-3 px-4">Time</th>
                  <th className="py-3 px-4">Drip Coffee</th>
                  <th className="py-3 px-4">Cold Brew</th>
                  <th className="py-3 px-4">Extra Espresso</th>
                  <th className="py-3 px-4">Alt Milk (oz)</th>
                  <th className="py-3 px-4">Pastries</th>
                  <th className="py-3 px-4">Cashiers</th>
                  <th className="py-3 px-4">Wait Time</th>
                  <th className="py-3 px-4">Bottleneck Type</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5EFEB]">
                {filteredPos.map((row, idx) => {
                  const isSevere = row.waitTimeMinutes > 10;
                  return (
                    <tr
                      key={`${row.day}-${row.time}-${idx}`}
                      className={`hover:bg-[#FAF8F6] transition-colors ${
                        isSevere ? 'bg-red-50/50 font-medium' : ''
                      }`}
                    >
                      <td className="py-3 px-4 font-bold text-[#3E2723]">
                        {row.day}
                      </td>
                      <td className="py-3 px-4 font-mono text-[#5D4037]">
                        {row.time}
                      </td>
                      <td className="py-3 px-4 text-[#2D1810] font-mono">{row.dripCoffee}</td>
                      <td className={`py-3 px-4 font-mono ${row.coldBrew > 100 ? 'text-amber-700 font-bold' : 'text-[#2D1810]'}`}>
                        {row.coldBrew}
                      </td>
                      <td className={`py-3 px-4 font-mono ${row.extraEspresso > 80 ? 'text-red-700 font-bold' : 'text-[#2D1810]'}`}>
                        {row.extraEspresso}
                      </td>
                      <td className={`py-3 px-4 font-mono ${row.altMilkOz > 100 ? 'text-purple-700 font-bold' : 'text-[#2D1810]'}`}>
                        {row.altMilkOz} oz
                      </td>
                      <td className="py-3 px-4 text-[#2D1810] font-mono">{row.pastries}</td>
                      <td className="py-3 px-4 text-center font-bold text-[#5D4037]">{row.cashiersWorking}</td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded font-mono font-bold ${
                          row.waitTimeMinutes > 10 
                            ? 'bg-red-100 text-red-800' 
                            : row.waitTimeMinutes > 6 
                            ? 'bg-amber-100 text-amber-800' 
                            : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {row.waitTimeMinutes} min
                        </span>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        {row.waitTimeMinutes > 10 ? (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-100 text-red-800 border border-red-200">
                            🚨 {row.bottleneckType === 'barista' ? 'Barista Choke Point' : 'Cashier Deficit'}
                          </span>
                        ) : (
                          <span className="text-[10px] text-stone-400">Normal</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
