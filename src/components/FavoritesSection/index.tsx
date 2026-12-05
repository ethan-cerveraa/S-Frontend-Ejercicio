"use client";

import React from "react";
import { CharacterCard } from "@/components/CharacterCard";
import { useCharacters } from "@/context/CharactersContext";

export function FavoritesSection() {
    const { favorites, setShowFavoritesOnly } = useCharacters();

    return (
        <section aria-label="Lista de favoritos" className="space-y-4">
            <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                <div>
                    <h2 className="text-lg font-semibold text-gray-900">Mis favoritos</h2>
                    <p className="text-xs text-gray-500">
                        {favorites.length}{" "}
                        {favorites.length === 1
                            ? "personaje guardado"
                            : "personajes guardados"}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => setShowFavoritesOnly(false)}
                    className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
                >
                    Volver a todos
                </button>
            </div>

            {favorites.length === 0 ? (
                <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-10 text-center">
                    <p className="text-sm font-medium text-gray-700">
                        Aún no tienes personajes en favoritos.
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                        Haz clic en la estrella de cualquier tarjeta para guardarlo aquí.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                    {favorites.map((character) => (
                        <CharacterCard key={character.id} character={character} />
                    ))}
                </div>
            )}
        </section>
    );
}