/**
 * @file ImportGenerator.js
 * @description NexusJS Import Generator
 * @author Dragonoid
 * @version 0.1.0
 * @copyright wyvernportal.org
 */

/**
 * @Functions
 */

export function generateImports(tree) {

    const lines = [];

    function walk(node) {

        for (const file of node.files) {

            lines.push(
                `export * from '../${file.fullPath.replace(/\\/g, '/')}';`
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