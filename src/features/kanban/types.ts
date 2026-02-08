export interface Card {
  id: string;
  title: string;
  columnId: string;
}

export interface Column {
  id: string;
  title: string;
  color: 'blue' | 'orange' | 'green';
  cardIds: string[];
}

export interface KanbanState {
  columns: Record<string, Column>;
  cards: Record<string, Card>;
  columnOrder: string[];
}

export type KanbanAction =
  | { type: 'ADD_CARD'; payload: { columnId: string; title: string } }
  | { type: 'DELETE_CARD'; payload: { cardId: string } }
  | { type: 'UPDATE_CARD'; payload: { cardId: string; title: string } }
  | { type: 'MOVE_CARD'; payload: { activeId: string; activeColumnId: string; overColumnId: string; activeIndex: number; overIndex: number } };
