import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  DndContext,
  DragOverlay,
  useSensor,
  useSensors,
  PointerSensor,
  KeyboardSensor,
  closestCorners,
  type DragStartEvent,
  type DragEndEvent,
  defaultDropAnimationSideEffects,
  type DropAnimation,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { useKanban } from '../hooks/useKanban';
import { initialKanbanData } from '../data/mockData';
import { Column } from './Column';
import { Card } from './Card';
import type { Card as CardType } from '../types';

const dropAnimation: DropAnimation = {
  sideEffects: defaultDropAnimationSideEffects({
    styles: {
      active: { opacity: '0.5' },
    },
  }),
};

export const KanbanBoard: React.FC = () => {
  const { state, addCard, deleteCard, updateCard, moveCard } = useKanban(initialKanbanData);
  const [activeCard, setActiveCard] = useState<CardType | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const cardId = active.id as string;
    const card = state.cards[cardId];
    if (card) setActiveCard(card);
  };

  const handleDragOver = () => {
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveCard(null);

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeCardData = state.cards[activeId];
    if (!activeCardData) return;

    const activeColumnId = activeCardData.columnId;
    let overColumnId = '';
    let overIndex = 0;

    if (overId in state.columns) {
      overColumnId = overId;
      overIndex = state.columns[overId].cardIds.length;
    } else {
      const overCardData = state.cards[overId];
      if (overCardData) {
        overColumnId = overCardData.columnId;
        const overColumn = state.columns[overColumnId];
        overIndex = overColumn.cardIds.indexOf(overId);
      }
    }

    if (!overColumnId) return;

    const activeColumn = state.columns[activeColumnId];
    const activeIndex = activeColumn.cardIds.indexOf(activeId);
    
    if (activeId !== overId) {
      moveCard(activeId, activeColumnId, overColumnId, activeIndex, overIndex);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex h-full gap-6 overflow-x-auto pb-4 items-start">
        {state.columnOrder.map((columnId) => {
          const column = state.columns[columnId];
          const cards = column.cardIds.map((id) => state.cards[id]).filter(Boolean);
          return (
            <Column
              key={column.id}
              column={column}
              cards={cards}
              addCard={addCard}
              deleteCard={deleteCard}
              updateCard={updateCard}
            />
          );
        })}
      </div>

      {createPortal(
        <DragOverlay dropAnimation={dropAnimation}>
          {activeCard && (
            <div className="w-80">
              <Card
                card={activeCard}
                color={state.columns[activeCard.columnId].color}
                deleteCard={() => {}}
                updateCard={() => {}}
              />
            </div>
          )}
        </DragOverlay>,
        document.body
      )}
    </DndContext>
  );
};
