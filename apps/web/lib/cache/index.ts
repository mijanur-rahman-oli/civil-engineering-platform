import { unstable_cache } from "next/cache";

export function cache<T>(
  key: string,
  fn: () => Promise<T>,
  options: { tags?: string[]; revalidate?: number } = {}
) {
  return unstable_cache(fn, [key], {
    tags: options.tags,
    revalidate: options.revalidate ?? 3600,
  })();
}

export { revalidateTag } from "next/cache";
export * from "./tags";
