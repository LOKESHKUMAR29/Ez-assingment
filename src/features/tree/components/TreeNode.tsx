import React, { useState, useRef, useEffect, memo } from 'react';
import { useSortable, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { ChevronRight, ChevronDown, Plus, Trash2, Edit2, Loader2 } from 'lucide-react';
import { clsx } from 'clsx';
import type { TreeNode as TreeNodeType } from '../types';

interface TreeNodeProps {
  node: TreeNodeType;
  depth?: number;
  onToggle: (id: string) => void;
  onAdd: (parentId: string, name: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newName: string) => void;
  isLast?: boolean;
}

const EmptyDropZone = ({ parentId }: { parentId: string }) => {
  const { setNodeRef, isOver } = useDroppable({
    id: `${parentId}-placeholder`,
  });

  return (
    <div
      ref={setNodeRef}
      className={clsx(
        'h-9 my-1 border-2 border-dashed rounded-lg flex items-center justify-center text-xs text-gray-400 transition-colors',
        isOver ? 'border-blue-400 bg-blue-50' : 'border-gray-200'
      )}
    >
      Drop items here
    </div>
  );
};

export const TreeNode: React.FC<TreeNodeProps> = memo(({
  node,
  depth = 0,
  onToggle,
  onAdd,
  onDelete,
  onEdit,
  isLast = false
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(node.name);
  const [isAdding, setIsAdding] = useState(false);
  const [newValue, setNewValue] = useState('');
  
  const inputRef = useRef<HTMLInputElement>(null);
  const addInputRef = useRef<HTMLInputElement>(null);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: node.id,
    data: { type: 'TreeNode', node },
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
  };

  useEffect(() => {
    if (isEditing) inputRef.current?.focus();
  }, [isEditing]);

  useEffect(() => {
    if (isAdding) addInputRef.current?.focus();
  }, [isAdding]);

  const handleEditSubmit = () => {
    if (editValue.trim()) {
      onEdit(node.id, editValue.trim());
    } else {
      setEditValue(node.name);
    }
    setIsEditing(false);
  };

  const handleAddSubmit = () => {
    if (newValue.trim()) {
      onAdd(node.id, newValue.trim());
      setNewValue('');
      setIsAdding(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, mode: 'edit' | 'add') => {
    if (e.key === 'Enter') {
      mode === 'edit' ? handleEditSubmit() : handleAddSubmit();
    } else if (e.key === 'Escape') {
      if (mode === 'edit') {
        setIsEditing(false);
        setEditValue(node.name);
      } else {
        setIsAdding(false);
        setNewValue('');
      }
    }
  };

  const stopProp = (e: React.PointerEvent | React.MouseEvent) => e.stopPropagation();

  const handleToggle = (e: React.MouseEvent) => {
    stopProp(e);
    onToggle(node.id);
  };

  const indentStyle = {
    left: '-1.25rem',
    top: '-0.5rem',
    bottom: isLast ? '50%' : '-0.5rem',
    width: '1px',
  };

  const initial = node.name.charAt(0).toUpperCase();

  const colors = [
    'bg-blue-500', 'bg-green-500', 'bg-purple-500', 
    'bg-orange-500', 'bg-pink-500', 'bg-teal-500'
  ];
  const colorIndex = node.name.charCodeAt(0) % colors.length;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={clsx('relative', isDragging && 'opacity-50 z-50')}
    >
      {depth > 0 && (
        <>
          <div className="absolute border-l-2 border-dashed border-gray-300" style={indentStyle} />
          <div
            className="absolute border-t-2 border-dashed border-gray-300"
            style={{ left: '-1.25rem', top: '50%', width: '1.25rem', height: '1px' }}
          />
        </>
      )}

      <div
        {...attributes}
        {...listeners}
        className={clsx(
          'relative flex items-center p-2 mb-3 bg-white rounded-lg shadow-sm border border-gray-100 group transition-all',
          'hover:shadow-md hover:border-gray-200',
          isDragging && 'shadow-lg ring-2 ring-blue-500 ring-opacity-50'
        )}
      >
        <div className="mr-2 flex-shrink-0 cursor-pointer" onPointerDown={stopProp}>
          {node.isLoading ? (
            <Loader2 className="w-5 h-5 text-gray-400 animate-spin" />
          ) : (
            <div
              onClick={handleToggle}
              className={clsx(
                "p-1 rounded-full hover:bg-gray-100",
                (node.hasChildren || (node.children && node.children.length > 0)) ? "text-gray-400" : "text-gray-200 hover:text-gray-400"
              )}
            >
              {node.isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </div>
          )}
        </div>

        <div className={clsx(
          'w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm mr-3 flex-shrink-0',
          colors[colorIndex]
        )}>
          {initial}
        </div>

        <div 
          className="flex-1 min-w-0 mr-2" 
          onDoubleClick={() => setIsEditing(true)} 
          onPointerDown={stopProp}
        >
          {isEditing ? (
            <input
              ref={inputRef}
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={handleEditSubmit}
              onKeyDown={(e) => handleKeyDown(e, 'edit')}
              className="w-full px-2 py-1 text-sm border-b-2 border-blue-500 focus:outline-none bg-transparent"
            />
          ) : (
            <span className="text-gray-700 font-medium truncate block select-none">
              {node.name}
            </span>
          )}
        </div>

        <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity" onPointerDown={stopProp}>
          {!isEditing && (
            <>
              <button onClick={() => setIsAdding(true)} className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-full transition-colors">
                <Plus size={16} />
              </button>
              <div className="h-4 w-[1px] bg-gray-200 mx-1" />
              <button onClick={() => setIsEditing(true)} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors">
                <Edit2 size={14} />
              </button>
              <button onClick={() => { if (confirm('Delete node?')) onDelete(node.id); }} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors">
                <Trash2 size={14} />
              </button>
            </>
          )}
        </div>
      </div>

      {isAdding && (
        <div className="ml-8 mb-3 relative flex items-center" onPointerDown={stopProp}>
          <div className="absolute -left-6 top-1/2 w-4 border-t-2 border-dashed border-gray-300" />
          <div className="absolute -left-6 -top-3 h-[calc(50%+12px)] border-l-2 border-dashed border-gray-300" />
          <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center mr-3 border border-gray-200">
            <Plus size={12} className="text-gray-400" />
          </div>
          <input
            ref={addInputRef}
            placeholder="New item..."
            value={newValue}
            onChange={(e) => setNewValue(e.target.value)}
            onBlur={() => !newValue.trim() ? setIsAdding(false) : handleAddSubmit()}
            onKeyDown={(e) => handleKeyDown(e, 'add')}
            className="flex-1 px-3 py-2 text-sm bg-white border border-blue-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>
      )}

      {node.isExpanded && (
        <div className="pl-10 relative">
          {node.children && node.children.length > 0 ? (
            <SortableContext items={node.children.map(c => c.id)} strategy={verticalListSortingStrategy}>
              {node.children.map((child, index) => (
                <TreeNode
                  key={child.id}
                  node={child}
                  depth={depth + 1}
                  onToggle={onToggle}
                  onAdd={onAdd}
                  onDelete={onDelete}
                  onEdit={onEdit}
                  isLast={index === (node.children?.length ?? 0) - 1}
                />
              ))}
            </SortableContext>
          ) : (
            <EmptyDropZone parentId={node.id} />
          )}
        </div>
      )}
    </div>
  );
});
