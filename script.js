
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

// Remove measurements from ingredient names

function cleanIngredientName(ingredient) {
    return ingredient.replace(/\s*\([^)]*\)/g, "");
}

function findRecipe(availableIngredients) {

    const recommendations = {};

    // case-insensitive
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

// get ingredients from database
const allIngredients = [
    ...new Set(
        Object.values(recipes)
            .flatMap(ingredients => Object.keys(ingredients))
    )
];

// html elements
const ingredientList = document.getElementById("ingredient-list");
const findButton = document.getElementById("find-recipes");
const recipeResults = document.getElementById("recipe-results");

// checkboxes
allIngredients.forEach(ingredient => {

    const label = document.createElement("label");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = ingredient;

    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(" " + ingredient));

    ingredientList.appendChild(label);
    ingredientList.appendChild(document.createElement("br"));

});

// recipe finder button 
findButton.addEventListener("click", function () {

    const selectedIngredients = Array.from(
        ingredientList.querySelectorAll("input:checked")
    ).map(checkbox => checkbox.value);

    recipeResults.innerHTML = "";

    if (selectedIngredients.length === 0) {
        recipeResults.textContent = "Please select at least one ingredient!";
        return;
    }

    const recommendations = findRecipe(selectedIngredients);

    // results display 
    if (Object.keys(recommendations).length === 0) {
        recipeResults.textContent = "No recipes found. Try selecting more ingredients!";
        return;
    }

    const heading = document.createElement("h2");
    heading.textContent = "Your Recommended Recipes";
    recipeResults.appendChild(heading);

    for (const [recipe, details] of Object.entries(recommendations)) {

        const recipeDiv = document.createElement("div");

        const recipeName = document.createElement("h3");
        recipeName.textContent = recipe;

        const percentage = document.createElement("p");
        percentage.textContent =
            `Match: ${details.percentage.toFixed(0)}%`;

        const matched = document.createElement("p");
        matched.textContent =
            "You have: " + details.matched.join(", ");

        const missing = document.createElement("p");
        missing.textContent =
            "Missing: " + details.missing.join(", ");

        recipeDiv.appendChild(recipeName);
        recipeDiv.appendChild(percentage);
        recipeDiv.appendChild(matched);
        recipeDiv.appendChild(missing);

        recipeResults.appendChild(recipeDiv);
    }

});
