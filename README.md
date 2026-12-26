# demo-app

A Vue 3 single-page app that signs in with Keycloak (OAuth 2.0 with PKCE) and lists todos from a protected API. It is the front end for [aws-infra-demo](https://github.com/mm-camelcase/aws-infra-demo).

| | |
| --- | --- |
| **Status** | Hosted demo offline. Runs on your machine. |
| **Stack** | Vue 3, Vuetify, Keycloak JS, static site on AWS S3 |
| **Run it** | `npm install`, then `npm run serve` |
| **Check it** | `make check` |
| **For agents** | [`AGENTS.md`](AGENTS.md) |
| **Licence** | [MIT](LICENSE) |

<img src="src/assets/app.gif" alt="Recording of the app: sign in on the Keycloak page, press Get Todos, a table of five tasks appears, then log out" width="600">

## What it shows

- **Sign-in with PKCE.** Keycloak JS runs the OAuth 2.0 authorisation code flow with PKCE, which stops an intercepted authorisation code from being used. The settings are in [`src/keycloak.js`](src/keycloak.js).
- **One protected API call.** [`TodoList.vue`](src/components/TodoList.vue) sends the access token as a bearer token. The token is refreshed automatically.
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

## Limits

- The hosted demo is offline, so the production sign-in cannot be tried without your own Keycloak.
- There are no tests yet.

## Work on it

```bash
make check
```

`make check` does a clean install, lints without auto-fix and makes the production build.

Coding agents: read [`AGENTS.md`](AGENTS.md) first. It has the commands, the layering rules and the limits for this repo.

## Related

- [todo-service](https://github.com/mm-camelcase/todo-service): the Spring Boot API this app calls.
- [aws-infra-demo](https://github.com/mm-camelcase/aws-infra-demo): the AWS infrastructure and the deployment.
- [Keycloak configuration guide](https://github.com/mm-camelcase/aws-infra-demo/tree/main/docs/05-keycloak-init): how the realm and client are set up.

## Licence

[MIT](LICENSE)
