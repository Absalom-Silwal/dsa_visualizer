export interface D3TreeNode {
  name: string;
  children?: D3TreeNode[];
}

export interface BinaryTreeVisualizerProps {
  data: yieldTreeNode | null;
}

export type TreeNode = {
  value: number;
  left: TreeNode | null;
  right: TreeNode | null;
};

export type yieldTreeNode = {
  rootTreeNode: TreeNode | null,
  currentNode : TreeNode | null,
  description : string | null
}