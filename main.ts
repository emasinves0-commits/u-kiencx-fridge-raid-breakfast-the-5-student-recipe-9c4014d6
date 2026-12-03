// Fridge Raid Breakfast entry program.
// Writes the winning recipe text to the output directory the grader names.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "Spiced Fridge Scramble on Toast",
  "Ingredients: 3 eggs, 1 thick slice bread, 120g frozen mixed veg, 100g Greek yogurt, 20g grated cheese, 20g oats, 1 tsp oil, 1/2 tsp each smoked paprika and cumin, chilli flakes, salt, pepper.",
  "No chopping, no thawing.",
  "0:00 Bread in a dry pan, medium heat, 1 minute per side. Plate it. Toast oats in the same pan 30 seconds until nutty; add to the plate.",
  "2:00 Oil in. Frozen veg, paprika, cumin, pinch of salt: fry 3 minutes, stirring twice, until soft, edges browned.",
  "5:00 Splash in 3 tbsp water, scrape the pan — spiced juices become the sauce. Beat eggs in a mug.",
  "6:00 Pour eggs over the veg. Stir slowly, folding big soft curds through the sauce, 90 seconds, until just set, glossy. Scatter cheese over to melt. Off the heat.",
  "8:00 Spoon onto the toast. Swirl yogurt over, scatter toasted oats for crunch, finish with chilli flakes and pepper.",
  "Protein: about 39g (eggs 18g, yogurt 10g, cheese 5g, bread 4g, oats 2g). One pan, 10 minutes, about $1.40.",
].join("\n");

// The gate accepts UTF-8 text of 1 to 1000 characters; refuse anything else
// here so a bad entry fails loudly at build time, not at the server. The
// recipe below runs 983 characters, inside the limit with room to spare.
const length = [...recipe].length;
if (length === 0 || length > 1000) {
  throw new Error(`invalid entry: ${length} chars`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), recipe, "utf8");
