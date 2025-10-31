import * as React from "react"
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react"
import { cn } from "@/lib/utils"

export function Pagination({ currentPage, totalPages, onPageChange }) {
  const pages = []
  const maxShown = 5
  let start = Math.max(1, currentPage - 2)
  let end = Math.min(totalPages, start + maxShown - 1)

  if (end - start < maxShown - 1) {
    start = Math.max(1, end - maxShown + 1)
  }

  for (let i = start; i <= end; i++) {
    pages.push(i)
  }

  return (
    <nav className="flex items-center justify-center gap-2 mt-4 select-none">
     
      <button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className={cn(
          "p-2 rounded-full transition-colors border border-slate-700",
          "bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed"
        )}
      >
        <ChevronLeft className="w-4 h-4 text-white" />
      </button>

      
      {start > 1 && (
        <>
          <PageBtn page={1} currentPage={currentPage} onPageChange={onPageChange} />
          <Dots />
        </>
      )}

      
      {pages.map((page) => (
        <PageBtn
          key={page}
          page={page}
          currentPage={currentPage}
          onPageChange={onPageChange}
        />
      ))}

    
      {end < totalPages && (
        <>
          <Dots />
          <PageBtn page={totalPages} currentPage={currentPage} onPageChange={onPageChange} />
        </>
      )}

      <button
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className={cn(
          "p-2 rounded-full transition-colors border border-slate-700",
          "bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed"
        )}
      >
        <ChevronRight className="w-4 h-4 text-white" />
      </button>
    </nav>
  )
}

function PageBtn({ page, currentPage, onPageChange }) {
  const active = page === currentPage
  return (
    <button
      onClick={() => onPageChange(page)}
      className={cn(
        "w-9 h-9 flex items-center justify-center rounded-full text-sm font-medium transition-all border border-slate-700",
        active
          ? "bg-emerald-500 text-black shadow-lg scale-105"
          : "bg-slate-800 text-white hover:bg-slate-700"
      )}
    >
      {page}
    </button>
  )
}

function Dots() {
  return (
    <div className="w-8 h-9 flex items-center justify-center text-gray-400">
      <MoreHorizontal className="w-4 h-4" />
    </div>
  )
}
