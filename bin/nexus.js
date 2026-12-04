#!/usr/bin/env node

/**
 * @file nexus.js
 * @description Entry file for NexusJS
 * @author Dragonoid
 * @version 1.0.0
 * @copyright 2026 wyvernportal.org
 */

import { runBuild } from '../src/core/NexusGenerator.js';

const command = process.argv[2];

switch (command) {
    
    case 'build':
        await runBuild();
        break;

    default:
        console.log(
            `[NEXUSJS] Usage \n nexusjs build`
        );
        break;
}