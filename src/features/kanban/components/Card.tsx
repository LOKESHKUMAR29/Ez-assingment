import React, { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Trash2 } from 'lucide-react';
import { clsx } from 'clsx';
import type { Card as CardType } from '../types';

interface CardProps {
  card: CardType;
  color: 'blue' | 'orange' | 'green';
  deleteCard: (id: string) => void;
  updateCard: (id: string, title: string) => void;
}

export const Card: React.FC<CardProps> = ({ card, color, deleteCard, updateCard }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(card.title);

  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: card.id,
    data: {
      type: 'Card',
      card,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const handleBlur = () => {
    setIsEditing(false);
    if (title.trim() !== card.title) {
      updateCard(card.id, title);
    }
  };

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="bg-gray-50 p-3 rounded-lg border-2 border-blue-500 opacity-50 h-[64px]"
      />
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={clsx(
        "bg-white p-3 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow group relative overflow-hidden",
        "flex items-center justify-between"
      )}
      onDoubleClick={() => setIsEditing(true)}
    >
      <div className={clsx("absolute left-0 top-0 bottom-0 w-1", `bg-${color}-500`)} />
      
      {isEditing ? (
        <input
          className="w-full text-sm border-b-2 border-blue-500 focus:outline-none"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleBlur();
          }}
          autoFocus
        />
      ) : (
        <span className="text-sm font-medium text-gray-700 pl-2">{card.title}</span>
      )}

      <button
        onClick={(e) => {
          e.stopPropagation();
          deleteCard(card.id);
        }}
        className="opacity-0 group-hover:opacity-100 p-1 text-gray-300 hover:text-red-500 transition-colors"
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
};
