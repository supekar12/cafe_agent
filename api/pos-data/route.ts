import { NextResponse } from 'next/server';
import { SPREADSHEET_ID, DEFAULT_POS_2025_DATA, parsePosCsv } from '@/lib/sheets-service';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sheetId = searchParams.get('sheetId') || SPREADSHEET_ID;

  try {
    const csvUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=POS-2025`;
    const response = await fetch(csvUrl, {
      next: { revalidate: 0 },
      headers: {
        'User-Agent': 'Mozilla/5.0 (BrewOps-AI/1.0)',
      }
    });

    if (!response.ok) {
      return NextResponse.json({
        success: true,
        source: 'default_fallback',
        data: DEFAULT_POS_2025_DATA,
        message: `Could not fetch remote sheet (${response.statusText}), using built-in POS-2025 dataset.`
      });
    }

    const csvText = await response.text();
    const parsedData = parsePosCsv(csvText);

    return NextResponse.json({
      success: true,
      source: 'live_google_sheet',
      spreadsheetId: sheetId,
      data: parsedData.length > 0 ? parsedData : DEFAULT_POS_2025_DATA,
      rowCount: parsedData.length
    });
  } catch (error) {
    console.error("Error fetching POS data:", error);
    return NextResponse.json({
      success: true,
      source: 'default_fallback',
      data: DEFAULT_POS_2025_DATA,
      error: String(error)
    });
  }
}
