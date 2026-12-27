# AccessFlow frontend

React and Vite interface for employee access requests, manager reviews, and administrator governance.

## Run locally

1. Start the backend from `../backend` with `npm run dev`.
2. Set `VITE_API_URL=http://localhost:5000/api` in `frontend/.env`.
3. From this directory, run `npm install` and `npm run dev`.

## Workspaces

- Employees browse active applications and entitlements, submit requests, and view request history and provisioned access.
- Managers review assigned requests and record decisions with comments.
- Administrators manage the application catalog, entitlements, users, roles, manager assignments, provisioning simulation, and audit events.

Public registrations create employee accounts. An administrator must assign an active manager before an employee can submit requests.
