'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface PurchaseFormState {
  purchaseName: string
  supplierName: string
  grossWt: string
  tareWt: string
  driverName: string
  site: string
  remarks: string
}

export default function PurchaseForm(){
  const [form, setForm] = useState<PurchaseFormState>({
    purchaseName:'', supplierName:'', grossWt:'', tareWt:'', driverName:'', site:'', remarks:''
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string|null>(null)
  const router = useRouter()

  const g = parseFloat(form.grossWt || '')
  const t = parseFloat(form.tareWt || '')
  const net = (!isNaN(g) && !isNaN(t)) ? Math.max(0, g - t).toFixed(3) : ''

  function setField<K extends keyof PurchaseFormState>(k: K, v: PurchaseFormState[K]){
    setForm(s => ({...s, [k]: v}))
  }

  function validate(): string | null {
    if(!form.purchaseName) return 'Purchase Name required'
    if(isNaN(g) || g <= 0) return 'Gross weight must be > 0'
    if(isNaN(t) || t < 0) return 'Tare weight must be ≥ 0'
    if(!isNaN(g) && !isNaN(t) && g < t) return 'Gross must be ≥ Tare'
    return null
  }

  async function onSubmit(e: React.FormEvent){
    e.preventDefault()
    setError(null)
    const v = validate()
    if(v){ setError(v); return }
    setSaving(true)
    try{
      const res = await fetch('/api/purchases', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({
          purchase_name: form.purchaseName,
          supplier_name: form.supplierName || null,
          gross_weight: parseFloat(form.grossWt),
          tare_weight: parseFloat(form.tareWt || '0'),
          net_weight: parseFloat(net || '0'),
          driver_name: form.driverName || null,
          site: form.site || null,
          remarks: form.remarks || null
        })
      })
      if(!res.ok) throw new Error('Save failed')
      const data = await res.json()
      setSaving(false)
      router.push(`/print/purchase/${data.id}`)
    }catch(err:any){
      setSaving(false); setError(err.message || 'Error')
    }
  }

  return (
    <div className="card">
      <h4 className="font-semibold mb-2">New Entry (Purchase)</h4>
      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <label className="label">Purchase Name</label>
          <input className="input" value={form.purchaseName} onChange={e=>setField('purchaseName', e.target.value)} />
        </div>
        <div>
          <label className="label">Supplier Name</label>
          <input className="input" value={form.supplierName} onChange={e=>setField('supplierName', e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="label">Gross Weight</label>
            <input className="input" value={form.grossWt} onChange={e=>setField('grossWt', e.target.value)} placeholder="1234.000" />
          </div>
          <div>
            <label className="label">Tare Weight</label>
            <input className="input" value={form.tareWt} onChange={e=>setField('tareWt', e.target.value)} placeholder="100.000" />
          </div>
        </div>
        <div>
          <label className="label">Net Weight</label>
          <input className="input" value={net} readOnly />
        </div>
        <div>
          <label className="label">Driver Name</label>
          <input className="input" value={form.driverName} onChange={e=>setField('driverName', e.target.value)} />
        </div>
        <div>
          <label className="label">Site</label>
          <input className="input" value={form.site} onChange={e=>setField('site', e.target.value)} />
        </div>
        <div>
          <label className="label">Remarks</label>
          <input className="input" value={form.remarks} onChange={e=>setField('remarks', e.target.value)} />
        </div>
        {error && <div className="text-sm text-red-600">{error}</div>}
        <div className="flex gap-2">
          <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save & Print'}</button>
          <button className="btn" type="button" onClick={()=>window.print()}>Print (DL)</button>
        </div>
      </form>
    </div>
  )
}
