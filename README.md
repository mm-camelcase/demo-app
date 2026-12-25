# demo-app

Front end for [aws-infra-demo](https://github.com/mm-camelcase/aws-infra-demo).

A Vue.js single-page application demonstrating secure authentication with Keycloak and modern frontend development practices.

The hosted demo is offline.

<img src="src/assets/app.gif" alt="Recording of the app: sign in on the Keycloak page, press Get Todos, a table of five tasks appears, then log out" width="600"/>

## Features

- **🔐 Secure Authentication**: OAuth 2.0 + PKCE via Keycloak
- **⚡ Modern Stack**: Vue 3, Vuetify Material Design
- **🛠️ Developer Experience**: Auth toggle for development mode

## Tech Stack

- Vue 3 with Composition API
- Vuetify Material Design components
- Keycloak JS with PKCE authentication
- Deployed as static site to AWS S3

## Related Projects

- **Backend API**: [todo-service](https://github.com/mm-camelcase/todo-service) - Spring Boot REST API
- **Infrastructure**: [aws-infra-demo](https://github.com/mm-camelcase/aws-infra-demo) - AWS infrastructure and deployment
- **Keycloak Setup**: [Keycloak configuration guide](https://github.com/mm-camelcase/aws-infra-demo/tree/main/docs/05-keycloak-init) - Complete setup instructions

## Setup

```bash
npm install
npm run serve    # Development with auth disabled
npm run build    # Production build
npm run lint     # run linting
make check       # Clean install, lint without auto-fix, production build
```

## Environment Configuration

**Development** (`.env.development`):
```bash
VUE_APP_AUTH_ENABLED=false
```

**Production** (`.env.production`):
```bash
VUE_APP_AUTH_ENABLED=true
VUE_APP_API_URL=https://api.camelcase.club/internal/api/todos
```

The Keycloak URL, realm and client are set in `src/keycloak.js`.

## Authentication Flow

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

- **Development**: Authentication disabled for rapid development
- **Production**: Full OAuth 2.0 + PKCE flow via Keycloak
- **Security**: PKCE prevents authorization code interception attacks
- **Token Management**: Automatic token refresh

