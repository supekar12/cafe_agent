'use client';

import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  Code, 
  Terminal, 
  ExternalLink, 
  RotateCcw, 
  ShieldCheck, 
  Coffee,
  Calendar,
  AlertCircle,
  FileSpreadsheet,
  ArrowRight
} from 'lucide-react';
import { ChatMessage, Recommendation, POSRow, CeremonyEvent } from '@/types';
import { SPREADSHEET_ID, SPREADSHEET_URL } from '@/lib/sheets-service';

interface ChatTabProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  onApproveAllRecommendations: (recs: Recommendation[]) => void;
  onNavigateToSandbox: (code?: string) => void;
  onNavigateToSheet: () => void;
  isAgentThinking: boolean;
  agentStepDescription: string;
}

export default function ChatTab({
  messages,
  onSendMessage,
  onApproveAllRecommendations,
  onNavigateToSandbox,
  onNavigateToSheet,
  isAgentThinking,
  agentStepDescription
}: ChatTabProps) {
  const [inputVal, setInputVal] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isAgentThinking]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim() || isAgentThinking) return;
    onSendMessage(inputVal.trim());
    setInputVal('');
  };

  const handleQuickPrompt = (prompt: string) => {
    if (isAgentThinking) return;
    onSendMessage(prompt);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] min-h-[600px] bg-white rounded-2xl border border-[#E0DCD8] shadow-md overflow-hidden">
      {/* Top Chat Bar */}
      <div className="px-6 py-3.5 bg-[#FAF8F6] border-b border-[#E0DCD8] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#5D4037] text-white flex items-center justify-center font-bold">
            <Coffee className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-sm text-[#2D1810]">
                Coffee Shop Operational Agent
              </h3>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-800">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live Agent
              </span>
            </div>
            <p className="text-xs text-[#8D6E63]">
              Sandboxed Python Execution &bull; Playbook Diagnostics &bull; Human-in-the-Loop Google Sheets
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={SPREADSHEET_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-white hover:bg-[#F5EFEB] text-[#5D4037] border border-[#D7C4B7] shadow-sm transition-colors"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-700" />
            <span>Open Google Sheet</span>
            <ExternalLink className="w-3 h-3 text-stone-400" />
          </a>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6 bg-[#FAF8F6]">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          const isSystem = msg.sender === 'system';

          if (isSystem) {
            return (
              <div key={msg.id} className="flex justify-center my-2">
                <div className="px-3.5 py-1.5 rounded-full bg-[#EFEBE9] border border-[#D7C4B7] text-xs text-[#5D4037] font-medium flex items-center gap-1.5 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-[#C67D34]" />
                  <span>{msg.content}</span>
                </div>
              </div>
            );
          }

          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
            >
              {/* Sender Name & Timestamp */}
              <div className="flex items-center gap-2 mb-1 px-1 text-xs text-[#8D6E63]">
                <span className="font-semibold text-[#5D4037]">
                  {isUser ? 'Coffee Shop Owner (You)' : 'BrewOps AI Agent'}
                </span>
                <span>&bull;</span>
                <span>{msg.timestamp}</span>
              </div>

              {/* Bubble Body */}
              <div
                className={`max-w-3xl rounded-2xl p-4 sm:p-5 shadow-sm ${
                  isUser
                    ? 'bg-[#5D4037] text-white rounded-tr-none'
                    : 'bg-white text-[#2D1810] border border-[#E0DCD8] rounded-tl-none shadow-md'
                }`}
              >
                {/* Text Content */}
                <div className="prose prose-stone prose-sm max-w-none space-y-2 leading-relaxed text-sm whitespace-pre-wrap">
                  {msg.content}
                </div>

                {/* If Agent has Python Script / Output attached */}
                {msg.scriptCode && (
                  <div className="mt-4 p-3 rounded-xl bg-[#2D1810] text-[#EFEBE9] text-xs font-mono border border-stone-700">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-stone-800">
                      <span className="flex items-center gap-1.5 text-amber-400 font-semibold">
                        <Terminal className="w-3.5 h-3.5" />
                        Executed Python Sandbox Analysis
                      </span>
                      <button
                        onClick={() => onNavigateToSandbox(msg.scriptCode)}
                        className="text-xs text-amber-300 hover:text-amber-100 flex items-center gap-1 underline underline-offset-2"
                      >
                        <Code className="w-3.5 h-3.5" />
                        View in Python Sandbox Tab
                      </button>
                    </div>
                    {msg.pythonOutput && (
                      <pre className="text-[11px] leading-snug overflow-x-auto text-emerald-400 max-h-40">
                        {msg.pythonOutput.slice(0, 500)}...
                      </pre>
                    )}
                  </div>
                )}

                {/* Interactive Recommendation Box */}
                {msg.recommendations && msg.recommendations.length > 0 && (
                  <div className="mt-5 pt-4 border-t border-[#EFEBE9] space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#5D4037] flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-[#C67D34]" />
                        Targeted Operational Adjustments
                      </h4>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                        {msg.approvalStatus === 'approved' ? '✅ Approved & Synced' : 'Requires Explicit Permission'}
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {msg.recommendations.map((rec) => (
                        <div
                          key={rec.id}
                          className="p-3 rounded-xl bg-[#FAF8F6] border border-[#E0DCD8] hover:border-[#C67D34] transition-colors"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                                  rec.category === 'Staffing' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                                }`}>
                                  {rec.category}
                                </span>
                                <span className="text-xs font-bold text-[#2D1810]">
                                  {rec.task}
                                </span>
                              </div>
                              <p className="text-xs text-[#5D4037] mt-1">
                                <strong>Rationale:</strong> {rec.rationale}
                              </p>
                              <div className="text-[11px] text-[#8D6E63] mt-1 flex items-center gap-2">
                                <span>🎯 Ceremony: {rec.ceremony}</span>
                                <span>&bull;</span>
                                <span className="text-emerald-700 font-medium">✨ Impact: {rec.expectedImpact}</span>
                              </div>
                            </div>

                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-50 text-red-700 border border-red-200">
                              {rec.priority}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Human in the loop permission buttons */}
                    {msg.requiresApproval && msg.approvalStatus === 'pending' && (
                      <div className="mt-4 p-3.5 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                        <div className="text-xs text-[#5D4037]">
                          <strong className="text-[#3E2723] block">⚠️ Explicit Permission Gate:</strong>
                          The agent is waiting for your consent before writing to <strong>TODO-2026</strong> in Google Sheets.
                        </div>

                        <div className="flex items-center gap-2 w-full sm:w-auto">
                          <button
                            onClick={() => onApproveAllRecommendations(msg.recommendations || [])}
                            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs shadow transition-all active:scale-95"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Approve &amp; Add to Sheet TODOs</span>
                          </button>
                        </div>
                      </div>
                    )}

                    {msg.approvalStatus === 'approved' && (
                      <div className="mt-3 p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-xs text-emerald-900">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>Tasks committed to <strong>TODO-2026</strong> tab in Google Sheets!</span>
                        </div>
                        <button
                          onClick={onNavigateToSheet}
                          className="font-bold underline text-emerald-800 hover:text-emerald-950 flex items-center gap-1"
                        >
                          View TODO-2026 Sheet <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Live Thinking / Step Execution Indicator */}
        {isAgentThinking && (
          <div className="flex flex-col items-start space-y-2">
            <div className="flex items-center gap-2 px-1 text-xs text-[#8D6E63]">
              <span className="font-semibold text-[#5D4037]">BrewOps AI Agent</span>
              <span>&bull;</span>
              <span>Running Analysis...</span>
            </div>
            
            <div className="bg-white rounded-2xl rounded-tl-none p-4 border border-amber-200 shadow-md flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center animate-spin">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <div className="font-semibold text-xs text-[#3E2723]">
                  {agentStepDescription || "Agent is analyzing POS data & executing Python sandbox..."}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                  <span className="text-[11px] text-[#8D6E63]">
                    Evaluating Drink Complexity vs. Cashier Headcount Playbook
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Action Chips */}
      <div className="px-4 sm:px-6 py-2.5 bg-[#FAF8F6] border-t border-[#E0DCD8] overflow-x-auto flex items-center gap-2">
        <span className="text-[11px] font-semibold text-[#8D6E63] uppercase tracking-wider flex-shrink-0">
          Suggestions:
        </span>
        <button
          onClick={() => handleQuickPrompt("Run the full Graduation Weekend 2026 comparative analysis and find all operational bottlenecks.")}
          className="text-xs px-3 py-1 rounded-full bg-white hover:bg-amber-50 text-[#5D4037] hover:text-[#3E2723] border border-[#D7C4B7] shadow-sm whitespace-nowrap transition-colors"
        >
          🎓 Run Graduation Bottleneck Analysis
        </button>
        <button
          onClick={() => handleQuickPrompt("Explain why the 18:00 Saturday wait spike is a Barista fulfillment choke point rather than a cashier issue.")}
          className="text-xs px-3 py-1 rounded-full bg-white hover:bg-amber-50 text-[#5D4037] hover:text-[#3E2723] border border-[#D7C4B7] shadow-sm whitespace-nowrap transition-colors"
        >
          ☕ Why Barista Bottleneck on Saturday 18:00?
        </button>
        <button
          onClick={() => handleQuickPrompt("Yes, I approve all recommendations! Please write them to the TODO-2026 sheet tab.")}
          className="text-xs px-3 py-1 rounded-full bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-300 shadow-sm whitespace-nowrap transition-colors font-medium"
        >
          ✅ Approve Recommendations &amp; Update Sheet
        </button>
      </div>

      {/* Bottom Input Area */}
      <form onSubmit={handleSubmit} className="p-3 sm:p-4 bg-white border-t border-[#E0DCD8]">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Message BrewOps AI (e.g., 'Analyze Saturday schedule spikes' or 'Approve TODOs')..."
            className="flex-1 px-4 py-3 rounded-xl border border-[#D7C4B7] bg-[#FAF8F6] text-sm text-[#2D1810] placeholder-[#8D6E63] focus:outline-none focus:ring-2 focus:ring-[#C67D34] focus:bg-white transition-all"
            disabled={isAgentThinking}
          />
          <button
            type="submit"
            disabled={!inputVal.trim() || isAgentThinking}
            className="px-5 py-3 rounded-xl bg-[#5D4037] hover:bg-[#4E342E] disabled:bg-stone-300 text-white font-semibold text-sm shadow transition-all flex items-center gap-2 active:scale-95 flex-shrink-0"
          >
            <span>Send</span>
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
