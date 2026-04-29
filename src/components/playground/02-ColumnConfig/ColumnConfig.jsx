// =========================================
// 02-ColumnConfig.jsx — Konfigurasi Kolom
// =========================================
// Konsep:
//   - Width: fixed px, "*" (fill), "2*" (2x fill)
//   - format: string format Wijmo
//   - isReadOnly: lock kolom tertentu
//   - visible: show/hide kolom
//   - cssClass: custom class per kolom
//   - header: label header

import { useState, useMemo } from 'react'
import { FlexGrid, FlexGridColumn } from '@grapecity/wijmo.react.grid'
import { CollectionView } from '@grapecity/wijmo'
import { getEmployees, formatCurrency } from '../../data/sampleData'

export default function ColumnConfig() {
  const [showCode, setShowCode]         = useState(false)
  const [showSalary, setShowSalary]     = useState(true)
  const [showScore, setShowScore]       = useState(true)
  const [frozenCols, setFrozenCols]     = useState(0)
  const [gridRef, setGridRef]           = useState(null)

  const data = useMemo(() => new CollectionView(getEmployees()), [])

  // Toggle frozen columns via grid API
  const handleFreezeToggle = () => {
    if (!gridRef) return
    const next = frozenCols === 0 ? 2 : 0
    gridRef.frozenColumns = next
    setFrozenCols(next)
  }

  return (
    <div>
      <div className="section-header">
        <div className="section-tag">⚙️ FlexGrid — 02</div>
        <h1 className="section-title">Column Configuration</h1>
        <p className="section-desc">
          Kontrol tampilan dan perilaku setiap kolom: lebar, format, frozen, visible, dan lainnya.
        </p>
      </div>

      {/* Controls */}
      <div className="card">
        <div className="card-title">🎛️ Toggle Kolom</div>
        <div className="toolbar" style={{ marginBottom: 0 }}>
          <button
            className={`btn ${showSalary ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setShowSalary(v => !v)}
          >
            {showSalary ? '👁' : '🙈'} Kolom Gaji
          </button>
          <button
            className={`btn ${showScore ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setShowScore(v => !v)}
          >
            {showScore ? '👁' : '🙈'} Kolom Score
          </button>
          <button
            className={`btn ${frozenCols > 0 ? 'btn-primary' : 'btn-ghost'}`}
            onClick={handleFreezeToggle}
          >
            🧊 {frozenCols > 0 ? 'Unfreeze' : 'Freeze 2 Kolom'}
          </button>
        </div>
      </div>

      {/* Demo Grid */}
      <div className="card">
        <div className="card-title">🔴 Live Demo</div>
        <div className="grid-demo-wrapper">
          <FlexGrid
            itemsSource={data}
            style={{ height: 340 }}
            isReadOnly={true}             // Semua cell tidak bisa diedit
            selectionMode="Row"           // Pilih baris, bukan cell
            initialized={grid => setGridRef(grid)}  // Ambil referensi grid
          >
            {/* Width fixed: angka = px */}
            <FlexGridColumn binding="id"     header="#"            width={50}  isReadOnly />
            
            {/* Width="*": kolom ini mengisi sisa ruang */}
            <FlexGridColumn binding="name"   header="Nama"         width="*"   minWidth={120} />
            
            {/* width="1.5*": 1.5x lebih lebar dari kolom "*" */}
            <FlexGridColumn binding="dept"   header="Departemen"   width="1.5*" />
            
            <FlexGridColumn binding="role"   header="Jabatan"      width={160} />
            
            {/* visible: hide/show berdasarkan state */}
            <FlexGridColumn
              binding="salary"
              header="Gaji (IDR)"
              width={140}
              format="N0"               // Format angka Wijmo
              visible={showSalary}
              cssClass="col-salary"     // Custom class
            />
            
            {/* format="d": tanggal */}
            <FlexGridColumn binding="joinDate"  header="Bergabung"   width={110} format="d" />
            
            <FlexGridColumn
              binding="score"
              header="Score"
              width={90}
              format="N0"
              visible={showScore}
            />
            
            <FlexGridColumn binding="active"    header="Aktif"       width={80} />
          </FlexGrid>
        </div>
      </div>

      {/* Code */}
      <div className="card">
        <div className="toolbar">
          <div className="card-title">📄 Source Code Kolom</div>
          <button className="btn btn-ghost" onClick={() => setShowCode(v => !v)}>
            {showCode ? '🙈 Sembunyikan' : '👁 Lihat Kode'}
          </button>
        </div>
        {showCode && (
          <pre className="code-block">
{`<FlexGrid
  itemsSource={data}
  isReadOnly={true}       // Disable editing global
  selectionMode="Row"     // Pilih per baris
  initialized={grid => setGridRef(grid)}
>
  {/* Fixed width px */}
  <FlexGridColumn binding="id" header="#" width={50} />
  
  {/* Fill remaining space */}
  <FlexGridColumn binding="name" header="Nama" width="*" minWidth={120} />
  
  {/* 1.5x relative width */}
  <FlexGridColumn binding="dept" header="Departemen" width="1.5*" />
  
  {/* Format angka, toggle visible */}
  <FlexGridColumn
    binding="salary"
    header="Gaji"
    format="N0"
    visible={showSalary}
  />
  
  {/* Format tanggal */}
  <FlexGridColumn binding="joinDate" header="Bergabung" format="d" />
</FlexGrid>`}
          </pre>
        )}
      </div>

      {/* Format Reference */}
      <div className="card">
        <div className="card-title">📚 Cheat Sheet: Wijmo Format String</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px,1fr))', gap: 8, marginTop: 8 }}>
          {[
            ['N0', '1.234.567 (tanpa desimal)'],
            ['N2', '1.234.567,89'],
            ['C0', 'Rp 1.234.567'],
            ['C2', 'Rp 1.234.567,89'],
            ['P0', '75% (persen)'],
            ['P2', '75,50%'],
            ['d',  '15 Jan 2024 (tanggal)'],
            ['D',  'Senin, 15 Jan 2024'],
            ['g',  '15/01/2024 10:30'],
          ].map(([fmt, desc]) => (
            <div key={fmt} style={{ background:'var(--bg-surface)', borderRadius:'var(--radius-sm)', padding:'10px 12px', border:'1px solid var(--border)' }}>
              <span className="tag tag-blue" style={{ marginBottom: 4, display:'inline-block' }}>{fmt}</span>
              <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 4 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
