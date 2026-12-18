// Sveltia CMS inserts images from its shared library into a post body as public paths
// ("/assets/products/x.jpg"), but those files live in src/assets/, not public/ (review G5).
// Rewrite them relative to the content file (src/content/<collection>/x.md) so Astro finds,
// optimizes and fingerprints them, like the cmsPath preprocess in content.config.ts does for
// frontmatter. Runs before Astro's own remark-collect-images.

// Plain file names only. Anything else under /assets/ ("..", backslashes) is left as is by
// cmsImageUrl and stops the build in the plugin, instead of shipping a broken image.
const CMS_IMAGE = /^\/assets\/(products|posts)\/(?!\.)[\w.-]+$/;

/** "/assets/products/x.jpg" -> "../../assets/products/x.jpg"; anything else unchanged. */
export function cmsImageUrl(url) {
  return typeof url === 'string' && CMS_IMAGE.test(url) ? `../..${url}` : url;
}

function walk(node) {
  if (node.type === 'image' && typeof node.url === 'string') {
    node.url = cmsImageUrl(node.url);
    if (node.url.startsWith('/assets/')) {
      throw new Error(`Image path not allowed in content: ${node.url}`);
    }
  }
  for (const child of node.children ?? []) walk(child);
}

export default function remarkCmsImages() {
  return (tree) => walk(tree);
}
