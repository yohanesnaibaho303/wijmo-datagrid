import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Wijmo CSS — wajib di-import sebelum menggunakan komponen Wijmo
import '@grapecity/wijmo/styles/wijmo.css'

// Global styles kita sendiri
import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
