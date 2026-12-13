const STORAGE_KEY = "smartprep_github_state_v1";

// Quarter 1: 15 seeded recipes
const DEFAULT_RECIPES = [
{ name: "Lemon Herb Chicken Bowl", mealType: "Lunch", prepTime: 25,
ingredients: ["chicken breast", "rice", "lemon", "olive oil", "garlic", "broccoli"],
steps: ["Season chicken with garlic, lemon juice, and olive oil.", "Cook rice according to package directions.", "Pan-sear chicken 6 minutes per side and steam broccoli.", "Slice chicken and serve over rice with broccoli."] },
{ name: "Turkey & Spinach Wrap", mealType: "Lunch", prepTime: 10,
ingredients: ["tortilla", "turkey", "spinach", "cheese", "mustard"],
steps: ["Lay tortilla flat and spread mustard evenly.", "Layer spinach, sliced turkey, and cheese.", "Roll tightly and slice in half."] },
{ name: "Overnight Oats with Berries", mealType: "Breakfast", prepTime: 5,
ingredients: ["oats", "milk", "berries", "honey", "chia seeds"],
steps: ["Combine oats, milk, chia seeds, and honey in a jar.", "Stir well and top with berries.", "Refrigerate overnight for tomorrow morning."] },
{ name: "Veggie Egg Muffins", mealType: "Breakfast", prepTime: 25,
ingredients: ["eggs", "spinach", "bell pepper", "cheese", "onion"],
steps: ["Preheat oven to 375°F and grease a muffin tin.", "Whisk eggs and stir in chopped spinach, bell pepper, onion, and cheese.", "Pour into cups and bake 18–20 minutes."] },
{ name: "Garlic Shrimp Pasta", mealType: "Dinner", prepTime: 20,
ingredients: ["shrimp", "pasta", "garlic", "olive oil", "parmesan", "spinach"],
steps: ["Boil pasta until tender; reserve 1/4 cup pasta water.", "Sauté garlic and shrimp in olive oil for 3 minutes.", "Toss pasta, spinach, shrimp, parmesan, and pasta water."] },
{ name: "Black Bean Quinoa Salad", mealType: "Lunch", prepTime: 15,
ingredients: ["quinoa", "black beans", "corn", "lime", "bell pepper", "olive oil"],
steps: ["Cook quinoa and let cool slightly.", "Mix black beans, corn, diced bell pepper, lime juice, and olive oil.", "Fold in quinoa and pack for lunch."] },
{ name: "Teriyaki Salmon & Rice", mealType: "Dinner", prepTime: 25,
ingredients: ["salmon", "rice", "soy sauce", "honey", "garlic", "broccoli"],
steps: ["Whisk soy sauce, honey, and minced garlic.", "Bake salmon at 400°F for 12–15 minutes, brushing with glaze.", "Serve with steamed rice and broccoli."] },
{ name: "Greek Yogurt Parfait", mealType: "Breakfast", prepTime: 5,
ingredients: ["greek yogurt", "granola", "berries", "honey"],
steps: ["Spoon Greek yogurt into a container.", "Top with berries and drizzle with honey.", "Keep granola separate until eating."] },
{ name: "Caprese Pesto Chicken", mealType: "Dinner", prepTime: 30,
ingredients: ["chicken breast", "pesto", "tomato", "mozzarella", "olive oil"],
steps: ["Sear seasoned chicken breasts in olive oil for 5 minutes per side.", "Top each breast with pesto, sliced tomato, and mozzarella.", "Cover until cheese melts."] },
{ name: "Chickpea Curry", mealType: "Dinner", prepTime: 20,
ingredients: ["chickpeas", "coconut milk", "curry powder", "onion", "garlic", "rice"],
steps: ["Sauté diced onion and garlic until soft.", "Stir in curry powder, drained chickpeas, and coconut milk.", "Simmer 10 minutes and serve over rice."] },
{ name: "Tuna Avocado Salad", mealType: "Lunch", prepTime: 10,
ingredients: ["tuna", "avocado", "lemon", "onion", "celery"],
steps: ["Mash ripe avocado with lemon juice.", "Fold in drained tuna, diced celery, and onion.", "Serve on greens or crackers."] },
{ name: "Peanut Butter Banana Toast", mealType: "Breakfast", prepTime: 5,
ingredients: ["bread", "peanut butter", "banana", "honey"],
steps: ["Toast bread slices.", "Spread peanut butter and layer sliced banana.", "Drizzle lightly with honey."] },
{ name: "Beef & Broccoli Stir-Fry", mealType: "Dinner", prepTime: 20,
ingredients: ["beef", "broccoli", "soy sauce", "garlic", "rice", "olive oil"],
steps: ["Sear thin-sliced beef in hot oil for 3 minutes.", "Add broccoli florets, garlic, and soy sauce; cover 4 minutes.", "Serve over cooked rice."] },
{ name: "Mediterranean Hummus Bowl", mealType: "Lunch", prepTime: 15,
ingredients: ["hummus", "cucumber", "tomato", "feta", "quinoa", "olive oil"],
steps: ["Layer cooked quinoa in a bowl.", "Top with hummus, diced cucumber, tomato, and feta.", "Drizzle with olive oil."] },
{ name: "Tomato Basil Soup & Grilled Cheese", mealType: "Lunch", prepTime: 20,
ingredients: ["tomato", "bread", "cheese", "garlic", "onion", "olive oil"],
steps: ["Simmer tomatoes, sautéed onion, and garlic for 10 minutes.", "Toast bread with cheese in a skillet until golden.", "Pack soup in a thermos alongside sandwich."] }
];

const DEFAULT_STATE = {
users: {
amie: { passwordHash: "prep2026", savedIngredients: ["chicken breast", "rice", "broccoli"] }
},
recipes: DEFAULT_RECIPES,
loggedInUser: null
};

// Quarter 2: Structured error handling on load/save
function loadState() {
try {
const raw = localStorage.getItem(STORAGE_KEY);
if (!raw) return structuredClone(DEFAULT_STATE);
const parsed = JSON.parse(raw);
if (!parsed || !Array.isArray(parsed.recipes) || !parsed.users) {
throw new Error("Malformed stored data");
}
return parsed;
} catch (err) {
console.error("Storage load error:", err);
return structuredClone(DEFAULT_STATE);
}
}

function saveState(state) {
try {
localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
return true;
} catch (err) {
console.error("Storage save error:", err);
return false;
}
}

let state = loadState();
let currentMatches = [];

// DOM references
const loginSection = document.getElementById("loginSection");
const mainSection = document.getElementById("mainSection");
const sessionControls = document.getElementById("sessionControls");
const welcomeLabel = document.getElementById("welcomeLabel");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const logoutBtn = document.getElementById("logoutBtn");

const tabFindBtn = document.getElementById("tabFindBtn");
const tabAddBtn = document.getElementById("tabAddBtn");
const findPanel = document.getElementById("findPanel");
const addPanel = document.getElementById("addPanel");

const mealTypeFilter = document.getElementById("mealTypeFilter");
const maxPrepInput = document.getElementById("maxPrepInput");
const fontSizeSelect = document.getElementById("fontSizeSelect");
const ingredientCheckboxes = document.getElementById("ingredientCheckboxes");
const matchBtn = document.getElementById("matchBtn");
const savePantryBtn = document.getElementById("savePantryBtn");
const pantryStatus = document.getElementById("pantryStatus");
const matchMeta = document.getElementById("matchMeta");
const queryError = document.getElementById("queryError");
const recipeSelect = document.getElementById("recipeSelect");
const recipeDetail = document.getElementById("recipeDetail");

const addRecipeForm = document.getElementById("addRecipeForm");
const addFeedback = document.getElementById("addFeedback");

function renderAuthView() {
const user = state.loggedInUser;
if (user && state.users[user]) {
loginSection.classList.add("hidden");
mainSection.classList.remove("hidden");
sessionControls.classList.remove("hidden");
welcomeLabel.textContent = `Signed in as ${user}`;
renderIngredientCheckboxes();
runMatcher();
} else {
loginSection.classList.remove("hidden");
mainSection.classList.add("hidden");
sessionControls.classList.add("hidden");
}
}

loginForm.addEventListener("submit", (e) => {
e.preventDefault();
loginError.classList.add("hidden");
const username = document.getElementById("usernameInput").value.trim().toLowerCase();
const password = document.getElementById("passwordInput").value;
const record = state.users[username];
if (record && record.passwordHash === password) {
state.loggedInUser = username;
saveState(state);
renderAuthView();
} else {
loginError.textContent = "Invalid username or password.";
loginError.classList.remove("hidden");
}
});

logoutBtn.addEventListener("click", () => {
state.loggedInUser = null;
saveState(state);
renderAuthView();
});

tabFindBtn.addEventListener("click", () => {
tabFindBtn.classList.add("active");
tabAddBtn.classList.remove("active");
findPanel.classList.remove("hidden");
addPanel.classList.add("hidden");
});

tabAddBtn.addEventListener("click", () => {
tabAddBtn.classList.add("active");
tabFindBtn.classList.remove("active");
addPanel.classList.remove("hidden");
findPanel.classList.add("hidden");
});

function renderIngredientCheckboxes() {
const saved = new Set(state.users[state.loggedInUser]?.savedIngredients || []);
const allIngs = [...new Set(state.recipes.flatMap((r) => r.ingredients))].sort();
ingredientCheckboxes.innerHTML = "";
for (const ing of allIngs) {
const label = document.createElement("label");
const cb = document.createElement("input");
cb.type = "checkbox";
cb.value = ing;
cb.checked = saved.has(ing);
cb.addEventListener("change", runMatcher);
label.appendChild(cb);
label.appendChild(document.createTextNode(ing));
ingredientCheckboxes.appendChild(label);
}
}

function getSelectedIngredients() {
return [...ingredientCheckboxes.querySelectorAll("input:checked")].map((cb) => cb.value);
}

// Quarter 2: Fast matching (< 2000 ms) + input validation
function runMatcher() {
queryError.classList.add("hidden");
const t0 = performance.now();

const maxPrep = Number(maxPrepInput.value);
if (!Number.isFinite(maxPrep) || maxPrep < 1 || maxPrep > 240) {
queryError.textContent = "Please enter a valid max prep time between 1 and 240 minutes.";
queryError.classList.remove("hidden");
recipeSelect.innerHTML = "";
recipeDetail.innerHTML = "";
return;
}

const mealType = mealTypeFilter.value;
const selectedSet = new Set(getSelectedIngredients());

const scored = [];
for (const r of state.recipes) {
if (mealType !== "All" && r.mealType !== mealType) continue;
if (r.prepTime > maxPrep) continue;

const rSet = new Set(r.ingredients);
const overlap = [...selectedSet].filter((x) => rSet.has(x)).length;
if (selectedSet.size === 0 || overlap > 0) {
const missing = r.ingredients.filter((x) => !selectedSet.has(x));
scored.push({ recipe: r, overlap, missing });
}
}

scored.sort((a, b) => b.overlap - a.overlap || a.missing.length - b.missing.length);
currentMatches = scored;

const elapsed = (performance.now() - t0).toFixed(2);
matchMeta.textContent = `${scored.length} match(es) in ${elapsed} ms`;

recipeSelect.innerHTML = "";
if (scored.length === 0) {
recipeDetail.innerHTML = "<p>No matching recipes found. Adjust ingredients, meal type, or max prep time.</p>";
return;
}

scored.forEach((entry, idx) => {
const opt = document.createElement("option");
opt.value = String(idx);
opt.textContent = `${entry.recipe.name} (${entry.recipe.mealType}, ${entry.recipe.prepTime} min)`;
recipeSelect.appendChild(opt);
});

renderSelectedRecipe();
}

function renderSelectedRecipe() {
const idx = Number(recipeSelect.value || 0);
const entry = currentMatches[idx];
if (!entry) return;

const { recipe, missing } = entry;
const fontSize = fontSizeSelect.value;

const missingHtml = missing.length
? `<p class="msg warn">Missing ingredients: ${missing.join(", ")}</p>`
: `<p class="msg ok">You have all ingredients for this recipe.</p>`;

const stepsHtml = recipe.steps
.map((s) => `<li>${s}</li>`)
.join("");

recipeDetail.innerHTML = `
<h3>${recipe.name}</h3>
<p class="meta">Meal Type: <strong>${recipe.mealType}</strong> · Total Prep Time: <strong>${recipe.prepTime} minutes</strong></p>
${missingHtml}
<p><strong>Ingredients:</strong> ${recipe.ingredients.join(", ")}</p>
<h4>Cooking Steps</h4>
<ol class="steps-list" style="font-size: ${fontSize};">${stepsHtml}</ol>
`;
}

matchBtn.addEventListener("click", runMatcher);
mealTypeFilter.addEventListener("change", runMatcher);
maxPrepInput.addEventListener("change", runMatcher);
fontSizeSelect.addEventListener("change", renderSelectedRecipe);
recipeSelect.addEventListener("change", renderSelectedRecipe);

savePantryBtn.addEventListener("click", () => {
const user = state.loggedInUser;
if (!user) return;
state.users[user].savedIngredients = getSelectedIngredients();
if (saveState(state)) {
pantryStatus.textContent = "Saved ingredients to your profile.";
pantryStatus.classList.remove("hidden");
setTimeout(() => pantryStatus.classList.add("hidden"), 2500);
}
});

// Quarter 3: Prevent identical recipe names + show warning without overwriting
addRecipeForm.addEventListener("submit", (e) => {
e.preventDefault();
addFeedback.className = "msg hidden";

const name = document.getElementById("newName").value.trim();
const mealType = document.getElementById("newMealType").value;
const prepTime = Number(document.getElementById("newPrepTime").value);
const ingredients = document.getElementById("newIngredients").value
.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
const steps = document.getElementById("newSteps").value
.split("\n").map((s) => s.trim()).filter(Boolean);

if (!name || !Number.isFinite(prepTime) || prepTime < 1 || ingredients.length === 0 || steps.length === 0) {
addFeedback.textContent = "Please complete all fields with valid values.";
addFeedback.classList.add("error");
addFeedback.classList.remove("hidden");
return;
}

const duplicate = state.recipes.some((r) => r.name.trim().toLowerCase() === name.toLowerCase());
if (duplicate) {
addFeedback.textContent = `Warning: A recipe named "${name}" already exists. Existing data was not overwritten.`;
addFeedback.classList.add("warn");
addFeedback.classList.remove("hidden");
return;
}

state.recipes.push({ name, mealType, prepTime, ingredients, steps });
if (saveState(state)) {
addFeedback.textContent = `Saved "${name}" to SMartPrep.`;
addFeedback.classList.add("ok");
addFeedback.classList.remove("hidden");
addRecipeForm.reset();
renderIngredientCheckboxes();
runMatcher();
} else {
addFeedback.textContent = "Could not save recipe due to browser storage limits.";
addFeedback.classList.add("error");
addFeedback.classList.remove("hidden");
}
});

renderAuthView();
renderAuthView()
