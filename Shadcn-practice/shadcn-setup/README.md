## Shadcn-UI Setup

This guide covers setting up **shadcn/ui** in a **React + Vite (JavaScript)** project with **Tailwind CSS v4**. Because standard Vite JS projects do not use TypeScript (`tsconfig.json` and `tsconfig.app.json`), use `jsconfig.json` and ESM path resolution instead.

### 1. Install Tailwind CSS v4
Install Tailwind CSS and its official Vite plugin:

```bash
npm install tailwindcss @tailwindcss/vite
```

Replace the contents of `src/index.css` with:

```css
@import "tailwindcss";
```

Make sure `src/index.css` is imported inside `src/main.jsx`:

```javascript
import "./index.css";
```

### 2. Configure Path Aliases (`jsconfig.json`)
Create a `jsconfig.json` file in the project root (next to `package.json` and `vite.config.js`) so VS Code and the `shadcn` CLI can resolve `@/*` imports. Omit `baseUrl` to avoid TypeScript/VS Code deprecation warnings:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### 3. Configure `vite.config.js`
Add `tailwindcss()` inside the `plugins` array and configure `resolve.alias` using `fileURLToPath` (since Vite uses ES Modules and `__dirname` is undefined in `.js` configs):

```javascript
import { fileURLToPath, URL } from "node:url";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
```

### 4. Initialize shadcn/ui
Run the CLI initialization command in your terminal:

```bash
npx shadcn@latest init
```

Recommended CLI selections:
* **Component library:** `Base UI (Recommended)` (modern unstyled primitives; choose `Radix UI` only if following legacy tutorials)
* **Preset:** `Nova - Lucide / Geist` (balanced default spacing, Lucide icons, and Geist font)

### 5. Add & Test Components
Install components using the CLI (they will be generated as `.jsx` files in `src/components/ui/`):

```bash
npx shadcn@latest add button
```

Import and render the component in `src/App.jsx` to verify the setup:

```jsx
import { Button } from "@/components/ui/button";

export default function App() {
  return <Button>Click me</Button>;
}
```

### Common Gotchas & Fixes
* **Missing `tsconfig.json` / `tsconfig.app.json`:** Only generated in TypeScript Vite templates (`--template react-ts`). Create `jsconfig.json` in the root folder for JavaScript projects instead.
* **`baseUrl` deprecation warning in `jsconfig.json`:** Modern VS Code/TS deprecates `"baseUrl": "."`. Using `"paths": { "@/*": ["./src/*"] }` alone works cleanly without warnings.
* **`__dirname is not defined` in `vite.config.js`:** Vite `.js` configs use ES Modules by default. Use `fileURLToPath(new URL("./src", import.meta.url))` instead of `path.resolve(__dirname, "./src")`.
* **`tailwindcss()` syntax error in `vite.config.js`:** Ensure `tailwindcss()` is placed *inside* the `plugins: [...]` array, not as a standalone property on the config object.