// =========================================
// 07-ComboBox.jsx — Wijmo ComboBox
// =========================================
// Konsep:
//   - ComboBox: input dengan autocomplete + dropdown
//   - Binding dengan useState via value + valueChanged
//   - itemsSource: array string atau object
//   - displayMemberPath + selectedValuePath: untuk object

import { useState, useMemo } from 'react'
import { ComboBox } from '@grapecity/wijmo.react.input'
import { departments, roles } from '../../data/sampleData'

export default function ComboBoxDemo() {
  const [showCode, setShowCode] = useState(false)

  // State untuk setiap demo
  const [dept, setDept]         = useState('')
  const [role, setRole]         = useState('')
  const [country, setCountry]   = useState('')
  const [deptObj, setDeptObj]   = useState(null)

  // Data untuk ComboBox
  const countryList = ['Indonesia', 'Malaysia', 'Singapura', 'Thailand', 'Vietnam', 'Filipina', 'Brunei']

  return (
    <div>
      <div className="section-header">
        <div className="section-tag">📦 Input — 07</div>
        <h1 className="section-title">ComboBox</h1>
        <p className="section-desc">
          ComboBox Wijmo menggabungkan input text dengan dropdown pilihan.
          Support autocomplete, object data, dan validasi.
        </p>
      </div>

      {/* Demo 1: Array String */}
      <div className="card">
        <div className="card-title">1️⃣ Array String — Paling Sederhana</div>
        <div className="card-desc">itemsSource berisi array string langsung.</div>

        <div style={{ maxWidth: 320 }}>
          <ComboBox
            itemsSource={countryList}
            placeholder="Pilih negara..."
            isEditable={false}             // User hanya bisa pilih dari list
            value={country}
            valueChanged={cb => setCountry(cb.selectedValue)}
            style={{ width: '100%' }}
          />
        </div>

        {country && (
          <div style={{ marginTop: 10, fontSize: 12, color: 'var(--success)' }}>
            ✓ Dipilih: <strong>{country}</strong>
          </div>
        )}
      </div>

      {/* Demo 2: Array dengan isEditable */}
      <div className="card">
        <div className="card-title">2️⃣ Dengan Autocomplete (isEditable)</div>
        <div className="card-desc">isEditable={true} = user bisa ketik, autocomplete akan filter pilihan.</div>

        <div style={{ maxWidth: 320 }}>
          <ComboBox
            itemsSource={roles}
            placeholder="Ketik jabatan..."
            isEditable={true}            // Bisa ketik + autocomplete
            value={role}
            valueChanged={cb => setRole(cb.text)}
            style={{ width: '100%' }}
          />
        </div>

        {role && (
          <div style={{ marginTop: 10, fontSize: 12, color: 'var(--success)' }}>
            ✓ Value: <strong>{role}</strong>
          </div>
        )}
      </div>

      {/* Demo 3: Object Array */}
      <div className="card">
        <div className="card-title">3️⃣ Object Array — displayMemberPath & selectedValuePath</div>
        <div className="card-desc">
          Ketika data berupa object, gunakan <code>displayMemberPath</code> (yang tampil)
          dan <code>selectedValuePath</code> (nilai yang disimpan).
        </div>

        <div style={{ maxWidth: 320 }}>
          <ComboBox
            itemsSource={departments}
            placeholder="Pilih departemen..."
            displayMemberPath="name"        // Property yang ditampilkan di input
            selectedValuePath="id"          // Property yang jadi 'value' terpilih
            isEditable={false}
            selectedIndexChanged={cb => setDeptObj(cb.selectedItem)}
            style={{ width: '100%' }}
          />
        </div>

        {deptObj && (
          <div style={{ marginTop: 10, fontSize: 12, color: 'var(--success)' }}>
            ✓ Object dipilih: ID=<strong>{deptObj.id}</strong>, Name=<strong>{deptObj.name}</strong>
          </div>
        )}
      </div>

      {/* Demo 4: Full form */}
      <div className="card">
        <div className="card-title">4️⃣ Contoh Form Karyawan</div>
        <div className="card-desc">ComboBox dipakai dalam konteks form nyata.</div>
        <EmployeeForm />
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
{`import { ComboBox } from '@grapecity/wijmo.react.input'

// ── Array String ──
<ComboBox
  itemsSource={['Indonesia', 'Malaysia', 'Singapura']}
  placeholder="Pilih negara..."
  isEditable={false}
  value={country}
  valueChanged={cb => setCountry(cb.selectedValue)}
/>

// ── Object Array ──
// departments = [{ id: 1, name: 'Engineering' }, ...]
<ComboBox
  itemsSource={departments}
  displayMemberPath="name"     // Yang tampil di UI
  selectedValuePath="id"       // Value yang tersimpan
  selectedIndexChanged={cb => {
    const item = cb.selectedItem     // Object lengkap
    const value = cb.selectedValue   // Nilai dari selectedValuePath
    console.log(item, value)
  }}
/>

// ── Dengan Autocomplete ──
<ComboBox
  itemsSource={roles}
  isEditable={true}           // Bisa ketik → autocomplete
  valueChanged={cb => setRole(cb.text)}
/>`}
          </pre>
        )}
      </div>
    </div>
  )
}

// ── Sub-komponen: Form Karyawan ─────────────────────────────
function EmployeeForm() {
  const [form, setForm] = useState({ name: '', dept: '', role: '', salary: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (form.name && form.dept && form.role) setSubmitted(true)
  }

  if (submitted) return (
    <div className="info-box" style={{ flexDirection:'column', gap:8 }}>
      <div>✅ Form berhasil disubmit!</div>
      <pre style={{ fontSize:11, color:'var(--text-primary)' }}>
        {JSON.stringify(form, null, 2)}
      </pre>
      <button className="btn btn-ghost" onClick={() => { setSubmitted(false); setForm({ name:'', dept:'', role:'', salary:'' }) }}>
        Reset
      </button>
    </div>
  )

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:12, maxWidth:380 }}>
      {/* Name input */}
      <div>
        <label style={{ fontSize:12, color:'var(--text-muted)', display:'block', marginBottom:4 }}>Nama</label>
        <input
          type="text"
          value={form.name}
          onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
          placeholder="Masukkan nama..."
          style={{
            width:'100%', background:'var(--bg-surface)', border:'1px solid var(--border)',
            borderRadius:'var(--radius-sm)', padding:'8px 12px',
            color:'var(--text-primary)', fontFamily:'var(--font-ui)', fontSize:13
          }}
        />
      </div>

      {/* Dept ComboBox */}
      <div>
        <label style={{ fontSize:12, color:'var(--text-muted)', display:'block', marginBottom:4 }}>Departemen</label>
        <ComboBox
          itemsSource={departments.map(d => d.name)}
          placeholder="Pilih departemen..."
          isEditable={false}
          valueChanged={cb => setForm(p => ({ ...p, dept: cb.selectedValue }))}
          style={{ width:'100%' }}
        />
      </div>

      {/* Role ComboBox */}
      <div>
        <label style={{ fontSize:12, color:'var(--text-muted)', display:'block', marginBottom:4 }}>Jabatan</label>
        <ComboBox
          itemsSource={roles}
          placeholder="Ketik atau pilih jabatan..."
          isEditable={true}
          valueChanged={cb => setForm(p => ({ ...p, role: cb.text }))}
          style={{ width:'100%' }}
        />
      </div>

      <button
        className="btn btn-primary"
        onClick={handleSubmit}
        style={{ alignSelf:'flex-start' }}
      >
        Submit Form
      </button>
    </div>
  )
}
