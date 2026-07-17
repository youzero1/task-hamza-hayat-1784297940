import { ClipboardList, PartyPopper, Inbox } from "lucide-react";
import type { FilterType } from "../hooks/useTodos";

interface EmptyStateProps {
  filter: FilterType;
  hasTodos: boolean;
}

export default function EmptyState({ filter, hasTodos }: EmptyStateProps) {
  if (!hasTodos) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 bg-violet-100 rounded-2xl flex items-center justify-center mb-4">
          <ClipboardList size={28} className="text-violet-500" />
        </div>
        <h3 className="text-lg font-semibold text-gray-700 mb-1">No todos yet</h3>
        <p className="text-gray-400 text-sm">Add your first task above to get started!</p>
      </div>
    );
  }

  if (filter === "active") {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-4">
          <PartyPopper size={28} className="text-green-500" />
        </div>
        <h3 className="text-lg font-semibold text-gray-700 mb-1">All done!</h3>
        <p className="text-gray-400 text-sm">You've completed all your tasks. Nice work!</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
        <Inbox size={28} className="text-gray-400" />
      </div>
      <h3 className="text-lg font-semibold text-gray-700 mb-1">No completed tasks</h3>
      <p className="text-gray-400 text-sm">Finish some tasks and they'll show up here.</p>
    </div>
  );
}
