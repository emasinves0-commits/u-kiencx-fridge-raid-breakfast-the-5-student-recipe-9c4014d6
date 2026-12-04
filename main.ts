// Fridge-Raid Breakfast — Oat Okonomiyaki with a Cheese-Frico Skirt
// Writes the competition entry to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const lines = [
  "Oat Okonomiyaki with a Cheese-Frico Skirt",
  "Ingredients: 80g quick oats, 3 eggs, 100g Greek yogurt, 120g frozen mixed veg, 40g grated cheese, 1 tsp oil, 1 tsp soy sauce, 1 tsp honey, 1/2 tsp chilli flakes, salt, pepper, 80ml water.",
  "1. 0:00 Stir oats, 1 egg, 50g yogurt, water, pinch of salt in a mug; rest while pan heats.",
  "2. 2:00 Oil in, medium heat. Frozen veg with soy sauce: fry 3 minutes until edges brown, savoury.",
  "3. 5:00 Pour batter over veg, spread thin, 5mm. Scatter cheese round edge: lacy frico skirt. Cook 2 minutes until underside golden, crisp; plate over pan 1 minute so top sets firm.",
  "4. 8:00 Slide pancake onto plate — tears? Press together, cheese glues it. Fry last 2 eggs in same pan, 90 seconds, yolks runny; lay on top, honey over hot frico to glaze.",
  "5. 9:30 Stir other 50g yogurt with chilli flakes, salt; spoon over. Shatter frico edges first, yolk sauces soft middle.",
  "Protein: about 43g (eggs 18g, oats 8g, yogurt 9g, cheese 6g, veg 2g). One pan, 10 minutes, about $1.80.",
];

const entry = lines.join("\n");

// Structural validation: the entry must keep its recipe shape — title,
// ingredient line, five timed steps, and the protein/cost footer.
const MAX_CHARS = 1000;
function validate(text: string): void {
  if (text.length > MAX_CHARS) throw new Error(`entry too long: ${text.length}`);
  if (!text.startsWith("Oat Okonomiyaki")) throw new Error("missing title");
  if (!text.includes("Ingredients:")) throw new Error("missing ingredients");
  for (const stamp of ["0:00", "2:00", "5:00", "8:00", "9:30"]) {
    if (!text.includes(stamp)) throw new Error(`missing step ${stamp}`);
  }
  if (!text.includes("Protein: about 43g")) throw new Error("missing protein line");
}
validate(entry);

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || here;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${entry.length} chars)`);
