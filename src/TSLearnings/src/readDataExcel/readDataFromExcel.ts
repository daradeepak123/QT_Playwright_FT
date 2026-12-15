import * as XLSX from 'xlsx'
import * as path from 'node:path'

const workbookPath=path.join(__dirname, "DataFileExcel.xlsx")
const wb=XLSX.readFile(workbookPath)

const sheet=wb.SheetNames[0]

const ws=wb.Sheets[sheet]
const range=XLSX.utils.decode_range(ws['!ref']!)
console.log("Row count:", range.e.r-range.s.r+1)
console.log("Column count:", range.e.c-range.s.c+1)

const jsonData=XLSX.utils.sheet_to_json<Record<string, string | number>>(ws, { defval: "",})

console.table(jsonData)

console.log(jsonData[0].Name)
