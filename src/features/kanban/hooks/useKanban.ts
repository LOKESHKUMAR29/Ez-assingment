import { useReducer, useCallback } from 'react';
import type { KanbanState, KanbanAction } from '../types';
import { 
  addCardToState, 
  deleteCardFromState, 
  updateCardTitleInState, 
  moveCardInState 
} from '../utils/kanban.utils';

const kanbanReducer = (state: KanbanState, action: KanbanAction): KanbanState => {
  switch (action.type) {
    case 'ADD_CARD':
      return addCardToState(state, action.payload.columnId, action.payload.title);
    case 'DELETE_CARD':
      return deleteCardFromState(state, action.payload.cardId);
    case 'UPDATE_CARD':
      return updateCardTitleInState(state, action.payload.cardId, action.payload.title);
    case 'MOVE_CARD':
      return moveCardInState(
        state,
        action.payload.activeId,
        action.payload.activeColumnId,
        action.payload.overColumnId,
        action.payload.activeIndex,
        action.payload.overIndex
      );
    default:
      return state;
  }
};

export const useKanban = (initialData: KanbanState) => {
  const [state, dispatch] = useReducer(kanbanReducer, initialData);

  const addCard = useCallback((columnId: string, title: string) => 
    dispatch({ type: 'ADD_CARD', payload: { columnId, title } }), []);

  const deleteCard = useCallback((cardId: string) => 
    dispatch({ type: 'DELETE_CARD', payload: { cardId } }), []);

  const updateCard = useCallback((cardId: string, title: string) => 
    dispatch({ type: 'UPDATE_CARD', payload: { cardId, title } }), []);

  const moveCard = useCallback((
    activeId: string, activeColumnId: string, overColumnId: string, activeIndex: number, overIndex: number
  ) => 
    dispatch({ type: 'MOVE_CARD', payload: { activeId, activeColumnId, overColumnId, activeIndex, overIndex } }), []);

  return {
    state,
    addCard,
    deleteCard,
    updateCard,
    moveCard,
  };
};
