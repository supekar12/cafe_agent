import { NextResponse } from 'next/server';
import { INITIAL_TODO_2026, SPREADSHEET_ID } from '@/lib/sheets-service';
import { TaskItem } from '@/types';

export const dynamic = 'force-dynamic';

// In-memory store for task sessions
let currentTasks: TaskItem[] = [...INITIAL_TODO_2026];

export async function GET() {
  return NextResponse.json({
    success: true,
    spreadsheetId: SPREADSHEET_ID,
    tabName: 'TODO-2026',
    tasks: currentTasks
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, task, tasks } = body;

    if (action === 'append_batch' && Array.isArray(tasks)) {
      const formattedNewTasks: TaskItem[] = tasks.map((t: any, idx: number) => ({
        id: t.id || `task-${Date.now()}-${idx}`,
        task: t.task,
        category: t.category || 'Staffing',
        ceremony: t.ceremony || 'Graduation Weekend',
        dateAdded: t.dateAdded || new Date().toISOString().split('T')[0],
        status: t.status || 'Pending Approval',
        priority: t.priority || 'High',
        rationale: t.rationale || ''
      }));

      currentTasks = [...currentTasks, ...formattedNewTasks];

      return NextResponse.json({
        success: true,
        message: `Successfully appended ${formattedNewTasks.length} tasks to TODO-2026.`,
        tasks: currentTasks
      });
    }

    if (action === 'update_status' && task) {
      currentTasks = currentTasks.map(t => t.id === task.id ? { ...t, status: task.status } : t);
      return NextResponse.json({
        success: true,
        tasks: currentTasks
      });
    }

    if (action === 'add' && task) {
      const newTask: TaskItem = {
        id: `task-${Date.now()}`,
        task: task.task,
        category: task.category || 'Operations',
        ceremony: task.ceremony || 'All Weekend',
        dateAdded: new Date().toISOString().split('T')[0],
        status: 'Approved',
        priority: task.priority || 'Medium',
        rationale: task.rationale || ''
      };
      currentTasks = [newTask, ...currentTasks];
      return NextResponse.json({
        success: true,
        tasks: currentTasks
      });
    }

    return NextResponse.json({
      success: true,
      tasks: currentTasks
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}
