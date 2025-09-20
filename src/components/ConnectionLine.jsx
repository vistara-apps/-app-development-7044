import React from 'react'

export default function ConnectionLine({ from, to, isActive = false }) {
  // Calculate control points for smooth curves
  const dx = to.x - from.x
  const dy = to.y - from.y
  
  const controlX1 = from.x + dx * 0.5
  const controlY1 = from.y
  const controlX2 = to.x - dx * 0.5
  const controlY2 = to.y

  const path = `M ${from.x} ${from.y} C ${controlX1} ${controlY1}, ${controlX2} ${controlY2}, ${to.x} ${to.y}`

  return (
    <g>
      <path
        d={path}
        className={`connection-line ${isActive ? 'active' : ''}`}
        markerEnd="url(#arrowhead)"
      />
      
      {/* Arrow marker definition */}
      <defs>
        <marker
          id="arrowhead"
          markerWidth="10"
          markerHeight="7"
          refX="9"
          refY="3.5"
          orient="auto"
        >
          <polygon
            points="0 0, 10 3.5, 0 7"
            fill={isActive ? 'hsl(240 90% 55%)' : 'hsl(220 13% 25%)'}
          />
        </marker>
      </defs>
    </g>
  )
}