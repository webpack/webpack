# Expo Router

An [Expo Router](https://docs.expo.dev/router/introduction/) app whose web version is built by webpack instead of Metro, with the server features included. iOS and Android use the same source files. Little of Expo's is reimplemented: webpack bundles Expo's own packages, `@expo/router-server` renders the pages and `expo-server` answers the requests.

## Running it

This example has its own dependencies (about 700 MB). Install webpack's first (`yarn && yarn setup` in the repository root), then run here:

```sh
npm install
npm run build      # static pages; "npm run build:ssr" renders them on each request instead
npm start          # http://localhost:3000
npm run dev        # Fast Refresh, and server components update in place
npm run typecheck  # after a build, which writes the route types
npm test           # builds every mode and checks it over HTTP and in Chromium
npm run build:native  # iOS and Android bundles in dist/native, built by Metro
npm run test:native  # builds them and requests server components from their server
```

It needs Node.js 22 or later, and `npx playwright install chromium` before the first `npm test`. In your own project, replace `require("../../")` and `require("../../../")` with `require("webpack")`.

## Features

| Feature                                                     | See                                | How webpack does it                                                                               |
| ----------------------------------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------- |
| File-based routes, layouts, tabs, groups, dynamic routes    | `app/`                             | `require.context` in Expo's own code                                                              |
| Async routes, one chunk for each route                      | `/_expo/static/js`                 | `runtime/routes.js`: `require.context` in `"lazy"` mode, and in `"weak"` mode for the routes a page has already loaded, so that hydration keeps its HTML |
| Pages and layouts that are server components | `app/(tabs)/feed.tsx`, `app/(tabs)/posts/[id].tsx`, `app/settings/_layout.tsx` | `export default async` makes a route one; `scripts/server-component-routes.js` keeps it in the `rsc` build and puts a wrapper in the others |
| Server components in the HTML, hydrated without a request | `components/server-component.web.tsx` | `runtime/server-reference.js` runs the server function in the same process while the page renders |
| Fast Refresh | `npm run dev` | `react-refresh` and `webpack-hot-middleware`; `runtime/hot.js` requests server components again when only they changed |
| `"use client"` and `"use server"` files in any folder | `components/`, `actions/` | `scripts/directive-loader.js` finds them by their content |
| Server functions (`"use server"`)                           | `actions/likes.ts`                 | `runtime/flight.js`, added as an API route                                                        |
| Static pages at build time, `generateStaticParams`          | `app/(tabs)/posts/[id].tsx`        | `scripts/build.js` renders every route with the `server` build; parameters that `generateStaticParams` doesn't list are rendered on request |
| Server rendering on each request                            | `npm run build:ssr`                | the same `server` build, loaded by `expo-server`                                                  |
| Data loaders                                                | `app/(tabs)/posts/index.tsx`       | one entry for each file with a `loader`, compiled with `?loader`; removed from the client         |
| `generateMetadata`, `<Head>`, `+html.tsx`, `+not-found.tsx` | `app/`                             | part of the `server` build                                                                        |
| API routes                                                  | `app/api/`                         | one entry for each `+api.ts`                                                                      |
| Middleware                                                  | `app/+middleware.ts`               | one entry                                                                                         |
| Redirects, rewrites, headers                                | `app.json`                         | copied to `dist/server/_expo/routes.json`                                                         |
| Typed routes                                                | `dist/types/router.d.ts`           | written by `scripts/build.js` with Expo's generator                                               |
| Styles without a flash                                      | `global.css`                       | `SSRManifestPlugin` names the files of each route, so its page links them                         |

## The builds

| Build    | Target | Output                                         | Contains                                             |
| -------- | ------ | ---------------------------------------------- | ---------------------------------------------------- |
| `client` | `web`  | `dist/client`, served as is                    | the app, one chunk for each route and `"use client"` file |
| `server` | `node` | `dist/server/_expo/{server,functions,loaders}` | the renderer, API routes, middleware, loaders        |
| `rsc`    | `node` | `dist/server/_expo/functions/_flight`          | server functions and server components               |

## Limits

- A route becomes a server component by a convention of this example. Expo's own mode for it, `reactServerComponentRoutes`, replaces the router with one that has no `Stack` or `Tabs` yet; pages get their parameters as props in both.
- A layout that is a server component renders `Stack` or `Tabs` in a `"use client"` file, because `Tabs.Screen` can't be used from the server. It gets no parameters and isn't requested again while the user navigates below it.
- A server component page gets its parameters from the browser. They are always strings or lists of strings, but the page has to check what they say and what the user may see.
- iOS and Android are built by Metro (`npm run build:native`), with the same server component routes through `babel.config.js`. A native app needs the server that Metro exports: the one in `dist/server` only knows the client components of the web build.
- In development a server component updates in place, while a changed loader reloads the page.
- Expo doesn't support webpack for Expo Router, and this example uses internal files of its packages, so their versions are pinned. Run `npm test` and `npm run test:native` after you update them.
