// Midnight Pantry Rescue Recipe Cards — make.fun entry.
// Gate: /output/entry.txt, UTF-8, 1-1000 characters, not only whitespace.
// Brief target: 600-950 chars, several lines, ingredients + exact ratios
// + step-by-step method + one pro tip; judged on usefulness, clarity,
// flavour, economy.
//
// Candidate weighing:
//  - Peanut-chilli noodles / aglio e olio / tuna pasta: the obvious
//    midnight cards, and the field is already full of near-identical
//    titles, so a duplicate-flavoured card risks blending in head to
//    head. Rejected despite being safe.
//  - Sardine-lemon spaghetti: a genuine cupboard classic (tinned fish,
//    dry pasta, breadcrumbs, capers, half a lemon), vivid flavour for
//    almost no effort, and the toasted-crumb finish gives it a texture
//    contrast most noodle cards lack. Chosen.
//  - Ratios that matter: pasta water at 1% salt (10g per litre) seasons
//    without oversalting against salty fish/capers; 80ml of that starchy
//    water to 90g pasta emulsifies the tin oil into a glossy sauce, so
//    no extra oil is needed. Lemon goes in off the heat so it stays
//    bright instead of turning bitter.
//  - A swap line (tuna / anchovies) earns its characters: a rescue card
//    should still work when the exact tin is missing.
// Revision: first draft ran 1161 chars, over the 1000 cap. Tightened
// every line (shorter title, "till" timings, merged phrases) while
// keeping all quantities, heats, times, the swap and the pro tip, to
// land inside the brief's 600-950 target rather than merely under cap.

import { mkdirSync, writeFileSync } from "node:fs";

const card = [
  "Midnight Sardine-Lemon Spaghetti — serves 1, 12 min",
  "You need: 90g spaghetti; 120g tin sardines in oil; 3 tbsp breadcrumbs; 1 sliced garlic clove; 1/2 tsp chilli flakes; 1 tbsp capers; zest + 1 tbsp juice of 1/2 lemon; black pepper.",
  "1. Boil pasta in 1L water + 10g salt (1%) to 1 min shy of packet time; save 150ml pasta water.",
  "2. Spoon 2 tbsp tin oil into a pan, fry breadcrumbs on medium 2-3 min, stirring, till deep gold; set aside.",
  "3. Low heat, same pan: garlic + chilli 30 sec till fragrant, not brown. Add sardines + capers, flake big, warm 1 min.",
  "4. Add drained pasta + 80ml pasta water; toss on medium 60 sec till glossy, splash more if dry. Off heat: lemon zest + juice, lots of pepper; taste before salting.",
  "5. Bowl, shower with crumbs, eat now.",
  "Swap: tuna + 2 tbsp olive oil, or 1/2 tin anchovies, no capers.",
  "Pro tip: crumbs go on last, never tossed in, so they stay crisp; starchy water, not extra oil, makes the sauce cling.",
].join("\n");

if (card.trim().length === 0 || card.length < 1 || card.length > 1000) {
  throw new Error(`entry length ${card.length} outside 1-1000`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", card + "\n", "utf8");
console.log(card);
console.log(`\n[${card.length} characters]`);
