import React, { createContext, useContext, useReducer, useCallback } from 'react'

const WorkflowContext = createContext()

const initialState = {
  workflows: [
    {
      id: 'workflow-1',
      name: 'Customer Support Bot',
      nodes: [
        {
          id: 'start-1',
          type: 'start',
          position: { x: 100, y: 100 },
          data: { label: 'Start' }
        },
        {
          id: 'llm-1',
          type: 'llm',
          position: { x: 100, y: 200 },
          data: { label: 'Analyze Query', model: 'gpt-4' }
        },
        {
          id: 'api-1',
          type: 'api',
          position: { x: 300, y: 200 },
          data: { label: 'Fetch User Data', endpoint: '/api/users' }
        },
        {
          id: 'logic-1',
          type: 'logic',
          position: { x: 200, y: 300 },
          data: { label: 'Route Response' }
        },
        {
          id: 'saas-1',
          type: 'saas',
          position: { x: 100, y: 400 },
          data: { label: 'Send to Slack', service: 'slack' }
        }
      ],
      connections: [
        { from: 'start-1', to: 'llm-1' },
        { from: 'llm-1', to: 'api-1' },
        { from: 'llm-1', to: 'logic-1' },
        { from: 'logic-1', to: 'saas-1' }
      ]
    }
  ],
  activeWorkflow: 'workflow-1',
  selectedNode: null,
  sidebarOpen: true,
  rightPanelOpen: true,
  activeTab: 'connectors'
}

function workflowReducer(state, action) {
  switch (action.type) {
    case 'SELECT_NODE':
      return { ...state, selectedNode: action.payload }
    
    case 'UPDATE_NODE_POSITION':
      const { nodeId, position } = action.payload
      return {
        ...state,
        workflows: state.workflows.map(workflow =>
          workflow.id === state.activeWorkflow
            ? {
                ...workflow,
                nodes: workflow.nodes.map(node =>
                  node.id === nodeId ? { ...node, position } : node
                )
              }
            : workflow
        )
      }
    
    case 'ADD_NODE':
      const newNode = action.payload
      return {
        ...state,
        workflows: state.workflows.map(workflow =>
          workflow.id === state.activeWorkflow
            ? { ...workflow, nodes: [...workflow.nodes, newNode] }
            : workflow
        )
      }
    
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarOpen: !state.sidebarOpen }
    
    case 'TOGGLE_RIGHT_PANEL':
      return { ...state, rightPanelOpen: !state.rightPanelOpen }
    
    case 'SET_ACTIVE_TAB':
      return { ...state, activeTab: action.payload }
    
    default:
      return state
  }
}

export function WorkflowProvider({ children }) {
  const [state, dispatch] = useReducer(workflowReducer, initialState)

  const selectNode = useCallback((nodeId) => {
    dispatch({ type: 'SELECT_NODE', payload: nodeId })
  }, [])

  const updateNodePosition = useCallback((nodeId, position) => {
    dispatch({ type: 'UPDATE_NODE_POSITION', payload: { nodeId, position } })
  }, [])

  const addNode = useCallback((node) => {
    dispatch({ type: 'ADD_NODE', payload: node })
  }, [])

  const toggleSidebar = useCallback(() => {
    dispatch({ type: 'TOGGLE_SIDEBAR' })
  }, [])

  const toggleRightPanel = useCallback(() => {
    dispatch({ type: 'TOGGLE_RIGHT_PANEL' })
  }, [])

  const setActiveTab = useCallback((tab) => {
    dispatch({ type: 'SET_ACTIVE_TAB', payload: tab })
  }, [])

  const value = {
    ...state,
    selectNode,
    updateNodePosition,
    addNode,
    toggleSidebar,
    toggleRightPanel,
    setActiveTab
  }

  return (
    <WorkflowContext.Provider value={value}>
      {children}
    </WorkflowContext.Provider>
  )
}

export function useWorkflow() {
  const context = useContext(WorkflowContext)
  if (!context) {
    throw new Error('useWorkflow must be used within a WorkflowProvider')
  }
  return context
}