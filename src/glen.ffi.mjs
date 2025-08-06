import * as $gleam from './gleam.mjs';

export function deno_serve(port, handler) {
  Deno.serve({ port }, handler);
}

export function get_timestamp() {
  return new Date().toISOString();
}

export async function rescue(handler) {
  try {
    return new $gleam.Ok(await handler());
  } catch (e) {
    return new $gleam.Error(e.message);
  }
}

export function now() {
  return performance.now();
}

export function identity(x) {
  return x;
}
