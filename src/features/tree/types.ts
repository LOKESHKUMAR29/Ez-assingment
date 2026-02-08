export interface TreeNode {
  id: string;
  name: string;
  parentId: string | null;
  children?: TreeNode[];
  hasChildren?: boolean;
  isExpanded?: boolean;
  isLoading?: boolean;
}

export type TreeAction =
  | { type: 'EXPAND'; payload: string }
  | { type: 'COLLAPSE'; payload: string }
  | { type: 'ADD_NODE'; payload: { parentId: string | null; name: string } }
  | { type: 'DELETE_NODE'; payload: string }
  | { type: 'EDIT_NODE'; payload: { id: string; name: string } }
  | { type: 'MOVE_NODE'; payload: { activeId: string; overId: string; newParentId: string | null; index: number } }
  | { type: 'LAZY_LOAD_START'; payload: string }
  | { type: 'LAZY_LOAD_SUCCESS'; payload: { parentId: string; children: TreeNode[] } };

export interface TreeState {
  data: TreeNode[];
}
