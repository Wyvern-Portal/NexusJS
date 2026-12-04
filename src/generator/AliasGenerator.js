/**
 * @file AliasGenerator.js
 * @description NexusJS Alias Generator
 * @author Dragonoid
 * @version 0.1.0
 * @copyright 2026 wyvernportal.org
 */

/**
 * @Imports
 */
import path from 'path';
import { getNamespaceName, getRelativeImportPath } from "../utils/NexusHelper.js";

/**
 * @Functions
 */

export function generateAliases(tree, config) {
    const lines = [];
    const aliasRegistry = new Map();

    function walk(node, currentPath = '') {

        for (const file of node.files) {

            const aliasName = `${getNamespaceName(file.name)}Module`;

            let finalAlias = aliasName;

            if (aliasRegistry.has(finalAlias)) {

                const pathParts = currentPath.split(/[\\/]/).filter(Boolean);

                finalAlias = pathParts.map(p => getNamespaceName(p)).join('') + aliasName;

                let counter = 1;

                while (aliasRegistry.has(finalAlias)) {
                    finalAlias = pathParts.map(p => getNamespaceName(p)).join('') + aliasName + counter;
                    counter++
                }

            } 

            aliasRegistry.set(finalAlias, true);

            const relativeImport = getRelativeImportPath(config, file);

            lines.push(
                `export * as ${finalAlias} from '${finalAlias.startsWith('.') ? relativeImport : './' + relativeImport}';`
            );

        }

        for (const folder in node.folders) {

            walk(
                node.folders[folder],
                path.join(currentPath, folder)
            );

        }

    }

    walk(tree);

    return lines.join('\n');
}