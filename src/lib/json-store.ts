import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";

/*
  Petit stockage dans un fichier JSON (dossier data/, hors git).
  - Écriture atomique : on écrit un fichier temporaire puis on le renomme,
    un arrêt brutal ne laisse jamais un fichier à moitié écrit.
  - Modifications en file d'attente : deux messages envoyés au même moment
    ne s'écrasent pas (lecture → modification → écriture, l'une après l'autre).
  Suffisant pour un site hébergé sur un serveur avec disque persistant.
*/
export function jsonStore<T>(fileName: string) {
  const file = path.join(process.cwd(), "data", fileName);
  let queue: Promise<unknown> = Promise.resolve();

  async function read(): Promise<T[]> {
    try {
      return JSON.parse(await fs.readFile(file, "utf8")) as T[];
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
      throw error;
    }
  }

  async function write(items: T[]) {
    await fs.mkdir(path.dirname(file), { recursive: true });
    const tmp = `${file}.${process.pid}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(items, null, 2), "utf8");
    await fs.rename(tmp, file);
  }

  /** Lit la liste, applique la modification et l'enregistre, sans concurrence. */
  function update(change: (items: T[]) => T[]) {
    const run = queue.then(async () => write(change(await read())));
    queue = run.catch(() => {});
    return run;
  }

  return { read, update };
}
