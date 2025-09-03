import { getServerSupabase } from '@/lib/supabaseServer'

interface Purchase {
  id: string
  purchase_name: string
  supplier_name: string | null
  gross_weight: number
  tare_weight: number
  net_weight: number
  driver_name: string | null
  site: string | null
  remarks: string | null
  created_at: string
}

async function getData(id: string){
  const supabase = getServerSupabase()
  const { data, error } = await supabase.from('purchases').select('*').eq('id', id).single()
  if(error) return null
  return data as Purchase
}

export default async function PrintPage({ params }: { params: { id: string } }){
  const item = await getData(params.id)
  if(!item) return <div className="container"><div className="card">Record not found</div></div>
  return (
    <div className="container">
      <div className="card">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-lg font-semibold m-0">Company Name</h2>
            <div className="text-sm text-slate-600">Weight Ticket</div>
          </div>
          <div className="text-right text-sm">
            <div>Ticket #: {item.id}</div>
            <div>Date: {new Date(item.created_at).toLocaleString()}</div>
          </div>
        </div>
        <hr className="my-3" />
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <div className="text-slate-600">Purchase Name</div>
            <div className="font-semibold">{item.purchase_name}</div>
          </div>
          <div>
            <div className="text-slate-600">Supplier</div>
            <div>{item.supplier_name}</div>
          </div>
          <div>
            <div className="text-slate-600">Driver</div>
            <div>{item.driver_name}</div>
          </div>
          <div>
            <div className="text-slate-600">Site</div>
            <div>{item.site}</div>
          </div>
          <div>
            <div className="text-slate-600">Gross</div>
            <div>{item.gross_weight}</div>
          </div>
          <div>
            <div className="text-slate-600">Tare</div>
            <div>{item.tare_weight}</div>
          </div>
          <div>
            <div className="text-slate-600">Net</div>
            <div>{item.net_weight}</div>
          </div>
        </div>
        <hr className="my-3" />
        <div className="text-sm">
          <div className="text-slate-600">Remarks</div>
          <div>{item.remarks}</div>
        </div>
        <div className="mt-3 flex gap-2 no-print">
          <button className="btn" onClick={()=>{ if(typeof window!=='undefined') window.print() }}>Print DL</button>
        </div>
      </div>
    </div>
  )
}
