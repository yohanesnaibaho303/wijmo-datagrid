// =========================================
// App.jsx — Main Router & Layout
// =========================================

import { useState } from 'react'
import Sidebar from './components/Sidebar'

// Lazy import semua halaman playground
import SetupPage      from './components/playground/SetupPage'
import BasicsPage     from './components/playground/BasicsPage'
import TipsPage       from './components/playground/TipsPage'
import BasicGrid      from './components/playground/01-BasicGrid/BasicGrid'
import ColumnConfig   from './components/playground/02-ColumnConfig/ColumnConfig'
import SortFilter     from './components/playground/03-SortFilter/SortFilter'
import EditingGrid    from './components/playground/04-Editing/EditingGrid'
import CustomCell     from './components/playground/05-CustomCell/CustomCell'
import EventHandling  from './components/playground/06-EventHandling/EventHandling'
import ComboBoxDemo   from './components/playground/07-ComboBox/ComboBox'
import InputComponents from './components/playground/08-InputComponents/InputComponents'

// Map ID → Komponen
const PAGES = {
  setup:         SetupPage,
  basics:        BasicsPage,
  'basic-grid':  BasicGrid,
  'column-config': ColumnConfig,
  'sort-filter': SortFilter,
  editing:       EditingGrid,
  'custom-cell': CustomCell,
  events:        EventHandling,
  combobox:      ComboBoxDemo,
  inputs:        InputComponents,
  tips:          TipsPage,
}

export default function App() {
  const [activePage, setActivePage] = useState('setup')

  const PageComponent = PAGES[activePage] ?? SetupPage

  return (
    <div className="app-layout">
      <Sidebar activeId={activePage} onSelect={setActivePage} />

      <main className="main-content">
        {/*
          Key berubah setiap halaman berganti — ini memaksa komponen
          unmount + remount, sehingga state internal reset.
          Berguna agar demo selalu mulai dari state bersih.
        */}
        <PageComponent key={activePage} />
      </main>
    </div>
  )
}
