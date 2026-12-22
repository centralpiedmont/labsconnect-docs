# Users, Roles, Bulk Operations, SSO, SCIM & API Keys

LabsConnect supports local user provisioning, 5,000-row CSV bulk imports, dry-run-default bulk maintenance, enterprise Single Sign-On (LDAPS, SAML 2.0, OIDC), SCIM 2.0 automated provisioning, FIDO2/WebAuthn passkeys, TOTP MFA, and CIDR-restricted scoped API keys.

::: info Web UI vs. Admin API Boundary
- **`[Web UI]`** `/account/security` (**Security & Authenticators**) is where any signed-in user—including administrators—enrolls and manages their own passkeys, hardware security keys, and TOTP authenticator apps.
- **`[Admin API]`** handles single-user CRUD, CSV bulk user imports, bulk password resets/deactivations, SSO provider setup, SCIM 2.0 user provisioning, and scoped API key issuance. There is no user-management table inside the Web UI.
:::

## Role Assignment & Escalation Protections

LabsConnect enforces five role identifiers:

| Role | Assignment Method | Governance Rules |
|---|---|---|
| `student` | Local user CRUD, CSV import, SCIM 2.0, SSO, or LTI launch | Default learner role; can hold course-level `teaching_assistant` or `instructor` enrollment roles |
| `teaching_assistant` | Course-level enrollment in `/courses` (`Enroll Account` → `teaching_assistant`) or LTI `TeachingAssistant` role mapping | Operates on `/instructor` Live Class Wall and Help Queue for assigned classes |
| `instructor` | Local user CRUD, CSV import, SCIM 2.0, SSO, or LTI `Instructor` role mapping | Authors labs in `/studio`, manages assigned classes, grades, and runs live classroom tools |
| `community_admin` | Local user CRUD, CSV import, or `system_admin` promotion | Scoped strictly to their single `community_id`; cannot view/modify other communities or touch `system_admin` accounts |
| `system_admin` | Created **only** via `labsconnect bootstrap-admin` (`[CLI]`) | Cannot be created, promoted, deactivated, or anonymized via `/api/v1/users`, CSV imports, SCIM 2.0, SSO, or LTI |

## Single-User CRUD (`[Admin API]`)

Both `system_admin` and community-scoped `community_admin` manage local accounts through `/api/v1/users`:

- **List & Filter Users (`GET /api/v1/users`):** Filter by `community_id` (`system_admin` only), `search` (matches username, email, or display name), `role`, `active`, `limit` (`1`–`500`), and `offset`.
- **Create User (`POST /api/v1/users`):** Creates an account with `username`, `display_name`, `role` (`student`, `instructor`, or `community_admin`), optional `email`, and optional `password`.
  - Requests specifying `role: "system_admin"` are rejected (`403 INSUFFICIENT_ROLE`).
  - A `community_admin` can create accounts only within their own community.
- **Update User (`PATCH /api/v1/users/{account_id}`):** Updates `email`, `display_name`, `role`, or `active`.
  - Administrators cannot deactivate themselves or change their own role (`409 SELF_MODIFICATION_DISALLOWED`).
  - Deactivating an account or changing its role immediately revokes all active refresh tokens for that account.
- **Deactivate User (`DELETE /api/v1/users/{account_id}`):** Sets `active = false` and revokes active refresh tokens without breaking audit history.

### Password & Lockout Policy

LabsConnect follows **NIST SP 800-63B-4** password guidelines:

- **Without MFA:** Minimum **15 characters** (maximum 128).
- **With MFA enabled:** Minimum **8 characters** (maximum 128).
- Passwords are checked against a breached-password corpus and hashed with Argon2id; arbitrary character-class complexity rules are not imposed.
- **Account Lockout:** 5 consecutive failed password attempts within 15 minutes lock the account for **30 minutes** and revoke active refresh sessions.
- **Mandatory Admin MFA:** Both `community_admin` and `system_admin` accounts require TOTP MFA enrollment/verification on login.

## Bulk User Import & Maintenance (`[Admin API]`)

### 5,000-Row CSV Bulk Import (`POST /api/v1/users/import`)

Provision up to **5,000** user rows per upload within a single community:

- **CSV Columns:** Required headers `username`, `display_name`, `role`; optional headers `email`, `password`.
- **Safety Guardrails:**
  - Uploads exceeding 5,000 rows are rejected (`422 BULK_IMPORT_LIMIT_EXCEEDED`).
  - Any row specifying `role=system_admin` is rejected.
  - Any supplied `password` must pass the NIST SP 800-63B-4 policy.
- **Execution Modes:**
  - `dry_run: true` — Validates every row and checks username collisions without modifying the database.
  - `atomic: false` (default) — Imports valid rows and returns per-row `IMPORTED` or `ERROR` status (`COMPLETED` or `PARTIAL`).
  - `atomic: true` — Rejects the entire batch (`REJECTED_ATOMIC`) if any single row fails validation.

### Bulk Password Reset & Bulk Deactivation

Both maintenance endpoints **default to `dry_run: true`** so administrators always review affected accounts before applying changes:

- **`POST /api/v1/users/bulk-reset-password`:** Accepts `account_ids` (up to 5,000), optional `community_id` (`system_admin`), `dry_run` (default `true`), and `reason`. When executed with `dry_run: false`, clears stored password hashes, revokes all active refresh tokens, issues single-use time-limited reset tokens, and writes an audit entry.
- **`POST /api/v1/users/bulk-deactivate`:** Accepts the same parameters. When executed with `dry_run: false`, sets `active = false`, revokes all refresh tokens and API keys for those accounts, and writes an audit entry.
- **Guards:** Including your own `account_id` or targeting any `system_admin` account is rejected; account IDs belonging to other communities are ignored and listed under `not_found_ids`.

## Enterprise Single Sign-On: LDAPS, SAML 2.0 & OIDC (`[Admin API]`)

Interactive `community_admin` and `system_admin` sessions (never API keys) manage community-scoped identity providers via `/api/v1/auth/providers`:

- **Create Provider (`POST /api/v1/auth/providers`):** Supports `provider_type` values `ldap`, `saml`, and `oidc`, with `config`, `secrets` (envelope-encrypted at rest), optional `tls_ca_bundle`, `enabled`, and `community_id` (`system_admin` only).
- **List Providers (`GET /api/v1/auth/providers`):** Interactive admins retrieve configured providers (with secrets omitted). Unauthenticated requests with `?community_slug=<slug>` return only public sign-in options (`oidc` and `saml` buttons plus `password_enabled` / `passkey_enabled` flags) for `/login`.
- **Delete Provider (`DELETE /api/v1/auth/providers/{provider_id}`):** Removes a provider within the community.

### Provider Security Rules

- **LDAPS / StartTLS (`ldap`):** Requires TLS (never plaintext unencrypted LDAP) and stores `secrets.bind_password` envelope-encrypted. Directory authentication is served strictly via `POST /api/v1/auth/ldap/{community_slug}/login`—it is **not** wired to the browser `/login` form (which checks local password hashes via `POST /api/v1/auth/login`) and is not returned as a public sign-in button from `GET /api/v1/auth/providers?community_slug=<slug>`. Use **OIDC** or **SAML 2.0** for browser-based campus SSO on `/login`.
- **SAML 2.0 (`saml`):** Validates XML signatures, audience, assertion timestamps, and replay protection (`POST /api/v1/auth/saml/{community_slug}/acs`); exposes SP metadata at `GET /api/v1/auth/saml/{provider_id}/metadata` and login initiation at `GET /api/v1/auth/saml/{provider_id}/login`.
- **OpenID Connect (`oidc`):** Supports authorization code + PKCE login (`GET /api/v1/auth/oidc/{provider_id}/authorize` and `callback`) returning through `/auth/sso-callback`. The issuer, authorization, token and JWKS URLs must use HTTPS and name hosts that resolve to public addresses; a private, loopback or internal host is refused with `422 INVALID_OIDC_CONFIG`. If your identity provider sits on a campus-private network, ask the platform operator to add its hostnames to `OIDC_PRIVATE_HOST_ALLOWLIST`; community admins cannot bypass this check.
- **No Cross-Tenant Auto-Linking or `system_admin` Federation:** Email addresses never auto-link accounts across communities, and any SSO claim attempting to log into or provision a `system_admin` account is blocked. Secondary identity linking within the same community uses `POST /api/v1/auth/identities/link`.

## Automated Provisioning via SCIM 2.0 (`[Admin API]`)

LabsConnect exposes RFC 7643/7644 SCIM 2.0 endpoints at `/scim/v2/Users` for automated user lifecycle sync from Okta, Microsoft Entra ID, or campus identity engines:

- **Authentication:** Requires a community API key bearing the `scim` scope, passed via `Authorization: Bearer <key>` or `X-API-Key: <key>`.
- **Operations:** Supports `GET /scim/v2/Users` (with `filter`, `startIndex`, `count`), `POST /scim/v2/Users`, `GET /scim/v2/Users/{id}`, `PUT /scim/v2/Users/{id}`, `PATCH /scim/v2/Users/{id}`, and `DELETE /scim/v2/Users/{id}`.
- **Safeguards:** Cross-community access is impossible because the SCIM API key binds strictly to its issuing community. Setting `active: false` or deleting via SCIM revokes active sessions and refresh tokens immediately. Existing `system_admin` accounts cannot be modified or deactivated through SCIM.
- **Deleted Users:** A deleted user disappears from SCIM, and the `userName` can be used again. If the account has enrollments or grades, LabsConnect keeps it deactivated. When the same person is provisioned again with the same `externalId`, they get their old account back. Without a matching `externalId`, LabsConnect creates a new, empty account. Deleting through SCIM does not erase personal data; use [account anonymization](/admin/security-privacy-and-egress) for that.

## Personal Passkeys & TOTP Authenticators (`[Web UI]` `/account/security`)

Any user—including administrators—manages personal MFA credentials in the Web UI:

1. Click **Security** in the top navigation bar (or open `/account/security`).
2. Under **Passkeys & Multi-Factor Authenticators**, enter an optional **Authenticator label** (such as `Work Laptop Passkey` or `YubiKey 5C`) and click **Register a Passkey** to enroll a FIDO2/WebAuthn passkey or hardware security key.
3. Click **Add TOTP App**, scan the QR code (or expand **Can't scan? Enter this key instead** and copy the **Setup key**), enter the 6-digit code, and click **Verify code**.
4. Use **Rename** or **Remove** beside existing authenticators to maintain backups.

## Scoped, CIDR-Restricted API Keys (`[Admin API]`)

Administrators issue automation credentials for SCIM 2.0, Instructor Authoring MCP, or integration scripts through `/api/v1/api-keys`:

1. **Interactive Session Required:** Creating, listing, or revoking API keys requires an interactive administrator JWT login (`403 API_KEY_MANAGEMENT_FORBIDDEN` if attempted using another API key).
2. **Issue Key (`POST /api/v1/api-keys`):** Provide:
   - `name`: Descriptive key label.
   - `scopes`: Least-privilege scope list (for example, `["scim"]` for SCIM 2.0, or `["mcp:labs:write", "mcp:assessments:write", "mcp:publish"]` for Instructor Authoring MCP).
   - `allowed_cidrs` *(recommended)*: IPv4/IPv6 CIDR allowlist restricting which source networks may use the key.
   - `expires_at` or `expires_in_days` (`1`–`365` days).
3. **One-Time Secret Display:** The raw `api_key` is returned once in the creation response; LabsConnect stores only its SHA-256 hash and `key_prefix`.
4. **Revocation (`DELETE /api/v1/api-keys/{key_id}`):** Immediately invalidates the key within tenant boundaries.

## Next Steps

- Connect LMS platforms via [LTI 1.3 Advantage, LTI 1.1 & xAPI Learning Record Store](/admin/lti-integrations-and-xapi).
- Enforce FERPA anonymization and audit log verification in [Security, FERPA Privacy, Egress Policies, AI Budgets & Audit Logs](/admin/security-privacy-and-egress).
