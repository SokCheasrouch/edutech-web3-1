import { CheckCircle } from 'lucide-react'
import { useTranslation } from '../hooks/useTranslation'

function Sidebar({ modules, currentModule, setCurrentModule, completedModules, isOpen, onClose }) {
  const { t } = useTranslation()

  const handleModuleClick = (moduleId) => {
    setCurrentModule(moduleId)
    // Close sidebar on mobile after selection
    if (window.innerWidth <= 968 && onClose) {
      onClose()
    }
  }

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <h2>{t('sidebar.modules')}</h2>
        <nav className="module-nav">
          {modules.map((module) => (
            <button
              key={module.id}
              className={`module-btn ${currentModule === module.id ? 'active' : ''} ${
                completedModules.includes(module.id) ? 'completed' : ''
              }`}
              onClick={() => handleModuleClick(module.id)}
            >
              <span className="module-number">{module.id}</span>
              <span className="module-title">{module.title}</span>
              {completedModules.includes(module.id) && (
                <CheckCircle className="check-icon" size={18} />
              )}
            </button>
          ))}
        </nav>
      </aside>
    </>
  )
}

export default Sidebar
