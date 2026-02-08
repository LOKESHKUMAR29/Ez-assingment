import type { KanbanState, Card } from '../types';
import { arrayMove } from '@dnd-kit/sortable';

export const addCardToState = (state: KanbanState, columnId: string, title: string): KanbanState => {
  const newCardId = Math.random().toString(36).substr(2, 9);
  const newCard: Card = { id: newCardId, title, columnId };

  return {
    ...state,
    cards: { ...state.cards, [newCardId]: newCard },
    columns: {
      ...state.columns,
      [columnId]: {
        ...state.columns[columnId],
        cardIds: [newCardId, ...state.columns[columnId].cardIds], 
      },
    },
  };
};

export const deleteCardFromState = (state: KanbanState, cardId: string): KanbanState => {
  const card = state.cards[cardId];
  if (!card) return state;

  const { [cardId]: deleted, ...remainingCards } = state.cards;
  
  return {
    ...state,
    cards: remainingCards,
    columns: {
      ...state.columns,
      [card.columnId]: {
        ...state.columns[card.columnId],
        cardIds: state.columns[card.columnId].cardIds.filter((id) => id !== cardId),
      },
    },
  };
};

export const updateCardTitleInState = (state: KanbanState, cardId: string, title: string): KanbanState => {
  if (!state.cards[cardId]) return state;
  return {
    ...state,
    cards: {
      ...state.cards,
      [cardId]: { ...state.cards[cardId], title },
    },
  };
};

export const moveCardInState = (
  state: KanbanState,
  activeId: string,
  activeColumnId: string,
  overColumnId: string,
  activeIndex: number,
  overIndex: number
): KanbanState => {
  if (activeColumnId === overColumnId) {
    const column = state.columns[activeColumnId];
    return {
      ...state,
      columns: {
        ...state.columns,
        [activeColumnId]: {
          ...column,
          cardIds: arrayMove(column.cardIds, activeIndex, overIndex),
        },
      },
    };
  }

  const startColumn = state.columns[activeColumnId];
  const endColumn = state.columns[overColumnId];

  const newStartCardIds = [...startColumn.cardIds];
  newStartCardIds.splice(activeIndex, 1);

  const newEndCardIds = [...endColumn.cardIds];
  newEndCardIds.splice(overIndex, 0, activeId);

  return {
    ...state,
    cards: {
      ...state.cards,
      [activeId]: { ...state.cards[activeId], columnId: overColumnId },
    },
    columns: {
      ...state.columns,
      [activeColumnId]: { ...startColumn, cardIds: newStartCardIds },
      [overColumnId]: { ...endColumn, cardIds: newEndCardIds },
    },
  };
};
