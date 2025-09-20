import React from 'react'
import { useWorkflow } from '../contexts/WorkflowContext'
import { 
  Menu, 
  Settings, 
  Play, 
  Save, 
  Download,
  BarChart3,
  Shield
} from 'lucide-react'

export default function Header() {
  const { toggleSidebar, toggleRightPanel } = useWorkflow()

  return (
    <header className="h-14 bg-dark-surface border-b border-dark-border flex items-center justify-between px-4">
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="p-2 hover:bg-dark-border rounded-md transition-colors"
        >
          <Menu size={20} />
        </button>
        
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
            <span className="text-white font-bold text-sm">F</span>
          </div>
          <span className="font-semibold text-lg">FlowForge</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-md flex items-center gap-2 text-sm transition-colors">
          <Play size={16} />
          Test Run
        </button>
        
        <button className="px-3 py-1.5 bg-primary hover:bg-blue-700 text-white rounded-md flex items-center gap-2 text-sm transition-colors">
          <Save size={16} />
          Save
        </button>

        <div className="flex items-center gap-1 ml-2">
          <button className="p-2 hover:bg-dark-border rounded-md transition-colors">
            <Download size={18} />
          </button>
          
          <button
            onClick={toggleRightPanel}
            className="p-2 hover:bg-dark-border rounded-md transition-colors"
          >
            <BarChart3 size={18} />
          </button>
          
          <button className="p-2 hover:bg-dark-border rounded-md transition-colors">
            <Settings size={18} />
          </button>
        </div>
      </div>
    </header>
  )
}