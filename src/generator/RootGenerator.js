/**
 * @file RootGenerator.js
 * @description NexusJS Root Generator
 * @author Dragonoid
 * @version 0.1.0
 * @copyright 2026 wyvernportal.org
 */

/**
 * @Imports
 */
import { getNamespaceName } from "../utils/NexusHelper.js";

/**
 * @Functions
 */

function getNamespaceImportPath(config,folder) {

    switch (config.barrels.target) {

        case 'virtual':
            return `./namespace/${folder}/index.js`;

        case 'source':
            return `../${config.scanDirectory}/${folder}/index.js`;

        default:
            throw new Error(
                `[NEXUSJS] Invalid barrel target '${config.barrels.target}'`
            );

    }

}

export function generateRootNamespace(tree, config) {

    const lines = [];

    for (const folder in tree.folders) {

        const namespaceName = getNamespaceName(folder);

        lines.push(
            `import * as ${namespaceName} from '${getNamespaceImportPath(config, folder)}';`
        );

    }

    for (const file of tree.files) {

        const namespaceName = getNamespaceName(file.name);

        lines.push(
            `import * as ${namespaceName} from '../${file.fullPath.replace(/\\/g, '/')}';`
        );

    }

    lines.push('');

    lines.push(
        `export const ${config.rootNamespace} = {`
    );

    for (const folder in tree.folders) {

        const namespaceName = getNamespaceName(folder);

        lines.push(
            `    ${namespaceName},`
        );

    }

    for (const file of tree.files) {

        const namespaceName = getNamespaceName(file.name);

        lines.push(
            `    ${namespaceName},`
        );

    }

    lines.push('};');

    return lines.join('\n');
}