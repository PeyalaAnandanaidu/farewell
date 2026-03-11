const axios = require('axios');
const xlsx = require('xlsx');
const fs = require('fs');

async function main() {
  const url = 'https://docs.google.com/spreadsheets/d/1bfaKxILP8B6DAvgoXIZvMQQHVlihc-azfkOWZQ8DWOU/export?format=xlsx';
  try {
    const response = await axios.get(url, { responseType: 'arraybuffer' });
    const data = new Uint8Array(response.data);
    const workbook = xlsx.read(data, { type: 'array' });
    
    // Look specifically at E1_Sec A
    const sheetName = 'E1_Sec A';
    const worksheet = workbook.Sheets[sheetName];
    const json = xlsx.utils.sheet_to_json(worksheet, { header: 1 });
    
    let out = `--- Sheet: ${sheetName} ---\n`;
    for(let i = 0; i < Math.min(10, json.length); i++) {
        out += `Row ${i}: ` + JSON.stringify(json[i]) + "\n";
    }
    fs.writeFileSync('schema_info.json', out, 'utf8');
    console.log("Wrote to schema_info.json");
  } catch (error) {
    console.error("Error fetching or parsing:", error);
  }
}

main();
