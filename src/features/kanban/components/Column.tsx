import React, { useState } from 'react';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import { Plus } from 'lucide-react';
import { clsx } from 'clsx';
import type { Column as ColumnType, Card as CardType } from '../types';
import { Card } from './Card';

interface ColumnProps {
  column: ColumnType;
  cards: CardType[];
  addCard: (columnId: string, title: string) => void;
  deleteCard: (id: string) => void;
  updateCard: (id: string, title: string) => void;
}

export const Column: React.FC<ColumnProps> = ({ column, cards, addCard, deleteCard, updateCard }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState('');

  const { setNodeRef } = useDroppable({
    id: column.id,
    data: {
      type: 'Column',
      column,
    },
  });

  const handleAddSubmit = () => {
    if (newCardTitle.trim()) {
      addCard(column.id, newCardTitle);
      setNewCardTitle('');
      setIsAdding(false);
    } else {
      setIsAdding(false);
    }
  };

  const headerColors = {
    blue: 'bg-blue-100 text-blue-700',
    orange: 'bg-orange-100 text-orange-700',
    green: 'bg-green-100 text-green-700',
  };

  return (
    <div className="flex flex-col w-80 bg-gray-50 rounded-xl max-h-full">
      <div className={clsx("p-3 rounded-t-xl flex items-center justify-between font-bold", headerColors[column.color])}>
        <div className="flex items-center space-x-2">
          <span>{column.title}</span>
          <span className="bg-white/50 px-2 py-0.5 rounded-full text-xs">
            {cards.length}
          </span>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="p-1 hover:bg-white/20 rounded-md transition"
        >
          <Plus size={18} />
        </button>
      </div>

      {isAdding && (
        <div className="p-3 bg-white border-b border-gray-100">
           <input
            className="w-full p-2 text-sm border rounded-md focus:ring-2 focus:ring-blue-100 outline-none"
            placeholder="Card title..."
            value={newCardTitle}
            onChange={(e) => setNewCardTitle(e.target.value)}
            onBlur={handleAddSubmit}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAddSubmit();
              if (e.key === 'Escape') setIsAdding(false);
            }}
            autoFocus
          />
        </div>
      )}

      <div ref={setNodeRef} className="flex-1 p-2 space-y-2 overflow-y-auto min-h-[100px]">
        <SortableContext items={cards.map(c => c.id)} strategy={verticalListSortingStrategy}>
          {cards.map((card) => (
            <Card
              key={card.id}
              card={card}
              color={column.color}
              deleteCard={deleteCard}
              updateCard={updateCard}
            />
          ))}
        </SortableContext>
        
        {cards.length === 0 && !isAdding && (
          <button 
            onClick={() => setIsAdding(true)}
            className="w-full py-4 text-sm text-gray-400 border-2 border-dashed border-gray-200 rounded-lg hover:border-blue-300 hover:text-blue-500 transition-colors"
          >
            + Add Card
          </button>
        )}
      </div>
    </div>
  );
};
