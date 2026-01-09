import { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Module1_Introduction from './modules/Module1_Introduction'
import Module2_Blockchain from './modules/Module2_Blockchain'
import Module3_SmartContracts from './modules/Module3_SmartContracts'
import Module4_Web3 from './modules/Module4_Web3'
import Module5_DApps from './modules/Module5_DApps'
import Module6_Tokens from './modules/Module6_Tokens'
import { useTranslation } from './hooks/useTranslation'

function App() {
  const { t } = useTranslation()
  const [currentModule, setCurrentModule] = useState(1)
  const [completedModules, setCompletedModules] = useState([])
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const modules = [
    { id: 1, title: t('modules.module1'), component: Module1_Introduction },
    { id: 2, title: t('modules.module2'), component: Module2_Blockchain },
    { id: 3, title: t('modules.module3'), component: Module3_SmartContracts },
    { id: 4, title: t('modules.module4'), component: Module4_Web3 },
    { id: 5, title: t('modules.module5'), component: Module5_DApps },
    { id: 6, title: t('modules.module6'), component: Module6_Tokens },
  ]

  const CurrentComponent = modules.find(m => m.id === currentModule)?.component

  const markComplete = (moduleId) => {
    if (!completedModules.includes(moduleId)) {
      setCompletedModules([...completedModules, moduleId])
    }
  }

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }

  const closeSidebar = () => {
    setIsSidebarOpen(false)
  }

  return (
    <div className="app">
      <Header onMenuToggle={toggleSidebar} isMenuOpen={isSidebarOpen} />
      <div className="app-body">
        <Sidebar
          modules={modules}
          currentModule={currentModule}
          setCurrentModule={setCurrentModule}
          completedModules={completedModules}
          isOpen={isSidebarOpen}
          onClose={closeSidebar}
        />
        <main className="main-content">
          {CurrentComponent && (
            <CurrentComponent
              onComplete={() => markComplete(currentModule)}
              isCompleted={completedModules.includes(currentModule)}
            />
          )}
        </main>
      </div>
    </div>
  )
}

export default App
