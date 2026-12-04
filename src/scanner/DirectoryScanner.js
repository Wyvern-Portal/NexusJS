/**
 * @file DirectoryScanner.js
 * @description Wyvern NexusJS Directory Scanner Script
 * @author Dragonoid
 * @version 0.1.0
 * @copyright 2026 wyvernportal.org
 */

/**
 * @Imports
 */
import fs from 'fs';
import path from 'path';

/**
 * @Data
 * Data Sets for NexusJS Directory Scanner
 */

const DEFAULT_EXTENSIONS = [
    '.js',
    '.jsx',
    '.ts',
    '.tsx'
];

/**
 * @Functions
 */

function isSupportedFile(fileName, extensions) {
    return extensions.some(extension => fileName.endsWith(extension))
}

export function scanDirectory(directory, config) {
    const result = {
        files: [],
        folders: {}
    };

    const items = fs.readdirSync(directory, {
        withFileTypes: true
    });

    for (const item of items) {

        if (item.name.startsWith('.')) continue; // Ignore hidden files and folders

        if (item.isDirectory() && config.excludedDirectories.includes(item.name)) continue;

        const fullPath = path.join(directory, item.name);

        if (item.isDirectory()) {

            result.folders[item.name] = scanDirectory(fullPath, config);
            
        } else if (
            item.isFile() && isSupportedFile(item.name, config.fileExtensions) && !config.excludedFiles.includes(item.name)
        ) {

            result.files.push({
                name: item.name.split('.').slice(0, -1).join('.'),
                file: item.name,
                fullPath: fullPath,
                relativePath: path.relative(
                    process.cwd(),
                    fullPath
                )
            });
        } 

    }

    return result;
}
