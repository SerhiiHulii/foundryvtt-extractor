import {extractPack} from "@foundryvtt/foundryvtt-cli/index.mjs";

await extractPack('src/users', 'dist/users', {'log': true, 'documentType': 'User'});
