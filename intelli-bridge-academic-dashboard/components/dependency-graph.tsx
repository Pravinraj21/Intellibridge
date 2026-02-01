'use client'

import { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'
import { mockDependencyNodes, mockDependencyEdges } from '@/lib/mock-data'

interface Node {
  id: string
  name: string
  couplingLevel: number
  type: string
}

interface Link {
  source: string
  target: string
  weight: number
}

export function DependencyGraph() {
  const svgRef = useRef<SVGSVGElement>(null)
  const [hoveredNode, setHoveredNode] = useState<string | null>(null)

  useEffect(() => {
    if (!svgRef.current || mockDependencyNodes.length === 0) return

    const svg = d3.select(svgRef.current)
    const width = svgRef.current.clientWidth
    const height = 600

    // Clear previous content
    svg.selectAll('*').remove()

    // Create simulation
    const simulation = d3
      .forceSimulation<Node>(mockDependencyNodes as Node[])
      .force('link', d3.forceLink<Node, Link>()
        .id((d) => d.id)
        .links(mockDependencyEdges as Link[])
        .distance(100)
        .strength(0.5))
      .force('charge', d3.forceManyBody().strength(-300))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide(40))

    // Add zoom behavior
    const g = svg.append('g')

    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .on('zoom', (event) => {
        g.attr('transform', event.transform)
      })

    svg.call(zoom)

    // Draw links
    const links = g
      .selectAll('line')
      .data(mockDependencyEdges as Link[])
      .enter()
      .append('line')
      .attr('stroke', 'currentColor')
      .attr('stroke-opacity', 0.2)
      .attr('stroke-width', (d) => Math.sqrt(d.weight) * 2)
      .attr('class', (d) => {
        const isHovered = hoveredNode && (hoveredNode === d.source || hoveredNode === d.target)
        return isHovered ? 'opacity-100' : 'opacity-20'
      })

    // Draw nodes
    const nodes = g
      .selectAll('circle')
      .data(mockDependencyNodes as Node[])
      .enter()
      .append('circle')
      .attr('r', (d) => 10 + (d.couplingLevel * 1.5))
      .attr('fill', (d) => {
        const coupling = d.couplingLevel
        if (coupling <= 5) return '#10b981' // green
        if (coupling <= 8) return '#f59e0b' // amber
        return '#ef4444' // red
      })
      .attr('stroke', 'currentColor')
      .attr('stroke-width', 2)
      .attr('class', 'cursor-pointer')
      .on('mouseenter', (_, d) => setHoveredNode(d.id))
      .on('mouseleave', () => setHoveredNode(null))

    // Add labels
    const labels = g
      .selectAll('text')
      .data(mockDependencyNodes as Node[])
      .enter()
      .append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '.35em')
      .attr('font-size', '12px')
      .attr('fill', 'currentColor')
      .attr('class', 'pointer-events-none select-none')
      .text((d) => d.name.substring(0, 8))

    // Update positions on simulation tick
    simulation.on('tick', () => {
      links
        .attr('x1', (d: any) => d.source.x)
        .attr('y1', (d: any) => d.source.y)
        .attr('x2', (d: any) => d.target.x)
        .attr('y2', (d: any) => d.target.y)

      nodes
        .attr('cx', (d: any) => d.x)
        .attr('cy', (d: any) => d.y)

      labels
        .attr('x', (d: any) => d.x)
        .attr('y', (d: any) => d.y)
    })

    // Drag behavior
    const drag = d3
      .drag<SVGCircleElement, Node>()
      .on('start', (event, d: any) => {
        if (!event.active) simulation.alphaTarget(0.3).restart()
        d.fx = d.x
        d.fy = d.y
      })
      .on('drag', (event, d: any) => {
        d.fx = event.x
        d.fy = event.y
      })
      .on('end', (event, d: any) => {
        if (!event.active) simulation.alphaTarget(0)
        d.fx = null
        d.fy = null
      })

    nodes.call(drag as any)

    return () => {
      simulation.stop()
    }
  }, [hoveredNode])

  return (
    <div className="w-full h-full rounded-lg border border-border bg-muted/30 overflow-hidden">
      <svg
        ref={svgRef}
        className="w-full h-full"
        style={{ minHeight: '600px' }}
      />
    </div>
  )
}
