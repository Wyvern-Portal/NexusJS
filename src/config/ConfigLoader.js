/**
 * @file ConfigLoader.js
 * @description Wyvern NexusJS Config Loader
 * @author Dragonoid
 * @version 0.1.0
 * @copyright 2026 wyvernportal.org
 */

/**
 * @Imports
 */
import fs from 'fs';
import path from 'path';
import { DEFAULT_CONFIG } from './DefaultConfig.js';

/**
 * @Functions
 */

function generateDefaultConfigFile() {
    return `/**
    * NexusJS Configuration File
    * Auto Generated
    */

    export default {

        rootNamespace: 'Nexus',

        namespaceAlias: '@Project',

        scanDirectory: './src',

        outputDirectory: './nexusjs',

        namespaceTreeFile: 'nexus-tree.json',

        // target has two modes
        // - 'virtual' - virtual namespace enviorment
        // - 'source' - your project source tree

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
    `;
}

export function generateDefaultTsConfig(config) {
    return JSON.stringify({
        compilerOptions: {
            "jsx": 'react-jsx',
            "allowJs": true,
            "noEmit": true,
            paths: {
                [config.namespaceAlias]: [
                    `./${config.outputDirectory}/index.generated.js`
                ]
            }
        }
    }, null, 4)
}

export function generateDefaultJsConfig(config) {
    return JSON.stringify({
        compilerOptions: {
            "jsx": 'react-jsx',
            "allowJs": true,
            "noEmit": true,
            paths: {
                [config.namespaceAlias]: [
                    `./${config.outputDirectory}/index.generated.js`
                ]
            }
        }
    }, null, 4)
}

export function generateDefaultViteAliasFile(config) {
    return `
    import path from 'path';

    export default {
        '${config.namespaceAlias}':
            path.resolve(process.cwd(),
                './${config.outputDirectory}/index.generated.js'
            )    
    };
    `;
}

export async function loadConfiguration() {

    const configPath = path.resolve(process.cwd(), 'nexus.config.js');

    if (!fs.existsSync(configPath)) {

        console.log(
            '[NEXUSJS] No config found. Generating config now...'
        );

        const config = DEFAULT_CONFIG;

        fs.mkdirSync(
            config.outputDirectory,
            { recursive: true }
        );

        fs.writeFileSync(configPath, generateDefaultConfigFile());

        console.log(
            '[NEXUSJS] Config Successfully Created - nexus.config.js'
        )

        return DEFAULT_CONFIG;
    }

    const config = await import(`file://${configPath}`);

    return {
        ...DEFAULT_CONFIG,
        ...config.default
    }
}