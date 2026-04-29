// =========================================
// 05-CustomCell.jsx — Custom Cell Rendering
// =========================================
// Konsep:
//   - formatItem event: akses DOM cell langsung
//   - cellTemplate (React way): render JSX per cell
//   - Render badge, progress bar, warna kondisional

import { useState, useMemo, useCallback } from 'react'
import { FlexGrid, FlexGridColumn, FlexGridCellTemplate } from '@grapecity/wijmo.react.grid'
import { CollectionView, CellType } from '@grapecity/wijmo'
import { getEmployees } from '../../data/sampleData'

// ── Komponen helper untuk cell ──────────────────────────────
// Dibuat sebagai komponen terpisah agar clean & reusable

function ScoreBadge({ score }) {
  const color =
    score >= 90 ? '#22d3ee' :
    score >= 80 ? '#3b82f6' :
    score >= 70 ? '#f59e0b' : '#f87171'

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      {/* Progress bar */}
      <div style={{
        flex: 1, height: 6, background: 'rgba(255,255,255,0.08)',
        borderRadius: 99, overflow: 'hidden'
      }}>
        <div style={{
          width: `${score}%`, height: '100%',
          background: color, borderRadius: 99,
          transition: 'width 0.3s ease'
        }} />
      </div>
      <span style={{ color, fontWeight: 700, fontSize: 12, minWidth: 28 }}>
        {score}
      </span>
    </div>
  )
}

function StatusBadge({ active }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '2px 8px', borderRadius: 99, fontSize: 11, fontWeight: 600,
      background: active ? 'rgba(34,211,238,0.12)' : 'rgba(248,113,113,0.12)',
      color: active ? '#22d3ee' : '#f87171',
    }}>
      <span style={{
        width: 6, height: 6, borderRadius: '50%',
        background: active ? '#22d3ee' : '#f87171'
      }} />
      {active ? 'Aktif' : 'Nonaktif'}
    </span>
  )
}

function SalaryCell({ salary }) {
  return (
    <div style={{ textAlign: 'right', fontFamily: 'var(--font-code)', fontSize: 12 }}>
      <span style={{ color: 'var(--text-muted)', fontSize: 10 }}>IDR </span>
      <span style={{ color: 'var(--success)', fontWeight: 600 }}>
        {(salary / 1_000_000).toFixed(1)}jt
      </span>
    </div>
  )
}

export default function CustomCell() {
  const [showCode, setShowCode] = useState(false)
  const data = useMemo(() => new CollectionView(getEmployees()), [])

  return (
    <div>
      <div className="section-header">
        <div className="section-tag">🎨 FlexGrid — 05</div>
        <h1 className="section-title">Custom Cell Rendering</h1>
        <p className="section-desc">
          Render JSX custom di setiap cell menggunakan <code>FlexGridCellTemplate</code>.
          Bisa render badge, progress bar, icon — apapun yang bisa dibuat di React.
        </p>
      </div>

      <div className="card">
        <div className="card-title">🔴 Live Demo</div>
        <div className="card-desc">
          Kolom Score menggunakan progress bar, Status menggunakan badge warna, Gaji menggunakan custom format.
        </div>
        <div className="grid-demo-wrapper">
          <FlexGrid
            itemsSource={data}
            style={{ height: 380 }}
            isReadOnly={true}
            selectionMode="Row"
            headersVisibility="Column"
          >
            <FlexGridColumn binding="id"    header="#"          width={50} />
            <FlexGridColumn binding="name"  header="Nama"       width="*" />
            <FlexGridColumn binding="dept"  header="Dept"       width={130} />

            {/* ── Custom Cell: Salary ── */}
            <FlexGridColumn binding="salary" header="Gaji" width={130}>
              <FlexGridCellTemplate
                cellType="Cell"
                template={ctx => <SalaryCell salary={ctx.item.salary} />}
              />
            </FlexGridColumn>

            {/* ── Custom Cell: Score dengan Progress Bar ── */}
            <FlexGridColumn binding="score" header="Performance" width={200}>
              <FlexGridCellTemplate
                cellType="Cell"
                template={ctx => <ScoreBadge score={ctx.item.score} />}
              />
            </FlexGridColumn>

            {/* ── Custom Cell: Status Badge ── */}
            <FlexGridColumn binding="active" header="Status" width={110}>
              <FlexGridCellTemplate
                cellType="Cell"
                template={ctx => <StatusBadge active={ctx.item.active} />}
              />
            </FlexGridColumn>
          </FlexGrid>
        </div>
      </div>

      <div className="card">
        <div className="toolbar">
          <div className="card-title">📄 Source Code</div>
          <button className="btn btn-ghost" onClick={() => setShowCode(v => !v)}>
            {showCode ? '🙈 Sembunyikan' : '👁 Lihat Kode'}
          </button>
        </div>
        {showCode && (
          <pre className="code-block">
{`import { FlexGridCellTemplate } from '@grapecity/wijmo.react.grid'

// Komponen custom untuk cell
function ScoreBadge({ score }) {
  const color = score >= 90 ? '#22d3ee' : score >= 80 ? '#3b82f6' : '#f87171'
  return (
    <div style={{ display:'flex', gap: 8 }}>
      <div style={{ flex:1, height:6, background:'#eee', borderRadius:99 }}>
        <div style={{ width:\`\${score}%\`, background: color, height:'100%' }} />
      </div>
      <span style={{ color }}>{score}</span>
    </div>
  )
}

// Di dalam FlexGrid:
<FlexGridColumn binding="score" header="Performance" width={200}>
  <FlexGridCellTemplate
    cellType="Cell"   // Cell = data rows, bukan header
    template={ctx => (
      // ctx.item  = data object baris ini
      // ctx.value = nilai binding kolom ini
      // ctx.row   = FlexGrid row object
      <ScoreBadge score={ctx.item.score} />
    )}
  />
</FlexGridColumn>

// cellType options:
// "Cell"          → cell data biasa
// "CellEdit"      → saat cell sedang diedit
// "ColumnHeader"  → header kolom
// "RowHeader"     → header baris (numbering)
// "TopLeft"       → pojok kiri atas`}
          </pre>
        )}
      </div>

      <div className="card">
        <div className="card-title">💡 Tips Custom Cell</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div className="info-box">
            ℹ️ <div>
              <strong>ctx.item</strong> = data object row saat ini. Ini yang paling sering dipakai
              karena berisi semua field.
            </div>
          </div>
          <div className="info-box">
            ℹ️ <div>
              <strong>Performance:</strong> Custom cell template dirender ulang setiap virtual scroll.
              Pastikan komponen cell ringan — hindari useState, useEffect, atau logic berat di dalamnya.
            </div>
          </div>
          <div className="warning-box">
            ⚠️ <div>
              Jangan pakai <code>onClick</code> di dalam cell untuk aksi edit. Lebih baik gunakan
              event grid seperti <code>selectionChanged</code> atau tombol terpisah.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
