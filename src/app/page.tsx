"use client";

import React from "react";
import { CharacterCard } from "@/components/CharacterCard";
import { CharacterModal } from "@/components/CharacterModal";
import { FavoritesSection } from "@/components/FavoritesSection";
import { Pagination } from "@/components/Pagination";
import { Toolbar } from "@/components/Toolbar";
import { useCharacters } from "@/context/CharactersContext";

export default function HomePage() {
  const { characters, loading, error, showFavoritesOnly, search } =
      useCharacters();

  return (
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Wubba lubba dub dub!
          </h1>
          <p className="mt-1 text-sm font-medium text-gray-600 sm:text-base">
              Base de datos de personajes de Rick y Morty
          </p>
        </header>

        <Toolbar />

        {showFavoritesOnly ? (
            <FavoritesSection />
        ) : (
            <>
              {error ? (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-center text-sm text-rose-700">
                    {error}
                  </div>
              ) : loading ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {Array.from({ length: 20 }).map((_, index) => (
                        <div
                            key={index}
                            className="animate-pulse rounded-xl border border-gray-200 bg-white p-3"
                        >
                          <div className="aspect-square w-full rounded-lg bg-gray-200" />
                          <div className="mt-3 h-4 w-2/3 rounded bg-gray-200" />
                        </div>
                    ))}
                  </div>
              ) : characters.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
                    <p className="text-sm font-medium text-gray-700">
                      No se encontraron personajes para &ldquo;{search}&rdquo;.
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Intenta con otro nombre.
                    </p>
                  </div>
              ) : (
                  <>
                    <section
                        aria-label="Lista de personajes"
                        className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
                    >
                      {characters.map((character) => (
                          <CharacterCard key={character.id} character={character} />
                      ))}
                    </section>

                    <Pagination />
                  </>
              )}
            </>
        )}

        <CharacterModal />
      </main>
  );
}