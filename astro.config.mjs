// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightGitHubAlerts from "starlight-github-alerts";
import starlightChangelogs, { makeChangelogsSidebarLinks } from "starlight-changelogs";
import starlightLinksValidator from "starlight-links-validator";
import { unified } from "@astrojs/markdown-remark";
import remarkAutoImportPolicyComponents from "./src/plugins/auto-import-policy-components.mjs";
import remarkInjectOmaUri from "./src/plugins/inject-oma-uri.mjs";
import slashlessCopies from "./src/plugins/slashless-copies.mjs";

export const locales = {
  root: { label: "English", lang: "en" },
  // fr: { label: "Français", lang: "fr" },
};

// https://astro.build/config
export default defineConfig({
  output: "static",
  trailingSlash: "always",
  redirects: {
    "/reference/policies/certificates--install/": "/reference/policies/certificates/",
    "/reference/policies/certificates--importenterpriseroots/": "/reference/policies/certificates/",
    "/reference/policies/sanitizeonshutdown-all/": "/reference/policies/sanitizeonshutdown/",
    "/reference/policies/sanitizeonshutdown-selective/": "/reference/policies/sanitizeonshutdown/",
    "/reference/policies/searchengines--add/": "/reference/policies/searchengines/",
    "/reference/policies/searchengines--default/": "/reference/policies/searchengines/",
    "/reference/policies/searchengines--preventinstalls/": "/reference/policies/searchengines/",
    "/reference/policies/searchengines--remove/": "/reference/policies/searchengines/",
    "/reference/policies/securitydevices--deprecated/": "/reference/policies/securitydevices/",
    "/reference/policies/disablepocket_deprecated_/": "/reference/policies/disablepocket/",
    "/changelog/": "/release-notes/",
  },
  devToolbar: {
    enabled: false,
  },
  // Don't render `"` as smart quotes:
  markdown: {
    processor: unified({
      smartypants: false,
      remarkPlugins: [remarkAutoImportPolicyComponents, remarkInjectOmaUri],
    }),
  },
  integrations: [
    slashlessCopies(),
    starlight({
      components: {
        PageTitle: "./src/components/PageTitleWithBreadcrumbs.astro",
      },
      customCss: [
        // Relative path to a custom CSS file
        "./src/styles/custom.css",
        "./src/fonts/font-face.css",
      ],
      // editLink: {
      //   baseUrl: "https://github.com/mozilla/enterprise-admin-reference/edit/main/",
      // },
      expressiveCode: {
        styleOverrides: { borderRadius: "0.2rem" },
        shiki: {
          // Allow using the alias 'url' for plaintext lang
          langAlias: {
            url: "plaintext",
          },
        },
      },
      favicon: "/favicon.png",
      // Google tag (gtag.js) only in prod, so `astro dev` doesn't
      // report localhost pageviews.
      head: import.meta.env.PROD
        ? [
            {
              tag: "script",
              attrs: {
                async: true,
                src: "https://www.googletagmanager.com/gtag/js?id=G-LMXJXH34WG",
              },
            },
            {
              tag: "script",
              content: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());

gtag('config', 'G-LMXJXH34WG');`,
            },
          ]
        : [],
      lastUpdated: true,
      markdown: { processedDirs: ["src/content/snippets"] },
      plugins: [starlightGitHubAlerts(), starlightChangelogs(), starlightLinksValidator()],
      // Gives each generated release note page its own title.
      routeMiddleware: "./src/starlightRouteData.ts",
      sidebar: [
        {
          label: "Reference",
          items: [{ autogenerate: { directory: "reference", collapsed: true } }],
        },
        {
          label: "Guides",
          items: [{ autogenerate: { directory: "guides" } }],
        },
        {
          label: "Resources",
          items: [{ label: "Support", slug: "support" }],
        },
        {
          label: "Release notes",
          items: [
            ...makeChangelogsSidebarLinks([
              {
                type: "all",
                base: "release-notes",
                label: "All releases",
              },
              {
                type: "recent",
                base: "release-notes",
                count: 6,
              },
            ]),
          ],
        },
      ],
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/mozilla/enterprise-admin-reference",
        },
      ],
      title: "Firefox administrator reference",
    }),
  ],
  site: "https://firefox-admin-docs.mozilla.org",
});
