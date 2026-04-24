import { useEffect, useRef,useState } from "react";
import * as d3 from "d3";
import { D3TreeNode,BinaryTreeVisualizerProps,TreeNode,yieldTreeNode } from "./types/BinarySearchTree";
import { toD3Tree } from "./helpers/BinarySearchTreeHelper";
import Button from '@mui/material/Button';
import { BinarySearchTree } from "./BinarySearchTree";



export default function BinaryTreeVisualizer() {
  const svgRef = useRef(null);
  const genRef = useRef<Generator<yieldTreeNode, void, unknown> | null>(null);
  const [randomList,setRandomList] = useState<string[]>([])
  const [data,setData] = useState<yieldTreeNode | null>(null);
  const d3Data = toD3Tree(data?.rootTreeNode??null)

  function generateRandomList(length=5, min = 0, max = 100){
    const list = Array.from({ length }, () =>
      String(Math.floor(Math.random() * (max - min + 1)) + min)
    );
    //console.log(list)
    setRandomList(list)
    const tree = new BinarySearchTree()
    genRef.current  = tree.insertMany(list)

    setRandomList(list)
    nextStep()
  }

  function nextStep() {
    if (!genRef.current) return;

    const result = genRef.current.next();
    if (!result.done) {
      //const data = toD3Tree(result.value.rootTreeNode)
      //setData(result.value); 
      setData(result.value)
      
      //showTree(d3Data)
    }
  }

  useEffect(()=>{
     if (!svgRef.current) return;
    const d3Data = toD3Tree(data?.rootTreeNode??null) 
    if (!d3Data) return;

    const width = 300;
    const height = 300;

    const svg = d3
      .select(svgRef.current)
      .attr("width", width)
      .attr("height", height);

    svg.selectAll("*").remove(); // clear previous render

    const root = d3.hierarchy(d3Data);
    const treeLayout = d3.tree<D3TreeNode>().size([width - 100, height - 100]);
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
      .attr("fill", (d)=>{
        return d?.data?.name == String(data?.currentNode?.value) ? "orange":"lightblue"
      })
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
  },[data]);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Binary Search Tree Visualizer</h2>

      <Button variant="outlined" onClick={() => generateRandomList()}>
        Generate Random List
      </Button>
      <p style={{paddingTop:"5px"}}>{randomList.length?randomList.join():''}</p>

      <p style={{ marginTop: "10px" }}>
        {data?.description ?? "Click next to start"}
      </p>

      <svg ref={svgRef}></svg>

      <div style={{ marginTop: "10px" }}>
        <Button variant="contained" onClick={nextStep}>
          Next Step
        </Button>
      </div>
    </div>
  );
}
