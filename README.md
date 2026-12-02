# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

## Features & Algorithms

DevCodec runs 100% client-side in the browser using the Web Crypto API and `jose` (local processing only, no server calls).

### Key Features

- **Live Auto-Processing:** Output updates automatically as you type or adjust configuration options.
- **Developer Code Snippets:** Generates ready-to-copy code examples in **Go**, **Node.js**, and **Python** matching your active input and settings.
- **Quick Utilities:** Keyboard shortcut (`Ctrl/Cmd + K`) to search algorithms, sample input loader, clipboard paste/copy, and file download (`.txt` / `.json`).

### Supported Algorithms

- **Encoding & Decoding:**
  - **Base64** (Standard / URL-safe, configurable padding & line breaks)
  - **URL Encode/Decode**
  - **Hex**
  - **HTML Entities**
  - **Binary to Text**
- **Cryptography:**
  - **AES-256 GCM** (authenticated encryption/decryption with 12-byte Base64 IV, optional AAD, and random key/IV generators)
  - **HMAC (SHA-256)** (Hex or Base64 output)
- **Hashing:**
  - **SHA-256** & **SHA-512** (lowercase hex, uppercase hex, or Base64)
  - **MD5** (legacy checksum compatibility)
- **Tokens & Data:**
  - **JWT Debugger** (decode, verify, and sign `HS256`, `HS384`, `HS512` tokens)
  - **JSON Formatter** (prettify, minify, escape, unescape)
  - **Timestamp Converter** (Unix epoch ↔ ISO/local date)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended) and `npm`

### Installation & Running

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

   Open the local URL shown in your terminal (typically `http://localhost:5173`) in your browser.

### Available Scripts

- `npm run dev` — Start the Vite development server with HMR
- `npm run build` — Type-check with `tsc -b` and build for production
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run Oxlint checks

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
