const meals = [
  {
    name: "Creamy Spaghetti Carbonara",
    emoji: "🍝",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta.",
    cuisine: "Italian",
    difficulty: "Easy",
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    rating: 4.8,
    reviews: 234,
    ingredients: [
      "400g spaghetti",
      "150g pancetta or bacon, diced",
      "3 large eggs plus 1 extra yolk",
      "60g grated Parmesan",
      "2 cloves garlic, crushed",
      "Plenty of black pepper",
      "Salt for the pasta water"
    ],
    instructions: [
      "Boil the spaghetti in salted water until al dente. Keep a cup of the pasta water, then drain.",
      "Fry the pancetta in a large pan until crisp, add the garlic and cook for 30 seconds.",
      "Whisk the eggs, extra yolk, Parmesan and lots of black pepper in a bowl.",
      "Take the pan off the heat and toss the hot pasta with the pancetta.",
      "Pour in the egg mixture and toss quickly, adding splashes of pasta water until the sauce is creamy.",
      "Serve straight away with more Parmesan."
    ],
    nutrition: { calories: 520, protein: 28, carbs: 62, fat: 18, fiber: 3, sodium: 680 },
    tip: "Use room temperature eggs for a smoother sauce, and always mix them in off the heat so they don't scramble."
  },
  {
    name: "Koshari",
    emoji: "🍚",
    description: "Rice, lentils and pasta topped with spicy tomato sauce and crispy fried onions.",
    cuisine: "Egyptian",
    difficulty: "Medium",
    prepTime: 20,
    cookTime: 60,
    servings: 6,
    rating: 4.9,
    reviews: 312,
    ingredients: [
      "1 cup rice",
      "1 cup brown lentils",
      "1 cup short pasta (elbow macaroni)",
      "1 can chickpeas (400g), drained",
      "3 large onions, thinly sliced",
      "400g tomato sauce",
      "4 cloves garlic, minced",
      "3 tbsp white vinegar",
      "1 tsp ground cumin",
      "Chili flakes or hot sauce, to taste",
      "Vegetable oil for frying",
      "Salt"
    ],
    instructions: [
      "Boil the lentils in plenty of water for about 25 minutes until tender, then drain.",
      "Cook the rice following the packet instructions, and cook the pasta separately until al dente.",
      "Fry the onions in hot oil, in batches, until deep golden and crispy. Set them aside and keep a few spoonfuls of the oil.",
      "For the sauce, soften half the garlic in a little of the onion oil, add the tomato sauce, cumin and salt, and simmer for 15 minutes.",
      "Mix the rest of the garlic with the vinegar, a splash of water and a pinch of salt to make the tangy dressing.",
      "Layer the rice, lentils, pasta and chickpeas in a bowl, then top with sauce, crispy onions and a spoonful of dressing."
    ],
    nutrition: { calories: 480, protein: 17, carbs: 85, fat: 9, fiber: 12, sodium: 720 },
    tip: "Fry the onions in small batches so they turn crispy instead of soggy."
  },
  {
    name: "Chicken Fajitas",
    emoji: "🌮",
    description: "Juicy spiced chicken with sizzling peppers and onions, wrapped in warm tortillas.",
    cuisine: "Mexican",
    difficulty: "Easy",
    prepTime: 20,
    cookTime: 15,
    servings: 4,
    rating: 4.6,
    reviews: 187,
    ingredients: [
      "600g chicken breast, cut into strips",
      "2 bell peppers, sliced",
      "1 large onion, sliced",
      "2 tbsp olive oil",
      "1 tsp ground cumin",
      "1 tsp smoked paprika",
      "1 tsp garlic powder",
      "1/2 tsp chili powder",
      "Juice of 1 lime",
      "8 small flour tortillas",
      "Salt",
      "Sour cream or guacamole, to serve"
    ],
    instructions: [
      "Mix the spices, salt, 1 tbsp of the oil and the lime juice. Coat the chicken and leave it for 10 minutes.",
      "Heat the rest of the oil in a large pan over high heat. Cook the chicken in two batches for 5 to 6 minutes until golden, then set it aside.",
      "In the same pan, cook the peppers and onion for 5 minutes until soft with slightly charred edges.",
      "Return the chicken to the pan and toss everything together.",
      "Warm the tortillas in a dry pan for about 20 seconds on each side.",
      "Fill the tortillas and add your toppings."
    ],
    nutrition: { calories: 410, protein: 38, carbs: 38, fat: 11, fiber: 4, sodium: 640 },
    tip: "Cut everything into strips of the same thickness so it all cooks at the same speed."
  },
  {
    name: "Margherita Pizza",
    emoji: "🍕",
    description: "Crispy homemade pizza with tomato sauce, fresh mozzarella and basil.",
    cuisine: "Italian",
    difficulty: "Medium",
    prepTime: 30,
    cookTime: 15,
    servings: 4,
    rating: 4.7,
    reviews: 421,
    ingredients: [
      "500g pizza dough (ready-made or homemade)",
      "200g tomato passata",
      "250g fresh mozzarella, torn",
      "A handful of fresh basil leaves",
      "2 tbsp olive oil",
      "1 clove garlic, grated",
      "Salt",
      "Flour for dusting"
    ],
    instructions: [
      "Heat the oven to its highest setting with a baking tray inside for 20 minutes.",
      "Mix the passata with the garlic and a pinch of salt.",
      "Divide the dough in two, then stretch each piece into a thin round on a floured surface.",
      "Spread the sauce over the dough and scatter the mozzarella on top.",
      "Slide the pizzas onto the hot tray and bake for 10 to 12 minutes until the crust is golden.",
      "Finish with basil leaves and a drizzle of olive oil."
    ],
    nutrition: { calories: 580, protein: 24, carbs: 65, fat: 19, fiber: 3, sodium: 850 },
    tip: "Preheating the baking tray helps the bottom of the pizza turn crispy."
  },
  {
    name: "Vegetable Fried Rice",
    emoji: "🥢",
    description: "A quick, savory stir-fry with eggs, vegetables and soy sauce.",
    cuisine: "Chinese",
    difficulty: "Easy",
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    rating: 4.4,
    reviews: 96,
    ingredients: [
      "3 cups cooked cold rice",
      "2 eggs, beaten",
      "1 cup frozen peas and carrots",
      "1 bell pepper, diced",
      "3 spring onions, sliced",
      "2 cloves garlic, minced",
      "3 tbsp soy sauce",
      "1 tbsp sesame oil",
      "2 tbsp vegetable oil"
    ],
    instructions: [
      "Scramble the eggs in 1 tbsp of the oil, then move them to a plate.",
      "Heat the rest of the oil and fry the garlic and white parts of the spring onions for 30 seconds.",
      "Add the peas, carrots and pepper and cook for 3 minutes.",
      "Add the cold rice, break up any lumps and fry on high heat for 4 to 5 minutes.",
      "Pour in the soy sauce and sesame oil, return the eggs and toss.",
      "Top with the green parts of the spring onions."
    ],
    nutrition: { calories: 380, protein: 12, carbs: 56, fat: 11, fiber: 4, sodium: 890 },
    tip: "Use rice that was cooked the day before. Fresh rice is too soft and turns mushy."
  },
  {
    name: "Classic Beef Burgers",
    emoji: "🍔",
    description: "Thick, juicy beef patties with melted cheddar and fresh toppings.",
    cuisine: "American",
    difficulty: "Easy",
    prepTime: 15,
    cookTime: 12,
    servings: 4,
    rating: 4.7,
    reviews: 358,
    ingredients: [
      "600g ground beef",
      "4 burger buns",
      "4 slices cheddar",
      "Lettuce leaves",
      "1 tomato, sliced",
      "1 small onion, sliced",
      "Pickles",
      "1 tbsp oil",
      "Salt and black pepper"
    ],
    instructions: [
      "Divide the beef into 4 equal portions and shape them into patties slightly wider than the buns. Press a dimple into the center of each.",
      "Season both sides with salt and pepper.",
      "Heat the oil in a heavy pan over medium-high heat and cook the patties for about 4 minutes on each side.",
      "Add a slice of cheese in the last minute and cover the pan so it melts.",
      "Toast the buns cut-side down for 1 minute.",
      "Build the burgers with lettuce, tomato, onion and pickles."
    ],
    nutrition: { calories: 640, protein: 38, carbs: 38, fat: 36, fiber: 2, sodium: 780 },
    tip: "Handle the meat as little as possible so the patties stay tender."
  },
  {
    name: "Chicken Curry",
    emoji: "🍛",
    description: "Tender chicken simmered in a creamy tomato and coconut sauce.",
    cuisine: "Indian",
    difficulty: "Medium",
    prepTime: 15,
    cookTime: 45,
    servings: 4,
    rating: 4.6,
    reviews: 203,
    ingredients: [
      "700g chicken thighs, chopped",
      "2 onions, finely chopped",
      "3 cloves garlic, minced",
      "1 tbsp grated fresh ginger",
      "2 tbsp curry powder",
      "400g canned chopped tomatoes",
      "200ml coconut milk",
      "2 tbsp oil",
      "Salt",
      "Fresh coriander and cooked rice, to serve"
    ],
    instructions: [
      "Heat the oil and fry the onions for about 8 minutes until soft and golden.",
      "Add the garlic, ginger and curry powder and stir for 1 minute.",
      "Add the chicken and brown it for 5 minutes.",
      "Pour in the tomatoes, add salt, cover and simmer for 25 minutes.",
      "Stir in the coconut milk and simmer for 5 more minutes until thick.",
      "Top with coriander and serve with rice."
    ],
    nutrition: { calories: 450, protein: 34, carbs: 14, fat: 28, fiber: 3, sodium: 620 },
    tip: "Chicken thighs stay juicier than breast in dishes that simmer for a long time."
  },
  {
    name: "Shakshuka",
    emoji: "🍳",
    description: "Eggs poached in a rich, spiced tomato and pepper sauce.",
    cuisine: "Middle Eastern",
    difficulty: "Easy",
    prepTime: 10,
    cookTime: 25,
    servings: 3,
    rating: 4.8,
    reviews: 275,
    ingredients: [
      "6 eggs",
      "800g canned chopped tomatoes",
      "1 onion, chopped",
      "1 bell pepper, chopped",
      "3 cloves garlic, minced",
      "1 tsp ground cumin",
      "1 tsp paprika",
      "1/2 tsp chili flakes",
      "2 tbsp olive oil",
      "Salt",
      "Fresh parsley and bread, to serve"
    ],
    instructions: [
      "Heat the oil and cook the onion and pepper for about 8 minutes until soft.",
      "Add the garlic, cumin, paprika and chili and stir for 1 minute.",
      "Add the tomatoes and salt and simmer for 10 minutes until the sauce thickens.",
      "Make 6 small wells in the sauce and crack an egg into each one.",
      "Cover and cook for 5 to 7 minutes until the whites are set but the yolks are still soft.",
      "Sprinkle with parsley and serve with bread."
    ],
    nutrition: { calories: 330, protein: 17, carbs: 24, fat: 19, fiber: 6, sodium: 760 },
    tip: "Cover the pan so the tops of the eggs steam and set evenly."
  }
];
// 2) FUNCTIONS
let currentIndex = -1;
function getRandomIndex(max) {
  return Math.floor(Math.random() * max);
}

function pickRandomMeal() {
  let newIndex = getRandomIndex(meals.length);

  while (newIndex === currentIndex && meals.length > 1) {
    newIndex = getRandomIndex(meals.length);
  }

  currentIndex = newIndex;
  return meals[newIndex];
}
function buildListItems(items, itemClass) {
  let html = "";
  for (let i = 0; i < items.length; i++) {
    html += `<li class="${itemClass}">${items[i]}</li>`;
  }
  return html;
}

function showMeal(meal) {
  document.getElementById("meal-emoji").textContent = meal.emoji;
  document.getElementById("meal-rating").textContent =
    meal.rating + " (" + meal.reviews + " reviews)";

  document.getElementById("meal-cuisine").textContent = meal.cuisine;
  document.getElementById("meal-difficulty").textContent = meal.difficulty;
  document.getElementById("meal-name").textContent = meal.name;
  document.getElementById("meal-description").textContent = meal.description;
  document.getElementById("meal-prep").textContent = meal.prepTime + " min";
  document.getElementById("meal-cook").textContent = meal.cookTime + " min";
  document.getElementById("meal-servings").textContent = meal.servings;

  const totalTime = meal.prepTime + meal.cookTime;
  const warning = document.getElementById("time-warning");

  if (totalTime > 45) {
    warning.textContent =
      "This recipe takes " + totalTime + " minutes in total, so plan ahead.";
    warning.classList.remove("d-none");
  } else {
    warning.classList.add("d-none");
  }
  // Tabs
  document.getElementById("meal-ingredients").innerHTML =
    buildListItems(meal.ingredients, "list-group-item");
  document.getElementById("meal-instructions").innerHTML =
    buildListItems(meal.instructions, "");

  document.getElementById("nutrition-calories").textContent = meal.nutrition.calories + " kcal";
  document.getElementById("nutrition-protein").textContent = meal.nutrition.protein + "g";
  document.getElementById("nutrition-carbs").textContent = meal.nutrition.carbs + "g";
  document.getElementById("nutrition-fat").textContent = meal.nutrition.fat + "g";
  document.getElementById("nutrition-fiber").textContent = meal.nutrition.fiber + "g";
  document.getElementById("nutrition-sodium").textContent = meal.nutrition.sodium + "mg";

  document.getElementById("meal-tip").textContent = meal.tip;

  const firstTab = document.getElementById("ingredients-tab");
  bootstrap.Tab.getOrCreateInstance(firstTab).show();
}
// 3) EVENTS
document.getElementById("new-meal-btn").addEventListener("click", function () {
  showMeal(pickRandomMeal());
});
showMeal(pickRandomMeal());