/**
 * @file AliasConfigGenerator.js
 * @description NexusJS Alias Config Generator
 * @author Dragonoid
 * @version 0.1.0
 * @copyright 2026 wyvernportal.org 
 */


/**
 * @Functions
 */


export function generateAliasConfig(config) {
    return {

        alias: config.namespaceAlias,

        entry: `${config.outputDirectory}/index.generated.js`

    };

}