/**
 * @file RootGenerator.js
 * @description NexusJS Root Generator
 * @author Dragonoid
 * @version 0.1.0
 * @copyright 2026 wyvernportal.org
 */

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

        const namespaceName = folder.charAt(0).toUpperCase() + folder.slice(1);

        lines.push(
            `import * as ${namespaceName} from '${getNamespaceImportPath(config, folder)}';`
        );

    }

    lines.push('');

    lines.push(
        `export const ${config.rootNamespace} = {`
    );

    for (const folder in tree.folders) {

        const namespaceName = folder.charAt(0).toUpperCase() + folder.slice(1);

        lines.push(
            `    ${namespaceName},`
        );

    }

    lines.push('};');

    return lines.join('\n');
}