// =========================================
// Sidebar.jsx — Workshop Navigation
// =========================================

const navItems = [
  {
    section: 'Getting Started',
    items: [
      { id: 'setup',      icon: '⚡', label: 'Setup & Instalasi' },
      { id: 'basics',     icon: '🧩', label: 'Dasar Wijmo' },
    ]
  },
  {
    section: 'FlexGrid — Deep Dive',
    items: [
      { id: 'basic-grid',    icon: '📋', label: 'Basic Grid',        badge: '01' },
      { id: 'column-config', icon: '⚙️', label: 'Column Config',     badge: '02' },
      { id: 'sort-filter',   icon: '🔍', label: 'Sort & Filter',     badge: '03' },
      { id: 'editing',       icon: '✏️', label: 'Editing Data',      badge: '04' },
      { id: 'custom-cell',   icon: '🎨', label: 'Custom Cell',       badge: '05' },
      { id: 'events',        icon: '⚡', label: 'Event Handling',    badge: '06' },
    ]
  },
  {
    section: 'Input Components',
    items: [
      { id: 'combobox',   icon: '📦', label: 'ComboBox',           badge: '07' },
      { id: 'inputs',     icon: '🎛️', label: 'Input Lainnya',      badge: '08' },
    ]
  },
  {
    section: 'Best Practices',
    items: [
      { id: 'tips', icon: '💡', label: 'Tips & Best Practice' },
    ]
  }
]

export default function Sidebar({ activeId, onSelect }) {
  return (
    <aside className="sidebar">
      {/* Header */}
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">🧪</div>
          <span className="sidebar-logo-text">Wijmo Lab</span>
        </div>
        <div className="sidebar-subtitle">React + Vite + Bun</div>
      </div>

      {/* Navigation */}
      {navItems.map(({ section, items }) => (
        <div key={section} className="sidebar-section">
          <div className="sidebar-section-label">{section}</div>
          {items.map(item => (
            <button
              key={item.id}
              className={`sidebar-item ${activeId === item.id ? 'active' : ''}`}
              onClick={() => onSelect(item.id)}
            >
              <span className="sidebar-item-icon">{item.icon}</span>
              <span>{item.label}</span>
              {item.badge && (
                <span className="sidebar-item-badge">{item.badge}</span>
              )}
            </button>
          ))}
        </div>
      ))}
    </aside>
  )
}
