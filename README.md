# My personal website 
### Url - https://mandev.info

This is the repository, where I built my personal website using the *Model–view–viewmodel* pattern. The libraries and tools I utilized were: 
- [Vue 3](https://github.com/vuejs/core) as main framework;
- [Vite](https://vite.dev/) for development and production builds;
- [Yarn](https://github.com/yarnpkg/yarn) for package management;
- [Vercel](https://github.com/vercel/vercel) for deployment;
- [vue-router](https://github.com/vuejs/router) for scrolling and hash-based routing;
- [vue-i18n](https://github.com/intlify/vue-i18n) for internationalization;
- [Vuetify 4](https://github.com/vuetifyjs/vuetify) for material design;
- [SASS](https://github.com/sass/sass) for global variables; 
- [SpinKit](https://github.com/tobiasahlin/SpinKit) for the loader.  

Legacy visual settings live in `src/sass/variables.scss`; compatibility styles in `src/App.vue` and the components preserve the existing layout after the Vuetify upgrade.

# Running Locally

Use Node.js 24 or newer, or Node.js 22.13+ on the 22.x release line.

Install dependencies with Yarn Classic: ```yarn install --frozen-lockfile```

Alternatively, use ```npm ci```. Both lockfiles are maintained; regenerate both when changing dependencies.

To compile and hot-reload for development: ```yarn serve```

To compile and minify for production: ```yarn build```

Production files are written to `docs/`, including the assets in `public/` and the custom-domain `CNAME`. Vercel uses the Vite configuration in `vercel.json`.

To serve the production build locally: ```yarn preview```

Preview serves the last build and does not hot-reload. After source changes, run `yarn build` again and refresh the preview page; use `yarn serve` for live development updates.

For analysis and fixing issues: ```yarn lint```

For a translation-key report: ```yarn i18n:report```

For browser regression checks, install Chromium once with ```yarn playwright install chromium```, then run ```yarn test```. This builds the site and starts a temporary local preview server.

All scripts also work with `npm run <script>`. The existing `VUE_APP_I18N_LOCALE` and `VUE_APP_I18N_FALLBACK_LOCALE` environment variables remain supported.
