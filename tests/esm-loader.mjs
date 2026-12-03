import fs from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { register } from 'node:module';

if (import.meta.url.endsWith('esm-loader.mjs') && !process.env.__LVN_LOADER_ACTIVE) {
  process.env.__LVN_LOADER_ACTIVE = '1';
  register(import.meta.url);
}

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith('.') && !path.extname(specifier) && context.parentURL) {
    const parentDir = path.dirname(fileURLToPath(context.parentURL));
    const candidateJs = path.resolve(parentDir, `${specifier}.js`);
    if (fs.existsSync(candidateJs)) {
      return nextResolve(pathToFileURL(candidateJs).href, context);
    }
  }
  if (specifier.endsWith('.json') && context.parentURL) {
    const parentDir = path.dirname(fileURLToPath(context.parentURL));
    const candidate = path.resolve(parentDir, specifier);
    if (fs.existsSync(candidate)) {
      return {
        shortCircuit: true,
        url: pathToFileURL(candidate).href,
        format: 'json',
      };
    }
  }
  return nextResolve(specifier, context);
}

export async function load(url, context, nextLoad) {
  if (url.endsWith('.json')) {
    const raw = fs.readFileSync(fileURLToPath(url), 'utf8');
    return {
      shortCircuit: true,
      format: 'module',
      source: `export default ${raw};`,
    };
  }
  return nextLoad(url, context);
}
