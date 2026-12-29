# Comet Components Gutenberg Playground

This app provides a Storybook-inspired environment for testing and demonstrating the integration of Comet Components with the WordPress block editor (Gutenberg). It is intended to show blocks from the Comet Blocks Plugin with pre-set content alongside the Comet Gutenberg Controls in a stripped-back block editor that doesn't require a database, doesn't save anything, etc. - it just shows the attribute controls and what happens to the block output when you change attribute values.

## Setup

From monorepo root:

```powershell
pnpm install
```

From `./tests/gutenberg`, in separate terminal windows, run:

```powershell
pnpm run server
```
```powershell
pnpm run dev
```

"Server" is a basic PHP server that renders the server-side block output. "Dev" is the Vite server for the "playground" client-side app.
