import React from 'react';
import { TreeView } from '../features/tree/components/TreeView';
import { initialTreeData } from '../features/tree/data/mockData';

export const TreePage: React.FC = () => {
  return (
    <div className="flex justify-center p-8 w-full">
      <TreeView initialData={initialTreeData} />
    </div>
  );
};
