"use client";

import React, { useEffect } from "react";
import { useCharacters } from "@/context/CharactersContext";

export function CharacterModal() {
    const { selectedCharacter, closeModal, toggleFavorite, isFavorite } =
        useCharacters();

    useEffect(() => {
        if (!selectedCharacter) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                closeModal();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [selectedCharacter, closeModal]);

    if (!selectedCharacter) return null;

    const favorite = isFavorite(selectedCharacter.id);

    return (
        <div
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-character-name"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-md rounded-2xl bg-white p-5 shadow-xl"
            >
                <div className="mb-4 flex items-center justify-between">
                    <button
                        type="button"
                        onClick={() => toggleFavorite(selectedCharacter)}
                        className="rounded-lg border border-gray-200 px-3 py-1 text-xs font-medium text-gray-700 transition hover:bg-gray-50"
                    >
                        {favorite ? "★ En favoritos" : "☆ Marcar favorito"}
                    </button>

                    <button
                        type="button"
                        onClick={closeModal}
                        className="rounded-lg bg-rose-500 px-3 py-1 text-xs font-semibold text-white transition hover:bg-rose-600"
                    >
                        CERRAR ✕
                    </button>
                </div>

                <div className="flex flex-col items-center text-center">
                    <img
                        src={selectedCharacter.image}
                        alt={selectedCharacter.name}
                        className="h-44 w-44 rounded-xl object-cover shadow-sm"
                    />

                    <h3
                        id="modal-character-name"
                        className="mt-4 text-xl font-bold text-gray-900"
                    >
                        {selectedCharacter.name}
                    </h3>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                    <div className="rounded-lg bg-sky-50 px-3 py-2 text-sky-900">
                        <span className="font-semibold">Estado:</span>{" "}
                        {selectedCharacter.status}
                    </div>

                    <div className="rounded-lg bg-indigo-50 px-3 py-2 text-indigo-900">
                        <span className="font-semibold">Género:</span>{" "}
                        {selectedCharacter.gender}
                    </div>

                    <div className="rounded-lg bg-emerald-50 px-3 py-2 text-emerald-900">
                        <span className="font-semibold">Especie:</span>{" "}
                        {selectedCharacter.species}
                    </div>

                    <div className="rounded-lg bg-amber-50 px-3 py-2 text-amber-900">
                        <span className="font-semibold">Origen:</span>{" "}
                        {selectedCharacter.origin.name}
                    </div>

                    <div className="col-span-2 rounded-lg bg-orange-50 px-3 py-2 text-orange-900">
                        <span className="font-semibold">Ubicación:</span>{" "}
                        {selectedCharacter.location.name}
                    </div>
                </div>
            </div>
        </div>
    );
}