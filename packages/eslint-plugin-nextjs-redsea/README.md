# @redsea/eslint-plugin-nextjs

<br>

### 🌊 Part your code like the Red Sea

##### Clearly divide client, server, and shared logic

> When execution contexts flow together, hidden dangers emerge. Redsea enforces separation at static
> analysis to guide you through the chaos toward clarity, safety & completion.

<br>

### 🙏 No more faith-based imports

##### Runtime errors are not divine judgement. They're preventable.

> In nextjs the line between client and server is thin - and often invisible. Imports are made with
> faith, not certainty. Redsea changes that, making execution contexts explicit, so your code is
> guided by rules, not hopes. Your imports are no longer prayers. They're promises.

<br>

### 📜 “server-only” spoke - but none had ears to listen

##### `import "server-only"` is the truth, delivered too late, at runtime

> Like a prophet crying in the wilderness, it goes unheeded until the damage is done. This plugin
> gives that voice authority. It speaks at static analysis, turning passive truth into active
> protection. The word becomes law, and the law becomes light.

<br>

### 🍽️ The craving for “use client” is not righteous

##### `"use client"` is not a ritual - it's a responsibility

> Overused, it becomes noise. Misused, it becomes danger. `"use client"` was meant to mark the edge
> between worlds. But the unguarded consume it everywhere, out of fear, habit or misunderstanding.
> Redsea enforces proper use. No more gluttony - just clean separation.

<br>

### 🕊️ Peace

##### Every line you write is watched over. Every import is protected.

> With Redsea, you don’t need to fear the unseen. Execution boundaries are guarded, runtime dangers
> are held back, and your intentions are preserved. Like a guardian angel for your code, Redsea
> ensures that what belongs to the client stays with the client, and what belongs to the server
> never strays. Harmony is enforced. Peace is possible.

<br>

# How it works

Nextjs infers execution context at runtime using relationships & signals that remain implicit to
both developers and static tooling. Humans can try to keep up with the inferences but this is a
martyres business. The enlightened require static analysis.

> For static analysis, more structure is required. For reliable structure, static analysis is
> required.

Redsea fulfills both of these needs, by first enforcing simple rules requiring developers to be
explicit about execution intent, and then analysing whether the resulting relationships are
consistent with those intentions.

Being explicit does not mean making more decisions than Nextjs requires of you anyway. This is not
about removing flexibility or dynamism. It's about expressing the rules inherent to the Nextjs
runtime at compiletime.

## Filename conventions

Redsea will insist that any file with `import "server-only"`, and any files importing files with
`.server.` in their name should themselves be named with a `.server.` extension. It will also insist
that any file with `.server.` in it's name should include `import "server-only"`.

Similarly Redsea will insist that any file importing a file with `.client.` in their name should
themselves be named with a `.client.` extension. Some will be surprised to read that these files
_must not_ include `"use client"`. That comes next.

There is a dedicated `.boundary.` extension filetype which is allowed to import `.client.` files,
_and_ be used in `.server.` files. Such files _must_ include `"use client"` at the top since this is
the proper and misunderstood usage (only at boundaries).

Redsea will also enforce standards for packages which export server / client specific functions. It
will enforce the same rules described above, for any file importing from a dependency which has a
`/server` or `/client` final path.

To enforce the naming of exports as `/server` and `/client` if you are defining a lib package then
use the separate @redsea/eslint-plugin-nextjs-pkg-export plugin.

# Accompanying best practices

## Define boundary files as shells

It is recommended that all client side code is defined inside `.client.` files, and that every
`.client.` file should have an accompanying `.boundary.` file which does nothing except re-export
the module from a context that includes `"use client"`.

This means that you have access to the module functionality to be imported in to both server and
client contexts. This is maximum flexibility with maximum consistency and minimal planning.

```
/* client-component.client.tsx */

import { useState } from "react";

export function ClientComponent() {
    // functionality including `useState` which
    // itself can only be used in the client
}
```

```
/* client-component.boundary.tsx */

"use client";

export { ClientComponent } from './client-component.client';
```

# Requirements

Redsea is written in CommonJS, but operates on ESM projects. If your project uses ESM then it may
not perform.

It is not tested, but known to be _incomplete_ with js projects. Please use typescript.

# Setup

Redsea involves a lot of rules acting in chorus. The configuration requires that they are all
included. Here's a demonstration of the relevant lines in an example `eslint.config.mjs` flat config
file:

```js
/* eslint.config.mjs */
import nextjsRedsea from "@redsea/eslint-plugin-nextjs";

export default [
  ...
  {
    files: ["**/*.ts", "**/*.tsx"],
    plugins: {
      "@redsea/nextjs": nextjsRedsea,
    },
    rules: {
      "@redsea/nextjs/svr-server-suffix-when-import-server-only":
        "error",
      "@redsea/nextjs/svr-import-server-only-when-named-server-suffix":
        "error",
      "@redsea/nextjs/svr-import-server-only-when-imports-server-suffix":
        "error",
      "@redsea/nextjs/svr-import-server-only-when-imports-server-pkg":
        "error",
      "@redsea/nextjs/svr-import-server-only-all-root-nodes": "error",
      "@redsea/nextjs/clt-client-or-boundary-suffix-when-imports-client-suffix-or-hook":
        "error",
      "@redsea/nextjs/clt-client-or-boundary-suffix-when-imports-client-pkg":
        "error",
      "@redsea/nextjs/clt-use-client-when-boundary-suffix": "error",
      "@redsea/nextjs/clt-boundary-suffix-when-use-client": "error",
      "@redsea/nextjs/svr-import-server-only-when-imports-boundary-suffix":
        "error",
    },
  },
  ...
];
```
