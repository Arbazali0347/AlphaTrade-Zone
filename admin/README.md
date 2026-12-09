# Trade Alpha Zone Admin

The admin app manages the public Trade Alpha Zone gallery and branch locations.

## Configuration

Set `VITE_BACKEND_API` to the server API base URL, including `/api` (for example,
`https://api.example.com/api`). The server needs MongoDB and Cloudflare R2
credentials configured before gallery uploads can be used.

## Dashboard features

- **Gallery:** upload multiple images (more than five are supported); each image
  is limited to 10 MB and is stored in Cloudflare R2.
- **Branches:** create, update, and remove locations shown on the client site.
- Existing branch records can be moved from `client/src/data/data.js` with
  `npm run migrate:branches` from the `server` directory. Run this once before
  switching the client to the new API-backed branch list.
