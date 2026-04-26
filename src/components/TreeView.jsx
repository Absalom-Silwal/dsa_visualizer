import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const TreeView = ({ data }) => {
  const svgRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!data || data.length === 0) return;

    const renderTree = () => {
      const container = containerRef.current;
      if (!container) return;
      
      const width = container.clientWidth || 600;
      const height = 400;

      d3.select(svgRef.current).selectAll('*').remove();

      const svg = d3.select(svgRef.current)
        .attr('width', width)
        .attr('height', height)
        .attr('viewBox', `0 0 ${width} ${height}`)
        .attr('preserveAspectRatio', 'xMidYMid meet');

      // Build hierarchy from flat array (mocking a BST-like structure for visualization)
      const buildHierarchy = (arr) => {
        if (!arr[0]) return null;
        
        const nodes = arr.map((val, i) => ({ id: i, value: val }));
        
        const getChildren = (i) => {
          const children = [];
          const left = 2 * i + 1;
          const right = 2 * i + 2;
          if (left < arr.length) {
            const child = { id: left, value: arr[left] };
            const leftChildren = getChildren(left);
            if (leftChildren.length > 0) child.children = leftChildren;
            children.push(child);
          }
          if (right < arr.length) {
            const child = { id: right, value: arr[right] };
            const rightChildren = getChildren(right);
            if (rightChildren.length > 0) child.children = rightChildren;
            children.push(child);
          }
          return children;
        };

        return {
          id: 0,
          value: arr[0],
          children: getChildren(0)
        };
      };

      const hierarchyData = buildHierarchy(data);
      if (!hierarchyData) return;

      const root = d3.hierarchy(hierarchyData);
      const treeLayout = d3.tree().size([width - 80, height - 80]);
      treeLayout(root);

      // Adjust positions to center
      root.each(d => {
        d.x += 40;
        d.y += 40;
      });

      const primary = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim() || '#818cf8';

      // Links
      svg.selectAll('.d3-link')
        .data(root.links())
        .enter().append('line')
        .attr('class', 'd3-link')
        .attr('x1', d => d.source.x)
        .attr('y1', d => d.source.y)
        .attr('x2', d => d.target.x)
        .attr('y2', d => d.target.y)
        .attr('stroke', primary + '88');

      // Nodes
      const nodes = svg.selectAll('.d3-node')
        .data(root.descendants())
        .enter().append('g')
        .attr('class', 'd3-node')
        .attr('transform', d => `translate(${d.x},${d.y})`);

      nodes.append('circle')
        .attr('r', 24)
        .attr('fill', d => d.parent === null ? '#fbbf24' : primary)
        .attr('stroke', primary);

      nodes.append('text')
        .attr('class', 'd3-label')
        .attr('text-anchor', 'middle')
        .attr('dy', '.35em')
        .attr('fill', d => d.parent === null ? '#0f172a' : '#ffffff')
        .text(d => d.data.value);
    };

    renderTree();
    window.addEventListener('resize', renderTree);
    return () => window.removeEventListener('resize', renderTree);
  }, [data]);

  return (
    <div id="nodesView" ref={containerRef} className="flex-1 flex items-center justify-center px-4 pb-6 pt-4 h-full">
      <svg ref={svgRef} className="w-full max-w-[700px] h-full"></svg>
    </div>
  );
};

export default TreeView;
