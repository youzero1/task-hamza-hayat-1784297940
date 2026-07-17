import { ListChecks } from "lucide-react";
import { useTodos } from "../hooks/useTodos";
import TodoInput from "../components/TodoInput";
import TodoItem from "../components/TodoItem";
import TodoFilter from "../components/TodoFilter";
import EmptyState from "../components/EmptyState";

export default function Home() {
  const {
    todos,
    allTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    activeCount,
    completedCount,
  } = useTodos();

  return (
    <div className="min-h-screen flex items-start justify-center px-4 py-12 sm:py-20">
      <div className="w-full max-w-xl">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-violet-600 rounded-xl flex items-center justify-center shadow-lg shadow-violet-200">
            <ListChecks size={22} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
              Todo App
            </h1>
            <p className="text-sm text-gray-400">Stay organized, get things done</p>
          </div>
        </div>

        {/* Input */}
        <div className="mb-6">
          <TodoInput onAdd={addTodo} />
        </div>

        {/* Filter Bar */}
        {allTodos.length > 0 && (
          <div className="mb-4">
            <TodoFilter
              filter={filter}
              onFilterChange={setFilter}
              activeCount={activeCount}
              completedCount={completedCount}
              onClearCompleted={clearCompleted}
            />
          </div>
        )}

        {/* Todo List */}
        {todos.length === 0 ? (
          <EmptyState filter={filter} hasTodos={allTodos.length > 0} />
        ) : (
          <div className="flex flex-col gap-2">
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="mt-10 text-center text-xs text-gray-300">
          Double-click or use the pencil icon to edit • Data saved in your browser
        </div>
      </div>
    </div>
  );
}
