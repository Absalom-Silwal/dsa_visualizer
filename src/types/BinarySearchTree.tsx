export interface D3TreeNode {
  name: string;
  children?: D3TreeNode[];
}

export interface BinaryTreeVisualizerProps {
  data: D3TreeNode | null;
}

export type TreeNode = {
  value: number;
  left: TreeNode | null;
  right: TreeNode | null;
};