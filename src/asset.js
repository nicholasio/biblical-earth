// The portable build embeds the same local resources in a single HTML file.
export function asset(path) {
  return window.atlasResource ? window.atlasResource(path) : path
}
