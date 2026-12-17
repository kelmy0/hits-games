const originais = import.meta.glob("./grid/*.webp", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const srcsets = import.meta.glob("./grid/*.webp", {
  eager: true,
  import: "default",
  query: "?w=82;164;246;366&quality=65&format=webp&as=srcset",
}) as Record<string, string>;

export function cover(id: string, alt: string) {
  const path = `./grid/${id}.webp`;
  return { id, alt, src: originais[path], srcSet: srcsets[path] };
}
