import {yieldTreeNode} from './types/BinarySearchTree'
export class TreeNode {
  value: number;
  left: TreeNode | null;
  right: TreeNode | null;

  constructor(value:number) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

export class BinarySearchTree {
  root: TreeNode | null;

  constructor() {
    this.root = null;
  }

  *insert(strValue: string): Generator<yieldTreeNode , void , unknown> {
    const value = Number(strValue) 
    const newNode = new TreeNode(value);

    if (!this.root) {
      this.root = newNode;
      yield {
        rootTreeNode:this.root,
        currentNode:newNode,
        description:`inserting ${value}`
      }
      return;
    }

    let current = this.root; 

    while (true) {
      yield {
        rootTreeNode: this.root,
        currentNode: current,
        description: `inserting ${value}`
      }
      if (value < current.value) {
        
        if (!current.left) {
          current.left = newNode;
          return;
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = newNode;
          return;
        }
        current = current.right;
      }
    }
  }
  *insertMany(values:string[]):Generator<yieldTreeNode , void , unknown>{
    for (const value of values){
      const gen = this.insert(value)
      let step = gen.next()
      // //yield step.value
      while (!step.done) {
          yield step.value;   // pass the step outward
          step = gen.next();
        }
    }
  }
  getData() {
    return this.root;
  }
}
