/**
 * @file AliasGenerator.js
 * @description NexusJS Alias Generator
 * @author Dragonoid
 * @version 0.1.0
 * @copyright 2026 wyvernportal.org
 */

/**
 * @Functions
 */

export function generateAliases(tree) {

    const lines = [];

    function walk(node) {

        for (const file of node.files) {

            lines.push(
                `export * as ${file.name} from '../${file.fullPath.replace(/\\/g, '/')}';`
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