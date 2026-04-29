// =========================================
// 01-BasicGrid.jsx — Dasar FlexGrid
// =========================================
// Konsep:
//   - Import FlexGrid dari @grapecity/wijmo.react.grid
//   - Binding data pakai CollectionView dari @grapecity/wijmo
//   - FlexGrid membaca array, render otomatis

import { useState, useMemo } from 'react'
import { FlexGrid, FlexGridColumn } from '@grapecity/wijmo.react.grid'
import { CollectionView } from '@grapecity/wijmo'
import { getEmployees } from '../../data/sampleData'

// ── Penjelasan CollectionView ────────────────────────────────
// CollectionView = wrapper di atas array biasa.
// Wijmo merekomendasikan ini karena:
//   - Auto-detect perubahan data (reactive)
//   - Built-in sorting, filtering, grouping
//   - Sync otomatis dengan grid

export default function BasicGrid() {
  const [showCode, setShowCode] = useState(false)

  // Buat CollectionView sekali saja pakai useMemo
  // Jangan buat ulang setiap render! (anti-pattern)
  const data = useMemo(() => new CollectionView(getEmployees()), [])

  return (
    <div>
      <div className="section-header">
        <div className="section-tag">📋 FlexGrid — 01</div>
        <h1 className="section-title">Basic Grid</h1>
        <p className="section-desc">
          Cara paling sederhana menampilkan data tabular dengan FlexGrid.
          Mulai dari sini sebelum ke fitur yang lebih kompleks.
        </p>
      </div>

      {/* Demo */}
      <div className="card">
        <div className="card-title">🔴 Live Demo</div>
        <div className="card-desc">FlexGrid dengan data statis dan kolom auto-generated.</div>

        <div className="grid-demo-wrapper">
          {/*
            FlexGrid props paling dasar:
              itemsSource = data yang ditampilkan (array / CollectionView)
              style       = ukuran grid
          */}
          <FlexGrid
            itemsSource={data}
            style={{ height: 320 }}
          >
            {/* Definisi kolom manual lebih baik dari auto-generate */}
            <FlexGridColumn binding="id"       header="ID"         width={60} />
            <FlexGridColumn binding="name"     header="Nama"       width="*" />
            <FlexGridColumn binding="dept"     header="Departemen" width={140} />
            <FlexGridColumn binding="role"     header="Jabatan"    width={160} />
            <FlexGridColumn binding="salary"   header="Gaji"       width={130} format="N0" />
            <FlexGridColumn binding="active"   header="Aktif"      width={80} />
          </FlexGrid>
        </div>
      </div>

      {/* Code Toggle */}
      <div className="card">
        <div className="toolbar">
          <div className="card-title">📄 Source Code</div>
          <button className="btn btn-ghost" onClick={() => setShowCode(v => !v)}>
            {showCode ? '🙈 Sembunyikan' : '👁 Lihat Kode'}
          </button>
        </div>
        {showCode && (
          <pre className="code-block">
            <span className="code-keyword">import</span> {'{ FlexGrid, FlexGridColumn }'} <span className="code-keyword">from</span> <span className="code-string">'@grapecity/wijmo.react.grid'</span>{'\n'}
            <span className="code-keyword">import</span> {'{ CollectionView }'} <span className="code-keyword">from</span> <span className="code-string">'@grapecity/wijmo'</span>{'\n\n'}

            <span className="code-comment">{'// Bungkus data dengan CollectionView — selalu pakai useMemo!'}</span>{'\n'}
            <span className="code-keyword">const</span> <span className="code-var">data</span> = <span className="code-func">useMemo</span>({'\n'}
            {'  () => '}<span className="code-keyword">new</span> <span className="code-func">CollectionView</span>(<span className="code-func">getEmployees</span>()){'\n'}
            {', [])\n\n'}

            <span className="code-comment">{'// Render di JSX'}</span>{'\n'}
            {'<'}<span className="code-func">FlexGrid</span>{'\n'}
            {'  '}<span className="code-var">itemsSource</span>={'{'}<span className="code-var">data</span>{'}'}{'\n'}
            {'  '}<span className="code-var">style</span>={'{{ height: 320 }}'}{'\n'}
            {'>\n'}
            {'  <'}<span className="code-func">FlexGridColumn</span> <span className="code-var">binding</span>=<span className="code-string">"name"</span> <span className="code-var">header</span>=<span className="code-string">"Nama"</span> <span className="code-var">width</span>=<span className="code-string">"*"</span> {'/>'}{'\n'}
            {'  <'}<span className="code-func">FlexGridColumn</span> <span className="code-var">binding</span>=<span className="code-string">"salary"</span> <span className="code-var">header</span>=<span className="code-string">"Gaji"</span> <span className="code-var">format</span>=<span className="code-string">"N0"</span> {'/>'}{'\n'}
            {'</'}<span className="code-func">FlexGrid</span>{'>'}
          </pre>
        )}
      </div>

      {/* Penjelasan */}
      <div className="card">
        <div className="card-title">💡 Poin Penting</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
          <div className="info-box">
            ℹ️ <div>
              <strong>CollectionView vs Array biasa:</strong> Bisa pakai array langsung, tapi CollectionView
              lebih powerful — support sorting, filtering, grouping bawaan. Selalu pakai ini untuk production.
            </div>
          </div>
          <div className="info-box">
            ℹ️ <div>
              <strong>useMemo:</strong> Jangan buat <code>new CollectionView()</code> langsung di JSX atau
              tanpa memo. Setiap render akan create ulang dan grid akan re-render percuma.
            </div>
          </div>
          <div className="info-box">
            ℹ️ <div>
              <strong>format="N0":</strong> Format angka pakai Wijmo format string.
              N0 = number tanpa desimal, C2 = currency 2 desimal, P0 = persen.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
