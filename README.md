# IT22 Bytely Website

A shared workspace for the Bytely website, its contact and quote API, and the team’s review process.

[Local development](#local-development) · [API contract](docs/api-contract.md) · [Contributing](CONTRIBUTING.md) · [Deployment](docs/deployment.md)

## How enquiries flow

```mermaid
flowchart TD
  A["Website form"] --> B{"Enquiry type"}
  B -->|General| C["POST /api/contact"]
  B -->|Estimate| D["POST /api/quote"]
  C --> E["Rate limit and validate"]
  D --> E
  E -->|Invalid| F["Show error and keep input"]
  E -->|Valid| G[("Private enquiry store")]
  G -->|Saved| H["Return 201 and reference ID"]
  G -. Optional .-> I["Email notification webhook"]
```

## From issue to release

```mermaid
flowchart TD
  A["Ready issue"] --> B["Feature branch"] --> C["Pull request"]
  C --> D["Backend lint, types and tests"]
  C --> E["Frontend build"]
  D --> F{"Checks pass and reviewer approves?"}
  E --> F
  F -->|Revise| B
  F -->|Yes| G["Merge into main"]
  G -->|Deployment enabled| H["Release frontend and API together"]
```

Approval is a team rule. Enforce it in branch settings before onboarding contributors. Deployment stays disabled until a host is configured.

## Local development

Use Node.js 24.12 or later in the 24.x line, npm and a POSIX shell such as Git Bash.

```sh
git clone https://github.com/IT22bytely-website/bytely-website.git
cd bytely-website
sh scripts/setup-dev.sh
npm --prefix backend start
```

Open [localhost:3000](http://127.0.0.1:3000). Try both enquiry types with fictional data. Setup preserves an existing `backend/.env`. Records go to `backend/data/enquiries.jsonl` by default. Email alerts are optional.

```sh
npm --prefix frontend run build
npm --prefix backend run lint
npm --prefix backend run typecheck
npm --prefix backend test
```

## Team guides

| Guide | Purpose |
| --- | --- |
| [Frontend](frontend/README.md) | Edit and test the form |
| [API contract](docs/api-contract.md) | Request fields, limits and responses |
| [Discord setup](docs/discord-setup.md) | Channels, roles and notifications |
| [Kanban workflow](docs/kanban-workflow.md) | Issue ownership and board rules |
| [Deployment](docs/deployment.md) | Hosting, DNS, HTTPS and rollback |

## Repository layout

```text
bytely-website/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   ├── workflows/
│   │   ├── backend-ci.yml
│   │   ├── deploy.yml
│   │   └── frontend-ci.yml
│   └── pull_request_template.md
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── env.ts
│   │   ├── middleware/
│   │   │   ├── errorHandler.ts
│   │   │   ├── rateLimit.ts
│   │   │   └── validation.ts
│   │   ├── routes/
│   │   │   ├── contact.ts
│   │   │   └── quote.ts
│   │   ├── services/
│   │   │   ├── emailService.ts
│   │   │   └── storageService.ts
│   │   └── index.ts
│   ├── tests/
│   │   └── api.test.ts
│   ├── .env.example
│   ├── package-lock.json
│   ├── package.json
│   └── tsconfig.json
├── docs/
│   ├── api-contract.md
│   ├── deployment.md
│   ├── discord-setup.md
│   └── kanban-workflow.md
├── frontend/
│   ├── src/
│   │   ├── form.js
│   │   └── index.html
│   ├── README.md
│   └── package.json
├── scripts/
│   ├── seed-env.sh
│   └── setup-dev.sh
├── .editorconfig
├── .gitignore
├── CONTRIBUTING.md
└── README.md
```
