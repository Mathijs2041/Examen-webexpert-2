import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = 'recipemate_favorites';
const RECIPES_CACHE_KEY = 'recipemate_recipes_cache';

export async function getFavoritesFromStorage() {
    const json = await AsyncStorage.getItem(FAVORITES_KEY);
    return json ? JSON.parse(json) : [];
}

export async function saveFavoritesToStorage(favorites) {
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

export async function clearFavoritesFromStorage() {
    await AsyncStorage.removeItem(FAVORITES_KEY);
}

export async function getRecipesCache() {
    const json = await AsyncStorage.getItem(RECIPES_CACHE_KEY);
    return json ? JSON.parse(json) : null;
}

export async function saveRecipesCache(recipes) {
    await AsyncStorage.setItem(
        RECIPES_CACHE_KEY,
        JSON.stringify({
            savedAt: new Date().toISOString(),
            recipes,
        })
    );
}

export async function clearRecipesCache() {
    await AsyncStorage.removeItem(RECIPES_CACHE_KEY);
}

export async function clearAppCache() {
    await clearRecipesCache();
}