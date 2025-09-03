import { NextResponse } from 'next/server'
import { getServerSupabase } from '@/lib/supabaseServer'

export async function GET(){
  const supabase = getServerSupabase()
  const { data, error } = await supabase.from('purchases').select('*').order('created_at', { ascending: false })
  if(error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}

export async function POST(req: Request){
  const supabase = getServerSupabase()
  const body = await req.json()
  // basic validation
  if(!body.purchase_name || typeof body.gross_weight !== 'number'){
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
  }
  if(body.gross_weight <= 0) return NextResponse.json({ error: 'Invalid gross_weight' }, { status: 400 })
  if(typeof body.tare_weight !== 'number' || body.tare_weight < 0){
    return NextResponse.json({ error: 'Invalid tare_weight' }, { status: 400 })
  }
  if(body.gross_weight < body.tare_weight){
    return NextResponse.json({ error: 'gross < tare' }, { status: 400 })
  }
  const payload = {
    purchase_name: body.purchase_name,
    supplier_name: body.supplier_name ?? null,
    gross_weight: body.gross_weight,
    tare_weight: body.tare_weight,
    net_weight: body.net_weight ?? +(body.gross_weight - body.tare_weight).toFixed(3),
    driver_name: body.driver_name ?? null,
    site: body.site ?? null,
    remarks: body.remarks ?? null
  }
  const { data, error } = await supabase.from('purchases').insert(payload).select('id').single()
  if(error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ id: data.id })
}
