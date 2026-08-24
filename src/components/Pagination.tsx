import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps{
    page: number
    setPage: React.Dispatch<React.SetStateAction<number>>
}

export const Pagination: React.FC<PaginationProps> = ({page, setPage}) => {
    return (
    <div className="flex items-center justify-between pt-6">
      <button
        disabled={page === 1}
        onClick={() => setPage(prev => Math.max(prev - 1, 1))}
        className="px-4 py-2 border rounded-lg bg-white text-slate-700 font-medium disabled:opacity-50 flex items-center gap-1 hover:bg-slate-50"
      >
        <ChevronLeft className="w-4 h-4" /> Previous
      </button>
      <span className="text-sm font-semibold text-slate-600">Page {page}</span>
      <button
        onClick={() => setPage(prev => prev + 1)}
        className="px-4 py-2 border rounded-lg bg-white text-slate-700 font-medium flex items-center gap-1 hover:bg-slate-50"
      >
        Next <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}