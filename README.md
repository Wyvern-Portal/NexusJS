# NexusJS

---

Generate namespaces, aliases and imports automatically from your project structure.

NexusJS creates a virtual namespace layer for JavaScript, TypeScript, React and Vite applications without modifying your source tree.

Everything is generated into a dedicated NexusJS workspace, keeping your source tree clean and clutter free.

## Why NexusJS?

---

Large projects often end up with imports like this:

```js
import { UserData } from '../../../../Core/Users/Data/UserData.js';
import { UserServices } from '../../../Core/Utilities/API/UserService.js';
```

This can quickly become difficult to manage as projects grow. Deep import chains make refactoring harder, increase the likelihood of path mistakes or lead to compiling errors in deployment.

NexusJS resolves this by generating namespaces, aliases and direct imports automatically from your project structure.

## Installation

### 1. Install NexusJS package

---

```bash
npm i @wyvernportal/nexusjs
```

### 2. Setup a Config for Nexus JS - (Opptional)

> If a `nexus.config.js` file does not exist, NexusJS will automatically create one using the default configuration settings.


Create a file called nexus.config.js and insert the following logic, This is not required if one is not already pressent it will generate a new one using default values.

Along with the NexusJS config, It will also create or maintain and existing ts and js config.json file to ensure IntelliSense works as intended. 


```js
export default {

    rootNamespace: 'Nexus',

    namespaceAlias: "@Project",

    scanDirectory: './src',

    outputDirectory: './nexusjs',

    namespaceTreeFile: 'nexus-tree.json',

    barrels: {
        enabled: true,
        target: 'virtual'
    },

    imports: {
        enabled: true,
        flatten: true
    },

    fileExtensions: [
        '.js',
        '.jsx',
        '.ts',
        '.tsx'
    ],

    excludedFiles: [
        'index.js',
        'main.jsx',
        'App.jsx'
    ],
    excludedDirectories: [
        'node_modules',
        'dist'
    ]
};
```

### 3. Generate your namespace logic with NexusJS

```bash
nexusjs build
```

### 4. NexusJS will generate the namespace and nesscery configuraitons

Generate Structure:

```text
nexusjs/
├── namespace/
├── Nexus.generated.js
├── Nexus.generated.d.ts
├── imports.generated.js
├── aliases.generated.js
├── index.generated.js
└── vite.alias.js
```

### 5. Sync up with Vite

In order to ensure the logic runs correctly with Vite you will need to help point Vite to resolving the generated vite.alias.js file.

```js
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'
import nexusAlias from './nexusjs/vite.alias.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],

  resolve: {
    alias: nexusAlias
  }
  
});
```

### 6. You are done, NexusJS should not be fully set up

If you have any issues after this and the package does not appear to be working correctly, Please feel free to create an issue on the project repo.

## NexusJS Import Styles

---

### Access Styles

Search your project tree to find what you need.

```js
import { Nexus } from '@Project';

Nexus.Core.Users.Data.UserData.getUserName();
```

### Alias Style

Get the modules you need from the project root

```js
import { UserData } from '@Project';

UserData.getUserName();
```

### Direct Import Access

Get the objects you need directly from the project root.

```js
import { getUserName } from '@Project';

getUserName();
```

### Example Project Structure

---

```text
src/
├── Core/
│   └── Users/
│       ├── Data/
│       │   └── UserData.js
│       │
│       └── Permissions/
│
└── Assets/
```

Generated Namespace:

```js
Nexus.Core.Users.Data.UserData
```

## IntelliSense Support

---

NexusJS automatically generates type definitions and namespace mappings allowing IntelliSense to understand your project's structure.

### Example

```js
import { Nexus } from '@Project';

Nexus.Users.Data.UserData.getUserName();
```

```text
Nexus
└── Users
    └── Data
        └── UserData
            └── getUserName()
```

## Screenshots

---

### Namespace IntelliSense

![Nexus Namespace IntelliSense](https://github.com/Wyvern-Portal/NexusJS/blob/main/Assets/Nexus-Showcase.png?raw=true)

NexusJS automatically discovers nested namespaces and exported members.

---

### Alias Imports

![Nexus Alias Import](https://github.com/Wyvern-Portal/NexusJS/blob/main/Assets/Nexus-Showcase-3.png?raw=true)

Aliases provide simple access to modules without deep import chains.

---

### Direct Import Access

![Nexus Direct Import Access](https://github.com/Wyvern-Portal/NexusJS/blob/main/Assets/Nexus-Showcase.png?raw=true)

Functions, Classes and More can be imported directly when minimal syntax is perferred.

## Features

---

✅ Namespace Generation

✅ Alias Generation

✅ Import Generation

✅ TypeScript Support

✅ React Support

✅ Vite Support

✅ IntelliSense Support

✅ Zero Source Tree Modification

## Roadmap

---

### Version 0.1.0

- [X] Namespace Generation
- [X] Alias Generation
- [X] Import Generation
- [X] Vite Support
- [X] React Support
- [X] IntelliSense Support

### Version 0.2.0
- [ ] Improved Documentation Support
- [ ] More Config Utilities


## Maintainer

---

Author: Dragonoid

[GitHub](https://github.com/Wyvern-Portal/NexusJS)

## License

[MIT License](LICENSE)

Copyright © 2026 Dragonoid / Wyvern Portal / wyvernportal.org