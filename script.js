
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


// website sections

function showSection(sectionName) {

    const sections = ["database", "grocery", "finder"];

    sections.forEach(section => {
        document.getElementById(section).hidden =
            section !== sectionName;
    });
}


// display recipes

function displayRecipes() {

    const display = document.getElementById("recipeDisplay");

    display.innerHTML = "";

    for (const [recipe, ingredients] of Object.entries(recipes)) {

        let html = `<div class="recipe-card">`;
        html += `<h3>${recipe}</h3>`;
        html += `<ul>`;

        for (const [ingredient, quantity] of
            Object.entries(ingredients)) {

            html += `<li>${ingredient}: ${quantity}</li>`;
        }

        html += `</ul></div>`;

        display.innerHTML += html;
    }
}


// selecting recipes

function displayRecipeCheckboxes() {

    const container =
        document.getElementById("recipeCheckboxes");

    container.innerHTML = "";

    for (const recipe of Object.keys(recipes)) {

        container.innerHTML += `
            <label class="recipe-option">
                <input type="checkbox" value="${recipe}">
                ${recipe}
            </label>
        `;
    }
}


// grocery list generator 

function generateGroceryList() {

    const selectedRecipes = [
        ...document.querySelectorAll(
            "#recipeCheckboxes input:checked"
        )
    ].map(checkbox => checkbox.value);

    if (selectedRecipes.length === 0) {
        document.getElementById("groceryResults").innerHTML =
            "<p>Please select at least one recipe.</p>";
        return;
    }

    const groceryList = makeGroceryList(selectedRecipes);

    let html = "<h3>Your Grocery List</h3><ul>";

    for (const [ingredient, quantity] of
        Object.entries(groceryList)) {

        html += `<li>${ingredient}: ${quantity}</li>`;
    }

    html += "</ul>";

    document.getElementById("groceryResults").innerHTML = html;
}


// recipe finder

function searchRecipes() {

    const input = document.getElementById(
        "availableIngredients"
    ).value;

    const availableIngredients = input
        .split(",")
        .map(item => item.trim())
        .filter(item => item.length > 0);

    const recommendations =
        findRecipe(availableIngredients);

    const results =
        document.getElementById("recipeResults");

    if (Object.keys(recommendations).length === 0) {
        results.innerHTML =
            "<p>No recipes found with more than 50% of their ingredients available.</p>";
        return;
    }

    let html = "<h3>Recommended Recipes</h3>";

    for (const [recipe, details] of
        Object.entries(recommendations)) {

        html += `
            <div class="recipe-card">
                <h3>${recipe}</h3>

                <p>
                    Match: ${details.percentage.toFixed(1)}%
                </p>

                <p><strong>Missing ingredients:</strong></p>

                <ul>
                    ${
                        details.missing.length
                        ? details.missing.map(item =>
                            `<li>${item}</li>`
                          ).join("")
                        : "<li>None!</li>"
                    }
                </ul>
            </div>
        `;
    }

    results.innerHTML = html;
}


displayRecipes();
displayRecipeCheckboxes();
