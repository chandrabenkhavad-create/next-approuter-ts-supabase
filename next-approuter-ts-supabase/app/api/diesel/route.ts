import { NextResponse } from 'next/server'
import { getServerSupabase } from '@/lib/supabaseServer'

export async function GET(){
  const supabase = getServerSupabase()
  const { data, error } = await supabase.from('diesel').select('*').order('created_at', { ascending: false })
  if(error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}

export async function POST(req: Request){
  const supabase = getServerSupabase()
  const body = await req.json()
  if(!body.vehicle_number || typeof body.liter !== 'number'){
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
  }
  if(body.liter <= 0) return NextResponse.json({ error: 'Invalid liter' }, { status: 400 })
  if(typeof body.rate !== 'number' || body.rate < 0){
    return NextResponse.json({ error: 'Invalid rate' }, { status: 400 })
  }
  const payload = {
    vehicle_number: body.vehicle_number,
    liter: +(+body.liter).toFixed(3),
    rate: +(+body.rate).toFixed(2),
    amount: +(+body.amount ?? (body.liter * body.rate)).toFixed(2),
    driver_name: body.driver_name ?? null,
    pump: body.pump ?? null,
    odo_meter: body.odo_meter ?? null
  }
  const { data, error } = await supabase.from('diesel').insert(payload).select('id').single()
  if(error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ id: data.id })
}
