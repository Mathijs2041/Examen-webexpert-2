export function getIngredients(recipe) {
    if (!recipe) {
        return [];
    }

    const ingredients = [];

    for (let index = 1; index <= 20; index += 1) {
        const ingredient = recipe[`strIngredient${index}`];
        const measure = recipe[`strMeasure${index}`];

        if (ingredient && ingredient.trim()) {
            ingredients.push({
                id: `${recipe.idMeal}-${index}`,
                name: ingredient.trim(),
                measure: measure ? measure.trim() : '',
            });
        }
    }

    return ingredients;
}