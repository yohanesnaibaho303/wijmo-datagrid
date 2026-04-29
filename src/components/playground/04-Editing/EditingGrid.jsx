// =========================================
// 04-Editing.jsx — Edit Data di Grid
// =========================================
// Konsep:
//   - isReadOnly={false} untuk enable editing
//   - dataMap: dropdown per cell
//   - Tambah & hapus baris
//   - onCellEditEnded: track perubahan

import { useState, useMemo, useCallback } from 'react'
import { FlexGrid, FlexGridColumn } from '@grapecity/wijmo.react.grid'
import { CollectionView, DataMap } from '@grapecity/wijmo'
import { getEmployees, departments, roles } from '../../data/sampleData'

export default function EditingGrid() {
  const [showCode, setShowCode] = useState(false)
  const [editLog, setEditLog]   = useState([])
  const [gridRef, setGridRef]   = useState(null)

  const data = useMemo(() => new CollectionView(getEmployees(), {
    trackChanges: true,   // CollectionView akan track item yang diubah/tambah/hapus
  }), [])

  // DataMap = mapping untuk dropdown di dalam cell
  // Wijmo akan render combobox saat edit cell tersebut
  const deptMap = useMemo(() =>
    new DataMap(departments, 'name', 'name'), [])

  // onCellEditEnded dipanggil setiap kali user selesai edit 1 cell
  const handleCellEditEnded = useCallback((grid, e) => {
    const col  = grid.columns[e.col]
    const item = grid.rows[e.row].dataItem
    const time = new Date().toLocaleTimeString('id-ID')

    setEditLog(prev => [
      {
        time,
        col: col.header,
        name: item.name,
        val: item[col.binding],
      },
      ...prev.slice(0, 9)  // Keep 10 last entries
    ])
  }, [])

  // Tambah baris baru
  const addRow = () => {
    data.addNew({
      id:       data.items.length + 1,
      name:     'Karyawan Baru',
      dept:     'Engineering',
      role:     'Frontend Dev',
      salary:   8000000,
      joinDate: new Date().toISOString().split('T')[0],
      active:   true,
      score:    75,
    })
    data.commitNew()
  }

  // Hapus baris yang dipilih
  const deleteRow = () => {
    if (!gridRef) return
    const row = gridRef.selection.row
    if (row >= 0) {
      data.remove(data.items[row])
    }
  }

  return (
    <div>
      <div className="section-header">
        <div className="section-tag">✏️ FlexGrid — 04</div>
        <h1 className="section-title">Editing Data</h1>
        <p className="section-desc">
          FlexGrid mendukung edit inline, dropdown cell, tambah & hapus baris.
          Semua perubahan bisa di-track via CollectionView.
        </p>
      </div>

      {/* Toolbar */}
      <div className="card">
        <div className="toolbar" style={{ marginBottom: 0 }}>
          <button className="btn btn-primary" onClick={addRow}>
            ＋ Tambah Karyawan
          </button>
          <button className="btn btn-danger" onClick={deleteRow}>
            🗑 Hapus Baris Dipilih
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="card">
        <div className="card-title">🔴 Live Demo — Double-click cell untuk edit</div>
        <div className="card-desc">
          Kolom Dept punya <span className="tag tag-blue">DataMap</span> — tampil sebagai dropdown saat diedit.
        </div>
        <div className="grid-demo-wrapper">
          <FlexGrid
            itemsSource={data}
            style={{ height: 340 }}
            selectionMode="Row"
            initialized={grid => setGridRef(grid)}
            cellEditEnded={handleCellEditEnded}  // Event handler
          >
            {/* isReadOnly per kolom: ID tidak bisa diedit */}
            <FlexGridColumn binding="id"       header="#"        width={50}  isReadOnly />
            <FlexGridColumn binding="name"     header="Nama"     width="*"  />
            
            {/*
              dataMap: render sebagai dropdown saat edit.
              Nilai yang disimpan tetap string asli (bukan ID).
            */}
            <FlexGridColumn
              binding="dept"
              header="Departemen"
              width={140}
              dataMap={deptMap}
            />
            
            <FlexGridColumn binding="role"     header="Jabatan"  width={160} />
            <FlexGridColumn binding="salary"   header="Gaji"     width={130} format="N0" />
            <FlexGridColumn binding="score"    header="Score"    width={90}  format="N0" />
            
            {/* Boolean = render checkbox */}
            <FlexGridColumn binding="active"   header="Aktif"    width={80} />
          </FlexGrid>
        </div>
      </div>

      {/* Edit Log */}
      <div className="card">
        <div className="card-title">📋 Edit Log (real-time)</div>
        <div className="card-desc">Log setiap perubahan yang terjadi di grid.</div>
        <div className="event-log">
          {editLog.length === 0 ? (
            <div style={{ color: 'var(--text-muted)', padding: 8 }}>
              Belum ada perubahan. Coba edit cell di grid.
            </div>
          ) : editLog.map((e, i) => (
            <div key={i} className="event-log-item">
              <span className="time">{e.time}</span>
              <span className="event">EDIT</span>
              <span style={{ color: 'var(--text-primary)' }}>
                [{e.name}] kolom <strong>{e.col}</strong> = {String(e.val)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Code */}
      <div className="card">
        <div className="toolbar">
          <div className="card-title">📄 Source Code</div>
          <button className="btn btn-ghost" onClick={() => setShowCode(v => !v)}>
            {showCode ? '🙈 Sembunyikan' : '👁 Lihat Kode'}
          </button>
        </div>
        {showCode && (
          <pre className="code-block">
{`import { DataMap } from '@grapecity/wijmo'

// trackChanges = CollectionView akan track CRUD
const data = useMemo(() => new CollectionView(getEmployees(), {
  trackChanges: true,
}), [])

// DataMap untuk dropdown per-cell
const deptMap = useMemo(() =>
  new DataMap(departments, 'name', 'name'), [])

// Event: dipanggil setiap cell selesai diedit
const handleCellEditEnded = (grid, e) => {
  const col  = grid.columns[e.col]
  const item = grid.rows[e.row].dataItem
  console.log(\`Edit: \${col.header} = \${item[col.binding]}\`)
}

// Tambah baris baru
const addRow = () => {
  data.addNew({ name: 'Baru', dept: 'Engineering', ... })
  data.commitNew()
}

// Hapus baris
const deleteRow = () => {
  data.remove(data.items[selectedRowIndex])
}

// Grid
<FlexGrid
  itemsSource={data}
  cellEditEnded={handleCellEditEnded}
>
  <FlexGridColumn binding="id"   isReadOnly />
  <FlexGridColumn binding="dept" dataMap={deptMap} />
  <FlexGridColumn binding="active" />  {/* boolean → checkbox */}
</FlexGrid>`}
          </pre>
        )}
      </div>
    </div>
  )
}
