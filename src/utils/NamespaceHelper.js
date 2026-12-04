/**
 * @file NamespaceHelper.js
 * @description NexusJS Helper Utility for Namespace setting
 * @author Dragonoid
 * @version 0.1.0
 * @copyright 2026 wyvernportal.org
 */

export function getNamespaceName(name) {
    return name.charAt(0).toUpperCase() +
        name.slice(1);
}