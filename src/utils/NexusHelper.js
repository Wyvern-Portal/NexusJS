/**
 * @file NamespaceHelper.js
 * @description NexusJS Helper Utility for Namespace setting
 * @author Dragonoid
 * @version 0.1.0
 * @copyright 2026 wyvernportal.org
 */

/**
 * @Imports
 */
import path from 'path';

export function getNamespaceName(name) {
    return name.split(/[-_\s]+/).map(part => part.charAt(0).toUpperCase() + part.slice(1)).join('');
}

export function getRelativeImportPath(config, file) {
    
    const outputRoot = path.join(process.cwd(), config.outputDirectory);

    const sourceFile = path.join(process.cwd(), file.fullPath);

    return path.relative(outputRoot, sourceFile).replace(/\\/g, '/');
}