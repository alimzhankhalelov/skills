'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

export interface GraphNode {
  id: string;
  name: string;
  val: number;
  category: string;
}

export interface GraphLink {
  source: string;
  target: string;
}

interface KnowledgeGraphProps {
  nodes: GraphNode[];
  links: GraphLink[];
  onNodeClick?: (nodeId: string) => void;
}

export function KnowledgeGraph({ nodes, links, onNodeClick }: KnowledgeGraphProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const graphInstance = useRef<any>(null);
  const [hoverNode, setHoverNode] = useState<string | null>(null);

  useEffect(() => {
    let ForceGraph: any;
    let isMounted = true;

    async function initGraph() {
      if (!containerRef.current) return;
      
      // Dynamic import to avoid Next.js SSR window is not defined error
      const module = await import('force-graph');
      ForceGraph = module.default || module;

      if (!isMounted || !containerRef.current) return;

      const fg = ForceGraph()(containerRef.current)
        .graphData({ nodes, links })
        .nodeId('id')
        .nodeLabel('name')
        .nodeVal('val')
        .nodeColor((node: any) => {
          if (hoverNode) {
            if (node.id === hoverNode) return '#60A5FA';
            const isNeighbor = links.some(l => 
              (l.source === hoverNode && l.target === node.id) ||
              (l.target === hoverNode && l.source === node.id)
            );
            return isNeighbor ? '#93C5FD' : '#374151';
          }
          return '#3B82F6';
        })
        .linkColor((link: any) => {
          if (hoverNode) {
            const isConnected = link.source.id === hoverNode || link.target.id === hoverNode || link.source === hoverNode || link.target === hoverNode;
            return isConnected ? '#60A5FA' : 'rgba(255,255,255,0.05)';
          }
          return 'rgba(255,255,255,0.15)';
        })
        .linkDirectionalArrowLength(3.5)
        .linkDirectionalArrowRelPos(1)
        .linkCurvature(0.1)
        .backgroundColor('#0E0E10')
        .d3AlphaDecay(0.015)
        .cooldownTicks(200)
        .onNodeHover((node: any) => {
          setHoverNode(node ? node.id : null);
          if (containerRef.current) {
            containerRef.current.style.cursor = node ? 'pointer' : 'default';
          }
        })
        .onNodeClick((node: any) => {
          if (onNodeClick) {
            onNodeClick(node.id);
          } else {
            window.location.href = `/wiki/${node.id}`;
          }
        });

      graphInstance.current = fg;
    }

    initGraph();

    return () => {
      isMounted = false;
      if (graphInstance.current) {
        graphInstance.current._destructor?.();
      }
    };
  }, [nodes, links]);

  const zoomIn = () => graphInstance.current?.zoom((graphInstance.current.zoom() || 1) * 1.3, 400);
  const zoomOut = () => graphInstance.current?.zoom((graphInstance.current.zoom() || 1) / 1.3, 400);
  const zoomToFit = () => graphInstance.current?.zoomToFit(400, 50);

  return (
    <div className="relative w-full h-[650px] rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0E0E10]">
      <div ref={containerRef} className="w-full h-full" />

      {/* Floating Canvas Controls */}
      <div className="absolute bottom-4 right-4 flex items-center gap-1.5 p-1.5 rounded-xl bg-[#121215]/80 backdrop-blur-md border border-white/[0.1] shadow-lg">
        <button
          onClick={zoomIn}
          className="p-2 rounded-lg hover:bg-white/10 text-white/70 hover:text-white transition-colors"
          title="Zoom In"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={zoomOut}
          className="p-2 rounded-lg hover:bg-white/10 text-white/70 hover:text-white transition-colors"
          title="Zoom Out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={zoomToFit}
          className="p-2 rounded-lg hover:bg-white/10 text-white/70 hover:text-white transition-colors"
          title="Reset View"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
