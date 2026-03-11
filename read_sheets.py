import pandas as pd
import sys

url = 'https://docs.google.com/spreadsheets/d/1bfaKxILP8B6DAvgoXIZvMQQHVlihc-azfkOWZQ8DWOU/export?format=xlsx'
try:
    xl = pd.ExcelFile(url)
    print("Sheets found:", xl.sheet_names)
    for sheet_name in xl.sheet_names:
        print(f"\n--- Sheet: {sheet_name} ---")
        df = pd.read_excel(url, sheet_name=sheet_name, nrows=5)
        print("Columns:")
        print(df.columns.tolist())
        print("First row values:")
        if not df.empty:
            print(df.iloc[0].tolist())
except Exception as e:
    print("Error:", e)
