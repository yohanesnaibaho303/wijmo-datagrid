// =========================================
// 06-EventHandling.jsx — Event di FlexGrid
// =========================================
// Konsep:
//   - selectionChanged: user pilih baris/cell
//   - cellEditEnded: selesai edit cell
//   - loadingRows: sebelum grid render data
//   - Akses grid instance via initialized

import { useState, useMemo, useCallback, useRef } from 'react'
import { FlexGrid, FlexGridColumn } from '@grapecity/wijmo.react.grid'
import { CollectionView } from '@grapecity/wijmo'
import { getEmployees } from '../../data/sampleData'

// ── Event log item ───────────────────────────────────────────
function LogItem({ time, type, message }) {
  const colors = {
    CLICK:  '#3b82f6',
    EDIT:   '#f59e0b',
    SELECT: '#22d3ee',
    INIT:   '#a78bfa',
  }
  return (
    <div className="event-log-item">
      <span className="time">{time}</span>
      <span className="event" style={{ color: colors[type] ?? '#fff' }}>{type}</span>
      <span dangerouslySetInnerHTML={{ __html: message }} />
    </div>
  )
}

export default function EventHandling() {
  const [showCode, setShowCode]       = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [logs, setLogs]               = useState([])

  const data = useMemo(() => new CollectionView(getEmployees()), [])

  // ── Helper: push log ───────────────────────────────
  const pushLog = useCallback((type, message) => {
    const time = new Date().toLocaleTimeString('id-ID', { hour12: false })
    setLogs(prev => [{ time, type, message }, ...prev].slice(0, 20))
  }, [])

  // ── Event Handlers ─────────────────────────────────

  // Dipanggil satu kali saat grid pertama kali siap
  const handleInitialized = useCallback(grid => {
    pushLog('INIT', `Grid berhasil diinisialisasi. <strong>${grid.rows.length}</strong> baris dimuat.`)
  }, [pushLog])

  // Dipanggil setiap kali seleksi berubah (klik cell/baris)
  const handleSelectionChanged = useCallback((grid, e) => {
    const row = grid.rows[e.range.row]
    if (!row) return
    const item = row.dataItem
    setSelectedItem(item)
    pushLog('SELECT', `Baris dipilih: <strong>${item?.name}</strong> — ${item?.dept}`)
  }, [pushLog])

  // Dipanggil setiap kali user selesai edit satu cell
  const handleCellEditEnded = useCallback((grid, e) => {
    const col  = grid.columns[e.col]
    const item = grid.rows[e.row].dataItem
    pushLog('EDIT', `Edit [<strong>${item.name}</strong>]: ${col.header} = <em>${item[col.binding]}</em>`)
  }, [pushLog])

  // Dipanggil saat user klik header kolom (sort)
  const handleSortedColumn = useCallback((grid, e) => {
    const col = grid.columns[e.col]
    pushLog('CLICK', `Sort oleh kolom: <strong>${col.header}</strong>`)
  }, [pushLog])

  return (
    <div>
      <div className="section-header">
        <div className="section-tag">⚡ FlexGrid — 06</div>
        <h1 className="section-title">Event Handling</h1>
        <p className="section-desc">
          FlexGrid punya banyak event. Pelajari yang paling sering dipakai:
          selection, edit, sort, dan initialized.
        </p>
      </div>

      {/* Selected Row Preview */}
      {selectedItem && (
        <div className="card" style={{ borderColor: 'var(--border-active)', marginBottom: 16 }}>
          <div className="card-title">👤 Baris Dipilih</div>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 8 }}>
            {Object.entries(selectedItem).map(([k, v]) => (
              <div key={k}>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 2 }}>{k}</div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{String(v)}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Grid */}
      <div className="card">
        <div className="card-title">🔴 Live Demo — Klik, edit, dan sort untuk melihat event</div>
        <div className="grid-demo-wrapper">
          <FlexGrid
            itemsSource={data}
            style={{ height: 300 }}
            selectionMode="Row"

            // ── Event props ──
            initialized={handleInitialized}
            selectionChanged={handleSelectionChanged}
            cellEditEnded={handleCellEditEnded}
            sortedColumn={handleSortedColumn}
          >
            <FlexGridColumn binding="id"       header="#"          width={50} isReadOnly />
            <FlexGridColumn binding="name"     header="Nama"       width="*" />
            <FlexGridColumn binding="dept"     header="Departemen" width={140} />
            <FlexGridColumn binding="salary"   header="Gaji"       width={130} format="N0" />
            <FlexGridColumn binding="score"    header="Score"      width={90} />
            <FlexGridColumn binding="active"   header="Aktif"      width={80} />
          </FlexGrid>
        </div>
      </div>

      {/* Event Log */}
      <div className="card">
        <div className="toolbar">
          <div className="card-title">📋 Event Log</div>
          <button className="btn btn-ghost" onClick={() => setLogs([])}>
            🗑 Clear
          </button>
        </div>
        <div className="event-log">
          {logs.length === 0 ? (
            <div style={{ color: 'var(--text-muted)', padding: 8 }}>
              Belum ada event. Coba klik baris, edit cell, atau sort kolom.
            </div>
          ) : logs.map((log, i) => <LogItem key={i} {...log} />)}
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
{`<FlexGrid
  itemsSource={data}

  // Dipanggil sekali saat grid siap
  initialized={grid => {
    console.log('Grid ready, rows:', grid.rows.length)
  }}

  // Dipanggil saat seleksi berubah
  selectionChanged={(grid, e) => {
    const item = grid.rows[e.range.row]?.dataItem
    setSelectedItem(item)
  }}

  // Dipanggil setiap cell selesai diedit
  cellEditEnded={(grid, e) => {
    const col  = grid.columns[e.col]
    const item = grid.rows[e.row].dataItem
    // Nilai terbaru sudah ada di item[col.binding]
    console.log('Edited:', col.header, '=', item[col.binding])
  }}

  // Dipanggil setelah sort
  sortedColumn={(grid, e) => {
    const col = grid.columns[e.col]
    console.log('Sorted by:', col.header)
  }}
>
  ...
</FlexGrid>

// ── Event Lainnya yang Sering Dipakai ──
// beginningEdit     → sebelum edit dimulai (bisa di-cancel)
// cellClick         → klik cell
// doubleClick       → double klik
// loadedRows        → setelah semua rows diload
// scrollPositionChanged → saat scroll`}
          </pre>
        )}
      </div>

      {/* Referensi event */}
      <div className="card">
        <div className="card-title">📚 Referensi Event FlexGrid</div>
        <div style={{ display: 'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:8, marginTop:8 }}>
          {[
            ['initialized',         'Grid pertama kali siap'],
            ['loadedRows',          'Setelah rows selesai dimuat'],
            ['selectionChanged',    'Seleksi baris/cell berubah'],
            ['cellEditEnded',       'Cell selesai diedit'],
            ['beginningEdit',       'Sebelum edit (bisa cancel)'],
            ['cellClick',           'Klik pada cell'],
            ['sortedColumn',        'Setelah kolom di-sort'],
            ['scrollPositionChanged','Saat user scroll'],
          ].map(([ev, desc]) => (
            <div key={ev} style={{ background:'var(--bg-surface)', border:'1px solid var(--border)', borderRadius:'var(--radius-sm)', padding:'10px 12px' }}>
              <div style={{ fontFamily:'var(--font-code)', color:'var(--accent-hover)', fontSize:11, marginBottom:4 }}>{ev}</div>
              <div style={{ fontSize:11, color:'var(--text-muted)' }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
