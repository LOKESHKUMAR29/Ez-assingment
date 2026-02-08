import React from 'react';
import { Layout as LayoutIcon } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';

export const MainLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between shadow-sm sticky top-0 z-50">
        <div className="flex items-center space-x-2 text-blue-600 font-bold text-lg">
          <LayoutIcon className="w-6 h-6" />
          <span>EZ Assignment Project</span>
        </div>
        
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          <NavLink 
            to="/tree" 
            className={({ isActive }) => 
              `px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                isActive 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50'
              }`
            }
          >
            Tree View
          </NavLink>
          <NavLink 
            to="/kanban" 
            className={({ isActive }) => 
              `px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                isActive 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50'
              }`
            }
          >
            Kanban Board
          </NavLink>
        </div>
      </nav>

      <main className="flex-1 flex overflow-hidden">
        <Outlet />
      </main>
    </div>
  );
};
