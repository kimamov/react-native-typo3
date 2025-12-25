# Typo3 React Native companion

A lightweight React Native (Expo) app that mirrors the `nuxt-typo3` module: it pulls initial navigation data and renders TYPO3 headless page JSON on a catch‑all `[...slug]` route.

## Quick start

```bash
cd react-native-app
pnpm install   # or npm / yarn
pnpm start     # opens Expo dev server
```

Environment (optional):

```
EXPO_PUBLIC_TYPO3_BASE_URL=https://api.t3pwa.com
EXPO_PUBLIC_TYPO3_INITIAL_DATA=/?type=834
```

## Project layout

- `app/_layout.tsx` – wraps the app with `Typo3Provider`.
- `app/[...slug].tsx` – catch‑all screen that fetches page + initial data and renders with the dynamic renderer.
- `src/context/Typo3Provider.tsx` – provides API client, state, and helpers similar to Nuxt composables.
- `src/api/client.ts` – TYPO3 headless API client with query filtering and header overrides.
- `src/components/Renderer.tsx` – renders content by type using an injected registry; override the registry to extend/replace elements. Default registry lives in `src/components/registry/defaultRegistry.ts`.

## How it aligns with `nuxt-typo3`

- Uses the same defaults (`baseUrl`, `/?type=834` initial data endpoint, query filtering).
- Catch‑all routing replicates `[slug].vue` with Expo Router.
- Navigation tree from `initialData` is rendered at the top of every screen.
- Page content is rendered dynamically by `type`, matching common TYPO3 CE names.

## Extending

- Add more content element components under `src/components/content/` and register them inside `src/components/Renderer.tsx`.
- Adjust defaults in `src/config/defaultOptions.ts` or pass `options` to `Typo3Provider` in `_layout.tsx`.
- Hook into redirects by extending the logic in `app/[...slug].tsx` (already honors `redirectUrl`).

