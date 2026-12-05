"use client";

import React from "react";
import { useCharacters } from "@/context/CharactersContext";

export function Pagination() {
    const { page, info, setPage, loading } = useCharacters();
    const totalPages = info.pages;

    if (totalPages <= 1) return null;

    const getPageNumbers = (): (number | "ellipsis")[] => {
        if (totalPages <= 7) {
            return Array.from({ length: totalPages }, (_, i) => i + 1);
        }

        const pages: (number | "ellipsis")[] = [1];
        const start = Math.max(2, page - 1);
        const end = Math.min(totalPages - 1, page + 1);

        if (start > 2) pages.push("ellipsis");
        for (let i = start; i <= end; i++) {
            pages.push(i);
        }
        if (end < totalPages - 1) pages.push("ellipsis");

        pages.push(totalPages);
        return pages;
    };

    const pageItems = getPageNumbers();

    return (
        <nav
            aria-label="Paginación de personajes"
            className="mt-8 flex flex-wrap items-center justify-center gap-1.5"
        >
            <button
                type="button"
                disabled={page <= 1 || loading}
                onClick={() => setPage(page - 1)}
                className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
                &lt;
            </button>

            {pageItems.map((item, idx) =>
                    item === "ellipsis" ? (
                        <span
                            key={`ellipsis-${idx}`}
                            className="px-2 py-1.5 text-sm text-gray-400"
                        >
            ...
          </span>
                    ) : (
                        <button
                            key={item}
                            type="button"
                            disabled={loading}
                            onClick={() => setPage(item)}
                            aria-current={page === item ? "page" : undefined}
                            className={`min-w-[2.25rem] rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                                page === item
                                    ? "bg-indigo-600 text-white shadow-sm"
                                    : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                            } disabled:opacity-50`}
                        >
                            {item}
                        </button>
                    )
            )}

            <button
                type="button"
                disabled={page >= totalPages || loading}
                onClick={() => setPage(page + 1)}
                className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
                &gt;
            </button>
        </nav>
    );
}