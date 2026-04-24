import { TreeNode,D3TreeNode } from "../types/BinarySearchTree";

export function toD3Tree(node: TreeNode | null): D3TreeNode | null {
  if (!node) return null;
  const obj: D3TreeNode = { 
    name: node.value.toString(),
    children: []
  };

  const left = toD3Tree(node.left);
  const right = toD3Tree(node.right);

  if (left) obj.children!.push(left);
  if (right) obj.children!.push(right);
  if (obj.children!.length === 0) {
    delete obj.children;
  }
  //console.log('obj',obj)
  return obj;
}

// const data = {
//       name: "A",
//       children: [
//         { name: "B", children: [{ name: "D" }, { name: "E" }] },
//         { name: "C", children: [{ name: "F" }, { name: "G" }] }
//       ]
//     };