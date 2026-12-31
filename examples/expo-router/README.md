# Expo Router

An [Expo Router](https://docs.expo.dev/router/introduction/) web app built by webpack instead of Metro, with the server features included. Nothing of Expo's is reimplemented: webpack bundles Expo's own packages, `@expo/router-server` renders the pages and `expo-server` answers the requests.

## Running it

This example has its own dependencies (about 700 MB). Install webpack's first (`yarn && yarn setup` in the repository root), then run here:

```sh
npm install
npm run build      # static pages; "npm run build:ssr" renders them on each request instead
npm start          # http://localhost:3000
npm run dev        # rebuilds on every change; reload the page to see it
npm run typecheck  # after a build, which writes the route types
```

It needs Node.js 22 or later. In your own project, replace `require("../../")` and `require("../../../")` with `require("webpack")`.

## Features

| Feature                                                     | See                                | How webpack does it                                                                               |
| ----------------------------------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------- |
| File-based routes, layouts, tabs, groups, dynamic routes    | `app/`                             | `require.context` in Expo's own code                                                              |
| Async routes, one chunk for each route                      | `/_expo/static/js`                 | `require.context` in `"lazy"` mode, which webpack supports without a custom loader                |
| React Server Components                                     | `actions/render-feed.tsx`, `/feed` | the `rsc` build with the `react-server` condition; the client build lists the chunks of `client/` |
| Server functions (`"use server"`)                           | `actions/likes.ts`                 | `runtime/flight.js`, added as an API route                                                        |
| Static pages at build time, `generateStaticParams`          | `app/(tabs)/posts/[id].tsx`        | `scripts/build.js` renders every route with the `server` build                                    |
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
| `client` | `web`  | `dist/client`, served as is                    | the app, one chunk for each route and `client/` file |
| `server` | `node` | `dist/server/_expo/{server,functions,loaders}` | the renderer, API routes, middleware, loaders        |
| `rsc`    | `node` | `dist/server/_expo/functions/_flight`          | server functions and server components               |

## Limits

- **Server components are returned from server functions**, Expo's `reactServerFunctions` mode. It works with `Stack`, `Tabs` and static pages; in the other mode, where routes themselves are server components, Expo Router has no `Stack` or `Tabs` yet.
- Server components are requested after hydration, so the static HTML holds their fallback.
- Files with `"use client"` that server components use go in `client/`, files with `"use server"` in `actions/`.
- Development has no Fast Refresh; reload the page.
- Web only. iOS and Android still need Metro.
- Expo doesn't support webpack for Expo Router, and this example uses internal files of its packages, so their versions are pinned. Expect changes when you update them.
