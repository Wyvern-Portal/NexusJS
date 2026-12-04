/**
 * @file ConfigUpdater.js
 * @description Wyvern NexusJS Config Updating Script
 * @author Dragonoid
 * @version 0.1.0
 * @copyright 2026 wyvernportal.org
 */

/**
 * @Imports
 */
import fs from 'fs';

/**
 * @Functions
 */

export function updateJSConfig(config) {

    const configPath = 'jsconfig.json';

    let jsConfig = {};

    if (fs.existsSync(configPath)) {
        jsConfig = JSON.parse(fs.readFileSync(configPath,'utf8'));
    }

    jsConfig.compilerOptions ??= {};

    jsConfig.compilerOptions.jsx ??= 'react-jsx';
    jsConfig.compilerOptions.allowJs ??= true;
    jsConfig.compilerOptions.noEmit ??= true;

    jsConfig.compilerOptions.paths ??= {};

    for (const key of Object.keys(jsConfig.compilerOptions.paths)) {
        const value = jsConfig.compilerOptions.paths[key];

        if (Array.isArray(value) && value.some(path => path.includes(config.outputDirectory))) {
            delete jsConfig.compilerOptions.paths[key];
        }
    }

    jsConfig.compilerOptions.paths[
        config.namespaceAlias
    ] = [
        `./${config.outputDirectory}/index.generated.js`
    ];

    fs.writeFileSync(configPath,JSON.stringify(jsConfig,null,4));
}

export function updateTSConfig(config) {
    const configPath = 'tsconfig.json'

    let tsConfig = {};

    if (fs.existsSync(configPath)) {
        tsConfig = JSON.parse(fs.readFileSync(configPath,'utf8'));
    }

    tsConfig.compilerOptions ??= {};

    tsConfig.compilerOptions.jsx ??= 'react-jsx';
    tsConfig.compilerOptions.allowJs ??= true;
    tsConfig.compilerOptions.noEmit ??= true;

    tsConfig.compilerOptions.paths ??= {};

    for (const key of Object.keys(tsConfig.compilerOptions.paths)) {
        const value = tsConfig.compilerOptions.paths[key];

        if (Array.isArray(value) && value.some(path => path.includes(config.outputDirectory))) {
            delete tsConfig.compilerOptions.paths[key];
        }
    }

    tsConfig.compilerOptions.paths[
        config.namespaceAlias
    ] = [
        `./${config.outputDirectory}/index.generated.js`
    ];

    fs.writeFileSync(configPath,JSON.stringify(tsConfig,null,4));
}