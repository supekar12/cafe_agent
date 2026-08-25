import { POSRow, CeremonyEvent, TaskItem } from '@/types';

export const SPREADSHEET_ID = "1Zu4JU7jMeR26sddNsnDt8W_x1E4rr9AaNhGofBV3scU";
export const SPREADSHEET_URL = `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/edit?usp=sharing`;

export const DEFAULT_POS_2025_DATA: POSRow[] = [
  { day: "Saturday", time: "07:00:00", dripCoffee: 95, coldBrew: 15, extraEspresso: 5, altMilkOz: 30, pastries: 80, cashiersWorking: 2, waitTimeMinutes: 9 },
  { day: "Saturday", time: "08:00:00", dripCoffee: 80, coldBrew: 25, extraEspresso: 10, altMilkOz: 35, pastries: 60, cashiersWorking: 2, waitTimeMinutes: 7 },
  { day: "Saturday", time: "09:00:00", dripCoffee: 30, coldBrew: 30, extraEspresso: 20, altMilkOz: 40, pastries: 20, cashiersWorking: 1, waitTimeMinutes: 4 },
  { day: "Saturday", time: "10:00:00", dripCoffee: 40, coldBrew: 130, extraEspresso: 95, altMilkOz: 50, pastries: 25, cashiersWorking: 2, waitTimeMinutes: 4 },
  { day: "Saturday", time: "11:00:00", dripCoffee: 25, coldBrew: 45, extraEspresso: 25, altMilkOz: 40, pastries: 15, cashiersWorking: 1, waitTimeMinutes: 5 },
  { day: "Saturday", time: "12:00:00", dripCoffee: 30, coldBrew: 35, extraEspresso: 15, altMilkOz: 45, pastries: 20, cashiersWorking: 1, waitTimeMinutes: 3 },
  { day: "Saturday", time: "13:00:00", dripCoffee: 15, coldBrew: 20, extraEspresso: 10, altMilkOz: 30, pastries: 10, cashiersWorking: 1, waitTimeMinutes: 2 },
  { day: "Saturday", time: "14:00:00", dripCoffee: 45, coldBrew: 60, extraEspresso: 30, altMilkOz: 65, pastries: 30, cashiersWorking: 2, waitTimeMinutes: 8 },
  { day: "Saturday", time: "15:00:00", dripCoffee: 20, coldBrew: 30, extraEspresso: 15, altMilkOz: 35, pastries: 15, cashiersWorking: 1, waitTimeMinutes: 3 },
  { day: "Saturday", time: "16:00:00", dripCoffee: 25, coldBrew: 35, extraEspresso: 10, altMilkOz: 50, pastries: 20, cashiersWorking: 1, waitTimeMinutes: 4 },
  { day: "Saturday", time: "17:00:00", dripCoffee: 10, coldBrew: 20, extraEspresso: 5, altMilkOz: 35, pastries: 10, cashiersWorking: 1, waitTimeMinutes: 2 },
  { day: "Saturday", time: "18:00:00", dripCoffee: 20, coldBrew: 40, extraEspresso: 10, altMilkOz: 190, pastries: 65, cashiersWorking: 2, waitTimeMinutes: 12 },
  { day: "Saturday", time: "19:00:00", dripCoffee: 10, coldBrew: 15, extraEspresso: 5, altMilkOz: 40, pastries: 15, cashiersWorking: 1, waitTimeMinutes: 2 },
  { day: "Sunday", time: "07:00:00", dripCoffee: 90, coldBrew: 10, extraEspresso: 5, altMilkOz: 35, pastries: 75, cashiersWorking: 2, waitTimeMinutes: 8 },
  { day: "Sunday", time: "08:00:00", dripCoffee: 75, coldBrew: 20, extraEspresso: 10, altMilkOz: 40, pastries: 65, cashiersWorking: 2, waitTimeMinutes: 6 },
  { day: "Sunday", time: "09:00:00", dripCoffee: 25, coldBrew: 25, extraEspresso: 15, altMilkOz: 35, pastries: 15, cashiersWorking: 1, waitTimeMinutes: 3 },
  { day: "Sunday", time: "10:00:00", dripCoffee: 60, coldBrew: 35, extraEspresso: 15, altMilkOz: 60, pastries: 50, cashiersWorking: 2, waitTimeMinutes: 7 },
  { day: "Sunday", time: "11:00:00", dripCoffee: 20, coldBrew: 30, extraEspresso: 10, altMilkOz: 35, pastries: 10, cashiersWorking: 1, waitTimeMinutes: 3 },
  { day: "Sunday", time: "12:00:00", dripCoffee: 25, coldBrew: 40, extraEspresso: 10, altMilkOz: 55, pastries: 20, cashiersWorking: 1, waitTimeMinutes: 3 },
  { day: "Sunday", time: "13:00:00", dripCoffee: 15, coldBrew: 25, extraEspresso: 5, altMilkOz: 40, pastries: 10, cashiersWorking: 1, waitTimeMinutes: 2 },
  { day: "Sunday", time: "14:00:00", dripCoffee: 30, coldBrew: 50, extraEspresso: 15, altMilkOz: 180, pastries: 60, cashiersWorking: 2, waitTimeMinutes: 11 },
  { day: "Sunday", time: "15:00:00", dripCoffee: 15, coldBrew: 25, extraEspresso: 10, altMilkOz: 45, pastries: 15, cashiersWorking: 1, waitTimeMinutes: 3 },
  { day: "Sunday", time: "16:00:00", dripCoffee: 20, coldBrew: 45, extraEspresso: 20, altMilkOz: 40, pastries: 15, cashiersWorking: 1, waitTimeMinutes: 4 },
  { day: "Sunday", time: "17:00:00", dripCoffee: 10, coldBrew: 25, extraEspresso: 10, altMilkOz: 30, pastries: 10, cashiersWorking: 1, waitTimeMinutes: 2 },
  { day: "Sunday", time: "18:00:00", dripCoffee: 25, coldBrew: 145, extraEspresso: 110, altMilkOz: 45, pastries: 20, cashiersWorking: 2, waitTimeMinutes: 16 },
  { day: "Sunday", time: "19:00:00", dripCoffee: 15, coldBrew: 30, extraEspresso: 15, altMilkOz: 35, pastries: 10, cashiersWorking: 1, waitTimeMinutes: 4 }
];

export const GRADUATION_2026_SCHEDULE: CeremonyEvent[] = [
  {
    id: "sat-1",
    day: "Saturday",
    time: "07:00 - 09:30",
    college: "Campus Arrival & Early Morning Convocation",
    estimatedGrads: 1200,
    estimatedGuests: 4500,
    beverageProfile: "Heavy Drip Coffee & Breakfast Pastries",
    expectedSpikeType: "Drip_Morning"
  },
  {
    id: "sat-2",
    day: "Saturday",
    time: "10:00 - 12:30",
    college: "School of Engineering & Computer Science",
    estimatedGrads: 950,
    estimatedGuests: 3800,
    beverageProfile: "Extreme Cold Brew & Extra Espresso Shots (High Caffeination)",
    expectedSpikeType: "Cold_Brew_Espresso"
  },
  {
    id: "sat-3",
    day: "Saturday",
    time: "13:30 - 15:30",
    college: "School of Architecture & Design",
    estimatedGrads: 450,
    estimatedGuests: 1800,
    beverageProfile: "Specialty Iced Lattes & Pastries",
    expectedSpikeType: "General"
  },
  {
    id: "sat-4",
    day: "Saturday",
    time: "17:30 - 19:30",
    college: "College of Fine Arts & Humanities",
    estimatedGrads: 850,
    estimatedGuests: 3600,
    beverageProfile: "Massive Alternative Milk Surge (Oat / Almond) & Artisanal Pastries",
    expectedSpikeType: "Alt_Milk_Pastries"
  },
  {
    id: "sun-1",
    day: "Sunday",
    time: "07:00 - 09:30",
    college: "Sunday Early Service & Morning Honors",
    estimatedGrads: 1100,
    estimatedGuests: 4200,
    beverageProfile: "High Volume Drip Coffee & Croissants",
    expectedSpikeType: "Drip_Morning"
  },
  {
    id: "sun-2",
    day: "Sunday",
    time: "10:00 - 12:30",
    college: "School of Education & Public Health",
    estimatedGrads: 700,
    estimatedGuests: 2900,
    beverageProfile: "Balanced Drip, Iced Lattes, and Tea",
    expectedSpikeType: "General"
  },
  {
    id: "sun-3",
    day: "Sunday",
    time: "13:30 - 15:30",
    college: "School of Business & Economics",
    estimatedGrads: 1150,
    estimatedGuests: 4800,
    beverageProfile: "Heavy Alternative Milk Lattes (Oat Milk) & Pastries",
    expectedSpikeType: "Alt_Milk_Pastries"
  },
  {
    id: "sun-4",
    day: "Sunday",
    time: "17:30 - 20:00",
    college: "University-Wide Commencement & Graduate Studies",
    estimatedGrads: 1500,
    estimatedGuests: 6500,
    beverageProfile: "Peak Cold Brew Rush & Quadruple Espresso Shots",
    expectedSpikeType: "Cold_Brew_Espresso"
  }
];

export async function fetchLivePosData(spreadsheetId: string = SPREADSHEET_ID): Promise<POSRow[]> {
  try {
    const url = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/gviz/tq?tqx=out:csv&sheet=POS-2025`;
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) {
      throw new Error(`Fetch error: ${res.statusText}`);
    }
    const csvText = await res.text();
    return parsePosCsv(csvText);
  } catch (err) {
    console.warn("Could not fetch live Google Sheet, falling back to default POS-2025 dataset", err);
    return DEFAULT_POS_2025_DATA;
  }
}

export function parsePosCsv(csv: string): POSRow[] {
  const lines = csv.trim().split(/\r?\n/);
  if (lines.length < 2) return DEFAULT_POS_2025_DATA;

  const rows: POSRow[] = [];
  const headers = lines[0].split(',').map(h => h.replace(/["']/g, '').trim().toLowerCase());

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    
    // Simple CSV parser supporting quotes
    const values: string[] = [];
    let current = '';
    let inQuotes = false;
    for (let c = 0; c < line.length; c++) {
      const char = line[c];
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        values.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    values.push(current.trim());

    if (values.length >= 9) {
      const row: POSRow = {
        day: values[0].replace(/["']/g, ''),
        time: values[1].replace(/["']/g, ''),
        dripCoffee: parseInt(values[2].replace(/["']/g, ''), 10) || 0,
        coldBrew: parseInt(values[3].replace(/["']/g, ''), 10) || 0,
        extraEspresso: parseInt(values[4].replace(/["']/g, ''), 10) || 0,
        altMilkOz: parseInt(values[5].replace(/["']/g, ''), 10) || 0,
        pastries: parseInt(values[6].replace(/["']/g, ''), 10) || 0,
        cashiersWorking: parseInt(values[7].replace(/["']/g, ''), 10) || 1,
        waitTimeMinutes: parseInt(values[8].replace(/["']/g, ''), 10) || 0,
      };

      // Calculate drink complexity score: (Cold Brew * 1.5 + Extra Espresso * 1.2 + Alt Milk / 10 * 1.3) / Total Drinks
      const totalDrinks = row.dripCoffee + row.coldBrew + row.extraEspresso;
      row.drinkComplexityScore = totalDrinks > 0 
        ? Math.round(((row.coldBrew * 1.5 + row.extraEspresso * 1.8 + (row.altMilkOz / 8) * 1.5) / (totalDrinks + 1)) * 10) / 10 
        : 1.0;

      if (row.waitTimeMinutes > 10) {
        row.bottleneckType = row.cashiersWorking < 2 ? 'cashier' : 'barista';
      } else {
        row.bottleneckType = 'none';
      }

      rows.push(row);
    }
  }

  return rows.length > 0 ? rows : DEFAULT_POS_2025_DATA;
}

export const INITIAL_TODO_2026: TaskItem[] = [
  {
    id: "task-0",
    task: "Initial Graduation Weekend Prep & Equipment Check",
    category: "Operations",
    ceremony: "All Weekend",
    dateAdded: "2026-05-15",
    status: "Completed",
    priority: "Medium",
    rationale: "Clean espresso group heads, calibrate grinders, test cold brew draft lines."
  }
];
