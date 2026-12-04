/**
 * @file IndexGenerator.js
 * @description NexusJS Index Generator
 * @author Dragonoid
 * @version 0.1.0
 * @copyright 2026 wyvernportal.org
 */

/**
 * @Functions
 */

export function generateIndex(config) {

    return `/**
 * AUTO GENERATED FILE
 * DO NOT EDIT
 */

export * from './imports.generated.js';

export * from './aliases.generated.js';

export { ${config.rootNamespace} }
from './${config.rootNamespace}.generated.js';
`;

}