import fs from 'node:fs';
import { Readable } from 'node:stream';

export function stream_file(path) {
  try {
    if (globalThis.Deno) {
      return new $gleam.Ok(Deno.openSync(path, { read: true }).readable);
    } else {
      return new $gleam.Ok(Readable.toWeb(fs.createReadStream(path)));
    }
  } catch (_e) {
    return new $gleam.Error();
  }
}

export function file_exists(path) {
  return fs.existsSync(path);
}
