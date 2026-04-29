// =========================================
// 08-InputComponents.jsx — Input Lainnya
// =========================================
// Komponen yang dibahas:
//   - InputNumber  : input angka dengan format
//   - InputDate    : date picker
//   - AutoComplete : search + autocomplete
//   - MultiSelect  : pilih banyak item

import { useState } from 'react'
import {
  InputNumber,
  InputDate,
  AutoComplete,
  MultiSelect,
} from '@grapecity/wijmo.react.input'
import { employees, departments } from '../../data/sampleData'

// Label wrapper kecil agar DRY
function Field({ label, children, note }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <label style={{ fontSize:12, color:'var(--text-muted)', display:'block', marginBottom:4 }}>
        {label}
      </label>
      {children}
      {note && <div style={{ fontSize:11, color:'var(--text-muted)', marginTop:4 }}>{note}</div>}
    </div>
  )
}

export default function InputComponents() {
  const [showCode, setShowCode] = useState(false)

  // State per komponen
  const [salary,    setSalary]    = useState(10000000)
  const [startDate, setStartDate] = useState(new Date())
  const [endDate,   setEndDate]   = useState(null)
  const [acResult,  setAcResult]  = useState(null)
  const [selected,  setSelected]  = useState([])

  return (
    <div>
      <div className="section-header">
        <div className="section-tag">🎛️ Input — 08</div>
        <h1 className="section-title">Input Components Lainnya</h1>
        <p className="section-desc">
          Selain ComboBox, Wijmo punya banyak input yang siap pakai.
          Berikut yang paling sering dibutuhkan.
        </p>
      </div>

      {/* InputNumber */}
      <div className="card">
        <div className="card-title">🔢 InputNumber</div>
        <div className="card-desc">Input angka dengan format, min/max, step, dan tombol spinner.</div>

        <Field label="Gaji (IDR)" note={`Nilai saat ini: ${salary?.toLocaleString('id-ID')}`}>
          <InputNumber
            value={salary}
            valueChanged={ctrl => setSalary(ctrl.value)}
            format="N0"              // Format angka
            min={3000000}            // Nilai minimum
            max={100000000}          // Nilai maksimum
            step={500000}            // Increment per klik spinner
            placeholder="Masukkan gaji..."
            style={{ width: 240 }}
          />
        </Field>

        <Field label="Persentase (0-100)" note="Dengan format persen">
          <InputNumber
            value={75}
            format="N1"
            min={0}
            max={100}
            step={5}
            style={{ width: 160 }}
          />
        </Field>
      </div>

      {/* InputDate */}
      <div className="card">
        <div className="card-title">📅 InputDate</div>
        <div className="card-desc">Date picker dengan validasi range tanggal.</div>

        <div style={{ display:'flex', gap:24, flexWrap:'wrap' }}>
          <Field label="Tanggal Mulai" note={startDate ? startDate.toLocaleDateString('id-ID') : 'Belum dipilih'}>
            <InputDate
              value={startDate}
              valueChanged={ctrl => setStartDate(ctrl.value)}
              max={endDate ?? undefined}    // max = batas tanggal end
              style={{ width: 200 }}
            />
          </Field>

          <Field label="Tanggal Selesai" note={endDate ? endDate.toLocaleDateString('id-ID') : 'Belum dipilih'}>
            <InputDate
              value={endDate}
              valueChanged={ctrl => setEndDate(ctrl.value)}
              min={startDate ?? undefined}  // min = tidak boleh sebelum startDate
              placeholder="Pilih tanggal selesai"
              style={{ width: 200 }}
            />
          </Field>
        </div>

        {startDate && endDate && (
          <div className="info-box" style={{ marginTop:0 }}>
            ℹ️ Durasi: <strong>{Math.ceil((endDate - startDate) / (1000*60*60*24))} hari</strong>
          </div>
        )}
      </div>

      {/* AutoComplete */}
      <div className="card">
        <div className="card-title">🔎 AutoComplete</div>
        <div className="card-desc">
          Seperti ComboBox tapi selalu editable dan fokus pada pencarian.
          Cocok untuk dataset besar.
        </div>

        <Field label="Cari Karyawan" note={acResult ? `Dipilih: ${acResult.name} (${acResult.dept})` : 'Belum dipilih'}>
          <AutoComplete
            itemsSource={employees}
            displayMemberPath="name"
            minLength={1}                  // Mulai suggest setelah 1 karakter
            maxItems={5}                   // Max dropdown items
            placeholder="Ketik nama karyawan..."
            selectedIndexChanged={ctrl => setAcResult(ctrl.selectedItem)}
            style={{ width: 300 }}
          />
        </Field>
      </div>

      {/* MultiSelect */}
      <div className="card">
        <div className="card-title">☑️ MultiSelect</div>
        <div className="card-desc">Pilih banyak item sekaligus. Tampil sebagai checkbox di dropdown.</div>

        <Field
          label="Pilih Departemen"
          note={`Dipilih: ${selected.length > 0 ? selected.join(', ') : 'Belum ada'}`}
        >
          <MultiSelect
            itemsSource={departments.map(d => d.name)}
            placeholder="Pilih departemen..."
            checkedItemsChanged={ctrl => setSelected(ctrl.checkedItems)}
            style={{ width: 280 }}
          />
        </Field>

        {selected.length > 0 && (
          <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
            {selected.map(s => (
              <span key={s} className="tag tag-blue">{s}</span>
            ))}
          </div>
        )}
      </div>

      {/* Code Reference */}
      <div className="card">
        <div className="toolbar">
          <div className="card-title">📄 Quick Reference</div>
          <button className="btn btn-ghost" onClick={() => setShowCode(v => !v)}>
            {showCode ? '🙈 Sembunyikan' : '👁 Lihat Kode'}
          </button>
        </div>
        {showCode && (
          <pre className="code-block">
{`import {
  InputNumber,
  InputDate,
  AutoComplete,
  MultiSelect,
} from '@grapecity/wijmo.react.input'

// ── InputNumber ──
<InputNumber
  value={salary}
  valueChanged={ctrl => setSalary(ctrl.value)}
  format="N0"       // Format angka
  min={0}
  max={100000000}
  step={500000}     // Increment per klik spinner
/>

// ── InputDate ──
<InputDate
  value={date}
  valueChanged={ctrl => setDate(ctrl.value)}
  min={new Date('2020-01-01')}   // Batas tanggal min
  max={new Date()}               // Batas tanggal max (hari ini)
/>

// ── AutoComplete ──
<AutoComplete
  itemsSource={employees}
  displayMemberPath="name"
  minLength={1}             // Karakter minimum sebelum suggest
  maxItems={5}              // Max items di dropdown
  selectedIndexChanged={ctrl => {
    const item = ctrl.selectedItem   // Object yang dipilih
  }}
/>

// ── MultiSelect ──
<MultiSelect
  itemsSource={['A', 'B', 'C']}
  checkedItemsChanged={ctrl => {
    const items = ctrl.checkedItems  // Array item yang dicentang
  }}
/>`}
          </pre>
        )}
      </div>
    </div>
  )
}
