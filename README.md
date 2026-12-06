<a href="https://www.stylecentcss.com/ui">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://www.stylecentcss.com/ui/og-dark.png">
    <img src="https://www.stylecentcss.com/ui/og.png" alt="Stylecent UI">
  </picture>
</a>

# Stylecent UI

React components built on Base UI and styled with Stylecent. The CLI copies each component's source into your project, so every class is yours to change.

[Documentation](https://www.stylecentcss.com/ui/docs/installation) • [Stylecent](https://github.com/stylecent/stylecentcss) • [X](https://x.com/stylecent)

## Installation

```bash
pnpm dlx stylecentui init
pnpm dlx stylecentui add button
```

## Workspace

| Folder                         | Contents                          |
| ------------------------------ | --------------------------------- |
| [`packages/cli`](packages/cli) | `stylecentui`, the CLI on npm     |
| [`apps/site`](apps/site)       | The documentation site & registry |

## Contributing

```bash
pnpm install
pnpm dev:site   # the documentation site
pnpm test       # the CLI and the site
pnpm check      # format, lint & types
```

## License

This project is licensed under the [MIT License](LICENSE).
