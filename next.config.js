/**
 * Next.js configuration for the Hyperverse Explorer project.
 *
 * A couple of flags are enabled to ensure that the project can be
 * statically exported. `trailingSlash` forces pages to be built
 * with trailing slashes so that Netlify can serve the resulting
 * `index.html` files from nested directories without requiring
 * rewrite rules. `output: 'export'` tells Next.js to perform a
 * static export rather than rely on its runtime server. This
 * simplifies deployment on Netlify, which will simply host the
 * contents of the `out/` directory.
 */

const nextConfig = {
  trailingSlash: true,
  output: 'export'
};

module.exports = nextConfig;