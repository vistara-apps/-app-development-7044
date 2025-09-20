import React from 'react'
import { useWorkflow } from '../contexts/WorkflowContext'
import { 
  Activity, 
  Settings, 
  Shield, 
  Clock,
  CheckCircle,
  AlertTriangle,
  XCircle,
  TrendingUp
} from 'lucide-react'

const executionLogs = [
  {
    id: 1,
    timestamp: '14:23:15',
    status: 'success',
    message: 'Query analyzed successfully',
    duration: '1.2s',
    node: 'Analyze Query'
  },
  {
    id: 2,
    timestamp: '14:23:16',
    status: 'success',
    message: 'User data fetched',
    duration: '0.8s',
    node: 'Fetch User Data'
  },
  {
    id: 3,
    timestamp: '14:23:17',
    status: 'warning',
    message: 'Rate limit approaching',
    duration: '0.1s',
    node: 'Route Response'
  },
  {
    id: 4,
    timestamp: '14:23:18',
    status: 'success',
    message: 'Message sent to Slack',
    duration: '0.5s',
    node: 'Send to Slack'
  }
]

const riskAssessments = [
  {
    id: 1,
    type: 'Data Privacy',
    severity: 'medium',
    message: 'PII data detected in workflow output',
    recommendation: 'Add data sanitization step'
  },
  {
    id: 2,
    type: 'Cost Control',
    severity: 'low',
    message: 'API usage within normal limits',
    recommendation: 'Monitor usage trends'
  },
  {
    id: 3,
    type: 'Rate Limiting',
    severity: 'high',
    message: 'Approaching OpenAI rate limits',
    recommendation: 'Implement request queuing'
  }
]

export default function RightPanel() {
  const { activeTab, setActiveTab } = useWorkflow()

  const tabs = [
    { id: 'monitoring', label: 'Monitoring', icon: Activity },
    { id: 'risk', label: 'Risk', icon: Shield },
    { id: 'settings', label: 'Settings', icon: Settings }
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success':
        return <CheckCircle size={16} className="text-green-500" />
      case 'warning':
        return <AlertTriangle size={16} className="text-yellow-500" />
      case 'error':
        return <XCircle size={16} className="text-red-500" />
      default:
        return <Clock size={16} className="text-gray-500" />
    }
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'border-red-500 bg-red-500/10'
      case 'medium':
        return 'border-yellow-500 bg-yellow-500/10'
      case 'low':
        return 'border-green-500 bg-green-500/10'
      default:
        return 'border-gray-500 bg-gray-500/10'
    }
  }

  return (
    <div className="h-full flex flex-col">
      {/* Tab Navigation */}
      <div className="border-b border-dark-border">
        <div className="flex">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'text-primary border-b-2 border-primary bg-primary/5'
                    : 'text-dark-muted hover:text-dark-text hover:bg-dark-border'
                }`}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-hidden">
        {activeTab === 'monitoring' && (
          <div className="p-4 h-full overflow-y-auto">
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4">Execution Monitor</h3>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-dark-bg rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp size={16} className="text-green-500" />
                    <span className="text-sm text-dark-muted">Success Rate</span>
                  </div>
                  <div className="text-xl font-semibold">98.5%</div>
                </div>
                
                <div className="bg-dark-bg rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock size={16} className="text-blue-500" />
                    <span className="text-sm text-dark-muted">Avg Duration</span>
                  </div>
                  <div className="text-xl font-semibold">2.1s</div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium mb-3">Recent Executions</h4>
              <div className="space-y-2">
                {executionLogs.map((log) => (
                  <div key={log.id} className="bg-dark-bg rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(log.status)}
                        <span className="text-sm font-medium">{log.node}</span>
                      </div>
                      <span className="text-xs text-dark-muted">{log.timestamp}</span>
                    </div>
                    
                    <p className="text-sm text-dark-muted mb-1">{log.message}</p>
                    <div className="text-xs text-dark-muted">Duration: {log.duration}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'risk' && (
          <div className="p-4 h-full overflow-y-auto">
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Risk Assessment</h3>
              <p className="text-sm text-dark-muted">AI-powered analysis of potential workflow risks</p>
            </div>

            <div className="space-y-4">
              {riskAssessments.map((risk) => (
                <div key={risk.id} className={`border rounded-lg p-4 ${getSeverityColor(risk.severity)}`}>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-medium">{risk.type}</h4>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium capitalize ${
                      risk.severity === 'high' ? 'bg-red-500/20 text-red-400' :
                      risk.severity === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-green-500/20 text-green-400'
                    }`}>
                      {risk.severity}
                    </span>
                  </div>
                  
                  <p className="text-sm text-dark-muted mb-2">{risk.message}</p>
                  <div className="text-sm">
                    <span className="text-dark-muted">Recommendation: </span>
                    <span className="text-dark-text">{risk.recommendation}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="p-4 h-full overflow-y-auto">
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Workflow Settings</h3>
              <p className="text-sm text-dark-muted">Configure your workflow parameters</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Workflow Name</label>
                <input
                  type="text"
                  value="Customer Support Bot"
                  className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-sm focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                  rows={3}
                  placeholder="Describe your workflow..."
                  className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-sm focus:outline-none focus:border-primary resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Execution Mode</label>
                <select className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-sm focus:outline-none focus:border-primary">
                  <option>Manual Trigger</option>
                  <option>Scheduled</option>
                  <option>Event-based</option>
                </select>
              </div>

              <div>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm">Enable risk monitoring</span>
                </label>
              </div>

              <div>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" defaultChecked />
                  <span className="text-sm">Auto-save changes</span>
                </label>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}