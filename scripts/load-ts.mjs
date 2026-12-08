import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

const root = process.cwd();
const require = createRequire(import.meta.url);

/** Loads the site's TypeScript modules in isolation, with `env` as process.env. */
export function loader(env = {}) {
  const cache = new Map();
  function load(file) {
    const path = resolve(root, file);
    if (cache.has(path)) return cache.get(path).exports;
    const loadedModule = { exports: {} };
    cache.set(path, loadedModule);
    const code = ts.transpileModule(readFileSync(path, 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
      fileName: path,
    }).outputText;
    const localRequire = specifier => {
      if (!specifier.startsWith('@/') && !specifier.startsWith('.')) return require(specifier);
      const base = specifier.startsWith('@/') ? resolve(root, 'src', specifier.slice(2)) : resolve(dirname(path), specifier);
      const target = [base, `${base}.ts`, `${base}.tsx`].find(existsSync);
      assert.ok(target, `Cannot resolve ${specifier}`);
      return load(target);
    };
    vm.runInNewContext(code, { module: loadedModule, exports: loadedModule.exports, require: localRequire, process: { env }, URL }, { filename: path });
    return loadedModule.exports;
  }
  return load;
}
