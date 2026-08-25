export interface POSRow {
  day: string;
  time: string;
  dripCoffee: number;
  coldBrew: number;
  extraEspresso: number;
  altMilkOz: number;
  pastries: number;
  cashiersWorking: number;
  waitTimeMinutes: number;
  drinkComplexityScore?: number;
  bottleneckType?: 'none' | 'cashier' | 'barista';
}

export interface CeremonyEvent {
  id: string;
  day: 'Saturday' | 'Sunday';
  time: string;
  college: string;
  estimatedGrads: number;
  estimatedGuests: number;
  beverageProfile: string;
  expectedSpikeType: 'Cold_Brew_Espresso' | 'Alt_Milk_Pastries' | 'Drip_Morning' | 'General';
}

export interface TaskItem {
  id: string;
  task: string;
  category: 'Staffing' | 'Inventory' | 'Operations' | 'Equipment';
  ceremony: string;
  dateAdded: string;
  status: 'Pending Approval' | 'Approved' | 'In Progress' | 'Completed';
  rationale?: string;
  priority: 'High' | 'Medium' | 'Critical';
}

export interface Recommendation {
  id: string;
  task: string;
  category: 'Staffing' | 'Inventory';
  ceremony: string;
  rationale: string;
  priority: 'High' | 'Medium' | 'Critical';
  expectedImpact: string;
  approved?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'agent' | 'system';
  content: string;
  timestamp: string;
  recommendations?: Recommendation[];
  requiresApproval?: boolean;
  approvalStatus?: 'pending' | 'approved' | 'rejected';
  scriptCode?: string;
  pythonOutput?: string;
  metadata?: {
    spreadsheetId?: string;
    tabName?: string;
    updatedCells?: number;
  };
}

export interface AnalysisResult {
  posData: POSRow[];
  bottlenecksFound: {
    day: string;
    time: string;
    waitTime: number;
    cashiers: number;
    complexItemsTotal: number;
    bottleneckType: 'cashier' | 'barista';
    ceremonyMatch: string;
    diagnosis: string;
    recommendedAction: string;
  }[];
  inventorySurges: {
    item: string;
    historicalPeak: string;
    recommendedBuffer: string;
    action: string;
  }[];
  summaryMarkdown: string;
  generatedPythonCode: string;
  sandboxOutput: string;
  recommendedTasks: Recommendation[];
}
