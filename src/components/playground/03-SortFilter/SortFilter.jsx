// =========================================
// 03-SortFilter.jsx — Sorting & Filtering
// =========================================
// Konsep:
//   - Sorting bawaan CollectionView (click header)
//   - allowSorting: toggle per kolom
//   - FlexGridFilter: plugin filter per kolom
//   - Filter programatik via CollectionView.filter

import { useState, useMemo, useRef } from 'react'
import { FlexGrid, FlexGridColumn } from '@grapecity/wijmo.react.grid'
import { FlexGridFilter } from '@grapecity/wijmo.react.grid.filter'
import { CollectionView } from '@grapecity/wijmo'
import { getEmployees, departments } from '../../data/sampleData'

export default function SortFilter() {
  const [showCode, setShowCode]       = useState(false)
  const [filterDept, setFilterDept]   = useState('Semua')
  const [filterActive, setFilterActive] = useState('Semua')
  const [searchText, setSearchText]   = useState('')

  // CollectionView dengan filter function
  const data = useMemo(() => {
    const cv = new CollectionView(getEmployees())
    // filter dipasang di sini, akan kita update via filterRef
    return cv
  }, [])

  // Update filter setiap kali state berubah
  // CollectionView.filter = function yang return true/false per item
  useMemo(() => {
    data.filter = item => {
      const matchDept   = filterDept === 'Semua'  || item.dept === filterDept
      const matchActive = filterActive === 'Semua' || (filterActive === 'Aktif' ? item.active : !item.active)
      const matchSearch = !searchText || item.name.toLowerCase().includes(searchText.toLowerCase())
      return matchDept && matchActive && matchSearch
    }
  }, [data, filterDept, filterActive, searchText])

  const allDepts = ['Semua', ...departments.map(d => d.name)]

  return (
    <div>
      <div className="section-header">
        <div className="section-tag">🔍 FlexGrid — 03</div>
        <h1 className="section-title">Sorting & Filtering</h1>
        <p className="section-desc">
          FlexGrid punya sorting bawaan (klik header). Untuk filter, ada dua cara:
          pakai FlexGridFilter plugin, atau filter programatik via CollectionView.
        </p>
      </div>

      {/* Filter Controls */}
      <div className="card">
        <div className="card-title">🎛️ Filter Programatik</div>
        <div className="card-desc">Filter ini berjalan via CollectionView.filter function — tanpa plugin tambahan.</div>
        <div className="toolbar">
          {/* Search by name */}
          <input
            type="text"
            placeholder="🔍 Cari nama..."
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
            style={{
              background: 'var(--bg-surface)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius-sm)', padding: '8px 12px',
              color: 'var(--text-primary)', fontFamily: 'var(--font-ui)',
              fontSize: 13, flex: 1, minWidth: 160
            }}
          />

          {/* Filter department */}
          <select
            value={filterDept}
            onChange={e => setFilterDept(e.target.value)}
            style={{
              background: 'var(--bg-surface)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius-sm)', padding: '8px 12px',
              color: 'var(--text-primary)', fontFamily: 'var(--font-ui)', fontSize: 13
            }}
          >
            {allDepts.map(d => <option key={d} value={d}>{d}</option>)}
          </select>

          {/* Filter status */}
          {['Semua', 'Aktif', 'Nonaktif'].map(opt => (
            <button
              key={opt}
              className={`btn ${filterActive === opt ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setFilterActive(opt)}
            >
              {opt}
            </button>
          ))}

          {/* Reset */}
          <button className="btn btn-danger" onClick={() => {
            setSearchText(''); setFilterDept('Semua'); setFilterActive('Semua')
          }}>
            ✕ Reset
          </button>
        </div>
      </div>

      {/* Grid dengan FlexGridFilter */}
      <div className="card">
        <div className="card-title">🔴 Live Demo — Click header kolom untuk sort</div>
        <div className="card-desc">
          <span className="tag tag-blue">FlexGridFilter</span> menambahkan ikon filter di tiap header kolom.
          Klik ikon tersebut untuk filter per kolom (value / condition filter).
        </div>
        <div className="grid-demo-wrapper">
          <FlexGrid
            itemsSource={data}
            style={{ height: 360 }}
            isReadOnly={true}
            selectionMode="Row"
          >
            {/*
              FlexGridFilter harus di dalam FlexGrid sebagai child.
              Dia akan auto-attach ke grid parent.
            */}
            <FlexGridFilter />

            <FlexGridColumn binding="id"       header="#"            width={50} allowSorting={false} />
            <FlexGridColumn binding="name"     header="Nama"         width="*"   />
            <FlexGridColumn binding="dept"     header="Departemen"   width={140} />
            <FlexGridColumn binding="role"     header="Jabatan"      width={160} />
            <FlexGridColumn binding="salary"   header="Gaji"         width={130} format="N0" />
            <FlexGridColumn binding="score"    header="Score"        width={90}  format="N0" />
            {/*
              allowSorting={false}: disable sort di kolom ini
            */}
            <FlexGridColumn binding="active"   header="Aktif"        width={80}  allowSorting={false} />
          </FlexGrid>
        </div>
        <div style={{ marginTop: 12, fontSize: 12, color: 'var(--text-muted)' }}>
          Menampilkan {data.items?.length ?? 0} dari {getEmployees().length} data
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
{`// ── Filter Programatik via CollectionView ──
const data = useMemo(() => new CollectionView(getEmployees()), [])

useMemo(() => {
  // filter = function yang dipanggil Wijmo untuk setiap item
  // return true  → tampilkan
  // return false → sembunyikan
  data.filter = item => {
    const matchDept   = filterDept === 'Semua' || item.dept === filterDept
    const matchSearch = !search || item.name.toLowerCase().includes(search)
    return matchDept && matchSearch
  }
}, [data, filterDept, search])


// ── FlexGridFilter Plugin ──
import { FlexGridFilter } from '@grapecity/wijmo.react.grid.filter'

<FlexGrid itemsSource={data}>
  <FlexGridFilter />   {/* Tambahkan sebagai child pertama */}
  
  <FlexGridColumn binding="name"   header="Nama" width="*" />
  
  {/* Disable sort di kolom tertentu */}
  <FlexGridColumn binding="active" header="Aktif" allowSorting={false} />
</FlexGrid>`}
          </pre>
        )}
      </div>

      {/* Sorting note */}
      <div className="card">
        <div className="card-title">💡 Sorting — Cara Kerja</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div className="info-box">
            ℹ️ <div>Sorting sudah aktif secara default. Cukup <strong>klik header kolom</strong>. Klik lagi untuk reverse. Klik sekali lagi untuk clear sort.</div>
          </div>
          <div className="info-box">
            ℹ️ <div>Sorting dilakukan oleh CollectionView di memory (client-side). Untuk server-side sorting, override <code>CollectionView.sortDescriptions</code> dan fetch data ulang.</div>
          </div>
        </div>
      </div>
    </div>
  )
}
