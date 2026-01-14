var meals = [
 {
  name: "Greek Moussaka",
  desc: "Traditional layered eggplant casserole with lamb",
  difficulty: "Intermediate",
  regio: "Mediterranean",
  rate: 4.8,
  reviews: 234,
  PrepTime: 30,
  CookTime: 60,
  Servings: 4,
  Extended: false,
  Ingredients: [
    "3 large eggplants, sliced",
    "500g ground lamb",
    "400g canned tomatoes",
    "1 onion, diced",
    "3 cloves garlic, minced",
    "500ml béchamel sauce",
    "100g parmesan cheese",
    "Cinnamon and oregano",
    "Olive oil"
  ],
  Instructions: [
    "Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry.",
    "Brush eggplant slices with olive oil, grill or bake until softened.",
    "Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes.",
    "Preheat oven to 180°C (350°F).",
    "Layer in baking dish and top with béchamel and parmesan.",
    "Bake for 45 minutes until golden."
  ],
  Nutrition: {
    Calories: 580,
    Protein: 36,
    Carbohydrates: 32,
    Fat: 32,
    Fiber: 8,
    Sodium: 820
  },
  ChefsTips: [
    "Salt eggplant to remove bitterness",
    "Let rest before serving"
  ],
  imagesource: "images/meal1.jpg"
},
 {
  name: "Chicken Alfredo Pasta",
  desc: "Creamy pasta with grilled chicken",
  difficulty: "Easy",
  regio: "Italian",
  rate: 4.6,
  reviews: 198,
  PrepTime: 20,
  CookTime: 25,
  Servings: 3,
  Extended: false,
  Ingredients: [
    "Pasta",
    "Chicken breast",
    "Cream",
    "Parmesan",
    "Garlic"
  ],
  Instructions: [
    "Cook pasta",
    "Grill chicken",
    "Prepare sauce",
    "Mix together"
  ],
  Nutrition: {
    Calories: 650,
    Protein: 40,
    Carbohydrates: 55,
    Fat: 30,
    Fiber: 4,
    Sodium: 780
  },
  ChefsTips: ["Serve immediately"],
  imagesource: "images/meal2.jpg"
},
 {
  name: "Beef Burger",
  desc: "Juicy grilled beef burger",
  difficulty: "Easy",
  regio: "American",
  rate: 4.7,
  reviews: 310,
  PrepTime: 15,
  CookTime: 15,
  Servings: 2,
  Extended: false,
  Ingredients: ["Beef patty", "Burger bun", "Cheese", "Lettuce"],
  Instructions: [
    "Season beef",
    "Grill patty",
    "Assemble burger"
  ],
  Nutrition: {
    Calories: 720,
    Protein: 42,
    Carbohydrates: 45,
    Fat: 40,
    Fiber: 3,
    Sodium: 900
  },
  ChefsTips: ["Don't press the patty"],
  imagesource: "images/meal3.jpg"
},
 {
  name: "Margherita Pizza",
  desc: "Classic tomato & mozzarella pizza",
  difficulty: "Intermediate",
  regio: "Italian",
  rate: 4.9,
  reviews: 450,
  PrepTime: 40,
  CookTime: 15,
  Servings: 4,
  Extended: false,
  Ingredients: [
    "Pizza dough",
    "Tomato sauce",
    "Mozzarella",
    "Basil"
  ],
  Instructions: [
    "Prepare dough",
    "Add toppings",
    "Bake"
  ],
  Nutrition: {
    Calories: 520,
    Protein: 22,
    Carbohydrates: 60,
    Fat: 20,
    Fiber: 4,
    Sodium: 700
  },
  ChefsTips: ["Use fresh basil"],
  imagesource: "images/meal4.jpg"
},
 {
  name: "Grilled Salmon",
  desc: "Salmon with lemon and herbs",
  difficulty: "Easy",
  regio: "Seafood",
  rate: 4.8,
  reviews: 275,
  PrepTime: 10,
  CookTime: 15,
  Servings: 2,
  Extended: false,
  Ingredients: ["Salmon", "Lemon", "Olive oil"],
  Instructions: [
    "Season salmon",
    "Grill until flaky"
  ],
  Nutrition: {
    Calories: 480,
    Protein: 38,
    Carbohydrates: 5,
    Fat: 32,
    Fiber: 1,
    Sodium: 600
  },
  ChefsTips: ["Do not overcook"],
  imagesource: "images/meal5.jpg"
},
 {
  name: "Chicken Shawarma",
  desc: "Middle Eastern spiced chicken",
  difficulty: "Intermediate",
  regio: "Middle Eastern",
  rate: 4.9,
  reviews: 520,
  PrepTime: 30,
  CookTime: 25,
  Servings: 4,
  Extended: false,
  Ingredients: ["Chicken", "Yogurt", "Spices", "Garlic"],
  Instructions: [
    "Marinate chicken",
    "Cook until golden"
  ],
  Nutrition: {
    Calories: 560,
    Protein: 42,
    Carbohydrates: 20,
    Fat: 30,
    Fiber: 3,
    Sodium: 850
  },
  ChefsTips: ["Marinate overnight"],
  imagesource: "images/meal6.jpg"
},
 {
  name: "Vegetable Stir Fry",
  desc: "Mixed vegetables with soy sauce",
  difficulty: "Easy",
  regio: "Asian",
  rate: 4.5,
  reviews: 180,
  PrepTime: 15,
  CookTime: 10,
  Servings: 2,
  Extended: false,
  Ingredients: ["Broccoli", "Carrot", "Bell pepper", "Soy sauce"],
  Instructions: [
    "Chop vegetables",
    "Stir fry on high heat"
  ],
  Nutrition: {
    Calories: 320,
    Protein: 12,
    Carbohydrates: 40,
    Fat: 12,
    Fiber: 6,
    Sodium: 700
  },
  ChefsTips: ["High heat is key"],
  imagesource: "images/meal7.jpg"
},
 {
  name: "Lasagna",
  desc: "Layered pasta with meat sauce",
  difficulty: "Advanced",
  regio: "Italian",
  rate: 4.9,
  reviews: 600,
  PrepTime: 45,
  CookTime: 60,
  Servings: 6,
  Extended: true,
  Ingredients: ["Lasagna sheets", "Meat sauce", "Cheese"],
  Instructions: [
    "Prepare sauce",
    "Layer ingredients",
    "Bake"
  ],
  Nutrition: {
    Calories: 700,
    Protein: 40,
    Carbohydrates: 55,
    Fat: 38,
    Fiber: 5,
    Sodium: 900
  },
  ChefsTips: ["Let rest before cutting"],
  imagesource: "images/meal8.jpg"
},
 {
  name: "Chicken Caesar Salad",
  desc: "Classic Caesar salad",
  difficulty: "Easy",
  regio: "International",
  rate: 4.6,
  reviews: 260,
  PrepTime: 15,
  CookTime: 10,
  Servings: 2,
  Extended: false,
  Ingredients: [
    "Chicken",
    "Romaine lettuce",
    "Croutons",
    "Caesar dressing"
  ],
  Instructions: [
    "Grill chicken",
    "Mix ingredients"
  ],
  Nutrition: {
    Calories: 420,
    Protein: 32,
    Carbohydrates: 18,
    Fat: 24,
    Fiber: 4,
    Sodium: 650
  },
  ChefsTips: ["Serve chilled"],
  imagesource: "images/meal9.jpg"
},
 {
  name: "Pancakes",
  desc: "Fluffy breakfast pancakes",
  difficulty: "Easy",
  regio: "American",
  rate: 4.8,
  reviews: 340,
  PrepTime: 10,
  CookTime: 15,
  Servings: 3,
  Extended: false,
  Ingredients: ["Flour", "Milk", "Eggs", "Sugar"],
  Instructions: [
    "Mix batter",
    "Cook on pan"
  ],
  Nutrition: {
    Calories: 380,
    Protein: 10,
    Carbohydrates: 55,
    Fat: 12,
    Fiber: 2,
    Sodium: 400
  },
  ChefsTips: ["Don't overmix batter"],
  imagesource: "images/meal10.jpg"
},
 {
  name: "Chocolate Cake",
  desc: "Rich chocolate dessert",
  difficulty: "Intermediate",
  regio: "Dessert",
  rate: 5.0,
  reviews: 720,
  PrepTime: 30,
  CookTime: 40,
  Servings: 8,
  Extended: true,
  Ingredients: ["Cocoa", "Flour", "Eggs", "Butter"],
  Instructions: [
    "Prepare batter",
    "Bake",
    "Cool before serving"
  ],
  Nutrition: {
    Calories: 450,
    Protein: 6,
    Carbohydrates: 60,
    Fat: 22,
    Fiber: 3,
    Sodium: 300
  },
  ChefsTips: ["Use quality cocoa"],
  imagesource: "images/meal11.jpg"
}
];
var mealName = document.getElementById("name");
var mealDesc = document.getElementById("desc");
var mealDifficulty = document.getElementById("difficulty");
var mealRegio = document.getElementById("regio");
var mealRate = document.getElementById("rate");
var mealReviews = document.getElementById("reviews");
var mealPrepTime = document.getElementById("PrepTime");
var mealCookTime = document.getElementById("CookTime");
var mealServings = document.getElementById("Servings");
var mealImage = document.getElementById("imagesource");
var mealIngredients = document.getElementById("Ingredients");
var mealInstructions = document.getElementById("Instructions");
var mealChefsTips = document.getElementById("ChefsTips");
var Calories = document.getElementById("Calories");
var Protein = document.getElementById("Protein");
var Carbohydrates = document.getElementById("Carbohydrates");
var Fat = document.getElementById("Fat");
var Fiber = document.getElementById("Fiber");
var Sodium = document.getElementById("Sodium");
var extendedDiv = document.getElementById("Extended");

var lastIndex = -1;
function generateRandomMealIndex(){
    var randomIndex = Math.floor(Math.random() * meals.length);
    while(randomIndex === lastIndex){
         randomIndex = Math.floor(Math.random() * meals.length);
    }
    lastIndex = randomIndex;
    displayMeal(randomIndex);
    
}
function displayMeal(index){
    var meal =meals[index];
    mealName.innerHTML =meal.name;
    mealDesc.innerHTML =meal.desc;
    mealDifficulty.innerHTML =meal.difficulty;
    mealRegio.innerHTML =meal.regio;
    mealRate.innerHTML =meal.rate;
    mealReviews.innerHTML =meal.reviews;
    mealPrepTime.innerHTML =meal.PrepTime;
    mealCookTime.innerHTML =meal.CookTime;
    mealServings.innerHTML =meal.Servings;
    Calories.innerHTML = meal.Nutrition.Calories;
Protein.innerHTML = meal.Nutrition.Protein;
Carbohydrates.innerHTML = meal.Nutrition.Carbohydrates;
Fat.innerHTML = meal.Nutrition.Fat;
Fiber.innerHTML = meal.Nutrition.Fiber;
Sodium.innerHTML = meal.Nutrition.Sodium;


    mealImage.setAttribute("src", meal.imagesource);

 var ingredientsContent = "";
  for (var i = 0; i < meal.Ingredients.length; i++) {
    ingredientsContent += `<li class="m-1">${meal.Ingredients[i]}</li>`;
  }
  mealIngredients.innerHTML = ingredientsContent;
 var instructionsContent = "";
  for (var i = 0; i < meal.Instructions.length; i++) {
    instructionsContent += `<li class="m-1">${meal.Instructions[i]}</li>`;
  }
  mealInstructions.innerHTML = instructionsContent;
var ChefsTipscotantt = '';
for (var i = 0; i < meal.ChefsTips.length; i++){
  ChefsTipscotantt += `
  <li class="chef-tip-item">
    <span class="tip-icon">
      <i class="fa-solid fa-check"></i>
    </span>
    <span class="tip-text">
      ${meal.ChefsTips[i]}
    </span>
  </li>
`;
}
   mealChefsTips.innerHTML = ChefsTipscotantt;

    if (meal.Extended) {
    extendedDiv.style.display = "flex";
} else {
    extendedDiv.style.display = "none";
}


}

window.onload = function () {
  generateRandomMealIndex();
};
