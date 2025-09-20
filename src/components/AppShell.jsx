import React from 'react'
import { useWorkflow } from '../contexts/WorkflowContext'
import Header from './Header'
import Sidebar from './Sidebar'
import WorkflowCanvas from './WorkflowCanvas'
import RightPanel from './RightPanel'

export default function AppShell() {
  const { sidebarOpen, rightPanelOpen } = useWorkflow()

  return (
    <div className="h-screen flex flex-col bg-dark-bg text-dark-text">
      <Header />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <div className={`transition-all duration-300 ease-in-out ${
          sidebarOpen ? 'w-64' : 'w-0'
        } bg-dark-surface border-r border-dark-border overflow-hidden`}>
          <Sidebar />
        </div>

        {/* Main Canvas */}
        <div className="flex-1 relative">
          <WorkflowCanvas />
        </div>

        {/* Right Panel */}
        <div className={`transition-all duration-300 ease-in-out ${
          rightPanelOpen ? 'w-80' : 'w-0'
        } bg-dark-surface border-l border-dark-border overflow-hidden`}>
          <RightPanel />
        </div>
      </div>
    </div>
  )
}