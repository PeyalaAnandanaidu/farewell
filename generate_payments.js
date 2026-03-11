const axios = require('axios');
const xlsx = require('xlsx');
const fs = require('fs');

async function main() {
  const url = 'https://docs.google.com/spreadsheets/d/1bfaKxILP8B6DAvgoXIZvMQQHVlihc-azfkOWZQ8DWOU/export?format=xlsx';
  try {
    const response = await axios.get(url, { responseType: 'arraybuffer' });
    const data = new Uint8Array(response.data);
    const workbook = xlsx.read(data, { type: 'array' });
    
    let allStudents = [];

    for (const sheetName of workbook.SheetNames) {
      if (sheetName === 'Main' || sheetName === 'Payment') continue;

      // Extract Year and Section from sheet name. e.g., "E1_Sec A", "E1_AIML"
      const parts = sheetName.split('_');
      const year = parts[0] || 'Unknown';
      let section = parts[1] || '';
      
      if (section.toLowerCase().startsWith('sec ')) {
          section = section.substring(4).trim();
      }

      const worksheet = workbook.Sheets[sheetName];
      const json = xlsx.utils.sheet_to_json(worksheet, { header: 1 });
      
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
          // Ignore the "Total Amount Collected" row
          if (typeof idNumber === 'string' && idNumber.includes("Total")) continue;
          if (typeof sno === 'string' && sno.includes("Total")) continue;
          
          // Parse amount
          let parsedAmount = 0;
          if (amount === 'Paid' || amount === 'paid') parsedAmount = 1400; // default assumption if it says paid
          else if (!isNaN(parseFloat(amount))) parsedAmount = parseFloat(amount);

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
    
    fs.writeFileSync('payments.json', JSON.stringify({ students: allStudents }, null, 2), 'utf8');
    console.log("Wrote " + allStudents.length + " real records to payments.json");
  } catch (error) {
    console.error("Error fetching or parsing:", error);
  }
}

main();
