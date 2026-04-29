// =========================================
// SetupPage.jsx — Panduan Instalasi
// =========================================

export default function SetupPage() {
  return (
    <div>
      <div className="section-header">
        <div className="section-tag">⚡ Getting Started</div>
        <h1 className="section-title">Setup Project</h1>
        <p className="section-desc">
          Cara paling cepat memulai project React + Vite + Bun + Wijmo dari nol.
        </p>
      </div>

      {/* Step 1 */}
      <div className="card">
        <div className="card-title">📦 Step 1 — Buat Project Vite</div>
        <div className="card-desc">Gunakan Bun sebagai package manager. Lebih cepat dari npm/yarn.</div>
        <pre className="code-block">
{`# Buat project React + Vite
bun create vite wijmo-playground --template react

# Masuk ke folder
cd wijmo-playground`}
        </pre>
      </div>

      {/* Step 2 */}
      <div className="card">
        <div className="card-title">📥 Step 2 — Install Wijmo</div>
        <div className="card-desc">
          Wijmo punya banyak package terpisah. Install hanya yang dibutuhkan.
        </div>
        <pre className="code-block">
{`# Core Wijmo (wajib)
bun add @grapecity/wijmo

# FlexGrid untuk React
bun add @grapecity/wijmo.react.grid

# Filter plugin untuk FlexGrid (opsional)
bun add @grapecity/wijmo.react.grid.filter

# Input components (ComboBox, InputDate, dll)
bun add @grapecity/wijmo.react.input`}
        </pre>
        <div className="info-box">
          ℹ️ <div>
            Wijmo bisa dipakai tanpa license untuk evaluasi/trial.
            Akan ada watermark kecil di pojok grid. Untuk production, perlu license dari GrapeCity.
          </div>
        </div>
      </div>

      {/* Step 3 */}
      <div className="card">
        <div className="card-title">🎨 Step 3 — Import CSS Wijmo</div>
        <div className="card-desc">
          <strong style={{color:'var(--danger)'}}>Wajib!</strong> Tanpa ini, komponen Wijmo tidak akan tampil dengan benar.
        </div>
        <pre className="code-block">
          <span className="code-comment">{'// src/main.jsx — Import CSS di sini, SEBELUM render'}</span>
          {`

`}<span className="code-keyword">import</span> <span className="code-string">'@grapecity/wijmo/styles/wijmo.css'</span>
        </pre>
        <div className="warning-box">
          ⚠️ <div>
            CSS Wijmo harus di-import di <code>main.jsx</code>, bukan di dalam komponen.
            Import di dalam komponen bisa menyebabkan styling kacau.
          </div>
        </div>
      </div>

      {/* Step 4 */}
      <div className="card">
        <div className="card-title">🚀 Step 4 — Jalankan Dev Server</div>
        <pre className="code-block">
{`bun dev

# Output:
# ➜  Local:   http://localhost:5173/
# ➜  Network: http://192.168.x.x:5173/`}
        </pre>
      </div>

      {/* Paket Wijmo Quick Ref */}
      <div className="card">
        <div className="card-title">📚 Referensi Package Wijmo</div>
        <div className="card-desc">Ringkasan package yang sering dipakai.</div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              <th style={{ textAlign:'left', padding:'8px', color:'var(--text-muted)' }}>Package</th>
              <th style={{ textAlign:'left', padding:'8px', color:'var(--text-muted)' }}>Komponen</th>
              <th style={{ textAlign:'left', padding:'8px', color:'var(--text-muted)' }}>Kegunaan</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['@grapecity/wijmo', 'Core', 'Wajib, base library'],
              ['@grapecity/wijmo.react.grid', 'FlexGrid', 'Data grid / tabel'],
              ['@grapecity/wijmo.react.grid.filter', 'FlexGridFilter', 'Filter kolom di grid'],
              ['@grapecity/wijmo.react.input', 'ComboBox, InputDate, InputNumber...', 'Semua komponen input'],
            ].map(([pkg, comp, use]) => (
              <tr key={pkg} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding:'8px', fontFamily:'var(--font-code)', color:'var(--accent-hover)', fontSize:11 }}>{pkg}</td>
                <td style={{ padding:'8px', color:'var(--text-secondary)' }}>{comp}</td>
                <td style={{ padding:'8px', color:'var(--text-muted)' }}>{use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
