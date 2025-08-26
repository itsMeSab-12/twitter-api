Step 1 : Initialise the development environment
includes
    1. install dependencies 
    2. environment configuration (node, ts, vscode)
    3. plan project folder structure


REFERENCE: 
---

## **1️⃣ Install Dev Dependencies**

```bash
npm install -D typescript ts-node-dev nodemon @types/node @types/express
```

### **What each does**

* **typescript** → Type checking & compilation
* **ts-node-dev** → runs TS files directly and **restarts automatically** on change
* **nodemon** → alternative watcher (good for JS, less TS-specific)
* **@types/node / @types/express** → type definitions for Node & Express

---

## **2️⃣ `tsconfig.json` Basics**

Example minimal `tsconfig.json` for dev:

```json
{
  "compilerOptions": {
    "target": "es2022",
    "module": "nodenext",
    "moduleResolution": "nodenext",
    "strict": true,
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "outDir": "dist",
    "rootDir": "src",
    "sourceMap": true
  },
  "include": ["src"]
}
```

* `sourceMap: true` → debug in VSCode with breakpoints
* `outDir: dist` → compiled JS goes here (if using `tsc`)
* `rootDir: src` → keeps your code organized

---

## **3️⃣ Project Folder Structure**

```
---

```
└── 📁src
    └── 📁config        # Config files (db,jwt,app etc.)
    └── 📁controllers   # Route handlers
    └── 📁db            # Database connection
    └── 📁lib           # middleware & utility fns 
    └── 📁routes        # API routes    
    └── 📁services      # Business Logic 
    └── 📁types         # Type definitions
    ├── app.ts          # Express app setup 
    └── server.ts       # Entry point (listen)
```
---

## **4️⃣ `ts-node-dev` for Fast Reload**

Add script to `package.json`:

```json
"scripts": {
  "dev": "ts-node-dev --respawn --transpile-only src/server.ts",
  "build": "tsc",
  "start": "node dist/server.js"
}
```

### **Explanation**

* `--respawn` → ensures process restarts on file changes
* `--transpile-only` → skips type-checking during watch for **ultra-fast reload** (types still checked on `tsc`)

✅ Run dev server:

```bash
npm run dev
```

* Changes to any TS file in `src/` → server reloads automatically
* Fast iteration without waiting for full compilation

---


## **5️⃣ Recommended Dev Practices**

1. **Use `--transpile-only` for dev** → speed
2. **Run `tsc --noEmit` in a separate terminal** → catch type errors continuously
3. **Organize code in layers** (`routes` → `controllers` → `services` → `db`)
4. **Use `dotenv`** → load `.env` for dev configs
5. **Enable VSCode “auto-save” or watch tasks** → smooth workflow

