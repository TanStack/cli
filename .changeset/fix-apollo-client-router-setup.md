---
'@tanstack/create': patch
---

Restore Apollo Client router initialization (`ApolloClient`, `routerWithApolloClient`, and `routerWithApolloClient.defaultContext`) in React Start's `src/router.tsx` template, compose it with `tanstack-query` context when both add-ons are enabled, and fix type-only and unused imports in `demo.apollo-client.tsx`.
