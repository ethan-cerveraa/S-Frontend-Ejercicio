"use client";

import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";
import { fetchCharacters } from "@/services/rickAndMortyApi";
import type { ApiInfo, Character } from "@/types/character";

const FAVORITES_KEY = "rm_favorites_list";
interface CharactersContextValue {
    characters: Character[];
    favorites: Character[];
    info: ApiInfo;
    page: number;
    search: string;
    showFavoritesOnly: boolean;
    selectedCharacter: Character | null;
    loading: boolean;
    error: string | null;
    setPage: (page: number) => void;
    setSearch: (query: string) => void;
    setShowFavoritesOnly: (value: boolean) => void;
    openModal: (character: Character) => void;
    closeModal: () => void;
    toggleFavorite: (character: Character) => void;
    removeFavorite: (id: number) => void;
    isFavorite: (id: number) => boolean;
}

const CharactersContext = createContext<CharactersContextValue | undefined>(
    undefined
);

const EMPTY_INFO: ApiInfo = {
    count: 0,
    pages: 1,
    next: null,
    prev: null,
};

export function CharactersProvider({ children }: { children: React.ReactNode }) {
    const [characters, setCharacters] = useState<Character[]>([]);
    const [favorites, setFavorites] = useState<Character[]>([]);
    const [info, setInfo] = useState<ApiInfo>(EMPTY_INFO);
    const [page, setPageState] = useState(1);
    const [search, setSearchState] = useState("");
    const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
    const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(
        null
    );
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        try {
            const stored = localStorage.getItem(FAVORITES_KEY);
            if (!stored) return;
            const parsed = JSON.parse(stored) as Character[];
            if (Array.isArray(parsed)) {
                setFavorites(parsed);
            }
        } catch {
        }
    }, []);

    useEffect(() => {
        try {
            localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
        } catch {
        }
    }, [favorites]);

    useEffect(() => {
        let active = true;

        async function load() {
            setLoading(true);
            setError(null);

            try {
                const res = await fetchCharacters({ page, name: search });
                if (!active) return;
                setCharacters(res.results);
                setInfo(res.info);
            } catch (err) {
                if (!active) return;
                setError(err instanceof Error ? err.message : "Error al cargar datos");
                setCharacters([]);
            } finally {
                if (active) setLoading(false);
            }
        }

        load();

        return () => {
            active = false;
        };
    }, [page, search]);

    const setPage = useCallback((nextPage: number) => {
        setPageState(nextPage);
    }, []);

    const setSearch = useCallback((query: string) => {
        setSearchState(query);
        setPageState(1);
    }, []);

    const openModal = useCallback((character: Character) => {
        setSelectedCharacter(character);
    }, []);

    const closeModal = useCallback(() => {
        setSelectedCharacter(null);
    }, []);

    const toggleFavorite = useCallback((character: Character) => {
        setFavorites((prev) => {
            const exists = prev.some((c) => c.id === character.id);
            return exists
                ? prev.filter((c) => c.id !== character.id)
                : [...prev, character];
        });
    }, []);

    const removeFavorite = useCallback((id: number) => {
        setFavorites((prev) => prev.filter((c) => c.id !== id));
    }, []);

    const favoriteSet = useMemo(
        () => new Set(favorites.map((c) => c.id)),
        [favorites]
    );

    const isFavorite = useCallback(
        (id: number) => favoriteSet.has(id),
        [favoriteSet]
    );

    const value = useMemo(
        () => ({
            characters,
            favorites,
            info,
            page,
            search,
            showFavoritesOnly,
            selectedCharacter,
            loading,
            error,
            setPage,
            setSearch,
            setShowFavoritesOnly,
            openModal,
            closeModal,
            toggleFavorite,
            removeFavorite,
            isFavorite,
        }),
        [
            characters,
            favorites,
            info,
            page,
            search,
            showFavoritesOnly,
            selectedCharacter,
            loading,
            error,
            setPage,
            setSearch,
            setShowFavoritesOnly,
            openModal,
            closeModal,
            toggleFavorite,
            removeFavorite,
            isFavorite,
        ]
    );

    return (
        <CharactersContext.Provider value={value}>
            {children}
        </CharactersContext.Provider>
    );
}

export function useCharacters() {
    const ctx = useContext(CharactersContext);
    if (!ctx) {
        throw new Error("useCharacters debe usarse dentro de CharactersProvider");
    }
    return ctx;
}