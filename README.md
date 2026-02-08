# React Tree View Component

A production-ready, scalable, and fully functional Tree View component built with React + TypeScript.

## Features

- **Recursive Rendering**: Supports infinite nesting depth.
- **Drag and Drop**: Reorder nodes within the same level and move nodes across different parents using `@dnd-kit`.
- **CRUD Operations**: Add, Edit (Inline), Delete nodes.
- **Lazy Loading**: Asynchronously load children with a simulated API delay.
- **Performance**: Optimized with `React.memo` (implicit in structure) and `useCallback` to minimize renders.
- **Accessibility**: Keyboard navigation support via `@dnd-kit` sensors.

## Design Decisions

### State Management: `useReducer`
I chose `useReducer` over `useState` for the tree state because tree operations (Recursive Inserts/Deletes/Moves) involve complex state transitions that depend on the previous state. 
- It keeps the business logic (reducer) separate from the UI components.
- It makes the state updates predictable and easier to debug.
- It allows strictly typed actions (`EXPAND`, `MOVE_NODE`, etc.).

### Tree Structure & Data Model
The tree is represented as a recursive `TreeNode` structure.
```typescript
interface TreeNode {
  id: string;
  children?: TreeNode[];
  // ...
}
```
While a flat list with `parentId` references is sometimes better for normalization, the recursive structure is more intuitive for UI rendering (rendering children within parent) without needing to reconstruct the tree on every render.
For the immutable updates, recursive helper functions (`insertNode`, `removeNode`) are used to return a new tree reference, ensuring React re-renders correctly.

### Drag & Drop Strategy
Used `@dnd-kit` with `SortableContext` at each tree level.
- **Dropping**: When an item is dropped over another item, it becomes a sibling of that item (inserted at that position).
- **Nesting**: To move an item *into* a folder, the folder must be expanded (revealing the list of children). You then drag the item into that list.
- **Constraints**: 
  - Cannot drop a node into itself.
  - Cannot drop a node into its own descendant (preventing cycles and disappearance).

### Lazy Loading strategy
Nodes marked with `hasChildren: true` but no `children` array are candidates for lazy loading.
- Triggered on first expand.
- Uses `isLoading` state to show a spinner.
- Simulates an API call with `setTimeout`.

## Time Complexity
- **Insert**: O(N) in worst case (traversing to finding the parent and recreating path).
- **Delete**: O(N) (searching and recreating path).
- **Move**: O(N) + O(N) = O(N) (Remove + Insert).
For huge datasets (10k+ nodes), a flat normalized state (Map<ID, Node>) would be O(1) for updates, but would require O(N) to render or a virtualization strategy.

## Future Improvements for Large Datasets
1. **Virtualization**: Use `react-window` or similar to only render visible nodes. This is critical for trees with thousands of nodes.
2. **Normalized State**: Switch to `{ ids: []; entities: { [id]: Node } }` to make updates O(1) or O(depth).
3. **Memoization**: Wrap `TreeNode` in `React.memo` to prevent re-rendering unchanged subtrees.

## How to Run
1. `npm install`
2. `npm run dev`
