
const recipes = {
    "Ricotta Pasta": {
        "butter (tbsp)": 2,
        "onions": 1,
        "garlic cloves": 2,
        "chilli oil (tbsp)": 1,
        "tomato paste (tbsp)": 1,
        "tomato sauce (cans)": 0.5,
        "pasta (cups)": 2,
        "broth (cups)": 2,
        "ricotta (tbsp)": 4,
        "cream (cups)": 0.25
    },

    "Miso Salmon": {
        "salmon (filets)": 3,
        "miso paste (tbsp)": 3,
        "soy sauce (tbsp)": 2,
        "brown sugar (tbsp)": 2,
        "vinegar (tbsp)": 1,
        "sesame oil (tsp)": 1
    },

    "Hot Honey Paneer": {
        "paneer (blocks)": 1,
        "honey (tbsp)": 6,
        "chilli oil (tbsp)": 3,
        "sriracha (tsp)": 1
    },

    "Garlic Steak Bites": {
        "steaks": 1,
        "butter (tbsp)": 2,
        "garlic cloves": 2
    },

    "Gochujang Pasta": {
        "garlic cloves": 2,
        "onions": 1,
        "mushrooms (cups)": 2,
        "butter (tbsp)": 2,
        "gochujang paste (tbsp)": 3,
        "cream (cups)": 1,
        "pasta (cups)": 2
    }
};


function makeGroceryList(selectedRecipes) {

    const groceryList = {};

    for (const recipe of selectedRecipes) {

        const ingredients = recipes[recipe];

        for (const [ingredient, quantity] of
            Object.entries(ingredients)) {

            groceryList[ingredient] =
                (groceryList[ingredient] || 0) + quantity;
        }
    }

    return groceryList;
}


function findRecipe(availableIngredients) {

    const recommendations = {};

    // Make ingredient comparisons case-insensitive
    const available = new Set(
        availableIngredients.map(item => item.trim().toLowerCase())
    );

    for (const [recipe, ingredients] of Object.entries(recipes)) {

        const required = Object.keys(ingredients);

        const matched = required.filter(ingredient =>
            available.has(ingredient.toLowerCase())
        );

        const missing = required.filter(ingredient =>
            !available.has(ingredient.toLowerCase())
        );

        const matchPercentage =
            (matched.length / required.length) * 100;

        if (matchPercentage > 50) {

            recommendations[recipe] = {
                matched: matched,
                missing: missing,
                percentage: matchPercentage
            };
        }
    }

    return recommendations;
}
