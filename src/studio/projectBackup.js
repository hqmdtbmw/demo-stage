import { zipSync, unzipSync, strToU8, strFromU8 } from 'fflate';
import { exportProjectJson, importProjectJson } from './projectStore';
import { collectVaultUris, deleteVaultMedia, resolveVaultUrl, saveMediaToVault } from './storageEngine';

export async function createProjectBackup(project) {
  const files = {};
  const media = [];
  for (const uri of collectVaultUris(project)) {
    const url = await resolveVaultUrl(uri);
    if (!url) throw new Error(`Missing media: ${uri}`);
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Cannot read media: ${uri}`);
    const blob = await response.blob();
    const path = `media/${media.length}`;
    files[path] = new Uint8Array(await blob.arrayBuffer());
    media.push({ uri, path, type: blob.type });
  }
  files['project.json'] = strToU8(exportProjectJson(project));
  files['media.json'] = strToU8(JSON.stringify(media));
  return new Blob([zipSync(files, { level: 0 })], { type: 'application/zip' });
}

export async function restoreProjectBackup(file) {
  if (!file.name.toLowerCase().endsWith('.zip')) return importProjectJson(await file.text());
  const files = unzipSync(new Uint8Array(await file.arrayBuffer()));
  const project = importProjectJson(strFromU8(files['project.json']));
  const manifest = new Map(JSON.parse(strFromU8(files['media.json'])).map(item => [item.uri, item]));
  const uris = collectVaultUris(project);
  for (const uri of uris) {
    if (!files[manifest.get(uri)?.path]) throw new Error(`Backup is missing media: ${uri}`);
  }
  const replacements = new Map();
  try {
    for (const uri of uris) {
      const item = manifest.get(uri);
      const saved = await saveMediaToVault(new Blob([files[item.path]], { type: item.type }), uri.slice(8));
      replacements.set(uri, saved.vaultUri);
    }
    return JSON.parse(JSON.stringify(project), (_, value) => replacements.get(value) ?? value);
  } catch (error) {
    await Promise.all([...replacements.values()].map(deleteVaultMedia));
    throw error;
  }
}
