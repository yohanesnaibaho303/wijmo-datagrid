# 🧪 Wijmo Playground — Workshop React

> **Materi Workshop:** React + Vite + Bun + Wijmo  
> **Level:** Beginner → Intermediate  
> **Bahasa:** Indonesia

---

## 🚀 Quick Start

```bash
# 1. Clone / copy project ini
cd wijmo-playground

# 2. Install dependencies dengan Bun
bun install

# 3. Jalankan dev server
bun dev

# Buka http://localhost:5173
```

---

## 📦 Instalasi dari Nol

Jika ingin membuat project sendiri dari scratch:

```bash
# Buat project Vite + React
bun create vite my-project --template react
cd my-project

# Install Wijmo packages
bun add @grapecity/wijmo
bun add @grapecity/wijmo.react.grid
bun add @grapecity/wijmo.react.grid.filter
bun add @grapecity/wijmo.react.input

# WAJIB: Import CSS di src/main.jsx
# import '@grapecity/wijmo/styles/wijmo.css'
```

---

## 📋 Materi Workshop

| # | Topik | File |
|---|-------|------|
| - | Setup & Instalasi | `SetupPage.jsx` |
| - | Konsep Dasar Wijmo | `BasicsPage.jsx` |
| 01 | FlexGrid Basic | `01-BasicGrid/BasicGrid.jsx` |
| 02 | Column Configuration | `02-ColumnConfig/ColumnConfig.jsx` |
| 03 | Sort & Filter | `03-SortFilter/SortFilter.jsx` |
| 04 | Editing Data | `04-Editing/EditingGrid.jsx` |
| 05 | Custom Cell Rendering | `05-CustomCell/CustomCell.jsx` |
| 06 | Event Handling | `06-EventHandling/EventHandling.jsx` |
| 07 | ComboBox | `07-ComboBox/ComboBox.jsx` |
| 08 | Input Components | `08-InputComponents/InputComponents.jsx` |
| - | Tips & Best Practice | `TipsPage.jsx` |

---

## 🗂️ Struktur Project

```
wijmo-playground/
├── package.json
├── vite.config.js
├── index.html
└── src/
    ├── main.jsx              ← Entry point + CSS Wijmo
    ├── App.jsx               ← Router playground
    ├── styles/
    │   └── global.css        ← Styling + Wijmo dark theme override
    ├── data/
    │   └── sampleData.js     ← Data dummy
    └── components/
        ├── Sidebar.jsx
        └── playground/       ← Semua materi demo ada di sini
```

---

## ⚠️ Catatan License

Wijmo bisa dipakai **tanpa license** untuk evaluasi/trial.  
Akan ada watermark kecil di pojok grid.

Untuk production, beli license di: https://www.grapecity.com/wijmo

```js
// Set license key (letakkan di main.jsx sebelum render)
import * as wjcCore from '@grapecity/wijmo'
wjcCore.setLicenseKey('YOUR-LICENSE-KEY-HERE')
```

---

## 🔗 Referensi

- [Wijmo Docs](https://www.grapecity.com/wijmo/docs)
- [Wijmo React Samples](https://www.grapecity.com/wijmo/demos/React)
- [FlexGrid API](https://www.grapecity.com/wijmo/api/classes/wijmo_grid.flexgrid.html)
- [CollectionView API](https://www.grapecity.com/wijmo/api/classes/wijmo.collectionview.html)
