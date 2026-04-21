import { useEffect, useRef } from "react";
import * as d3 from "d3";
interface D3TreeNode {
  name: string;
  children?: D3TreeNode[];
}

interface BinaryTreeVisualizerProps {
  data: D3TreeNode | null;
}

type TreeNode = {
  name: string;
  children?: TreeNode[];
};

export default function BinaryTreeVisualizer({ data }:BinaryTreeVisualizerProps) {
  const svgRef = useRef(null);

  useEffect(() => {
    if (!data) return;

    const width = 600;
    const height = 400;

    const svg = d3
      .select(svgRef.current)
      .attr("width", width)
      .attr("height", height);

    svg.selectAll("*").remove(); // clear previous render

    const root = d3.hierarchy(data);
    const treeLayout = d3.tree<TreeNode>().size([width - 100, height - 100]);
    treeLayout(root);

    // Draw links
    svg
      .selectAll("line")
      .data(root.links())
      .enter()
      .append("line")
      .attr("x1", (d) => d.source.x! + 50)
      .attr("y1", (d) => d.source.y! + 50)
      .attr("x2", (d) => d.target.x! + 50)
      .attr("y2", (d) => d.target.y! + 50)
      .attr("stroke", "black");

    // Draw nodes
    svg
      .selectAll("circle")
      .data(root.descendants())
      .enter()
      .append("circle")
      .attr("cx", (d) => d.x! + 50)
      .attr("cy", (d) => d.y! + 50)
      .attr("r", 20)
      .attr("fill", "lightblue")
      .attr("stroke", "black");

    // Labels
    svg
      .selectAll("text")
      .data(root.descendants())
      .enter()
      .append("text")
      .attr("x", (d) => d.x! + 50)
      .attr("y", (d) => d.y! + 55)
      .attr("text-anchor", "middle")
      .text((d) => d.data.name);
  }, [data]);

  return <svg ref={svgRef}></svg>;
}
