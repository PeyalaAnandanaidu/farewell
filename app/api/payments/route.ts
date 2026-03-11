import { NextResponse } from "next/server";
import * as xlsx from "xlsx";

const GOOGLE_SHEET_URL = 'https://docs.google.com/spreadsheets/d/1bfaKxILP8B6DAvgoXIZvMQQHVlihc-azfkOWZQ8DWOU/export?format=xlsx';

export async function GET() {
  try {
    const response = await fetch(GOOGLE_SHEET_URL, { next: { revalidate: 60 } }); // Cache for 60 seconds
    if (!response.ok) {
        throw new Error("Failed to fetch Google Sheet");
    }
    const arrayBuffer = await response.arrayBuffer();
    const data = new Uint8Array(arrayBuffer);
    const workbook = xlsx.read(data, { type: 'array' });
    
    let allStudents: any[] = [];

    for (const sheetName of workbook.SheetNames) {
      if (sheetName === 'Main' || sheetName === 'Payment') continue;

      // Sheet formats: Ong_E1_AIML, Ong_E1_Sec A, E1_AIML, E1_Sec A, E2_Sec A
      let year = '';
      let section = '';

      if (sheetName.startsWith('Ong_E1_')) {
          year = 'E1_ONG';
          section = sheetName.substring(7);
      } else if (sheetName.startsWith('E1_')) {
          year = 'E1_RKV';
          section = sheetName.substring(3);
      } else if (sheetName.includes('_')) {
          const firstUnderscore = sheetName.indexOf('_');
          year = sheetName.substring(0, firstUnderscore);
          section = sheetName.substring(firstUnderscore + 1);
      } else {
          year = sheetName;
          section = '';
      }
      
      if (section && section.toLowerCase().startsWith('sec ')) {
          section = section.substring(4).trim();
      }

      const worksheet = workbook.Sheets[sheetName];
      const json: any[][] = xlsx.utils.sheet_to_json(worksheet, { header: 1 });
      
      // Data usually starts at Row 2 (index 2)
      for(let i = 2; i < json.length; i++) {
          const row = json[i];
          if (!row || row.length === 0) continue;
          
          const sno = row[0];
          const idNumber = row[1];
          const studentName = row[2];
          let amount = row[3];
          const paymentMethod = row[4];
          const foodType = row[5];
          
          if (!idNumber && !studentName) continue;
          if (typeof idNumber === 'string' && (idNumber.includes("Total") || idNumber === 'ID Number')) continue;
          if (typeof sno === 'string' && sno.includes("Total")) continue;
          if (typeof studentName === 'string' && studentName === 'STUDENT NAME') continue;
          
          let parsedAmount = 0;
          if (amount === 'Paid' || amount === 'paid') parsedAmount = 1400; 
          else if (!isNaN(parseFloat(amount as string))) parsedAmount = parseFloat(amount as string);

          allStudents.push({
              id: idNumber || `temp-${Math.random()}`,
              name: studentName || 'Unknown',
              year: year,
              section: section,
              amount: parsedAmount,
              paymentMethod: paymentMethod || 'Pending',
              foodType: foodType || 'Veg',
              verifiedBy: null
          });
      }
    }

    return NextResponse.json({ students: allStudents });
  } catch (error) {
    console.error("Error reading live Google Sheet:", error);
    return NextResponse.json({ error: "Failed to fetch live data" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  return NextResponse.json(
    { error: "Direct writing to Live Google Sheets requires Google Service Account Setup. Only local writes are supported without a backend." }, 
    { status: 501 }
  );
}
