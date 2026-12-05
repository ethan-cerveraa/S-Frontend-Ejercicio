import type { CharactersApiResponse } from "@/types/character";
const BASE_URL = "https://rickandmortyapi.com/api";
export interface FetchCharactersParams {
    page?: number;
    name?: string;
}

export async function fetchCharacters({page = 1, name = "",}: FetchCharactersParams = {}): Promise<CharactersApiResponse> {
    const params = new URLSearchParams();
    params.set("page", String(page));

    const trimmedName = name.trim();
    if (trimmedName.length > 0) {
        params.set("name", trimmedName);
    }

    const response = await fetch(`${BASE_URL}/character?${params.toString()}`);
    if (response.status === 404) {
        return {
            info: {
                count: 0,
                pages: 0,
                next: null,
                prev: null,
            },
            results: [],
        };
    }

    if (!response.ok) {
        throw new Error(`Error al obtener personajes (${response.status})`);
    }

    const data: CharactersApiResponse = await response.json();
    return data;
}