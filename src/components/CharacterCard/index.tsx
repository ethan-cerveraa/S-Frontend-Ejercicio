"use client";

import React from "react";
import { useCharacters } from "@/context/CharactersContext";
import type { Character } from "@/types/character";

interface CharacterCardProps {
    character: Character;
}

export function CharacterCard({ character }: CharacterCardProps) {
    const { openModal, toggleFavorite, isFavorite } = useCharacters();
    const favorite = isFavorite(character.id);

    const handleFavoriteClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        toggleFavorite(character);
    };

    return (
        <article
            onClick={() => openModal(character)}
            className="group cursor-pointer rounded-xl border border-gray-200 bg-white p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
        >
            <div className="aspect-square w-full overflow-hidden rounded-lg bg-gray-100">
                <img
                    src={character.image}
                    alt={character.name}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
            </div>

            <div className="mt-3 flex items-center justify-between gap-2">
                <h2 className="truncate text-sm font-semibold text-gray-900" title={character.name}>
                    {character.name}
                </h2>

                <button
                    type="button"
                    onClick={handleFavoriteClick}
                    aria-label={favorite ? "Quitar de favoritos" : "Agregar a favoritos"}
                    className="shrink-0 rounded-md p-1 text-lg leading-none transition hover:bg-gray-100"
                >
          <span className={favorite ? "text-amber-400" : "text-gray-400"}>
            {favorite ? "★" : "☆"}
          </span>
                </button>
            </div>
        </article>
    );
}