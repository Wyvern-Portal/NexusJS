/**
 * @file ImportGenerator.js
 * @description NexusJS Import Generator
 * @author Dragonoid
 * @version 0.1.0
 * @copyright wyvernportal.org
 */

/**
 * @Imports
 */
import { getRelativeImportPath } from '../utils/NexusHelper.js';

/**
 * @Functions
 */


export function generateImports(tree, config) {

    const lines = [];

    function walk(node) {

        for (const file of node.files) {

            const importPath = getRelativeImportPath(config, file);

            lines.push(
                `export * from '${importPath.startsWith('.') ? importPath : './' + importPath}';`
            );

        }

        for (const folder in node.folders) {

            walk(
                node.folders[folder]
            );

        }

    }

    walk(tree);

    return lines.join('\n');
}