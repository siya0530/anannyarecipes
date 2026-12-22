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
    },

    "Cooker Chicken": {
        "chicken (grams)": 250,
        "onions": 2,
        "tomatoes": 1,
        "ginger-garlic paste (tsp)": 2,
        "yogurt (tbsp)": 1 
    },

    "Chilli": {
        "beef (lb)": 1,
        "onions": 1,
        "garlic cloves": 2,
        "tomato paste (tbsp)": 2,
        "broth (cups)": 3,
        "butter (tbsp)": 2,
        "black beans (cans)": 1,
        "shredded cheese (cups)": 1,
        "tortilla chips (bags)": 0.5,
        "sour cream (cups)": 0.5
    },

    "Nachos": {
        "chipotle peppers in adobo (cans)": 1,
        "black beans (cans)": 1,
        "onions": 1/2,
        "red peppers": 1/2,
        "tortilla chips (bags)": 1/5,
        "shredded cheese (cups)": 3,
        "salsa (cans)": 1,
        "avocados": 1,
        "tomatoes": 1/2,
        "sour cream (cups)": 0.5
    },

    "Shakshuka": {
        "eggs": 2,
        "tomato sauce (cans)": 0.5,
        "onions": 0.5,
        "garlic cloves": 2,
        "shredded cheese (cups)": 1,
        "bread slices": 1
    },

    "Beef Shawarma Roll": {
        "beef (lb)": 1,
        "pitas": 5,
        "red onions": 1,
        "tomatoes": 1,
        "garlic cloves": 4,
        "onions": 1
    },

    "Lebanese Chicken and Potatoes": {
        "chicken thighs": 8,
        "lemons": 1,
        "potatoes": 2,
        "chicken broth (cups)": 2
    },

    "Shrimp Noodle Soup": {
        "shrimp (pieces)": 13,
        "vinegar (tbsp)": 2,
        "soy sauce (tbsp)": 3,
        "chicken broth (cups)": 4,
        "mushrooms (cups)": 2,
        "cornstarch (tbsp)": 2,
        "rice noodles (grams)": 150
    }

};

// Clean ingredient names
function cleanIngredientName(ingredient) {
    return ingredient
        .replace(/\s*\([^)]*\)/g, "")
        .trim()
        .toLowerCase();
}

// Find matching recipes
function findRecipe(availableIngredients) {

    const recommendations = {};

    const available = new Set(
        availableIngredients.map(cleanIngredientName)
    );

    for (const [recipe, ingredients] of Object.entries(recipes)) {

        const required = Object.keys(ingredients);

        const matched = required.filter(ingredient =>
            available.has(cleanIngredientName(ingredient))
        );

        const missing = required.filter(ingredient =>
            !available.has(cleanIngredientName(ingredient))
        );

        const matchPercentage =
            (matched.length / required.length) * 100;

        if (matchPercentage >= 50) {

            recommendations[recipe] = {
                matched,
                missing,
                percentage: matchPercentage
            };
        }
    }

    return Object.fromEntries(
        Object.entries(recommendations)
            .sort((a, b) => b[1].percentage - a[1].percentage)
    );
}

// Get all ingredients
const allIngredients = [
    ...new Set(
        Object.values(recipes)
            .flatMap(ingredients => Object.keys(ingredients))
    )
];

// HTML elements
const ingredientList = document.getElementById("ingredient-list");
const findButton = document.getElementById("find-recipes");
const recipeResults = document.getElementById("recipe-results");

// Generate ingredient checkboxes
allIngredients.forEach(ingredient => {

    const label = document.createElement("label");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = ingredient;

    const text = document.createElement("span");
    text.textContent = cleanIngredientName(ingredient);

    label.appendChild(checkbox);
    label.appendChild(text);

    ingredientList.appendChild(label);
});

// Find recipes button
findButton.addEventListener("click", function () {

    const selectedIngredients = Array.from(
        ingredientList.querySelectorAll("input:checked")
    ).map(checkbox => checkbox.value);

    recipeResults.innerHTML = "";

    if (selectedIngredients.length === 0) {
        recipeResults.textContent = "No ingredients selected.";
        return;
    }

    const recommendations = findRecipe(selectedIngredients);

    if (Object.keys(recommendations).length === 0) {
        recipeResults.textContent =
            "No recipes found. To order in, use this Uber Eats gift card code: UPAJYR7HKDK9VZ33";
        return;
    }

    const heading = document.createElement("h2");
    heading.textContent = "Recommended Recipes";
    recipeResults.appendChild(heading);

    // Display recommendations
    for (const [recipe, details] of Object.entries(recommendations)) {

        const recipeDiv = document.createElement("div");

        const recipeName = document.createElement("h3");
        recipeName.textContent = recipe;

        const percentage = document.createElement("p");
        percentage.textContent =
            `Match: ${details.percentage.toFixed(0)}%`;

        const missing = document.createElement("p");
        missing.textContent =
            "Missing ingredients: " +
            (details.missing.length > 0
                ? details.missing.join(", ")
                : "You have everything.");

        recipeDiv.appendChild(recipeName);
        recipeDiv.appendChild(percentage);
        recipeDiv.appendChild(missing);

        recipeResults.appendChild(recipeDiv);
    }

});
