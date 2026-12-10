import { cpSync, existsSync, readdirSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

// With `trailingSlash: "always"` Astro emits `foo/index.html`, so GitHub Pages
// answers `/foo` with a 301 to the github.io origin, which breaks styles when
// served behind firefox-admin-docs.mozilla.org. Also emit `foo.html` so both
// `/foo` and `/foo/` return 200.
export default function slashlessCopies() {
  return {
    name: "slashless-copies",
    hooks: {
      "astro:build:done": ({ dir }) => {
        const walk = (d) => {
          for (const name of readdirSync(d)) {
            const p = join(d, name);
            if (!statSync(p).isDirectory()) continue;
            walk(p);
            const index = join(p, "index.html");
            if (existsSync(index) && !existsSync(`${p}.html`)) cpSync(index, `${p}.html`);
          }
        };
        walk(fileURLToPath(dir));
      },
    },
  };
}
