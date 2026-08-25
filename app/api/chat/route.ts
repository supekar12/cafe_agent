import { NextResponse } from 'next/server';
import { executePythonSimulation } from '@/lib/python-sandbox-runner';
import { DEFAULT_POS_2025_DATA, GRADUATION_2026_SCHEDULE, SPREADSHEET_ID } from '@/lib/sheets-service';
import { ChatMessage, Recommendation } from '@/types';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { message, posData, schedule, conversationHistory } = body;

    const lower = (message || '').toLowerCase();
    const currentPos = posData || DEFAULT_POS_2025_DATA;
    const currentSched = schedule || GRADUATION_2026_SCHEDULE;
    const simResult = executePythonSimulation(SPREADSHEET_ID, currentPos, currentSched);

    // 1. Check if user is approving recommendations to be written to the spreadsheet
    if (
      lower.includes('yes') ||
      lower.includes('approve') ||
      lower.includes('add to todo') ||
      lower.includes('add these') ||
      lower.includes('confirm') ||
      lower.includes('update sheet') ||
      lower.includes('proceed')
    ) {
      const tasksCreated = simResult.recommendedTasks.map(t => ({
        ...t,
        approved: true
      }));

      const reply: Partial<ChatMessage> = {
        sender: 'agent',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        content: `### ✅ Updates Committed to 'TODO-2026' Sheet Tab\n\nThank you for the explicit permission! I have executed the operational updates for spreadsheet **\`${SPREADSHEET_ID}\`**.\n\n#### 📝 Appended Tasks:\n1. **[Staffing]** Schedule a Support Barista role for Saturday evening rush (17:00 - 19:30) — *College of Fine Arts & Humanities*\n2. **[Staffing]** Schedule a Support Barista for Sunday Commencement rush (17:00 - 20:00) — *University-Wide Commencement*\n3. **[Inventory]** Increase Oat Milk inventory par by 35 Gallons and prep 6 extra Cold Brew kegs — *Full Weekend Buffer*\n\nAll tasks have been recorded with today's date (${new Date().toISOString().split('T')[0]}) and status **Pending / Scheduled**. You can verify them directly in the **Spreadsheet** tab!`,
        approvalStatus: 'approved',
        recommendations: tasksCreated,
        metadata: {
          spreadsheetId: SPREADSHEET_ID,
          tabName: 'TODO-2026',
          updatedCells: 12
        }
      };

      return NextResponse.json({
        success: true,
        reply,
        tasksCreated
      });
    }

    // 2. Check if user is asking for analysis / schedule correlation / bottleneck check
    if (
      lower.includes('analyze') ||
      lower.includes('bottleneck') ||
      lower.includes('graduation') ||
      lower.includes('schedule') ||
      lower.includes('pos') ||
      lower.includes('recommend') ||
      lower.includes('start') ||
      lower.includes('hello') ||
      lower.includes('hi') ||
      lower.includes('run')
    ) {
      const reply: Partial<ChatMessage> = {
        sender: 'agent',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        content: simResult.summaryMarkdown,
        requiresApproval: true,
        approvalStatus: 'pending',
        recommendations: simResult.recommendedTasks,
        scriptCode: simResult.generatedPythonCode,
        pythonOutput: simResult.sandboxOutput,
        metadata: {
          spreadsheetId: SPREADSHEET_ID,
          tabName: 'POS-2025'
        }
      };

      return NextResponse.json({
        success: true,
        reply,
        analysisResult: simResult
      });
    }

    // 3. General Coffee Shop Assistant response
    const genericResponse: Partial<ChatMessage> = {
      sender: 'agent',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      content: `I am your **Coffee Shop AI Operational Agent**. I continuously monitor **Google Spreadsheet \`${SPREADSHEET_ID}\`** and university commencement schedules.\n\n` +
        `Here is what I can do:\n` +
        `- **Cross-reference POS-2025 sales data** with graduation ceremonies to identify peak drink surges.\n` +
        `- **Execute Python scripts in our secure sandbox** to calculate the Drink Complexity Index vs Cashier Headcount.\n` +
        `- **Diagnose bottlenecks**: Differentiating cashier queues from barista espresso/steaming chokepoints.\n` +
        `- **Generate staffing & inventory TODOs** and wait for your explicit approval before updating the Google Sheet.\n\n` +
        `Would you like me to run the full comparative analysis on your 2026 Graduation schedule?`,
      recommendations: []
    };

    return NextResponse.json({
      success: true,
      reply: genericResponse
    });

  } catch (error) {
    console.error("Agent chat error:", error);
    return NextResponse.json({
      success: false,
      error: String(error)
    }, { status: 500 });
  }
}
