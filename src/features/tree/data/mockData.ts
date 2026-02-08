import type { TreeNode } from '../types';

export const initialTreeData: TreeNode[] = [
  {
    id: '1',
    name: 'Images',
    parentId: null,
    isExpanded: true,
    children: [
      { id: '1-1', name: 'Work', parentId: '1' },
      { id: '1-2', name: 'Personal', parentId: '1' },
    ],
  },
  {
    id: '2',
    name: 'System',
    parentId: null,
    children: [],
  },
  {
    id: '3',
    name: 'Documents',
    parentId: null,
    hasChildren: true, 
  },
];
