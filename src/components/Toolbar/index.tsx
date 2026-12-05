"use client";

import React from "react";
import { useCharacters } from "@/context/CharactersContext";

export function Toolbar() {
    const {
        search,
        setSearch,
        showFavoritesOnly,
        setShowFavoritesOnly,
        favorites,
    } = useCharacters();

    return (
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-xs">
                <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Buscar por nombre..."
                    aria-label="Buscar personaje por nombre"
                    className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-900 placeholder-gray-400 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                />
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
                <button
                    type="button"
                    onClick={() => setShowFavoritesOnly(false)}
                    className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                        !showFavoritesOnly
                            ? "bg-indigo-600 text-white shadow-sm"
                            : "border border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                >
                    Personajes
                </button>

                <button
                    type="button"
                    onClick={() => setShowFavoritesOnly(true)}
                    className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                        showFavoritesOnly
                            ? "bg-indigo-600 text-white shadow-sm"
                            : "border border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                >
                    <span>Mis favoritos</span>
                    <span
                        className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                            showFavoritesOnly
                                ? "bg-white/20 text-white"
                                : "bg-indigo-50 text-indigo-700"
                        }`}
                    >
            {favorites.length}
          </span>
                </button>
            </div>
        </div>
    );
}