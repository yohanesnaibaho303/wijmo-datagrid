// =========================================
// TipsPage.jsx — Best Practices
// =========================================

function TipCard({ icon, title, good, bad, note }) {
  return (
    <div className="card">
      <div className="card-title">{icon} {title}</div>
      {note && <div className="card-desc">{note}</div>}
      {good && (
        <div>
          <div style={{ fontSize:11, color:'var(--success)', fontWeight:700, marginBottom:4, marginTop:8 }}>✅ DO — Lakukan ini</div>
          <pre className="code-block" style={{ marginBottom:0 }}>{good}</pre>
        </div>
      )}
      {bad && (
        <div style={{ marginTop:10 }}>
          <div style={{ fontSize:11, color:'var(--danger)', fontWeight:700, marginBottom:4 }}>❌ DON'T — Hindari ini</div>
          <pre className="code-block" style={{ marginBottom:0 }}>{bad}</pre>
        </div>
      )}
    </div>
  )
}

export default function TipsPage() {
  return (
    <div>
      <div className="section-header">
        <div className="section-tag">💡 Best Practices</div>
        <h1 className="section-title">Tips & Best Practice</h1>
        <p className="section-desc">
          Kumpulan praktik terbaik dari penggunaan Wijmo di project React.
          Ikuti ini untuk menghindari bug dan performance issue.
        </p>
      </div>

      <TipCard
        icon="⚡"
        title="useMemo untuk CollectionView"
        note="Ini kesalahan paling umum pemula. CollectionView harus dibuat sekali, bukan setiap render."
        good={`// ✅ Buat CollectionView sekali dengan useMemo
const data = useMemo(
  () => new CollectionView(rawData),
  []  // Dependency array kosong = hanya dibuat sekali
)

// Jika raw data dari state:
const data = useMemo(
  () => new CollectionView(employees),
  [employees]  // Buat ulang hanya jika employees berubah
)`}
        bad={`// ❌ Jangan lakukan ini — bikin grid flickering & performa buruk
function MyGrid({ employees }) {
  // CollectionView dibuat baru setiap render!
  const data = new CollectionView(employees)
  return <FlexGrid itemsSource={data} />
}`}
      />

      <TipCard
        icon="🔄"
        title="Update Data yang Benar"
        note="CollectionView bukan state React. Jangan replace — update isinya."
        good={`// ✅ Update item melalui CollectionView API
const updateEmployee = (id, changes) => {
  const item = data.items.find(e => e.id === id)
  if (item) {
    Object.assign(item, changes)
    data.refresh()   // Beritahu CollectionView bahwa data berubah
  }
}

// ✅ Tambah baris baru
const addRow = () => {
  data.addNew({ name: 'Baru', dept: 'Engineering' })
  data.commitNew()
}

// ✅ Hapus baris
const deleteRow = (item) => data.remove(item)`}
        bad={`// ❌ Jangan replace seluruh CollectionView
const updateEmployee = (id, changes) => {
  // Ini akan bikin grid re-render total dan reset scroll/selection
  setData(new CollectionView(employees.map(e =>
    e.id === id ? { ...e, ...changes } : e
  )))
}`}
      />

      <TipCard
        icon="🧩"
        title="Pisahkan Komponen dengan Baik"
        note="Grid dan logikanya sebaiknya dipisah dari parent component."
        good={`// ✅ Grid sebagai komponen terpisah
// components/EmployeeGrid.jsx
export default function EmployeeGrid({ onSelectionChange }) {
  const data = useMemo(() => new CollectionView(getEmployees()), [])

  return (
    <FlexGrid
      itemsSource={data}
      selectionChanged={(g, e) => {
        onSelectionChange(g.rows[e.range.row]?.dataItem)
      }}
    >
      ...
    </FlexGrid>
  )
}

// components/EmployeePage.jsx
function EmployeePage() {
  const [selected, setSelected] = useState(null)
  return (
    <>
      <EmployeeGrid onSelectionChange={setSelected} />
      {selected && <DetailPanel employee={selected} />}
    </>
  )
}`}
      />

      <TipCard
        icon="🎨"
        title="Custom Cell — Jaga Performa"
        note="Cell template dirender ulang setiap virtual scroll. Harus ringan."
        good={`// ✅ Cell template yang ringan
// Pure function, tidak ada state, tidak ada side effect
<FlexGridCellTemplate
  cellType="Cell"
  template={ctx => (
    <StatusBadge active={ctx.item.active} />
  )}
/>

// StatusBadge: komponen sederhana, tanpa hooks
function StatusBadge({ active }) {
  return <span style={{ color: active ? 'green' : 'red' }}>...</span>
}`}
        bad={`// ❌ Jangan pakai state/effect di dalam cell template
<FlexGridCellTemplate
  cellType="Cell"
  template={ctx => {
    const [hover, setHover] = useState(false)  // ❌ No hooks in here!
    useEffect(() => { ... }, [])               // ❌ This will break!
    return <div>...</div>
  }}
/>`}
      />

      <TipCard
        icon="⚠️"
        title="Import CSS di Tempat yang Benar"
        note="Wijmo CSS harus di-import di entry point (main.jsx), bukan di komponen."
        good={`// ✅ src/main.jsx
import '@grapecity/wijmo/styles/wijmo.css'  // Pertama
import './styles/global.css'                // Kedua

ReactDOM.createRoot(document.getElementById('root')).render(<App />)`}
        bad={`// ❌ Jangan import di dalam komponen
// components/MyGrid.jsx
import '@grapecity/wijmo/styles/wijmo.css'  // ❌ Bisa conflict dengan override

export default function MyGrid() { ... }`}
      />

      <TipCard
        icon="🔍"
        title="Filter Programatik vs FlexGridFilter"
        note="Pilih mana yang sesuai kebutuhan."
        good={`// ✅ CollectionView.filter: untuk filter yang dikendalikan dari kode
data.filter = item =>
  item.dept === selectedDept && item.active === true

// ✅ FlexGridFilter: untuk filter interaktif oleh user (per kolom)
<FlexGrid itemsSource={data}>
  <FlexGridFilter />
  ...
</FlexGrid>

// ✅ Gabungan: keduanya bisa dipakai bersamaan`}
      />

      {/* Performance Tips */}
      <div className="card">
        <div className="card-title">🚀 Performance Tips untuk Dataset Besar</div>
        <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
          <div className="info-box">
            ℹ️ <div>
              <strong>Virtual Scrolling:</strong> FlexGrid sudah pakai virtual scrolling by default.
              Hanya cell yang terlihat yang di-render. Tidak perlu setup khusus untuk &gt;10.000 baris.
            </div>
          </div>
          <div className="info-box">
            ℹ️ <div>
              <strong>deferUpdate:</strong> Untuk batch update banyak baris sekaligus,
              bungkus dalam <code>wjcCore.Control.beginUpdate()</code> / <code>endUpdate()</code>
              agar grid tidak re-render setiap perubahan kecil.
            </div>
          </div>
          <div className="info-box">
            ℹ️ <div>
              <strong>Kurangi jumlah kolom:</strong> Setiap kolom tambahan berarti lebih banyak cell
              yang di-render. Sembunyikan kolom yang tidak diperlukan dengan <code>visible=false</code>
              daripada menghapusnya dari JSX.
            </div>
          </div>
          <div className="info-box">
            ℹ️ <div>
              <strong>Hindari re-render parent:</strong> Jika parent sering re-render,
              bungkus FlexGrid dalam <code>React.memo()</code> atau pindahkan ke komponen terpisah.
            </div>
          </div>
        </div>
      </div>

      {/* Quick Checklist */}
      <div className="card" style={{ borderColor:'var(--border-active)' }}>
        <div className="card-title">✅ Pre-Production Checklist</div>
        <div style={{ display:'flex', flexDirection:'column', gap:8, marginTop:8 }}>
          {[
            'CollectionView dibuat dengan useMemo',
            'CSS Wijmo di-import di main.jsx',
            'Tidak ada new CollectionView() di luar useMemo',
            'Cell template tidak menggunakan hooks',
            'Kolom yang tidak perlu di-set visible={false}',
            'Event handlers dibungkus useCallback untuk performa',
            'License key terpasang untuk production (hapus watermark)',
            'isReadOnly diset sesuai kebutuhan (jangan biarkan semua bisa diedit)',
          ].map((item, i) => (
            <label key={i} style={{ display:'flex', gap:10, cursor:'pointer', fontSize:13 }}>
              <input type="checkbox" style={{ marginTop:2 }} />
              <span style={{ color:'var(--text-secondary)' }}>{item}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}
