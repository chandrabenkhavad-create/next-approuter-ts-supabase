import { NextResponse } from 'next/server'
import Excel from 'exceljs'
import { getServerSupabase } from '@/lib/supabaseServer'

export async function GET(){
  const supabase = getServerSupabase()
  const [purchasesRes, dieselRes] = await Promise.all([
    supabase.from('purchases').select('*').order('created_at', { ascending: true }),
    supabase.from('diesel').select('*').order('created_at', { ascending: true })
  ])
  if(purchasesRes.error) return NextResponse.json({ error: purchasesRes.error.message }, { status: 400 })
  if(dieselRes.error) return NextResponse.json({ error: dieselRes.error.message }, { status: 400 })

  const wb = new Excel.Workbook()
  wb.creator = 'YourCompany'

  const sh1 = wb.addWorksheet('Purchases')
  sh1.columns = [
    { header: 'ID', key: 'id', width: 36 },
    { header: 'Created At', key: 'created_at', width: 22 },
    { header: 'Purchase Name', key: 'purchase_name', width: 24 },
    { header: 'Supplier', key: 'supplier_name', width: 20 },
    { header: 'Driver', key: 'driver_name', width: 18 },
    { header: 'Site', key: 'site', width: 18 },
    { header: 'Gross', key: 'gross_weight', width: 12, style: { numFmt: '#,##0.000' } },
    { header: 'Tare', key: 'tare_weight', width: 12, style: { numFmt: '#,##0.000' } },
    { header: 'Net', key: 'net_weight', width: 12, style: { numFmt: '#,##0.000' } },
    { header: 'Remarks', key: 'remarks', width: 30 },
  ]
  sh1.addRows(purchasesRes.data || [])
  sh1.views = [{ state: 'frozen', ySplit: 1 }]
  sh1.autoFilter = 'A1:J1'

  const sh2 = wb.addWorksheet('Diesel')
  sh2.columns = [
    { header: 'ID', key: 'id', width: 36 },
    { header: 'Created At', key: 'created_at', width: 22 },
    { header: 'Vehicle', key: 'vehicle_number', width: 20 },
    { header: 'Driver', key: 'driver_name', width: 18 },
    { header: 'Pump', key: 'pump', width: 18 },
    { header: 'Liters', key: 'liter', width: 12, style: { numFmt: '#,##0.000' } },
    { header: 'Rate', key: 'rate', width: 12, style: { numFmt: '#,##0.00' } },
    { header: 'Amount', key: 'amount', width: 14, style: { numFmt: '#,##0.00' } },
    { header: 'ODO', key: 'odo_meter', width: 12 },
  ]
  sh2.addRows(dieselRes.data || [])
  sh2.views = [{ state: 'frozen', ySplit: 1 }]
  sh2.autoFilter = 'A1:I1'

  const buffer = await wb.xlsx.writeBuffer()
  return new Response(buffer, {
    status: 200,
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': 'attachment; filename="report.xlsx"'
    }
  })
}
