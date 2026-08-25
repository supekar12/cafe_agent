'use client';

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import OverviewTab from './components/OverviewTab';
import ChatTab from './components/ChatTab';
import SandboxTab from './components/SandboxTab';
import SpreadsheetTab from './components/SpreadsheetTab';

import { POSRow, CeremonyEvent, TaskItem, ChatMessage, Recommendation, AnalysisResult } from '@/types';
import { 
  SPREADSHEET_ID, 
  DEFAULT_POS_2025_DATA, 
  GRADUATION_2026_SCHEDULE, 
  INITIAL_TODO_2026 
} from '@/lib/sheets-service';
import { executePythonSimulation, generatePythonAnalysisCode } from '@/lib/python-sandbox-runner';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'chat' | 'sandbox' | 'sheet'>('overview');
  const [sheetConnected, setSheetConnected] = useState<boolean>(true);
  const [agentStatus, setAgentStatus] = useState<'idle' | 'analyzing' | 'running_python' | 'awaiting_approval' | 'updating_sheet'>('idle');
  
  // Data states
  const [posData, setPosData] = useState<POSRow[]>(DEFAULT_POS_2025_DATA);
  const [schedule, setSchedule] = useState<CeremonyEvent[]>(GRADUATION_2026_SCHEDULE);
  const [tasks, setTasks] = useState<TaskItem[]>(INITIAL_TODO_2026);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  // Chat states
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome-1',
      sender: 'system',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      content: `Connected to Google Spreadsheet: ${SPREADSHEET_ID}`
    },
    {
      id: 'msg-welcome-2',
      sender: 'agent',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      content: `☕ **Hello Manager!** I am your Coffee Shop AI Operational Agent preparing for the upcoming **Graduation Weekend**.\n\nI have loaded your historical sales data from the **'POS-2025'** tab and cross-referenced it with the **2026 University Graduation Schedule**.\n\nWhenever you're ready, ask me to run the **bottleneck analysis**, and I'll execute Python scripts in our secure sandbox to diagnose drink complexity and recommend staffing and inventory adjustments!`
    }
  ]);
  const [isAgentThinking, setIsAgentThinking] = useState(false);
  const [agentStepDescription, setAgentStepDescription] = useState('');

  // Python Sandbox states
  const [customScript, setCustomScript] = useState<string>(generatePythonAnalysisCode(SPREADSHEET_ID));
  const [sandboxLogs, setSandboxLogs] = useState<string>('');
  const [isExecutingScript, setIsExecutingScript] = useState<boolean>(false);
  const [isLoadingSheet, setIsLoadingSheet] = useState<boolean>(false);

  // Fetch initial POS data and tasks from API
  useEffect(() => {
    async function loadInitialData() {
      try {
        const [posRes, tasksRes] = await Promise.all([
          fetch('/api/pos-data').then(r => r.json()).catch(() => null),
          fetch('/api/tasks').then(r => r.json()).catch(() => null)
        ]);

        if (posRes && posRes.data) {
          setPosData(posRes.data);
        }
        if (tasksRes && tasksRes.tasks) {
          setTasks(tasksRes.tasks);
        }
      } catch (e) {
        console.warn("Using fallback local data", e);
      }
    }
    loadInitialData();
  }, []);

  // Run Agent Analysis
  const handleTriggerAnalysis = async () => {
    setActiveTab('chat');
    setIsAgentThinking(true);
    setAgentStatus('analyzing');
    setAgentStepDescription('Ingesting POS-2025 records from Google Sheet...');

    // Simulate multi-step agent flow for realistic UX
    await new Promise(r => setTimeout(r, 600));
    setAgentStatus('running_python');
    setAgentStepDescription('Generating & executing Python sandbox script...');

    await new Promise(r => setTimeout(r, 800));
    setAgentStepDescription('Evaluating Diagnostic Playbook (Cashier vs Barista Chokepoints)...');

    await new Promise(r => setTimeout(r, 600));

    const result = executePythonSimulation(SPREADSHEET_ID, posData, schedule);
    setAnalysisResult(result);
    setSandboxLogs(result.sandboxOutput);
    setAgentStatus('awaiting_approval');
    setIsAgentThinking(false);

    const agentMessage: ChatMessage = {
      id: `msg-agent-${Date.now()}`,
      sender: 'agent',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      content: result.summaryMarkdown,
      requiresApproval: true,
      approvalStatus: 'pending',
      recommendations: result.recommendedTasks,
      scriptCode: result.generatedPythonCode,
      pythonOutput: result.sandboxOutput,
      metadata: {
        spreadsheetId: SPREADSHEET_ID,
        tabName: 'POS-2025'
      }
    };

    setMessages(prev => [...prev, agentMessage]);
  };

  // Send message in Chat
  const handleSendMessage = async (text: string) => {
    const userMessage: ChatMessage = {
      id: `msg-user-${Date.now()}`,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      content: text
    };

    setMessages(prev => [...prev, userMessage]);
    setIsAgentThinking(true);
    setAgentStatus('analyzing');
    setAgentStepDescription('Processing request & evaluating operational rules...');

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          posData,
          schedule
        })
      });

      const data = await res.json();
      setIsAgentThinking(false);

      if (data.success && data.reply) {
        const replyMsg: ChatMessage = {
          id: `msg-agent-${Date.now()}`,
          ...data.reply
        };

        if (data.tasksCreated && Array.isArray(data.tasksCreated)) {
          // Commit tasks to TODO-2026
          setAgentStatus('updating_sheet');
          await handleApproveAllRecommendations(data.tasksCreated);
        } else if (replyMsg.requiresApproval) {
          setAgentStatus('awaiting_approval');
        } else {
          setAgentStatus('idle');
        }

        setMessages(prev => [...prev, replyMsg]);
      }
    } catch (err) {
      console.error(err);
      setIsAgentThinking(false);
      setAgentStatus('idle');
      
      // Fallback local response
      const fallbackMsg: ChatMessage = {
        id: `msg-agent-${Date.now()}`,
        sender: 'agent',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        content: `I processed your request. Let me know if you would like me to run the full bottleneck analysis or update the TODO-2026 sheet tab.`
      };
      setMessages(prev => [...prev, fallbackMsg]);
    }
  };

  // Explicit approval handler to commit tasks to TODO-2026 in Google Sheets
  const handleApproveAllRecommendations = async (recs: Recommendation[]) => {
    setAgentStatus('updating_sheet');

    const newTasksFormatted: TaskItem[] = recs.map((r, i) => ({
      id: `task-${Date.now()}-${i}`,
      task: r.task,
      category: r.category,
      ceremony: r.ceremony,
      dateAdded: new Date().toISOString().split('T')[0],
      status: 'Approved',
      priority: r.priority,
      rationale: r.rationale
    }));

    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'append_batch',
          tasks: newTasksFormatted
        })
      });
      const data = await res.json();
      if (data.tasks) {
        setTasks(data.tasks);
      } else {
        setTasks(prev => [...prev, ...newTasksFormatted]);
      }
    } catch (e) {
      setTasks(prev => [...prev, ...newTasksFormatted]);
    }

    // Mark approval status in chat messages
    setMessages(prev =>
      prev.map(m =>
        m.requiresApproval ? { ...m, approvalStatus: 'approved', requiresApproval: false } : m
      )
    );

    setAgentStatus('idle');
  };

  // Python Sandbox Executor
  const handleExecuteSandboxScript = async (code: string) => {
    setIsExecutingScript(true);
    setSandboxLogs(`[Starting Python Sandbox Environment Execution]...\n[Connecting to Google Sheets ID: ${SPREADSHEET_ID}]...\n`);

    await new Promise(r => setTimeout(r, 600));

    const result = executePythonSimulation(SPREADSHEET_ID, posData, schedule);
    setSandboxLogs(result.sandboxOutput);
    setIsExecutingScript(false);
  };

  // Add Manual Task to TODO-2026
  const handleAddManualTask = async (task: Partial<TaskItem>) => {
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'add', task })
      });
      const data = await res.json();
      if (data.tasks) {
        setTasks(data.tasks);
      }
    } catch (e) {
      const newTask: TaskItem = {
        id: `task-${Date.now()}`,
        task: task.task || '',
        category: task.category || 'Operations',
        ceremony: task.ceremony || 'All Weekend',
        dateAdded: new Date().toISOString().split('T')[0],
        status: 'Approved',
        priority: task.priority || 'Medium',
        rationale: task.rationale || ''
      };
      setTasks(prev => [newTask, ...prev]);
    }
  };

  // Update Task Status
  const handleUpdateTaskStatus = async (taskId: string, status: TaskItem['status']) => {
    setTasks(prev => prev.map(t => (t.id === taskId ? { ...t, status } : t)));
    try {
      await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'update_status', task: { id: taskId, status } })
      });
    } catch (e) {
      console.warn("Could not sync task status update to server", e);
    }
  };

  // Refresh data from Google Sheets
  const handleRefreshData = async () => {
    setIsLoadingSheet(true);
    try {
      const posRes = await fetch('/api/pos-data').then(r => r.json());
      if (posRes && posRes.data) {
        setPosData(posRes.data);
      }
    } catch (e) {
      console.warn("Refresh error", e);
    } finally {
      setIsLoadingSheet(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col">
      <Header
        sheetConnected={sheetConnected}
        agentStatus={agentStatus}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        todoCount={tasks.length}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'overview' && (
          <OverviewTab
            posData={posData}
            schedule={schedule}
            analysisResult={analysisResult}
            onTriggerAnalysis={handleTriggerAnalysis}
            onNavigateToTab={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === 'chat' && (
          <ChatTab
            messages={messages}
            onSendMessage={handleSendMessage}
            onApproveAllRecommendations={handleApproveAllRecommendations}
            onNavigateToSandbox={(code) => {
              if (code) setCustomScript(code);
              setActiveTab('sandbox');
            }}
            onNavigateToSheet={() => setActiveTab('sheet')}
            isAgentThinking={isAgentThinking}
            agentStepDescription={agentStepDescription}
          />
        )}

        {activeTab === 'sandbox' && (
          <SandboxTab
            customScript={customScript}
            setCustomScript={setCustomScript}
            sandboxLogs={sandboxLogs}
            isExecutingScript={isExecutingScript}
            onExecuteScript={handleExecuteSandboxScript}
          />
        )}

        {activeTab === 'sheet' && (
          <SpreadsheetTab
            posData={posData}
            tasks={tasks}
            onAddTask={handleAddManualTask}
            onUpdateTaskStatus={handleUpdateTaskStatus}
            onRefreshData={handleRefreshData}
            isLoading={isLoadingSheet}
          />
        )}
      </main>
    </div>
  );
}
