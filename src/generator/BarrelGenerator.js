/**
 * @file BarrelGenerator.js
 * @description NexusJS Barrel generation Script
 * @author Dragonoid
 * @version 0.1.0
 * @copyright 2026 wyvernportal.org
 */

/**
 * @Imports
 */
import fs from 'fs';
import path from 'path';
import { BARREL_TEMPLATE } from "../template/BarrelTemplate.js";
import { getNamespaceName } from "../utils/NexusHelper.js";

/**
 * @Functions
 */

export function generateBarrels(config, tree, currentPath = '') {

    let namespacePath ;

    switch(config.barrels.target) {

        case 'virtual':
            namespacePath = path.join(config.outputDirectory, 'namespace', currentPath);
            break;

        case 'source':
            namespacePath = path.join(config.scanDirectory, currentPath);
            break;

        default:
            throw new Error(
                `[NEXUSJS] Unknown barrel target '${config.barrels.target}'.`
            );

    }

    console.log(
        `[NEXUSJS GENERATION] Generating barrels for ${namespacePath}/index.js`
    )

    fs.mkdirSync(namespacePath, { recursive: true} );

    fs.writeFileSync(path.join(namespacePath, 'index.js'), generateBarrel(tree, namespacePath));

    for (const folder in tree.folders) {
        generateBarrels(config, tree.folders[folder], path.join(currentPath, folder));
    }
}

function generateBarrel(tree, namespacePath) {
    const lines = [...BARREL_TEMPLATE.header];

    for (const file of tree.files) {

        const namespaceName = getNamespaceName(file.name);

        const relativeImport = path.relative(namespacePath, file.fullPath).replace(/\\/g, '/');

        lines.push(`export * as ${namespaceName} from '${relativeImport.startsWith('.') ? relativeImport : './' + relativeImport}';`);
    }

    for (const folder in tree.folders) {

        const namespaceName = getNamespaceName(folder);

        lines.push(`export * as ${namespaceName} from './${folder}/index.js';\n`);
    }

    return lines.join('\n');
}