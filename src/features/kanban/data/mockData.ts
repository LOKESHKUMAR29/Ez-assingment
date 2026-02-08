import type { KanbanState } from '../types';

export const initialKanbanData: KanbanState = {
  columns: {
    todo: {
      id: 'todo',
      title: 'Todo',
      color: 'blue',
      cardIds: ['c1', 'c2'],
    },
    inProgress: {
      id: 'inProgress',
      title: 'In Progress',
      color: 'orange',
      cardIds: ['c3'],
    },
    done: {
      id: 'done',
      title: 'Done',
      color: 'green',
      cardIds: ['c4', 'c5'],
    },
  },
  cards: {
    c1: { id: 'c1', title: 'Research Architecture', columnId: 'todo' },
    c2: { id: 'c2', title: 'Setup Repo', columnId: 'todo' },
    c3: { id: 'c3', title: 'Implement Tree View', columnId: 'inProgress' },
    c4: { id: 'c4', title: ' Requirement Analysis', columnId: 'done' },
    c5: { id: 'c5', title: 'Project Kickoff', columnId: 'done' },
  },
  columnOrder: ['todo', 'inProgress', 'done'],
};
