# Deploying Bytely

Deployment starts disabled. The app runs as one Node 24 service with a static frontend. No hosting account or DNS zone is provisioned by this repository.

1. Choose a host with persistent storage. Build from the repository root with `npm --prefix frontend run build`. Start with `npm --prefix backend start`. Set HOST to the interface required by the host and PORT to its assigned port.
2. Mount a private persistent volume at DATA_DIR. The local JSONL store and in-memory rate limit are for a single process. Before serving real enquiries, define retention, access, backup and deletion procedures. With a reverse proxy, configure edge rate limits and adapt the socket-based limit to trusted client addresses before launch.
3. Optionally set EMAIL_WEBHOOK_URL on the host to an HTTPS automation that accepts JSON with id and kind and sends an internal alert. Verify delivery separately. Failed notifications are logged and are not retried.
4. Point the chosen domain at the host using its supplied DNS records. Verify domain ownership, enable managed TLS and redirect HTTP to HTTPS. Test both forms with synthetic data and verify persistence after restart.
5. Disable duplicate host auto-deploys. Configure the production environment secret DEPLOY_HOOK_URL for an HTTPS endpoint that builds and releases the specified commit from a form-encoded POST with a ref field. Set the repository variable DEPLOY_ENABLED to true only when ready.
6. A merged pull request into main runs checks and calls the hook. Confirm the deployed SHA in the host logs. A successful hook request only confirms acceptance. If smoke tests fail, redeploy the last healthy SHA through the host and revert via a reviewed pull request.
