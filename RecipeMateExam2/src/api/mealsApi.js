const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

async function request(endpoint) {
    const response = await fetch(`${BASE_URL}${endpoint}`);

    if (!response.ok) {
        throw new Error('De server kon niet bereikt worden.');
    }

    return response.json();
}

export async function searchMeals(query = 'chicken') {
    const safeQuery = encodeURIComponent(query.trim() || 'chicken');
    const data = await request(`/search.php?s=${safeQuery}`);

    return data.meals || [];
}

export async function getMealById(id) {
    const safeId = encodeURIComponent(id);
    const data = await request(`/lookup.php?i=${safeId}`);

    if (!data.meals || data.meals.length === 0) {
        throw new Error('Recept niet gevonden.');
    }

    return data.meals[0];
}