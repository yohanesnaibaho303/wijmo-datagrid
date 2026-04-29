// =========================================
// BasicsPage.jsx — Konsep Dasar Wijmo
// =========================================

export default function BasicsPage() {
  return (
    <div>
      <div className="section-header">
        <div className="section-tag">🧩 Fundamentals</div>
        <h1 className="section-title">Dasar-Dasar Wijmo</h1>
        <p className="section-desc">
          Konsep core yang perlu dipahami sebelum masuk ke komponen spesifik.
        </p>
      </div>

      {/* Arsitektur */}
      <div className="card">
        <div className="card-title">🏗️ Arsitektur Wijmo di React</div>
        <div className="card-desc">Wijmo adalah library komponen UI enterprise dari GrapeCity.</div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))', gap:12, marginTop:8 }}>
          {[
            { icon:'🏛️', title:'Core', desc:'@grapecity/wijmo — Utilities, CollectionView, format' },
            { icon:'📋', title:'Grid', desc:'@grapecity/wijmo.react.grid — FlexGrid & column components' },
            { icon:'🔍', title:'Filter', desc:'@grapecity/wijmo.react.grid.filter — Plugin filter kolom' },
            { icon:'🎛️', title:'Input', desc:'@grapecity/wijmo.react.input — ComboBox, Date, Number, dll' },
          ].map(item => (
            <div key={item.title} style={{ background:'var(--bg-surface)', border:'1px solid var(--border)', borderRadius:'var(--radius-md)', padding:16 }}>
              <div style={{ fontSize:24, marginBottom:8 }}>{item.icon}</div>
              <div style={{ fontWeight:700, marginBottom:4 }}>{item.title}</div>
              <div style={{ fontSize:11, color:'var(--text-muted)', lineHeight:1.5 }}>{item.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CollectionView */}
      <div className="card">
        <div className="card-title">📦 CollectionView — Jantungnya Wijmo</div>
        <div className="card-desc">
          CollectionView adalah wrapper di atas array yang memberi Wijmo kemampuan reaktif.
        </div>
        <pre className="code-block">
{`import { CollectionView } from '@grapecity/wijmo'

// Buat CollectionView dari array
const cv = new CollectionView([
  { id: 1, name: 'Andi', salary: 10000000 },
  { id: 2, name: 'Budi', salary: 12000000 },
])

// Fitur bawaan:
cv.filter = item => item.salary > 10000000  // Filter
cv.sortDescriptions.push(...)               // Sort
cv.groupDescriptions.push(...)              // Group
cv.refresh()                                // Trigger refresh manual

// Akses data:
cv.items          // Array item yang sudah difilter/sorted
cv.currentItem    // Item yang sedang "aktif"
cv.currentPosition // Index item aktif`}
        </pre>
      </div>

      {/* Binding pattern */}
      <div className="card">
        <div className="card-title">🔗 Pola Binding React ↔ Wijmo</div>
        <div className="card-desc">
          Wijmo menggunakan event-based callback, bukan controlled component seperti React biasa.
        </div>
        <pre className="code-block">
{`// React way (controlled):
<input value={name} onChange={e => setName(e.target.value)} />

// Wijmo way (event-based):
<ComboBox
  value={selectedValue}           // One-way: set nilai awal
  valueChanged={ctrl => {         // Event: dipanggil saat berubah
    setSelectedValue(ctrl.selectedValue)
    //                ^-- akses via ctrl (instance komponen)
  }}
/>

// Untuk mendapat instance komponen (ref):
<FlexGrid initialized={grid => {
  gridRef.current = grid   // 'grid' = instance FlexGrid JS
  grid.frozenColumns = 2   // Bisa langsung akses API
}} />`}
        </pre>
        <div className="info-box">
          ℹ️ <div>
            Event handler Wijmo menerima <strong>instance control</strong>, bukan DOM event.
            Misal <code>valueChanged={ctrl => ctrl.value}</code> — <code>ctrl</code> adalah instance ComboBox.
          </div>
        </div>
      </div>

      {/* Module structure */}
      <div className="card">
        <div className="card-title">📁 Struktur Folder Workshop Ini</div>
        <pre className="code-block">
{`wijmo-playground/
├── package.json
├── vite.config.js
├── index.html
└── src/
    ├── main.jsx              ← Entry point + import CSS Wijmo
    ├── App.jsx               ← Router utama playground
    ├── styles/
    │   └── global.css        ← Custom styling + Wijmo override
    ├── data/
    │   └── sampleData.js     ← Data dummy untuk semua demo
    └── components/
        ├── Sidebar.jsx       ← Navigasi playground
        └── playground/
            ├── SetupPage.jsx       ← Panduan instalasi
            ├── BasicsPage.jsx      ← Konsep dasar (ini)
            ├── TipsPage.jsx        ← Best practices
            ├── 01-BasicGrid/       ← FlexGrid basic
            ├── 02-ColumnConfig/    ← Column setup
            ├── 03-SortFilter/      ← Sort & filter
            ├── 04-Editing/         ← Edit data
            ├── 05-CustomCell/      ← Custom renderer
            ├── 06-EventHandling/   ← Events
            ├── 07-ComboBox/        ← ComboBox
            └── 08-InputComponents/ ← Input lainnya`}
        </pre>
      </div>
    </div>
  )
}
