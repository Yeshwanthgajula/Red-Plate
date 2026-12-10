"use strict";

function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _nonIterableSpread(); }

function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance"); }

function _iterableToArray(iter) { if (Symbol.iterator in Object(iter) || Object.prototype.toString.call(iter) === "[object Arguments]") return Array.from(iter); }

function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) { for (var i = 0, arr2 = new Array(arr.length); i < arr.length; i++) { arr2[i] = arr[i]; } return arr2; } }

var recipeSection = document.querySelector(".recipe-section");
var recipeSlider = document.querySelector(".trending-recipes-slider");
var cuisineDropdown = document.getElementById("cuisines");
var mealsDropdown = document.getElementById("meals");
var levelsDropdown = document.getElementById("levels");
var ratingsDropdown = document.getElementById("ratings");
var searchField = document.getElementById("search-field");
var api = "https://dummyjson.com/recipes?limit=50";
var allRecipes = [];
var favouriteRecipes = [];

function extractingRecipeData() {
  var res, _ref, recipes;

  return regeneratorRuntime.async(function extractingRecipeData$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _context.next = 3;
          return regeneratorRuntime.awrap(fetch(api));

        case 3:
          res = _context.sent;
          _context.next = 6;
          return regeneratorRuntime.awrap(res.json());

        case 6:
          _ref = _context.sent;
          recipes = _ref.recipes;
          allRecipes = recipes;
          recipeSection.innerHTML = allRecipes.map(function (item) {
            return createCard(item);
          }).join(" ");
          recipeSlider.innerHTML = allRecipes.map(function (item) {
            return createCard(item);
          }).join(" ");
          dropdownOptions();
          _context.next = 17;
          break;

        case 14:
          _context.prev = 14;
          _context.t0 = _context["catch"](0);
          recipeSection.innerHTML = _context.t0;

        case 17:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 14]]);
}

function createCard(item) {
  return "\n       <div class=\"card\" onclick=\"displaySoloRecipe(".concat(item.id, ")\">\n        <div class=\"img-section\">\n          <p class=\"recipe-level\">").concat(item.difficulty, "</p>\n          <img src=").concat(item.image, " alt=").concat(item.name, ">\n          <p class=\"wishlist\" onclick=\"event.stopPropagation(); addToFavourites(").concat(item.id, ")\">\n            <i class=\"fa-solid fa-heart\"></i>\n          </p>\n        </div>\n        <div class=\"cuisine-rating\">\n          <p class=\"recipe-cuisine\">").concat(item.cuisine, "</p>\n          <p class=\"recipe-rating\"><i class=\"fa-solid fa-star\"></i> ").concat(item.rating, "</p>\n        </div>\n        <h1 class=\"recipe-title\">").concat(item.name, "</h1>\n        <div class=\"duration\">\n          <p>").concat(item.prepTimeMinutes + item.cookTimeMinutes, "m <br> Total</p>\n          <p>").concat(item.caloriesPerServing, " <br> Cal</p>\n          <p>").concat(item.mealType[0], " <br> Meal</p>\n        </div>\n        <div class=\"tags\">\n          <p>").concat(item.tags[0], "</p>\n            <p>").concat(item.tags[1], "</p>\n        </div>\n      </div>\n      ");
}

function displaySoloRecipe(id) {
  var selectedRecipe = allRecipes.find(function (item) {
    return item.id === id;
  });
  var soloRecipeSection = document.getElementById("solo-recipe");
  soloRecipeSection.innerHTML = "\n       <div class=\"solo-recipe-image-section\">\n      <img src=".concat(selectedRecipe.image, " alt=").concat(selectedRecipe.name, ">\n      <p id=\"close-btn\">x</p>\n      <div class=\"solo-recipe-title\">\n        <p>").concat(selectedRecipe.cuisine, " - ").concat(selectedRecipe.difficulty, "</p>\n        <h1>").concat(selectedRecipe.name, "</h1>\n      </div>\n    </div>\n    <div class=\"solo-recipe-numbers\">\n      <aside>\n        <h1>").concat(selectedRecipe.prepTimeMinutes, "m</h1>\n        <p>PREP</p>\n      </aside>\n      <aside>\n        <h1>").concat(selectedRecipe.cookTimeMinutes, "m</h1>\n        <p>COOK</p>\n      </aside>\n      <aside>\n        <h1>").concat(selectedRecipe.servings, "</h1>\n        <p>SERVINGS</p>\n      </aside>\n      <aside>\n        <h1>").concat(selectedRecipe.caloriesPerServing, "</h1>\n        <p>CALORIES</p>\n      </aside>\n      <aside>\n        <h1><i class=\"fa-solid fa-star\"></i> ").concat(selectedRecipe.rating, "</h1>\n        <p>").concat(selectedRecipe.reviewCount, "</p>\n      </aside>\n    </div>\n    <div class=\"solo-ingredients-instructions\">\n      <aside class=\"ingredients\">\n        <h1>Ingredients</h1>\n        <ul type=\"disc\">\n         ").concat(selectedRecipe.ingredients.map(function (ing) {
    return "<li>".concat(ing, "</li>");
  }).join(" "), "\n        </ul>\n      </aside>\n      <aside class=\"instructions\">\n        <h1>Instructions</h1>\n        <ol type=\"1\">\n             ").concat(selectedRecipe.instructions.map(function (ins) {
    return "<li>".concat(ins, "</li>");
  }).join(" "), "\n        </ol>\n      </aside>\n    </div>\n    <div class=\"tags-fav\">\n      <aside>\n           ").concat(selectedRecipe.tags.map(function (tag) {
    return "<p>".concat(tag, "</p>");
  }).join(" "), "\n      </aside>\n    </div>\n  ");
  soloRecipeSection.classList.add("show-recipe");
  document.getElementById("close-btn").addEventListener("click", function () {
    soloRecipeSection.classList.remove("show-recipe");
  });
}

function addToFavourites(id) {
  var selectedRecipe = allRecipes.find(function (item) {
    return item.id === id;
  });
  var alreadyExists = favouriteRecipes.find(function (item) {
    return item.id === id;
  });

  if (alreadyExists) {
    favouriteRecipes = favouriteRecipes.filter(function (item) {
      return item.id !== id;
    });
  } else {
    favouriteRecipes.push(selectedRecipe);
  }

  displayFavouriteRecipes();
}

function displayFavouriteRecipes() {
  var favRecipeSection = document.querySelector(".fav-item-section");

  if (favouriteRecipes.length === 0) {
    favRecipeSection.innerHTML = "\n      <p id=\"empty-icon\">\u2665</p>\n      <p id=\"empty-fav-caption\">No favorites yet. Tap the heart on any recipe to save it.</p>\n    ";
  } else {
    favRecipeSection.innerHTML = favouriteRecipes.map(function (item) {
      return createCard(item);
    }).join(" ");
  }
}

displayFavouriteRecipes();

function dropdownOptions() {
  var cuisineList = _toConsumableArray(new Set(allRecipes.map(function (item) {
    return item.cuisine;
  })));

  cuisineList.map(function (cuisine) {
    cuisineDropdown.innerHTML += "\n    <option value=".concat(cuisine, ">").concat(cuisine, "</option>\n    ");
  });

  var mealsList = _toConsumableArray(new Set(allRecipes.map(function (item) {
    return item.mealType[0];
  })));

  mealsList.map(function (meals) {
    mealsDropdown.innerHTML += "\n    <option value=".concat(meals, ">").concat(meals, "</option>\n    ");
  });

  var levelsList = _toConsumableArray(new Set(allRecipes.map(function (item) {
    return item.difficulty;
  })));

  levelsList.map(function (levels) {
    levelsDropdown.innerHTML += "\n    <option value=".concat(levels, ">").concat(levels, "</option>\n    ");
  });
  ratingsDropdown.innerHTML += "\n  <option value=\"5\">5\u2B50</option>\n  <option value=\"4.5\">4.5+\u2B50</option>\n  <option value=\"4\">4+\u2B50</option>\n  ";
}

function filterRecipes() {
  var searchValue = searchField.value.toLowerCase();
  var cuisineValue = cuisineDropdown.value;
  var mealValue = mealsDropdown.value;
  var levelValue = levelsDropdown.value;
  var ratingsValue = ratingsDropdown.value;
  var matchingRecipes = allRecipes.filter(function (item) {
    var searchMatch = item.name.toLowerCase().includes(searchValue);
    var cuisineMatch = cuisineValue === "NA" || item.cuisine === cuisineValue;
    var mealMatch = mealValue === "NA" || item.mealType[0] === mealValue;
    var levelMatch = levelValue === "NA" || item.difficulty === levelValue;
    var ratingsMatch = ratingsValue === "NA" || item.rating >= Number(ratingsValue);
    return searchMatch && cuisineMatch && mealMatch && levelMatch && ratingsMatch;
  });

  if (matchingRecipes.length === 0) {
    recipeSection.innerHTML = "<h2>NO RECIPES FOUND</h2>";
  } else {
    recipeSection.innerHTML = "";
    matchingRecipes.forEach(function (item) {
      recipeSection.innerHTML += createCard(item);
    });
  }
}

searchField.addEventListener("input", filterRecipes);
cuisineDropdown.addEventListener("change", filterRecipes);
mealsDropdown.addEventListener("change", filterRecipes);
levelsDropdown.addEventListener("change", filterRecipes);
ratingsDropdown.addEventListener("change", filterRecipes);
extractingRecipeData();
//# sourceMappingURL=script.dev.js.map
