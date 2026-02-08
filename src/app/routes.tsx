import { Navigate, type RouteObject } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { TreePage } from '../pages/TreePage';
import { KanbanPage } from '../pages/KanbanPage';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Navigate to="/kanban" replace /> },
      { path: 'tree', element: <TreePage /> },
      { path: 'kanban', element: <KanbanPage /> },
      { path: '*', element: <Navigate to="/kanban" replace /> },
    ],
  },
];
