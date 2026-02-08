import React from 'react';
import { KanbanBoard } from '../features/kanban/components/KanbanBoard';

export const KanbanPage: React.FC = () => {
  return (
    <div className="h-full w-full p-8 overflow-hidden flex flex-col items-center">
      <div className="w-full max-w-6xl h-full">
        <KanbanBoard />
      </div>
    </div>
  );
};
