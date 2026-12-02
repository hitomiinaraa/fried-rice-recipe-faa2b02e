// Morning light rests softly on the quiet room.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Seriously Upgraded Fried Rice (serves 2)
Need: 3 cups cold cooked rice; sauce: 1 tbsp soy sauce, 1 tsp fish sauce, 1 tsp sugar, 1/2 tsp white pepper; protein: 150g shrimp, peeled; veg: 1 cup peas + 2 spring onions, sliced; egg: 2 eggs, beaten; aromatics: 3 garlic cloves minced, 1 tbsp butter, 2 tbsp oil, 1/2 cup kimchi (drained).
Steps: 1) Wok on high 2 min till smoking. Add 1 tbsp oil, scramble eggs 30 sec, set aside. 2) High heat: shrimp 1 min per side, set aside. 3) Add 1 tbsp oil + butter, garlic+kimchi 1 min. 4) Add rice, press flat, leave 1 min, toss 2 min on high. 5) Sauce around hot edge, toss 1 min. Return egg+shrimp, peas 1 min. Add spring onions.
Variations: A) Use 150g diced chicken thigh, cook 4 min. B) Veggie: skip shrimp/fish sauce, add 100g mushrooms + 1 tsp sesame oil.
Tips: 1) Day-old cold rice, break clumps by hand: separate grains. 2) Smoking-hot wok + sauce on the edge = smoky wok hei. 3) No wet veg, no lid: steam = soggy.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
