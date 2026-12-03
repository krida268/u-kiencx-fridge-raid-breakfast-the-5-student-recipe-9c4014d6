// Fridge Raid Breakfast: The $5 Student Recipe Contest — make.fun entry.
// Writes one complete recipe (1-1000 chars) to /output/entry.txt:
// a crispy savoury oat-and-egg pancake from a basic student fridge,
// one pan, about 8 minutes, roughly 33g protein.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Crispy Fridge-Raid Oat Pancake (serves 1, 8 minutes)

Ingredients:
40g rolled oats
100ml milk
2 eggs
30g grated cheese
80g frozen peas and sweetcorn
1 spring onion, sliced
1 tsp soy sauce
1/2 tsp smoked paprika
Pinch of salt, black pepper
1 tsp oil
2 tbsp Greek yogurt and 1 tsp chilli oil, to serve

1. Whisk oats, milk, eggs, soy sauce, paprika, salt and pepper in a bowl with a fork. Rest 2 minutes while a non-stick pan heats on medium; the oats drink up the milk.
2. Stir in the peas, sweetcorn, onion whites and half the cheese.
3. Oil the pan, pour in the batter and spread into one thick pancake. Scatter the rest of the cheese on top.
4. Cook 3-4 minutes until the edges are crisp and lacy and the base deep golden. Flip once; cook 1-2 minutes more.
5. Slide onto a plate, dollop on the yogurt, drizzle with chilli oil, scatter the spring onion greens.

Crisp edges, soft cheesy middle, sweet corn pops, cool yogurt against chilli heat.
Protein: about 33g per serving.`;

// Gate guard: the sealed scorer accepts 1-1000 characters of UTF-8 text.
const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`recipe length ${chars} outside gate 1-1000`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
