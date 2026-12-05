// Fridge Raid Breakfast — entry writer (C7 "Crackle & Flood")
// Writes the entry text verbatim to $MAKEFUN_OUTPUT_DIR/entry.txt,
// falling back to /output/entry.txt when the env var is unset.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines: string[] = [
  "Crackle & Flood: Skirt Toast, Saucy Eggs",
  "Ingredients: 1 thick slice bread, 3 eggs, 150g frozen mixed veg, 150g Greek yogurt, 40g grated cheese, 1 tsp oil, 1 tsp soy sauce, 1 tsp vinegar, 1/2 tsp each smoked paprika and cumin, 1/2 tsp chilli flakes, salt, pepper, 100ml water.",
  "1. Cheese in a dry pan, medium heat; bread on top, press: fry 2 minutes until cheese fries into a crisp, lacy skirt. Plate, skirt up. Sticking? 10 seconds; it releases.",
  "2. Same pan, oil in. Frozen veg with paprika, cumin, soy sauce, salt: fry 3 minutes until soft, edges caramelised.",
  "3. Add water and vinegar, scrape the pan: spiced bits become the sauce. Crack in the eggs; spoon sauce over whites until set, yolks runny, 2 minutes. Sauce keeps eggs gentle.",
  "4. Spoon eggs and sauce over toast. Stir chilli flakes into the yogurt; dollop cold over, pepper to finish.",
  "Skirt edges first, while they crackle; yolk floods sauce.",
  "Protein: about 48g (eggs 18g, yogurt 14g, cheese 9g, bread 4g, veg 3g). One pan, 9 minutes, $1.90.",
];

const entry: string = lines.join("\n");

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${entry.length} characters to ${outPath}`);
console.log(`entry is ${Buffer.byteLength(entry, "utf8")} bytes in UTF-8`);
