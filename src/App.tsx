import { useState } from 'react'
import Sidebar from './components/layout/Sidebar'
import Toolbar from './components/layout/Toolbar'
import CloudPage from './components/cloud/CloudPage'

export const USED_GB  = 7.3
export const TOTAL_GB = 10

export default function App() {
  const [activeTab, setActiveTab]           = useState('files')
  const [storageRequested, setStorageRequested] = useState(false)

  return (
    <div className="flex h-full overflow-hidden bg-gray-100">
      <Sidebar active="cloud" />

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Toolbar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          usedGB={USED_GB}
          totalGB={TOTAL_GB}
          onStorageClick={() => setStorageRequested(true)}
        />
        <CloudPage
          openStoragePage={storageRequested}
          onStoragePageOpened={() => setStorageRequested(false)}
        />
      </div>
    </div>
  )
}
