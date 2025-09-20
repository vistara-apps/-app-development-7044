import React, { useRef, useState, useCallback } from 'react'
import { useWorkflow } from '../contexts/WorkflowContext'
import WorkflowNode from './WorkflowNode'
import ConnectionLine from './ConnectionLine'

export default function WorkflowCanvas() {
  const { workflows, activeWorkflow, selectedNode, selectNode, updateNodePosition } = useWorkflow()
  const canvasRef = useRef(null)
  const [dragState, setDragState] = useState({ isDragging: false, draggedNode: null, offset: { x: 0, y: 0 } })

  const currentWorkflow = workflows.find(w => w.id === activeWorkflow)

  const handleMouseDown = useCallback((e, nodeId) => {
    e.preventDefault()
    const node = currentWorkflow.nodes.find(n => n.id === nodeId)
    const rect = canvasRef.current.getBoundingClientRect()
    
    setDragState({
      isDragging: true,
      draggedNode: nodeId,
      offset: {
        x: e.clientX - rect.left - node.position.x,
        y: e.clientY - rect.top - node.position.y
      }
    })
    
    selectNode(nodeId)
  }, [currentWorkflow, selectNode])

  const handleMouseMove = useCallback((e) => {
    if (!dragState.isDragging || !dragState.draggedNode) return
    
    const rect = canvasRef.current.getBoundingClientRect()
    const newPosition = {
      x: e.clientX - rect.left - dragState.offset.x,
      y: e.clientY - rect.top - dragState.offset.y
    }
    
    updateNodePosition(dragState.draggedNode, newPosition)
  }, [dragState, updateNodePosition])

  const handleMouseUp = useCallback(() => {
    setDragState({ isDragging: false, draggedNode: null, offset: { x: 0, y: 0 } })
  }, [])

  const handleCanvasClick = useCallback((e) => {
    if (e.target === canvasRef.current) {
      selectNode(null)
    }
  }, [selectNode])

  if (!currentWorkflow) return null

  return (
    <div
      ref={canvasRef}
      className="w-full h-full relative bg-dark-bg overflow-hidden cursor-default"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onClick={handleCanvasClick}
      style={{
        backgroundImage: `
          radial-gradient(circle, hsl(220 13% 15%) 1px, transparent 1px)
        `,
        backgroundSize: '20px 20px'
      }}
    >
      {/* Render Connections */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {currentWorkflow.connections.map((connection, index) => {
          const fromNode = currentWorkflow.nodes.find(n => n.id === connection.from)
          const toNode = currentWorkflow.nodes.find(n => n.id === connection.to)
          
          if (!fromNode || !toNode) return null
          
          return (
            <ConnectionLine
              key={index}
              from={{
                x: fromNode.position.x + 100,
                y: fromNode.position.y + 40
              }}
              to={{
                x: toNode.position.x + 100,
                y: toNode.position.y + 40
              }}
            />
          )
        })}
      </svg>

      {/* Render Nodes */}
      {currentWorkflow.nodes.map((node) => (
        <WorkflowNode
          key={node.id}
          node={node}
          isSelected={selectedNode === node.id}
          isDragging={dragState.draggedNode === node.id}
          onMouseDown={(e) => handleMouseDown(e, node.id)}
        />
      ))}
    </div>
  )
}