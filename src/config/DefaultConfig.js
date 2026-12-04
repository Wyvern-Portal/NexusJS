/**
 * @file DefaultConfig.js
 * @description Wyvern NexusJS Default Config
 * @author Dragonoid
 * @version 0.1.0
 * @copyright 2026 wyvernportal.org
 */

export const DEFAULT_CONFIG = {
    rootNamespace: 'Nexus',

    namespaceAlias: "@Project",

    scanDirectory: './src',

    outputDirectory: './nexusjs',

    namespaceTreeFile: 'nexus-tree.json',

    barrels: {
        target: 'virtual'
    },

    fileExtensions: [
        '.js',
        '.cjs',
        '.jsx',
        '.ts',
        '.tsx'
    ],

    excludedFiles: [
        'index.js',
        'index.css',
        'main.jsx',
        'App.jsx',
        'App.css'
    ],
    excludedDirectories: [
        'node_modules',
        'dist'
    ]
};