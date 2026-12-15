import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import type { iPaginationProps } from "../types";

const getPageNumbers = (currentPage: number, totalPages: number): (number | "...")[] => {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  if (currentPage <= 3) {
    return [1, 2, 3, "...", totalPages];
  }

  if (currentPage >= totalPages - 2) {
    return [1, "...", totalPages - 2, totalPages - 1, totalPages];
  }

  return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
};

const Pagination = (props: iPaginationProps) => {
  const { currentPage, totalPages, onPageChange } = props;
  if (!totalPages || totalPages <= 1) return null;

  const pages = getPageNumbers(currentPage, totalPages);

  return (
    <div className="flex items-center justify-center gap-2 py-2 text-sm">
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-1.5 text-text-secondary hover:text-text cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        aria-label="Previous page"
      >
        <IoChevronBack className="w-4 h-4" />
      </button>

      {pages.map((page, index) =>
        page === "..." ? (
          <span key={`ellipsis-${index}`}
            className="px-2 py-0.5 border border-border rounded text-xs text-text-secondary"
          >...</span>
        ) : (
          <button key={page} type="button"
            onClick={() => onPageChange(page)}
            className={`px-2 py-0.5 cursor-pointer transition-colors ${currentPage === page ? "text-primary font-semibold border-b-2 border-primary": "text-text-secondary hover:text-text"}`}
          >
            {page}
          </button>
        )
      )}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-1.5 text-text-secondary hover:text-text cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        aria-label="Next page"
      >
        <IoChevronForward className="w-4 h-4" />
      </button>
    </div>
  );
};

export default Pagination;
