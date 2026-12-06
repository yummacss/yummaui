[![Stylecent UI](https://www.stylecentcss.com/ui/og.png)](https://www.stylecentcss.com/ui)

# Stylecent UI

Add [Stylecent UI](https://www.stylecentcss.com/ui) components to your project, from the terminal.

## Usage

There is nothing to install.

```bash
pnpm dlx stylecentui init
```

```bash
pnpm dlx stylecentui add [components]
```

## Commands

### `init`

Detects your framework, package manager and import alias, then writes a `stylecentui.config.mjs`:

```js
export default {
	componentsDir: "components/ui",
	alias: "@/components/ui",
	registry: "https://www.stylecentcss.com/ui/registry",
};
```

Pass `--force` to replace an existing config, and `-y` to take the defaults.

If Stylecent is not set up yet, `init` and `add` offer to do it: install
`stylecent` and `@stylecent/vite` or `@stylecent/postcss`, register the plugin,
write `stylecent.config.mjs`, and add `@stylecent;` to your stylesheet. Each change
is printed as it happens.

### `add [components]`

```bash
pnpm dlx stylecentui add button
pnpm dlx stylecentui add dialog tooltip
pnpm dlx stylecentui add --all
pnpm dlx stylecentui add
pnpm dlx stylecentui add button --shape pill
```

| Option           |                                    |
| ---------------- | ---------------------------------- |
| `-a, --all`      | Add every component                |
| `--shape <name>` | `none`, `rounded` or `pill`        |
| `--overwrite`    | Replace files that already exist   |
| `-y, --yes`      | Skip prompts and take the defaults |

With no names, `add` opens a list to search and pick from.

A `shape` set in `stylecentui.config.mjs` applies to every `add`; the flag wins over it.
A component without the shape takes the nearest it has: under `pill`, a
textarea is rounded.

### `list`

```bash
pnpm dlx stylecentui list
```

### `prune`

Finds component files nothing in your project reaches, and only ever considers
files `add` wrote: your own components in the same folder are left alone.

```bash
pnpm dlx stylecentui prune           # list them
pnpm dlx stylecentui prune --write   # delete them, after confirming
```

| Option      |                                 |
| ----------- | ------------------------------- |
| `--write`   | Delete, instead of only listing |
| `-y, --yes` | Skip the confirmation           |

A component can import another, so "is anything importing this file" would
keep a whole unused chain alive. `prune` asks whether a file is reachable from
outside `componentsDir` instead.

## Registry

The CLI reads a static JSON registry published by stylecentcss.com/ui:

```
https://www.stylecentcss.com/ui/registry/index.json      every component
https://www.stylecentcss.com/ui/registry/<id>.json       one component's source and dependencies
https://www.stylecentcss.com/ui/registry/<shape>/<id>.json   the same, rewritten for a shape
```

## License

MIT
