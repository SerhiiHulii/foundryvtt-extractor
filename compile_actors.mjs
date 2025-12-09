import {compilePack} from "@foundryvtt/foundryvtt-cli/index.mjs";

await compilePack('dist/actors', 'compiledDist/actors', {'log': true});
