'use client';

import React from 'react';
import { Coffee, Sparkles, ExternalLink, Calendar, CheckCircle2, ShieldCheck } from 'lucide-react';
import { SPREADSHEET_URL, SPREADSHEET_ID } from '@/lib/sheets-service';

interface HeaderProps {
  sheetConnected: boolean;
  agentStatus: 'idle' | 'analyzing' | 'running_python' | 'awaiting_approval' | 'updating_sheet';
  activeTab: 'overview' | 'chat' | 'sandbox' | 'sheet';
  setActiveTab: (tab: 'overview' | 'chat' | 'sandbox' | 'sheet') => void;
  todoCount: number;
}

export default function Header({
  sheetConnected,
  agentStatus,
  activeTab,
  setActiveTab,
  todoCount
}: HeaderProps) {
  const getStatusBadge = () => {
    switch (agentStatus) {
      case 'analyzing':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-300 animate-pulse">
            <Sparkles className="w-3.5 h-3.5 animate-spin" />
            Analyzing POS & Ceremonies...
          </span>
        );
      case 'running_python':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-900 border border-blue-300">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping" />
            Python Sandbox Executing...
          </span>
        );
      case 'awaiting_approval':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-900 border border-orange-300 animate-bounce">
            <ShieldCheck className="w-3.5 h-3.5" />
            Awaiting Owner Approval
          </span>
        );
      case 'updating_sheet':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-900 border border-green-300">
            <CheckCircle2 className="w-3.5 h-3.5 text-green-700" />
            Syncing TODO-2026 Sheet...
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Agent Ready
          </span>
        );
    }
  };

  return (
    <header className="bg-[#3E2723] text-[#F5EFEB] border-b border-[#5D4037] shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C67D34] to-[#8D6E63] flex items-center justify-center shadow-inner text-white font-bold">
              <Coffee className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-lg sm:text-xl tracking-tight text-white">
                  BrewOps AI
                </h1>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-[#5D4037] text-amber-200">
                  Graduation 2026
                </span>
              </div>
              <p className="text-xs text-[#D7C4B7] hidden sm:block">
                College Town Coffee Shop &bull; POS &amp; Ceremony Bottleneck Intelligence
              </p>
            </div>
          </div>

          {/* Center Status Indicators */}
          <div className="hidden md:flex items-center gap-3">
            {getStatusBadge()}
            
            <a
              href={SPREADSHEET_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-md bg-[#5D4037]/80 hover:bg-[#5D4037] text-amber-100 hover:text-white border border-[#6D4C41] transition-colors"
              title={`Google Spreadsheet ID: ${SPREADSHEET_ID}`}
            >
              <ExternalLink className="w-3 h-3" />
              <span>Google Sheet: POS-2025</span>
            </a>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'overview'
                  ? 'bg-[#C67D34] text-white shadow'
                  : 'text-[#D7C4B7] hover:text-white hover:bg-[#5D4037]'
              }`}
            >
              Overview &amp; Bottlenecks
            </button>
            <button
              onClick={() => setActiveTab('chat')}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 ${
                activeTab === 'chat'
                  ? 'bg-[#C67D34] text-white shadow'
                  : 'text-[#D7C4B7] hover:text-white hover:bg-[#5D4037]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Agent Chat</span>
            </button>
            <button
              onClick={() => setActiveTab('sandbox')}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'sandbox'
                  ? 'bg-[#C67D34] text-white shadow'
                  : 'text-[#D7C4B7] hover:text-white hover:bg-[#5D4037]'
              }`}
            >
              Python Sandbox
            </button>
            <button
              onClick={() => setActiveTab('sheet')}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 ${
                activeTab === 'sheet'
                  ? 'bg-[#C67D34] text-white shadow'
                  : 'text-[#D7C4B7] hover:text-white hover:bg-[#5D4037]'
              }`}
            >
              <span>Spreadsheet</span>
              {todoCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-[#8D6E63] text-white text-[10px] flex items-center justify-center font-bold">
                  {todoCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
