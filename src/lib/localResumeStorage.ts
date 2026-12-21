import "server-only";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

export async function saveResumeToLocalStorage(
  storageKey: string,
  buffer: Buffer,
): Promise<string> {
  const localResumeRoot = process.env.LOCAL_RESUME_ROOT;
  if (!localResumeRoot) {
    throw new Error("Local resume storage root is not configured");
  }

  const relativePath = storageKey.replace(/^applications\//, "");
  const targetPath = path.join(localResumeRoot, relativePath);
  const resolvedRoot = path.resolve(localResumeRoot);
  const resolvedTarget = path.resolve(targetPath);

  if (
    resolvedTarget !== resolvedRoot &&
    !resolvedTarget.startsWith(`${resolvedRoot}${path.sep}`)
  ) {
    throw new Error("Invalid local resume storage key");
  }

  await mkdir(path.dirname(targetPath), { recursive: true });
  await writeFile(targetPath, buffer, { flag: "wx", mode: 0o600 });
  return targetPath;
}

export async function removeLocalResume(filePath: string): Promise<void> {
  try {
    await unlink(filePath);
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code !== "ENOENT") throw error;
  }
}
