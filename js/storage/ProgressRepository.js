// Contrato de almacenamiento (todo async para poder migrar a un backend sin tocar la app).
//
//   load(username)        -> Promise<ProgressData|null>
//   save(username, data)  -> Promise<void>
//   reset(username)       -> Promise<void>
//   resetAll()            -> Promise<void>
//
// ProgressData = { schemaVersion, completed:number[], data:{[levelId]:any}, updatedAt }
//
// Para usar una DB: crear ApiRepo.js / SupabaseRepo.js con los mismos 4 métodos
// y elegirlo en createRepo() según STORAGE.driver (config.js).
import { STORAGE } from '../config.js';
import { LocalStorageRepo } from './LocalStorageRepo.js';

export const SCHEMA_VERSION = 1;

export function emptyProgress() {
  return { schemaVersion: SCHEMA_VERSION, completed: [], data: {}, updatedAt: Date.now() };
}

export function createRepo() {
  switch (STORAGE.driver) {
    // case 'api': return new ApiRepo(STORAGE.apiUrl);
    default: return new LocalStorageRepo();
  }
}
