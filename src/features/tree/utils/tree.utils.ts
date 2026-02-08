import type { TreeNode } from '../types';

export const findNode = (nodes: TreeNode[], id: string): TreeNode | null => {
  for (const node of nodes) {
    if (node.id === id) return node;
    if (node.children) {
      const found = findNode(node.children, id);
      if (found) return found;
    }
  }
  return null;
};

export const findParent = (nodes: TreeNode[], childId: string): TreeNode | null => {
  for (const node of nodes) {
    if (node.children) {
      if (node.children.some((c) => c.id === childId)) return node;
      const found = findParent(node.children, childId);
      if (found) return found;
    }
  }
  return null;
};

export const isDescendant = (nodes: TreeNode[], sourceId: string, targetId: string): boolean => {
  const sourceNode = findNode(nodes, sourceId);
  if (!sourceNode) return false;

  const checkChildren = (children?: TreeNode[]): boolean => {
    if (!children) return false;
    for (const child of children) {
      if (child.id === targetId) return true;
      if (checkChildren(child.children)) return true;
    }
    return false;
  };

  return checkChildren(sourceNode.children);
};

const insertNodeRecursive = (
  nodes: TreeNode[],
  parentId: string | null,
  newNode: TreeNode
): TreeNode[] => {
  if (parentId === null) {
    return [...nodes, newNode];
  }

  return nodes.map((node) => {
    if (node.id === parentId) {
      return {
        ...node,
        children: [...(node.children || []), newNode],
        isExpanded: true,
      };
    }
    if (node.children) {
      return {
        ...node,
        children: insertNodeRecursive(node.children, parentId, newNode),
      };
    }
    return node;
  });
};

export const insertNode = (nodes: TreeNode[], parentId: string | null, newNode: TreeNode): TreeNode[] => {
  return insertNodeRecursive(nodes, parentId, newNode);
};

export const removeNode = (nodes: TreeNode[], id: string): TreeNode[] => {
  return nodes
    .filter((node) => node.id !== id)
    .map((node) => ({
      ...node,
      children: node.children ? removeNode(node.children, id) : undefined,
    }));
};

export const updateNode = (
  nodes: TreeNode[],
  id: string,
  updates: Partial<TreeNode>
): TreeNode[] => {
  return nodes.map((node) => {
    if (node.id === id) {
      return { ...node, ...updates };
    }
    if (node.children) {
      return {
        ...node,
        children: updateNode(node.children, id, updates),
      };
    }
    return node;
  });
};

const insertNodeAtIndex = (
  nodes: TreeNode[],
  parentId: string | null,
  newNode: TreeNode,
  index: number
): TreeNode[] => {
  if (parentId === null) {
    const newNodes = [...nodes];
    const safeIndex = Math.max(0, Math.min(index, newNodes.length));
    newNodes.splice(safeIndex, 0, newNode);
    return newNodes;
  }

  return nodes.map((node) => {
    if (node.id === parentId) {
      const newChildren = node.children ? [...node.children] : [];
      const safeIndex = Math.max(0, Math.min(index, newChildren.length));
      newChildren.splice(safeIndex, 0, newNode);
      return { ...node, children: newChildren, isExpanded: true };
    }
    if (node.children) {
      return {
        ...node,
        children: insertNodeAtIndex(node.children, parentId, newNode, index),
      };
    }
    return node;
  });
};

export const moveNode = (
  nodes: TreeNode[],
  activeId: string,
  newParentId: string | null,
  index: number
): TreeNode[] => {
  const nodeToMove = findNode(nodes, activeId);
  if (!nodeToMove) return nodes;

  const nodesWithoutActive = removeNode(nodes, activeId);
  const updatedNode = { ...nodeToMove, parentId: newParentId };
  
  return insertNodeAtIndex(nodesWithoutActive, newParentId, updatedNode, index);
};
