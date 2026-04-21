import React, { useEffect, useRef, useState } from "react";
import * as d3 from "d3";
import "./Home.css";
import { BinarySearchTree } from "./BinarySearchTree";
import { toD3Tree } from "./helpers/BinarySearchTreeHelper"
import BinaryTreeVisualizer from "./BinaryTreeVisualiser";
import {D3TreeNode} from "./types/BinarySearchTree"



export default function App() {
  const svgRef = useRef(null);
  const [data,setData] = useState<D3TreeNode | null>(null);

  useEffect(() => {
    const tree = new BinarySearchTree()
    tree.insert(3)
    tree.insert(5)
    tree.insert(2)
    tree.insert(4)
    const treeData = tree.getData()
    const data = toD3Tree(treeData)
    setData(data)

  }, []);

  return (
    <div className="home-container">

      {/* Hero Section */}
      <section className="hero">
        <h1>Master Tree Traversal</h1>
        <p>
          Learn preorder, inorder, postorder, and BFS through interactive
          visualizations powered by React + D3.js.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Start Learning</button>
          <button className="secondary-btn">Try Visualizer</button>
        </div>

        {/* D3 Tree Preview */}
        {/* <svg ref={svgRef} width="300" height="200" className="hero-svg"></svg> */}
        <BinaryTreeVisualizer data={data}></BinaryTreeVisualizer>
      </section>

      {/* Learning Section */}
      <section className="learn-section">
        <h2>What You Will Learn</h2>

        <div className="learn-grid">
          <div className="learn-card">
            <h3>🌲 Tree Basics</h3>
            <p>Understand nodes, edges, depth, height, and real-world uses.</p>
          </div>

          <div className="learn-card">
            <h3>🔍 Depth-First Traversal</h3>
            <p>Explore preorder, inorder, and postorder with animations.</p>
          </div>

          <div className="learn-card">
            <h3>🌊 Breadth-First Traversal</h3>
            <p>Learn level-order traversal and queue-based exploration.</p>
          </div>
        </div>
      </section>

    </div>
  );
}
