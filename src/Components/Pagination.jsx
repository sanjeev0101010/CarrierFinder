import React from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  return (
    <div className="flex justify-center items-center space-x-2 mt-6">
      {/* Previous button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`flex items-center px-3 py-2 border rounded-lg text-sm font-medium
          ${currentPage === 1 
            ? "bg-gray-200 text-gray-400 cursor-not-allowed" 
            : "bg-white hover:bg-gray-100 text-gray-700 border-gray-300"
          }`}
      >
        <FaChevronLeft className="mr-1" /> Prev
      </button>

      {/* Page numbers */}
      {[...Array(totalPages)].map((_, index) => {
        const page = index + 1;
        return (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`px-3 py-2 rounded-lg text-sm font-medium border 
              ${
                currentPage === page
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-700 hover:bg-gray-100 border-gray-300"
              }`}
          >
            {page}
          </button>
        );
      })}

      {/* Next button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`flex items-center px-3 py-2 border rounded-lg text-sm font-medium
          ${currentPage === totalPages 
            ? "bg-gray-200 text-gray-400 cursor-not-allowed" 
            : "bg-white hover:bg-gray-100 text-gray-700 border-gray-300"
          }`}
      >
        Next <FaChevronRight className="ml-1" />
      </button>
    </div>
  );
};

export default Pagination;
