import { useState, FormEvent } from "react";
import { Plus } from "lucide-react";

interface TodoInputProps {
  onAdd: (text: string) => void;
}

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [text, setText] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text);
      setText("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <div className="relative flex-1">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
          className="w-full px-5 py-3.5 bg-white rounded-xl border border-gray-200 shadow-sm
                     placeholder:text-gray-400 text-gray-700 text-base
                     focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent
                     transition-all duration-200"
        />
      </div>
      <button
        type="submit"
        disabled={!text.trim()}
        className="px-5 py-3.5 bg-violet-600 text-white rounded-xl font-medium
                   hover:bg-violet-700 active:scale-95
                   disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100
                   shadow-sm shadow-violet-200 hover:shadow-md hover:shadow-violet-200
                   transition-all duration-200 flex items-center gap-2"
      >
        <Plus size={20} />
        <span className="hidden sm:inline">Add</span>
      </button>
    </form>
  );
}
