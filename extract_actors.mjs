import {extractPack} from "@foundryvtt/foundryvtt-cli/index.mjs";

const actorPacks = ["actors"]

for (const i of actorPacks) {
    await extractPack('src/actors', 'dist/actors', {'log': true, 'documentType': 'Actor'});
}