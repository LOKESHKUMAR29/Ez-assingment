# Project Overview

This project contains two independent UI components implemented as part of the assignment:

*   **Tree View Component**
*   **Kanban Board Component**

Both are built within the same React + TypeScript application and are accessible through separate routes.

## Tech Stack

*   **React 18**
    Used for building reusable, component-based UI. Functional components and hooks are used throughout the project.
*   **TypeScript**
    Provides strong typing, better maintainability, and safer state management. Strict mode is enabled to ensure type safety.
*   **Tailwind CSS**
    Used for styling. It allows rapid UI development with consistent spacing, layout, and responsive design.
*   **@dnd-kit**
    Used for drag-and-drop functionality in both Tree View and Kanban Board. It provides flexibility and better control compared to native HTML5 drag and drop.
*   **React Router**
    Used to manage routing between the Tree View and Kanban pages.
*   **useReducer**
    Used for managing complex state updates in a predictable and scalable way.

## Routing Structure

The project contains two main routes:

*   **/tree**
    Displays the Tree View component. This page demonstrates hierarchical data rendering, nested state updates, lazy loading, and drag-and-drop within a tree structure.
*   **/kanban**
    Displays the Kanban Board component. This page demonstrates normalized state management, column-based drag-and-drop, inline editing, and responsive layout handling.

**The default route redirects to /kanban.**

## Design Approach

Both features are implemented inside the same project but isolated by feature folders. This keeps the code modular and scalable while maintaining a clean separation of concerns.

Each feature manages its own:
*   Components
*   Hooks
*   Utilities
*   Mock data
*   Types

This structure makes the project easy to extend and maintain.
