<h1 align="center">demo-app</h1>

<p align="center">
  <strong>Sign in with Keycloak, then list todos from a protected API.</strong><br>
  A Vue 3 single-page app that uses OAuth 2.0 with PKCE. It is the front end for <a href="https://github.com/mm-camelcase/aws-infra-demo">aws-infra-demo</a>.
</p>

<p align="center">
  <img alt="Vue" src="https://img.shields.io/badge/Vue-4FC08D?logo=vuedotjs&logoColor=white">
  <img alt="Vuetify" src="https://img.shields.io/badge/Vuetify-1867C0?logo=vuetify&logoColor=white">
  <img alt="Keycloak" src="https://img.shields.io/badge/Keycloak-4D4D4D?logo=keycloak&logoColor=white">
</p>

<p align="center">
  <a href="#run-it">Run it</a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="#configuration">Configuration</a> ·
  <a href="#scope">Scope</a> ·
  <a href="AGENTS.md">For agents</a>
</p>

**Status:** working demo. The app runs on your machine, with a mock user or with your own Keycloak.

**Stack:** Vue 3, Vuetify, Keycloak JS, static site on AWS S3.

<p align="center">
  <img src="src/assets/app.gif" alt="Recording of the app: sign in on the Keycloak page, press Get Todos, a table of five tasks appears, then log out" width="600">
</p>

## What it shows

- **Sign-in with PKCE.** Keycloak JS runs the OAuth 2.0 authorisation code flow with PKCE, which stops an intercepted authorisation code from being used. The settings are in [`src/keycloak.js`](src/keycloak.js).
- **One protected API call.** [`todos.js`](src/api/todos.js) sends the access token as a bearer token. The token is refreshed automatically.
- **A switch for local work.** `VUE_APP_AUTH_ENABLED=false` swaps Keycloak for a mock user, so the app runs with no identity server.

## Run it

```bash
npm install
npm run serve
```

> [!NOTE]
> Open the URL it prints. Sign-in is off and a mock user is signed in.

```bash
npm run build    # production build, output in dist/
npm run lint     # lint, and fix what it can
```

## How it works

```mermaid
sequenceDiagram
    participant B as Browser (this app)
    participant K as Keycloak
    participant G as API Gateway (JWT authorizer)
    participant T as todo-service
    B->>K: Authorisation request with PKCE code challenge
    K-->>B: Login page, then authorisation code
    B->>K: Code and PKCE code verifier
    K-->>B: Access token
    B->>G: Get todos, with bearer token
    G->>G: Check the token
    G->>T: Forward the request
    T-->>G: Todo list
    G-->>B: Todo list
```

## Configuration

| File | Setting | Value |
| --- | --- | --- |
| `.env.development` | `VUE_APP_AUTH_ENABLED` | `false` |
| `.env.production` | `VUE_APP_AUTH_ENABLED` | `true` |
| `.env.production` | `VUE_APP_API_URL` | `https://api.camelcase.club/internal/api/todos` |

The Keycloak URL, realm and client are set in `src/keycloak.js`.

## Scope

- **One sign-in and one protected call.** Keycloak sign-in with PKCE, then the list of todos from the API.
- **Two ways to run it.** With `VUE_APP_AUTH_ENABLED=false` it uses a mock user and needs no identity server. For the real sign-in, point it at your own Keycloak.
- **Tests for the todo request.**

## Work on it

```bash
make check
```

`make check` does a clean install, lints without auto-fix, runs the tests and makes the production build.

Coding agents: read [`AGENTS.md`](AGENTS.md) first. It has the commands, the layering rules and the limits for this repo.

## Related

- [todo-service](https://github.com/mm-camelcase/todo-service): the Spring Boot API this app calls.
- [aws-infra-demo](https://github.com/mm-camelcase/aws-infra-demo): the AWS infrastructure and the deployment.
- [Keycloak configuration guide](https://github.com/mm-camelcase/aws-infra-demo/tree/main/docs/05-keycloak-init): how the realm and client are set up.

## Licence

[MIT](LICENSE)
