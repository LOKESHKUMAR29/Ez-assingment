import { useReducer, useCallback } from 'react';
import type { TreeNode, TreeAction, TreeState } from '../types';
import { 
  insertNode, 
  removeNode, 
  updateNode, 
  moveNode,
  isDescendant
} from '../utils/tree.utils';

const generateId = () => Math.random().toString(36).substr(2, 9);

const treeReducer = (state: TreeState, action: TreeAction): TreeState => {
  switch (action.type) {
    case 'EXPAND':
      return { data: updateNode(state.data, action.payload, { isExpanded: true }) };
      
    case 'COLLAPSE':
      return { data: updateNode(state.data, action.payload, { isExpanded: false }) };
      
    case 'ADD_NODE': {
      const { parentId, name } = action.payload;
      const newNode: TreeNode = {
        id: generateId(),
        name,
        parentId,
        children: [],
      };
      
      const newStateData = parentId 
        ? updateNode(state.data, parentId, { isExpanded: true }) 
        : state.data;
        
      return { data: insertNode(newStateData, parentId, newNode) };
    }
    
    case 'DELETE_NODE':
      return { data: removeNode(state.data, action.payload) };
      
    case 'EDIT_NODE':
      return { data: updateNode(state.data, action.payload.id, { name: action.payload.name }) };
      
    case 'MOVE_NODE': {
      const { activeId, overId, newParentId, index } = action.payload;
      
      if (activeId === overId) return state;
      if (isDescendant(state.data, activeId, overId)) return state;

      return { data: moveNode(state.data, activeId, newParentId, index) };
    }
    
    case 'LAZY_LOAD_START':
      return { data: updateNode(state.data, action.payload, { isLoading: true }) };
      
    case 'LAZY_LOAD_SUCCESS':
      return {
        data: updateNode(state.data, action.payload.parentId, {
          isLoading: false,
          hasChildren: false, 
          isExpanded: true,
          children: action.payload.children,
        }),
      };
      
    default:
      return state;
  }
};

export const useTree = (initialData: TreeNode[]) => {
  const [state, dispatch] = useReducer(treeReducer, { data: initialData });

  const expandNode = useCallback((id: string) => 
    dispatch({ type: 'EXPAND', payload: id }), []);
    
  const collapseNode = useCallback((id: string) => 
    dispatch({ type: 'COLLAPSE', payload: id }), []);
  
  const addNode = useCallback((parentId: string | null, name: string) => 
    dispatch({ type: 'ADD_NODE', payload: { parentId, name } }), []);
  
  const deleteNode = useCallback((id: string) => 
    dispatch({ type: 'DELETE_NODE', payload: id }), []);
  
  const editNode = useCallback((id: string, name: string) => 
    dispatch({ type: 'EDIT_NODE', payload: { id, name } }), []);

  const moveNodeAction = useCallback((activeId: string, overId: string, newParentId: string | null, index: number) => 
    dispatch({ type: 'MOVE_NODE', payload: { activeId, overId, newParentId, index } }), []);

  const loadChildren = useCallback(async (parentId: string) => {
    dispatch({ type: 'LAZY_LOAD_START', payload: parentId });
    
    await new Promise((resolve) => setTimeout(resolve, 600));
    
    const mockChildren: TreeNode[] = [
      { id: generateId(), name: `Loaded Item 1`, parentId },
      { id: generateId(), name: `Loaded Item 2`, parentId },
    ];
    
    dispatch({ type: 'LAZY_LOAD_SUCCESS', payload: { parentId, children: mockChildren } });
  }, []);

  return {
    data: state.data,
    expandNode,
    collapseNode,
    addNode,
    deleteNode,
    editNode,
    moveNode: moveNodeAction,
    loadChildren,
  };
};
