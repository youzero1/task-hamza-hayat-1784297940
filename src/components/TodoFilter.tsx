import type { FilterType } from "../hooks/useTodos";

interface TodoFilterProps {
  filter: FilterType;
  onFilterChange: (f: FilterType) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

const filters: { key: FilterType; label: string }[] = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "completed", label: "Done" },
];

export default function TodoFilter({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  onClearCompleted,
}: TodoFilterProps) {
  return (
    <div className="flex items-center justify-between flex-wrap gap-3">
      {/* Filter Buttons */}
      <div className="flex bg-gray-100 rounded-lg p-1 gap-0.5">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => onFilterChange(f.key)}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all duration-200 ${
              filter === f.key
                ? "bg-white text-violet-600 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Info & Clear */}
      <div className="flex items-center gap-4 text-sm">
        <span className="text-gray-400">
          {activeCount} left
        </span>
        {completedCount > 0 && (
          <button
            onClick={onClearCompleted}
            className="text-red-400 hover:text-red-600 transition-colors font-medium"
          >
            Clear done ({completedCount})
          </button>
        )}
      </div>
    </div>
  );
}
