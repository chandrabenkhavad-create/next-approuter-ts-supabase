'use client'
import { useState, useEffect } from 'react'

interface DieselFormState {
  vehicleNumber: string
  liters: string
  rate: string
  driverName: string
  pump: string
  odoMeter: string
}

export default function DieselForm(){
  const [form, setForm] = useState<DieselFormState>({vehicleNumber:'', liters:'', rate:'', driverName:'', pump:'', odoMeter:''})
  const [amount, setAmount] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string|null>(null)

  function setField<K extends keyof DieselFormState>(k: K, v: DieselFormState[K]){
    setForm(s => ({...s, [k]: v}))
  }

  useEffect(()=>{
    const l = parseFloat(form.liters || '')
    const r = parseFloat(form.rate || '')
    if(!isNaN(l) && !isNaN(r)) setAmount((l*r).toFixed(2)); else setAmount('')
  }, [form.liters, form.rate])

  function validate(): string | null {
    if(!form.vehicleNumber) return 'Vehicle Number required'
    const l = parseFloat(form.liters); const r = parseFloat(form.rate)
    if(isNaN(l) || l <= 0) return 'Liters must be > 0'
    if(isNaN(r) || r < 0) return 'Rate must be ≥ 0'
    return null
  }

  async function onSubmit(e: React.FormEvent){
    e.preventDefault()
    setError(null)
    const v = validate()
    if(v){ setError(v); return }
    setSaving(true)
    try{
      const res = await fetch('/api/diesel', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({
          vehicle_number: form.vehicleNumber,
          liter: parseFloat(form.liters),
          rate: parseFloat(form.rate || '0'),
          amount: parseFloat(amount || '0'),
          driver_name: form.driverName || null,
          pump: form.pump || null,
          odo_meter: form.odoMeter || null
        })
      })
      if(!res.ok) throw new Error('Save failed')
      setSaving(false)
      alert('Diesel entry saved')
      setForm({vehicleNumber:'', liters:'', rate:'', driverName:'', pump:'', odoMeter:''})
      setAmount('')
    }catch(err:any){
      setSaving(false); setError(err.message || 'Error')
    }
  }

  return (
    <div className="card">
      <h4 className="font-semibold mb-2">Diesel Entry</h4>
      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <label className="label">Vehicle Number</label>
          <input className="input" value={form.vehicleNumber} onChange={e=>setField('vehicleNumber', e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="label">Liter</label>
            <input className="input" value={form.liters} onChange={e=>setField('liters', e.target.value)} />
          </div>
          <div>
            <label className="label">Rate</label>
            <input className="input" value={form.rate} onChange={e=>setField('rate', e.target.value)} />
          </div>
        </div>
        <div>
          <label className="label">Amount</label>
          <input className="input" value={amount} readOnly />
        </div>
        <div>
          <label className="label">Driver Name</label>
          <input className="input" value={form.driverName} onChange={e=>setField('driverName', e.target.value)} />
        </div>
        <div>
          <label className="label">Pump</label>
          <input className="input" value={form.pump} onChange={e=>setField('pump', e.target.value)} />
        </div>
        <div>
          <label className="label">ODO Meter</label>
          <input className="input" value={form.odoMeter} onChange={e=>setField('odoMeter', e.target.value)} />
        </div>
        {error && <div className="text-sm text-red-600">{error}</div>}
        <div className="flex gap-2">
          <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save Diesel'}</button>
        </div>
      </form>
    </div>
  )
}
