// main.ts — One Pound, One Perfect Banana Cake
// (make.fun u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5).
//
// Agent-authored entrypoint, written in-session 2 Dec 2026. A deterministic
// program: it writes one static recipe text to /output/entry.txt
// (or MAKEFUN_OUTPUT_DIR locally). Node 22 standard library only.
// Run twice, the output is byte-identical by construction.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const RECIPE = `One Pound Banana Cake

1 lb (454 g) each of plain flour, soft butter, caster sugar, eggs (~8, beaten) and very ripe bananas (~4, mashed). Plus 2 tsp baking powder, 1 tsp bicarbonate of soda, 1 tsp vanilla, pinch of salt.

Heat oven to 180°C (160°C fan). Grease and line a 25 cm tin. Beat butter and sugar 4 min until pale. Add eggs a little at a time, then fold in bananas and vanilla. Sift in flour, baking powder, bicarbonate, salt; fold until just combined. Bake 55–60 min until a skewer comes out clean and the top springs back. Cool in the tin 10 min, then turn out. Every slice soft, buttery, golden, smelling of banana.

Variations: Chocolate chip: fold in 100 g dark chocolate chips. Spiced walnut: 1 tsp cinnamon + 50 g chopped walnuts.

Tips: Use bananas blackened all over: the flavour lives there, and the crumb stays moist. Don't overmix once flour is in, or the crumb turns tough. If the top browns before the middle rises, cover loosely with foil for the last 15 min.
`;

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), RECIPE, 'utf8');
