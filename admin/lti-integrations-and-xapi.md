# LTI 1.3 Advantage, LTI 1.1 & xAPI Learning Record Store

LabsConnect integrates with Canvas, Moodle, Blackboard, and Brightspace via **LTI 1.3 Advantage** (including Dynamic Registration, Deep Linking 2.0, Assignment and Grade Services 2.0, Names and Role Provisioning Services 2.0, Platform Notification Service Context Copy, and Submission Review), optional **legacy LTI 1.1**, and an internal **xAPI 1.0.3 Learning Record Store (LRS)**.

::: info Web UI vs. Admin API Boundary
- **`[Web UI]`** `/lti/dynamic-registration` (`system_admin` only) handles minting single-use LTI 1.3 Dynamic Registration links, inspecting registered platforms, and binding `deployment_id` values to target communities.
- **`[Admin API]`** handles manual LTI 1.3 registration/deployment CRUD, viewing community-bound LTI 1.3 deployments (`community_admin`), managing opt-in LTI 1.1 consumers, and querying or exporting xAPI statements.
:::

## LTI 1.3 Multi-Tenant Governance Model

LabsConnect separates global LMS platform registrations from tenant deployment bindings so multi-tenant or multi-department LMS instances cannot suffer deployment-ID squatting:

- **Platform Registrations (`system_admin` only):** Store the LMS `issuer`, `client_id`, `auth_url`, `token_url`, and `jwks_url`, exposing a unique OIDC login endpoint (`/lti/1.3/login/{registration_id}`).
- **Deployment Bindings (Write: `system_admin` only; Read: `system_admin` or matching `community_admin`):** Map `(registration_id, deployment_id)` explicitly to a single `community_id`. Launches for unbound deployments are rejected until a `system_admin` binds them.
- **Role Mapping Protection:** Federated LTI launches never grant or sign into `system_admin` accounts; LMS `Instructor` and `Administrator` claims map at most to `instructor`, and `TeachingAssistant` maps to `teaching_assistant` course access.

## LTI 1.3 Dynamic Registration & Deployment Binding (`[Web UI]` `/lti/dynamic-registration`)

Only `system_admin` accounts can access **LTI 1.3** (`/lti/dynamic-registration`) in the navigation bar. Other roles see a **System Administrator Required** notice.

![LabsConnect LTI 1.3 Dynamic Registration and Deployment Binding page showing link minting form, deployment binding panel, and recent links card](/screenshots/admin-lti-dynamic-reg.png)

*The **LTI 1.3 Dynamic Registration & Deployment Binding** page (`/lti/dynamic-registration`), accessed via the **LTI 1.3** navigation link for `system_admin` accounts.*

### Step 1: Mint a Single-Use Dynamic Registration Link

1. Sign in as `system_admin` and click **LTI 1.3** (`/lti/dynamic-registration`) in the top navigation bar.
2. In **Mint Single-Use Dynamic Registration Link**, set **Link expiry (minutes)** (between `5` and `1440`, default `60`).
3. Click **Generate registration link**.
4. In the **Single-Use Registration URL** box, click **Copy URL** and send it securely to your LMS administrator.
   - To cancel an unused link early, click **Revoke** beside it in **Recent Dynamic Registration Links** and confirm.

### Step 2: LMS Completes Registration

When the LMS administrator pastes the Dynamic Registration URL into Canvas, Moodle, or Blackboard, LabsConnect validates the HTTPS OpenID discovery configuration, registers tool endpoints (including Resource Link, Deep Linking 2.0, Submission Review, and Context Copy), and marks the single-use link as `used`.

Dynamic registration deliberately creates the registration with **zero bound deployments** (`registration_source: "dynamic"`), so launches are blocked until you complete Step 3.

### Step 3: Bind Deployment to Community

1. Still on `/lti/dynamic-registration`, open the **Bind Deployment to Community** card.
2. Choose the newly created platform under **Registration**.
3. Enter the LMS-assigned **LMS deployment_id** (for example, `dep-net125-fall`).
4. Enter the **Target community ID** that owns courses launched from that deployment.
5. Click **Bind deployment**.
6. Verify the new `deployment_id → community #<id>` badge under **LTI 1.3 Registrations & Bound Deployments**.

## Manual LTI 1.3 Registration & Key Rotation (`[Admin API]`)

If an LMS requires manual tool registration instead of Dynamic Registration:

### Registering a Platform Manually (`system_admin`)

Call `POST /api/v1/lti/1.3/registrations` with `issuer`, `client_id`, `auth_url`, `token_url`, and `jwks_url` (all HTTPS). Provide these LabsConnect endpoints to your LMS administrator:

- **OIDC Login Initiation URL:** `https://<your-domain>/lti/1.3/login/<registration_id>`
- **Target Link / Redirect URI:** `https://<your-domain>/lti/1.3/launch`
- **Public JWK Set URL:** `https://<your-domain>/.well-known/jwks.json`

Use `GET /api/v1/lti/1.3/registrations`, `PATCH /api/v1/lti/1.3/registrations/{registration_id}`, and `DELETE /api/v1/lti/1.3/registrations/{registration_id}` to inspect, update, or remove registrations.

### Managing Deployment Bindings (`[Admin API]`)

- `POST /api/v1/lti/1.3/deployments` (`system_admin`) — Bind `registration_id`, `deployment_id`, and `community_id`.
- `GET /api/v1/lti/1.3/deployments` (`system_admin` or `community_admin`) — List all deployments (`system_admin`) or deployments bound to your own community (`community_admin`).
- `PATCH /api/v1/lti/1.3/deployments/{id}` and `DELETE /api/v1/lti/1.3/deployments/{id}` (`system_admin`) — Update or remove deployment bindings.

### Tool Signing Key Rotation (`/.well-known/jwks.json`)

LabsConnect automatically rotates its LTI 1.3 RS256 signing key every **90 days** with a **24-hour overlap window**. During overlap, both the new `ACTIVE` key and the previous `OVERLAP` key remain published at `GET /.well-known/jwks.json` so LMS grade passback (AGS 2.0) and roster sync (NRPS 2.0) continue seamlessly across rotation boundaries.

### Course Copy & Submission Review Support

- **Copied Courses & PNS Context Copy:** When an LMS notifies LabsConnect of a copied course via `POST /lti/1.3/pns` (`LtiContextCopyNotice`), LabsConnect creates a new class in the bound community preserving the course link and scheduling/AI/integrity policies with zero copied student enrollments. Copied assignment links resolve exercises strictly within the community.
- **Submission Review (`/submission-review`):** LTI 1.3 Submission Review launches allow instructors/TAs to inspect a student's submission breakdown and allow students to review only their own submissions (subject to exam/worksheet disclosure rules).

## Optional Legacy LTI 1.1 Consumers (`[Admin API]`)

LTI 1.3 Advantage is strongly recommended for all modern LMS platforms. Legacy **LTI 1.1** (`OAuth 1.0a` with `HMAC-SHA256` or `HMAC-SHA1`) is **disabled by default** and available strictly as an opt-in per-community compatibility profile:

- **Manage Consumers (`/api/v1/lti/1.1/consumers`):** Available to `system_admin` (all communities) and `community_admin` (own community only).
  - `POST /api/v1/lti/1.1/consumers` — Provision a `consumer_key` and `shared_secret` (new consumers default to `enabled: false`; `shared_secret` is envelope-encrypted and never returned).
  - `PATCH /api/v1/lti/1.1/consumers/{consumer_id}` — Enable/disable the consumer (`enabled: true|false`) or rotate `shared_secret`.
  - `DELETE /api/v1/lti/1.1/consumers/{consumer_id}` — Delete an unused consumer (disable in-use consumers via `PATCH` instead).
- **LMS Configuration:** Point the legacy external tool to `https://<your-domain>/lti/1.1/launch` using `HMAC-SHA256` (recommended) or `HMAC-SHA1` (`PLAINTEXT` is rejected).
- **Community Kill-Switch:** A `system_admin` can immediately disable all LTI 1.1 launches for a community via `PATCH /api/v1/communities/{community_id}` with `{"settings": {"lti11_enabled": false}}`.

## xAPI 1.0.3 Learning Record Store (`[Admin API]`)

LabsConnect includes an internal tenant-scoped **xAPI 1.0.3 LRS** that records lab lifecycle, check, and grading events and supports external LRS forwarding.

### Querying & Exporting Internal xAPI Statements

- **Query Statements (`GET /api/v1/xapi/statements`):** Filter by `statementId`, `voidedStatementId`, `agent`, `verb`, `activity`, `registration`, `since`, `until`, `ascending`, `limit` (`1`–`500`), and `more` cursor.
  - `community_admin` and `system_admin` can query all statements in their community scope; instructors/TAs see statements for their classes; students see only their own statements.
- **Store / Void Statements (`POST` / `PUT /api/v1/xapi/statements`):** Available to `instructor`, `community_admin`, and `system_admin` within allowed scope.
- **Export Statements:**
  - `GET /api/v1/xapi/statements/export?format=json|csv` — Stream visible statements as a JSON array or `xapi-statements.csv`.
  - `GET /api/v1/xapi/export?format=json|ndjson` — Stream visible statements as JSON or newline-delimited JSON (`application/x-ndjson`).

### Forwarding to an External LRS

To mirror emitted lab lifecycle xAPI statements to an institutional LRS (such as Watershed or Learning Locker), configure the environment variables `XAPI_LRS_ENDPOINT` and `XAPI_LRS_AUTH_HEADER_FILE` on the worker service. Forwarding runs best-effort without blocking student lab launches.

## Next Steps

- Configure course and class defaults in [Instructor & TA Guide: Class Policies, Accommodations, Pre-Warming & LMS Integration](/instructor/scheduling-accommodations-and-lms).
- Review learner-facing LMS behavior in [Launching Labs from Your LMS (LTI 1.3 & LTI 1.1)](/getting-started/lms-launch-overview).
