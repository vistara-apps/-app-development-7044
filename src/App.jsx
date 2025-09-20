import React from 'react'
import { WorkflowProvider } from './contexts/WorkflowContext'
import AppShell from './components/AppShell'

function App() {
  return (
    <WorkflowProvider>
      <AppShell />
    </WorkflowProvider>
  )
}

export default App