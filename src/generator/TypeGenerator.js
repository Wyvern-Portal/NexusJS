/**
 * @file TypeGenerator.js
 * @description NexusJS Type Definition Generator
 * @author Dragonoid
 * @version 0.1.0
 * @copyright 2026 wyvernportal.org
 */

/**
 * @Imports
 */
import { getNamespaceName } from "../utils/NexusHelper.js";

export function buildTypeTree(node, indent = 1) {
    const lines = [];
    const tabs = '    '.repeat(indent);

    for (const folder in node.folders) {

        const namespaceName = getNamespaceName(folder);

        lines.push(
            `${tabs}${namespaceName}: {`
        );

        lines.push(
            ...buildTypeTree(
                node.folders[folder],
                indent + 1
            )
        );

        lines.push(
            `${tabs}};`
        );
    }

    for (const file of node.files) {

        const importPath = file.relativePath.replace(/\\/g, '/').replace(/\.(js|jsx|ts|tsx)$/i, '');

        lines.push(
            `${tabs}${file.name}: typeof import('../${importPath}');`
        );
    }

    return lines;
}

export function generateTypes(tree, config) {

    const lines = [];

    lines.push(
   `/**
    * AUTO GENERATED FILE
    * DO NOT EDIT
    *
    * NOTE:
    * JavaScript modules may produce TS7016 warnings.
    * Currently despite the warnings it works as intended and IntelliSense remains available.
    * JavaScript declarations will be improved in future releases of NexusJS.
    * - Update this issue may be resolved, If it occurs again please make a bug report on it.
    */
   `
    );

    lines.push(
        `export declare const ${config.rootNamespace}: {`
    );

    lines.push(
        ...buildTypeTree(tree)
    );

    lines.push('};');

    return lines.join('\n');

}