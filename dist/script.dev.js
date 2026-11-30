"use strict";

var recipeSection = document.querySelector(".recipe-section");
var recipeSlider = document.querySelector(".trending-recipes-slider");
var api = "https://dummyjson.com/recipes?limit=50";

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
          recipes.forEach(function (item) {
            recipeSection.innerHTML += "\n       <div class=\"card\">\n        <div class=\"img-section\">\n          <p class=\"recipe-level\">".concat(item.difficulty, "</p>\n          <img src=").concat(item.image, " alt=").concat(item.name, ">\n          <p class=\"wishlist\">\n            <i class=\"fa-solid fa-heart\"></i>\n          </p>\n        </div>\n        <div class=\"cuisine-rating\">\n          <p class=\"recipe-cuisine\">").concat(item.cuisine, "</p>\n          <p class=\"recipe-rating\"><i class=\"fa-solid fa-star\"></i> ").concat(item.rating, "</p>\n        </div>\n        <h1 class=\"recipe-title\">").concat(item.name, "</h1>\n        <div class=\"duration\">\n          <p>").concat(item.prepTimeMinutes + item.cookTimeMinutes, "m <br> Total</p>\n          <p>").concat(item.caloriesPerServing, " <br> Cal</p>\n          <p>").concat(item.mealType[0], " <br> Meal</p>\n        </div>\n        <div class=\"tags\">\n          <p>").concat(item.tags[0], "</p>\n            <p>").concat(item.tags[1], "</p>\n        </div>\n      </div>\n      ");
            recipeSlider.innerHTML += "\n       <div class=\"card\">\n        <div class=\"img-section\">\n          <p class=\"recipe-level\">".concat(item.difficulty, "</p>\n          <img src=").concat(item.image, " alt=").concat(item.name, ">\n          <p class=\"wishlist\">\n            <i class=\"fa-solid fa-heart\"></i>\n          </p>\n        </div>\n        <div class=\"cuisine-rating\">\n          <p class=\"recipe-cuisine\">").concat(item.cuisine, "</p>\n          <p class=\"recipe-rating\"><i class=\"fa-solid fa-star\"></i> ").concat(item.rating, "</p>\n        </div>\n        <h1 class=\"recipe-title\">").concat(item.name, "</h1>\n        <div class=\"duration\">\n          <p>").concat(item.prepTimeMinutes + item.cookTimeMinutes, "m <br> Total</p>\n          <p>").concat(item.caloriesPerServing, " <br> Cal</p>\n          <p>").concat(item.mealType[0], " <br> Meal</p>\n        </div>\n        <div class=\"tags\">\n          <p>").concat(item.tags[0], "</p>\n            <p>").concat(item.tags[1], "</p>\n        </div>\n      </div>\n      ");
          });
          _context.next = 14;
          break;

        case 11:
          _context.prev = 11;
          _context.t0 = _context["catch"](0);
          recipeSection.innerHTML = _context.t0;

        case 14:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 11]]);
}

extractingRecipeData();
//# sourceMappingURL=script.dev.js.map
