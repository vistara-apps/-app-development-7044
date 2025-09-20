import React from 'react'
import { 
  Play, 
  MessageSquare, 
  Database, 
  Zap, 
  GitBranch,
  Bot,
  Slack,
  Mail
} from 'lucide-react'

const nodeIcons = {
  start: Play,
  llm: Bot,
  api: Database,
  logic: GitBranch,
  saas: Zap,
  slack: Slack,
  email: Mail
}

const nodeColors = {
  start: 'bg-green-600',
  llm: 'bg-purple-600',
  api: 'bg-blue-600',
  logic: 'bg-orange-600',
  saas: 'bg-pink-600'
}

export default function WorkflowNode({ node, isSelected, isDragging, onMouseDown }) {
  const Icon = nodeIcons[node.type] || MessageSquare
  const colorClass = nodeColors[node.type] || 'bg-gray-600'

  return (
    <div
      className={`absolute workflow-node ${isDragging ? 'dragging' : ''} ${
        isSelected ? 'border-primary shadow-lg shadow-primary/20' : ''
      }`}
      style={{
        left: node.position.x,
        top: node.position.y,
        width: '200px',
        height: '80px'
      }}
      onMouseDown={onMouseDown}
    >
      <div className="flex items-center gap-3 h-full">
        <div className={`w-10 h-10 ${colorClass} rounded-md flex items-center justify-center flex-shrink-0`}>
          <Icon size={20} className="text-white" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium text-dark-text truncate">
            {node.data.label}
          </h3>
          
          {node.data.model && (
            <p className="text-xs text-dark-muted truncate">
              Model: {node.data.model}
            </p>
          )}
          
          {node.data.endpoint && (
            <p className="text-xs text-dark-muted truncate">
              {node.data.endpoint}
            </p>
          )}
          
          {node.data.service && (
            <p className="text-xs text-dark-muted truncate">
              Service: {node.data.service}
            </p>
          )}
        </div>
      </div>

      {/* Connection Points */}
      <div className="absolute -right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 bg-dark-border rounded-full border-2 border-dark-bg" />
      <div className="absolute -left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 bg-dark-border rounded-full border-2 border-dark-bg" />
    </div>
  )
}