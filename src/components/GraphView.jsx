import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const GraphView = () => {
  const svgRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const renderGraph = () => {
      const container = containerRef.current;
      if (!container) return;
      
      const width = container.clientWidth || 600;
      const height = 400;

      d3.select(svgRef.current).selectAll('*').remove();

      const nodes = [
        {id: 'A', group: 0},
        {id: 'B', group: 0},
        {id: 'C', group: 1},
        {id: 'D', group: 1},
        {id: 'E', group: 2},
        {id: 'F', group: 2}
      ];

      const links = [
        {source: 'A', target: 'B'},
        {source: 'A', target: 'C'},
        {source: 'B', target: 'D'},
        {source: 'B', target: 'E'},
        {source: 'C', target: 'E'},
        {source: 'C', target: 'F'},
        {source: 'D', target: 'E'},
        {source: 'E', target: 'F'}
      ];

      const svg = d3.select(svgRef.current)
        .attr('width', width)
        .attr('height', height)
        .attr('viewBox', `0 0 ${width} ${height}`)
        .attr('preserveAspectRatio', 'xMidYMid meet');

      const simulation = d3.forceSimulation(nodes)
        .force('link', d3.forceLink(links).id(d => d.id).distance(80))
        .force('charge', d3.forceManyBody().strength(-400))
        .force('center', d3.forceCenter(width / 2, height / 2))
        .force('collision', d3.forceCollide().radius(40));

      const primary = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim() || '#818cf8';

      // Links
      const link = svg.selectAll('.d3-link')
        .data(links)
        .enter().append('line')
        .attr('class', 'd3-link')
        .attr('stroke', primary + '55');

      // Nodes
      const node = svg.selectAll('.d3-node')
        .data(nodes)
        .enter().append('g')
        .attr('class', 'd3-node')
        .call(d3.drag()
          .on('start', dragstarted)
          .on('drag', dragged)
          .on('end', dragended));

      node.append('circle')
        .attr('r', 26)
        .attr('fill', d => d.group < 2 ? '#34d399' : primary)
        .attr('stroke', primary);

      node.append('text')
        .attr('class', 'd3-label')
        .attr('text-anchor', 'middle')
        .attr('dy', '.35em')
        .attr('fill', '#ffffff')
        .text(d => d.id);

      simulation.on('tick', () => {
        link
          .attr('x1', d => d.source.x)
          .attr('y1', d => d.source.y)
          .attr('x2', d => d.target.x)
          .attr('y2', d => d.target.y);

        node.attr('transform', d => `translate(${d.x},${d.y})`);
      });

      function dragstarted(event) {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        event.subject.fx = event.subject.x;
        event.subject.fy = event.subject.y;
      }

      function dragged(event) {
        event.subject.fx = event.x;
        event.subject.fy = event.y;
      }

      function dragended(event) {
        if (!event.active) simulation.alphaTarget(0);
        event.subject.fx = null;
        event.subject.fy = null;
      }
    };

    renderGraph();
    window.addEventListener('resize', renderGraph);
    return () => window.removeEventListener('resize', renderGraph);
  }, []);

  return (
    <div id="graphView" ref={containerRef} className="flex-1 flex items-center justify-center px-4 pb-6 pt-4 h-full">
      <svg ref={svgRef} className="w-full max-w-[700px] h-full"></svg>
    </div>
  );
};

export default GraphView;
