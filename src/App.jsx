import { useState } from 'react'
import './App.css'

const Icon = ({ name, size = 18 }) => {
  const paths = {
    cube: <><path d="m12 2 8 4.5v9L12 20l-8-4.5v-9L12 2Z"/><path d="m4 6.5 8 4.5 8-4.5M12 20v-9"/></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    chair: <><path d="M7 11V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v6"/><path d="M5 11h14v4H5zM7 15v5M17 15v5"/></>,
    light: <><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></>,
    upload: <><path d="M12 16V4M8 8l4-4 4 4"/><path d="M4 14v5h16v-5"/></>,
    undo: <><path d="M9 7 4 12l5 5"/><path d="M4 12h10a6 6 0 0 1 6 6"/></>,
    redo: <><path d="m15 7 5 5-5 5"/><path d="M20 12H10a6 6 0 0 0-6 6"/></>,
    zoom: <><circle cx="10" cy="10" r="6"/><path d="m14.5 14.5 5 5M7 10h6M10 7v6"/></>,
    eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></>,
    more: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/></>,
    save: <><path d="M5 3h12l4 4v14H3V3h2Z"/><path d="M7 3v6h10V3M7 21v-8h10v8"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    chevron: <path d="m9 18 6-6-6-6"/>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

const catalog = [
  { name: 'Sofa', sub: 'Module 3-sits', icon: 'sofa', color: '#9c9a91' },
  { name: 'Chair', sub: 'Dining chair', icon: 'chair', color: '#b8a58f' },
  { name: 'Side table', sub: 'Round oak', icon: 'table', color: '#c29a6a' },
  { name: 'Floor lamp', sub: 'Arched lamp', icon: 'lamp', color: '#77746f' },
  { name: 'Media unit', sub: 'Low cabinet', icon: 'cabinet', color: '#a8a092' },
  { name: 'Plant', sub: 'Indoor plant', icon: 'plant', color: '#68765f' },
]

function FurnitureIcon({ type }) {
  if (type === 'sofa') return <div className="catalog-furniture sofa-mini"><i/><b/><span/></div>
  if (type === 'chair') return <div className="catalog-furniture chair-mini"><i/><b/><span/></div>
  if (type === 'table') return <div className="catalog-furniture table-mini"><i/><b/><span/></div>
  if (type === 'lamp') return <div className="catalog-furniture lamp-mini"><i/><b/><span/></div>
  if (type === 'cabinet') return <div className="catalog-furniture cabinet-mini"><i/><b/><span/></div>
  return <div className="catalog-furniture plant-mini"><i/><b/><span/></div>
}

function RoomObject({ type, className }) {
  if (type === 'sofa') return (
    <div className={`room-sofa ${className}`}>
      <div className="sofa-back"/><div className="sofa-seat"/><div className="sofa-arm left"/><div className="sofa-arm right"/>
      <i className="sofa-leg l1"/><i className="sofa-leg l2"/><i className="cushion c1"/><i className="cushion c2"/>
    </div>
  )
  if (type === 'table') return (
    <div className={`room-table ${className}`}>
      <div className="table-top"/><i/><b/><span/><em/>
    </div>
  )
  if (type === 'plant') return (
    <div className={`room-plant ${className}`}>
      <div className="pot"/><i/><b/><span/><em/>
    </div>
  )
  if (type === 'lamp') return (
    <div className={`room-lamp ${className}`}>
      <div className="lamp-shade"/><div className="lamp-post"/><div className="lamp-base"/>
    </div>
  )
  return null
}

function App() {
  const [activeTool, setActiveTool] = useState('select')
  const [activeCategory, setActiveCategory] = useState('Living')
  const [selected, setSelected] = useState(true)
  const [view, setView] = useState('3D')
  const [zoom, setZoom] = useState(82)

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark"><span/><span/><span/></div>
          <span>STUDIO</span>
        </div>
        <button className="project-name">Living room <span>⌄</span></button>
        <div className="top-actions">
          <button className="icon-button" title="Undo"><Icon name="undo"/></button>
          <button className="icon-button muted" title="Redo"><Icon name="redo"/></button>
          <div className="divider"/>
          <button className="icon-button" title="Save"><Icon name="save"/></button>
          <button className="share-button">Share</button>
          <button className="export-button">Export</button>
          <button className="icon-button" title="More"><Icon name="more"/></button>
        </div>
      </header>

      <aside className="toolrail">
        <button className={activeTool === 'select' ? 'tool active' : 'tool'} onClick={() => setActiveTool('select')} title="Select">
          <span className="cursor-icon">↖</span>
        </button>
        <button className={activeTool === 'room' ? 'tool active' : 'tool'} onClick={() => setActiveTool('room')} title="Room">
          <Icon name="cube"/>
        </button>
        <button className={activeTool === 'catalog' ? 'tool active' : 'tool'} onClick={() => setActiveTool('catalog')} title="Objects">
          <Icon name="grid"/>
        </button>
        <button className={activeTool === 'furnish' ? 'tool active' : 'tool'} onClick={() => setActiveTool('furnish')} title="Furniture">
          <Icon name="chair"/>
        </button>
        <button className={activeTool === 'light' ? 'tool active' : 'tool'} onClick={() => setActiveTool('light')} title="Lighting">
          <Icon name="light"/>
        </button>
        <button className="tool" title="Upload"><Icon name="upload"/></button>
      </aside>

      <aside className="catalog-panel">
        <div className="panel-head">
          <h2>Furniture</h2>
          <button className="close-button">×</button>
        </div>
        <div className="search-box"><Icon name="search" size={16}/><input placeholder="Search furniture"/></div>
        <div className="category-tabs">
          {['Living', 'Dining', 'Bedroom', 'Office'].map(cat => (
            <button key={cat} className={activeCategory === cat ? 'active' : ''} onClick={() => setActiveCategory(cat)}>{cat}</button>
          ))}
        </div>
        <div className="catalog-section">
          <div className="section-title"><span>{activeCategory} room</span><button>View all</button></div>
          <div className="catalog-grid">
            {catalog.map(item => (
              <button className="catalog-card" key={item.name}>
                <div className="catalog-preview"><FurnitureIcon type={item.icon}/></div>
                <strong>{item.name}</strong>
                <span>{item.sub}</span>
                <i className="add-dot"><Icon name="plus" size={12}/></i>
              </button>
            ))}
          </div>
        </div>
      </aside>

      <section className="canvas-area">
        <div className="canvas-toolbar">
          <div className="view-switch">
            {['2D', '3D'].map(v => <button key={v} className={view === v ? 'active' : ''} onClick={() => setView(v)}>{v}</button>)}
          </div>
          <div className="canvas-controls">
            <button><Icon name="eye" size={16}/> Camera</button>
            <button><Icon name="sun" size={16}/> Daylight</button>
          </div>
        </div>

        <div className={`room-scene ${view === '2D' ? 'plan-view' : ''}`}>
          <div className="room-floor">
            <div className="floor-grid"/>
            <div className="rug"/>
            <RoomObject type="sofa" className={selected ? 'selected' : ''}/>
            {selected && <div className="selection-ring"><i/><i/><i/><i/><span>SOFA</span></div>}
            <RoomObject type="table"/>
            <RoomObject type="plant"/>
            <RoomObject type="lamp"/>
            <div className="window-wall"/>
            <div className="window-glass"><i/><i/><i/></div>
            <div className="side-shelf"><i/><i/><i/><b/></div>
            <div className="art-frame"><span/></div>
            <div className="floor-stand"/>
          </div>
          <div className="scene-shadow"/>
        </div>

        <div className="zoom-control">
          <button onClick={() => setZoom(z => Math.max(40, z - 10))}>−</button>
          <input type="range" min="40" max="140" value={zoom} onChange={e => setZoom(+e.target.value)} />
          <button onClick={() => setZoom(z => Math.min(140, z + 10))}>+</button>
          <span>{zoom}%</span>
        </div>
      </section>

      {selected && (
        <aside className="properties-panel">
          <div className="property-head">
            <div>
              <small>Furniture</small>
              <h3>Sofa</h3>
            </div>
            <button className="close-button">×</button>
          </div>
          <div className="property-tabs"><button className="active">Style</button><button>Dimensions</button></div>
          <div className="property-section">
            <label>Material</label>
            <div className="material-row">
              <button className="material-swatch beige active"/>
              <button className="material-swatch gray"/>
              <button className="material-swatch green"/>
              <button className="material-swatch blue"/>
              <button className="material-swatch clay"/>
            </div>
          </div>
          <div className="property-section">
            <label>Fabric</label>
            <button className="select-field">Bouclé <Icon name="chevron" size={14}/></button>
          </div>
          <div className="property-section dimensions">
            <label>Dimensions <span>cm</span></label>
            <div className="dimension-grid">
              <div><span>W</span><input value="240" readOnly/></div>
              <div><span>D</span><input value="96" readOnly/></div>
              <div><span>H</span><input value="72" readOnly/></div>
            </div>
          </div>
          <div className="property-section position">
            <label>Position</label>
            <div className="dimension-grid">
              <div><span>X</span><input value="0" readOnly/></div>
              <div><span>Y</span><input value="0" readOnly/></div>
              <div><span>Z</span><input value="0" readOnly/></div>
            </div>
          </div>
          <div className="property-footer">
            <button className="duplicate">Duplicate</button>
            <button className="delete" onClick={() => setSelected(false)}>Delete</button>
          </div>
        </aside>
      )}
    </main>
  )
}

export default App
