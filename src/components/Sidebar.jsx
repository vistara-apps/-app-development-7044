import React from 'react'
import { useWorkflow } from '../contexts/WorkflowContext'
import { 
  Folder,
  Search,
  Plus,
  Workflow,
  Zap,
  Database,
  MessageSquare,
  GitBranch,
  Clock
} from 'lucide-react'

const workflowItems = [
  { id: 1, name: 'Customer Support Bot', status: 'active', lastRun: '2 min ago' },
  { id: 2, name: 'Data Processing Pipeline', status: 'draft', lastRun: '1 hour ago' },
  { id: 3, name: 'Content Moderation', status: 'active', lastRun: '5 min ago' },
  { id: 4, name: 'Email Automation', status: 'paused', lastRun: '1 day ago' }
]

export default function Sidebar() {
  return (
    <div className="h-full flex flex-col p-4">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-medium text-dark-muted">Workflows</h2>
          <button className="p-1 hover:bg-dark-border rounded transition-colors">
            <Plus size={16} />
          </button>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-muted" size={16} />
          <input
            type="text"
            placeholder="Search workflows..."
            className="w-full pl-10 pr-3 py-2 bg-dark-bg border border-dark-border rounded-md text-sm focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="space-y-2">
          {workflowItems.map((item) => (
            <div
              key={item.id}
              className="p-3 bg-dark-bg hover:bg-dark-border rounded-md cursor-pointer transition-colors border border-transparent hover:border-dark-border"
            >
              <div className="flex items-center gap-2 mb-2">
                <Workflow size={16} className="text-primary" />
                <span className="text-sm font-medium truncate">{item.name}</span>
              </div>
              
              <div className="flex items-center justify-between text-xs text-dark-muted">
                <div className="flex items-center gap-1">
                  <div className={`w-2 h-2 rounded-full ${
                    item.status === 'active' ? 'bg-green-500' :
                    item.status === 'draft' ? 'bg-yellow-500' : 'bg-gray-500'
                  }`} />
                  <span className="capitalize">{item.status}</span>
                </div>
                
                <div className="flex items-center gap-1">
                  <Clock size={12} />
                  <span>{item.lastRun}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-dark-border">
        <div className="space-y-2">
          <button className="w-full flex items-center gap-2 p-2 hover:bg-dark-border rounded-md text-sm transition-colors">
            <Folder size={16} />
            Templates
          </button>
          
          <button className="w-full flex items-center gap-2 p-2 hover:bg-dark-border rounded-md text-sm transition-colors">
            <Database size={16} />
            Connectors
          </button>
          
          <button className="w-full flex items-center gap-2 p-2 hover:bg-dark-border rounded-md text-sm transition-colors">
            <MessageSquare size={16} />
            Logs
          </button>
        </div>
      </div>
    </div>
  )
}