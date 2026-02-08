import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  DndContext,
  DragOverlay,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  defaultDropAnimationSideEffects,
  type DragStartEvent,
  type DragOverEvent,
  type DragEndEvent,
  type DropAnimation,
  MeasuringStrategy,
  useDroppable,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';

import { TreeNode } from './TreeNode';
import { useTree } from '../hooks/useTree';
import type { TreeNode as TreeNodeType } from '../types';
import { findNode, findParent } from '../utils/tree.utils';

interface TreeViewProps {
  initialData?: TreeNodeType[];
}

const dropAnimation: DropAnimation = {
  sideEffects: defaultDropAnimationSideEffects({
    styles: {
      active: { opacity: '0.5' },
    },
  }),
};

export const TreeView: React.FC<TreeViewProps> = ({ initialData = [] }) => {
  const {
    data,
    expandNode,
    collapseNode,
    addNode,
    deleteNode,
    editNode,
    moveNode,
  } = useTree(initialData);

  const [activeNode, setActiveNode] = useState<TreeNodeType | null>(null);
  
  const { setNodeRef } = useDroppable({ id: 'root-droppable' });

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const node = findNode(data, event.active.id as string);
    if (node) setActiveNode(node);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { over, active } = event;
    if (!over || over.id === active.id || over.id === 'root-droppable') return;

    const overNode = findNode(data, over.id as string);
    if (overNode && !overNode.isExpanded && (overNode.hasChildren || (overNode.children && overNode.children.length > 0))) {
      expandNode(overNode.id);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveNode(null);

    if (!over) return;
    
    const activeId = active.id as string;
    const overId = over.id as string;

    if (activeId === overId) return;

    if (overId === 'root-droppable') {
      const activeInfo = findNode(data, activeId);
      if (!activeInfo) return;

      const currentParent = findParent(data, activeId);
      if (currentParent) return;

      moveNode(activeId, 'root-droppable', null, data.length);
      return;
    }

    if (overId.endsWith('-placeholder')) {
      const newParentId = overId.replace('-placeholder', '');
      moveNode(activeId, newParentId, newParentId, 0);
      return;
    }

    const overParent = findParent(data, overId);
    
    const activeParent = findParent(data, activeId);
    
    if (activeParent && !overParent) {
        moveNode(activeId, overId, overId, 0);
        return;
    }

    const siblings = overParent ? (overParent.children || []) : data;
    const overIndex = siblings.findIndex((n) => n.id === overId);
    const newParentId = overParent ? overParent.id : null;

    moveNode(activeId, overId, newParentId, overIndex);
  };

  const handleToggle = (id: string) => {
    const node = findNode(data, id);
    if (node?.isExpanded) {
      collapseNode(id);
    } else {
      expandNode(id);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      measuring={{ droppable: { strategy: MeasuringStrategy.Always } }}
    >
      <div className="w-full max-w-md p-6 bg-white border border-gray-100 rounded-xl shadow-lg min-h-[500px]">
        <div className="flex items-center justify-between mb-6 border-b border-gray-100 pb-4">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Project Structure</h2>
            <p className="text-xs text-gray-400 mt-1">Drag and drop to reorganize</p>
          </div>
          <button
            onClick={() => addNode(null, 'New Root Item')}
            className="px-3 py-1.5 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition shadow-sm active:scale-95"
          >
            + Add Root
          </button>
        </div>

        <div ref={setNodeRef} className="relative space-y-1 min-h-[200px] p-2">
          <SortableContext
            items={data.map((n) => n.id)}
            strategy={verticalListSortingStrategy}
          >
            {data.map((node, index) => (
              <TreeNode
                key={node.id}
                node={node}
                depth={0}
                onToggle={handleToggle}
                onAdd={addNode}
                onDelete={deleteNode}
                onEdit={editNode}
                isLast={index === data.length - 1}
              />
            ))}
          </SortableContext>
          
          {data.length === 0 && (
            <div className="text-center py-12 border-2 border-dashed border-gray-100 rounded-lg bg-gray-50">
              <p className="text-gray-400 font-medium">Tree is empty</p>
            </div>
          )}
        </div>
      </div>

      {createPortal(
        <DragOverlay dropAnimation={dropAnimation}>
          {activeNode && (
            <div className="opacity-90 scale-105 origin-center cursor-grabbing">
              <TreeNode
                node={activeNode}
                depth={0} 
                onToggle={() => {}}
                onAdd={() => {}}
                onDelete={() => {}}
                onEdit={() => {}}
              />
            </div>
          )}
        </DragOverlay>,
        document.body
      )}
    </DndContext>
  );
};
