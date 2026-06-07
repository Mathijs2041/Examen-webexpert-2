import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

import {
    getFavoritesFromStorage,
    saveFavoritesToStorage,
} from '../storage/asyncStorage';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
    const [favorites, setFavorites] = useState([]);
    const [favoritesLoading, setFavoritesLoading] = useState(true);

    useEffect(() => {
        async function loadFavorites() {
            try {
                const storedFavorites = await getFavoritesFromStorage();
                setFavorites(storedFavorites);
            } catch (error) {
                console.log('Favorieten laden mislukt:', error);
            } finally {
                setFavoritesLoading(false);
            }
        }

        loadFavorites();
    }, []);

    async function persistFavorites(nextFavorites) {
        setFavorites(nextFavorites);
        await saveFavoritesToStorage(nextFavorites);
    }

    async function addFavorite(recipe) {
        const alreadyExists = favorites.some((item) => item.idMeal === recipe.idMeal);

        if (alreadyExists) {
            return;
        }

        const favoriteRecipe = {
            idMeal: recipe.idMeal,
            strMeal: recipe.strMeal,
            strCategory: recipe.strCategory || 'Categorie onbekend',
            strArea: recipe.strArea || 'Regio onbekend',
            strMealThumb: recipe.strMealThumb,
            strInstructions: recipe.strInstructions || '',
        };

        const nextFavorites = [favoriteRecipe, ...favorites];
        await persistFavorites(nextFavorites);
    }

    async function removeFavorite(idMeal) {
        const nextFavorites = favorites.filter((item) => item.idMeal !== idMeal);
        await persistFavorites(nextFavorites);
    }

    function isFavorite(idMeal) {
        return favorites.some((item) => item.idMeal === idMeal);
    }

    async function toggleFavorite(recipe) {
        if (isFavorite(recipe.idMeal)) {
            await removeFavorite(recipe.idMeal);
            return;
        }

        await addFavorite(recipe);
    }

    const value = useMemo(
        () => ({
            favorites,
            favoritesLoading,
            addFavorite,
            removeFavorite,
            toggleFavorite,
            isFavorite,
        }),
        [favorites, favoritesLoading]
    );

    return (
        <FavoritesContext.Provider value={value}>
            {children}
        </FavoritesContext.Provider>
    );
}

export function useFavorites() {
    const context = useContext(FavoritesContext);

    if (!context) {
        throw new Error('useFavorites moet binnen FavoritesProvider gebruikt worden.');
    }

    return context;
}