import Link from 'next/link'
import PurchaseForm from '@/components/PurchaseForm'
import DieselForm from '@/components/DieselForm'

export default function Page(){
  return (
    <div className="container">
      <header className="mb-6 flex items-center justify-between">
        <div className="text-lg font-semibold">YourCompany — UI-from-Video</div>
        <nav className="flex items-center gap-3">
          <Link href="/"><span className="text-sm text-slate-600 cursor-pointer">Home</span></Link>
          <a className="btn btn-primary" href="/api/report?type=all">Download XLSX</a>
        </nav>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2">
          <div className="card mb-4">
            <h2 className="text-xl font-semibold mb-2">Reference Video</h2>
            <p className="text-sm text-slate-600 mb-4">Video included in /public/video.mp4 — use it to reproduce the UI.</p>
            <div className="bg-black rounded overflow-hidden h-64">
              <video controls src="/video.mp4" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="card">
            <h3 className="text-lg font-semibold mb-2">Live Preview / Components</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded">Component A</div>
              <div className="p-4 bg-slate-50 rounded">Component B</div>
            </div>
          </div>
        </section>
        <aside className="space-y-4">
          <PurchaseForm />
          <DieselForm />
          <div className="card">
            <h4 className="font-semibold mb-2">Reports</h4>
            <p className="text-sm text-slate-600 mb-2">Quick export to Excel from Supabase.</p>
            <a className="btn btn-primary" href="/api/report?type=all">Generate XLSX</a>
          </div>
        </aside>
      </main>
      <footer className="mt-8 text-center text-sm text-slate-500">© {new Date().getFullYear()} YourCompany</footer>
    </div>
  )
}
