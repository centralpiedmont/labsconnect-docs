# Security, FERPA Privacy, Egress Policies, AI Budgets & Audit Logs

LabsConnect combines tamper-evident audit logging, FERPA-compliant privacy controls, isolated student storage, zero-trust lab egress filtering, DPA/ZDR-enforced AI endpoints, and monthly AI/showback governance.

::: info Web UI vs. Admin API Boundary
- **`[Web UI]`** `/analytics` (**Analytics, showback and audit**) provides live capacity metrics, lab usage breakdowns, **Departmental & Usage Showback** CSV exports, **AI assistance budget** configuration, **Tamper-Evident Audit Log** browsing and **Verify audit chain**, **Terminal Session Recordings (asciinema v2)** playback, and **Skills & badges** management.
- **`[Admin API]`** handles global audit chain verification (`system_admin`), FERPA account anonymization and submission anonymization, isolated student NAS home provisioning/erasure, tenant zero-trust egress policies and Envoy configuration export, and AI endpoint allowlist / DPA/ZDR configuration.
:::

## Analytics, Showback, Recordings & Audit Logs (`[Web UI]` `/analytics`)

Sign in as `community_admin` or `system_admin` and open **Analytics** (`/analytics`) in the top navigation bar. (Instructors also see usage, showback, recordings, and skills for their classes, while AI budget editing and audit log inspection require administrator access.)

### Live Capacity & Usage Breakdown (`Overview` & `Usage` tabs)

- Review the live capacity strip (**Pods Active**, **Live Reservations**, **Active VM Sessions**, and **Total Showback**).
- In **Lab usage**, use **Group by** (`Course`, `Class`, `Student / Account`, `Realization Kind`, or `Community`) to inspect lab hours and reservation counts.
- Click **Export CSV** to download usage and showback metrics.

### Departmental & Usage Showback (`Showback` tab)

- Administrators see monthly departmental rollups broken down by **Class / Scope**, **Compute hours**, **CML license hours**, **AI tokens**, **AI spend (USD)**, and **Cloud spend (USD)** (from Public Cloud Sandbox Pools).
- Click **Export Showback CSV** to download the monthly CSV report (or call `GET /api/v1/reports/showback?month=YYYY-MM&format=csv|json` via `[Admin API]`).

### Tamper-Evident Audit Log (`Audit log` tab)

- Every security-sensitive action is pseudonymized by `actor_uuid` and linked in a SHA-256 hash chain (`prev_hash` → `entry_hash`).
- Use **Filter entries** to search by `actor_uuid`, event type, or resource target.
- Click **Verify audit chain** to verify cryptographic continuity across your community's audit log (`Chain verified` or `Tamper detected`).
- **`[Admin API]` Global Chain Verification:** A `system_admin` can query `GET /api/v1/audit-logs?scope=global` and verify the platform-wide chain with `GET /api/v1/audit-logs/verify?scope=global`.

### Terminal Session Recordings (`Recordings` tab)

- Inspect **Terminal Session Recordings (asciinema v2)** within your community, check active retention windows, click **Play** for synchronized terminal playback with speed controls and transcript, or download `.cast` files.

## AI Assistance Budgets, PII Stripping & Endpoint Allowlists

### Configuring Monthly AI Budgets (`[Web UI]` `/analytics` & `[Admin API]`)

In `/analytics` under **AI assistance budget** (or via `PUT /api/v1/ai-budgets` and `GET /api/v1/ai-budgets/usage`):

1. Review current month-to-date utilization (`% of monthly allowance used`, token count, and estimated USD spend).
2. Set **Monthly token limit** and **Monthly USD limit** for the community (or per `class_id` via the API—when both community and class caps exist, both are enforced).
3. Set **Alert (%)** (default `80%`) to emit an audit alert when consumption crosses the threshold.
4. Keep **Deterministic fallback when AI budget exhausted** checked so open-ended worksheet questions automatically route to `PENDING_REVIEW` for manual instructor adjudication rather than failing student submissions if a budget reaches 100%.
5. Click **Save AI budget**.

### AI Endpoint Allowlist & DPA/ZDR Rules (`[Admin API]` / Environment)

External AI endpoints used for open-ended reflection evaluation, the **In-Lab AI Assistant**, **Post-Attempt Guidance**, and **Assertion Suggestions** enforce strict privacy rules:

- **HTTPS & Exact Allowlist Matching (`AI_ALLOWED_ENDPOINTS`):** Plaintext `http://` URLs, embedded credentials, and redirects off allowlisted origins are rejected. Unlisted endpoints fail with `403 AI_ENDPOINT_NOT_ALLOWED` and record a `DENIED` audit event.
- **Off-Campus DPA/ZDR Attestation:** Any AI endpoint with `"on_campus": false` **must** specify `"dpa_zdr_attested": true` confirming an institutional Data Processing Agreement and Zero-Data-Retention contract; unattested off-campus endpoints are blocked before any request is sent.
- **FERPA PII Redaction & Technical Preservation:** Before sending text to an allowlisted AI provider, LabsConnect strips student display names, usernames, emails, institutional IDs, phone numbers, SSNs, and client IP/cookie headers while preserving technical networking values (IPv4/IPv6 addresses, CIDR prefixes, MAC addresses, VLAN IDs, BGP ASNs, and CLI snippets).
- **Prompt-Injection & Answer-Key Stripping:** In-lab assistant calls strip rubric assertions, CEL expressions, expected answers, and other students' data, and wrap student input in XML delimiters with schema validation.

## FERPA Account & Submission Anonymization (`[Admin API]`)

### Non-Breaking Account Erasure (`POST /api/v1/accounts/{account_id}/anonymize`)

To fulfill a student FERPA erasure request without breaking the SHA-256 audit log chain:

- Available to `community_admin` (own community) and `system_admin` (non-`system_admin` targets; self-anonymization is blocked).
- Replaces `username` with an anonymized identifier (`anon_<actor_uuid_prefix>`), sets `display_name` to `Anonymized User`, clears email, password hash, LDAP DN, and last login IP, deactivates the account, stamps `anonymized_at`, and deletes linked federated identities, MFA credentials, refresh tokens, password reset tokens, API keys, calendar feed links, and scoreboard handles. LMS user identifiers stored with grades and the SCIM `externalId` are cleared, and learner LTI 1.1 result identifiers are kept out of audit logs and grade-delivery response summaries (`sourcedid_present` only); the grades stay.
- Does **not** delete files automatically. The response (and `ACCOUNT_ANONYMIZED` audit record) lists both **`nas_home_keys`** (persistent student home directories) and **`session_home_keys`** (IDE workspace volumes to remove on the container host). Call `DELETE /api/v1/nas-homes/{home_key}` for each key in `nas_home_keys` to remove persistent student home directories. A `system_admin` must add `?community_id=<student's community>`, otherwise the call looks in the wrong community and deletes nothing. A key whose home was never used answers with `"existed": false`.
- **Scheduled Retention Purge:** A daily background job (`03:00 UTC`) automatically anonymizes inactive, non-`system_admin` accounts whose inactivity age meets or exceeds the community's configured `retention_days` (skipping accounts with active or scheduled reservations), recording an `ACCOUNT_ANONYMIZED` event per account (with `nas_home_keys` and `session_home_keys`) and a community summary audit event. Operators can also preview eligible accounts in dry-run mode before running a purge.
- Preserves `actor_uuid` and existing audit log entries untouched, appending an `ACCOUNT_ANONYMIZED` audit record.
- Cannot be undone. An anonymized account cannot be edited or reactivated (`404 USER_NOT_FOUND`). If the student returns, create a new account.

### FERPA Submission Anonymizer

When reviewing or sharing capstone reports (`.docx`/`.pdf`), text breakdowns, or Packet Tracer `.pka`/`.pkt` submissions outside the grading roster, instructors and administrators can export an anonymized class submission ZIP bundle via `POST /api/v1/classes/{class_id}/submissions/export-anonymized`, redacting student identity strings across filenames and artifacts while preserving technical evidence and media banks.

## Isolated Student NAS Homes (`[Admin API]`)

When persistent student home directories (`NAS_HOMES_ROOT`) are enabled, LabsConnect isolates each learner's storage without relying on shared `virtiofs`, `9p`, or NFSv3 mounts:

- **Deterministic Home Key:** Each user identity maps to a SHA-256 `home_key` directory under `<community_slug>/<home_key>/` with traversal and symlink-escape protection.
- **Provision Policy & Mount (`POST /api/v1/nas-homes/policy`):** Enforces Proxmox hypervisor firewall rules (`ipfilter=1`, `macfilter=1`) on the storage NIC pinned to the guest's assigned IP and MAC, and issues short-lived (`60`–`86400`s) per-session SFTP (`ChrootDirectory`) or encrypted SMB3 (`seal`) credentials delivered into guest `tmpfs` via QEMU Guest Agent.
- **FERPA NAS Erasure (`DELETE /api/v1/nas-homes/{home_key}`):** Securely removes only the targeted student's leaf directory across `NAS_HOMES_ROOT` and any validated custom `nas_root` paths configured on that community's topologies or realization profiles (never via query parameters). Unsafe custom roots (relative paths, `..` segments, symlinks, or shallow system paths) are skipped and reported in `skipped_unsafe_roots`. Symlinked leaf directories are rejected with `422 NAS_PATH_INVALID`, and if any root already erased files before another root failed, a `NAS_HOME_ERASED` audit event is still recorded before returning the error.

## Zero-Trust Egress Policies (`[Admin API]`)

By default, lab guest networks block direct campus and internet egress. When a course needs controlled external package or documentation access, administrators configure tenant allowlists routed through an **Envoy v1.39+** forward proxy (enabled with `--profile egress-proxy`):

- **Manage Policies (`/api/v1/egress-policies`):**
  - `POST /api/v1/egress-policies` (`community_admin` / `system_admin`) — Create a policy with `name`, `allowed_domains` (e.g., `["pypi.org", "files.pythonhosted.org", "*.ubuntu.com"]`), `enable_local_mirrors` (default `true`), and `block_rfc1918_egress` (default `true`).
  - `GET /api/v1/egress-policies` / `PATCH` / `DELETE` — Inspect or manage community policies (global defaults are visible read-only).
  - `GET /api/v1/egress-policies/{policy_id}/envoy-config` — Generate and inspect the validated Envoy YAML configuration.
- **Mandatory Security Controls:**
  - Unconditionally blocks cloud metadata endpoints (`169.254.169.254`, `metadata.google.internal`, `metadata.azure.com`) and loopback hosts.
  - Blocks RFC 1918 (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) and private IPv6/CGNAT ranges by default.
  - Rejects raw IP literals, global `*` wildcards, `.local`/`.internal` domains, and embedded URLs or ports in `allowed_domains`.
  - Routes read-only `GET`/`HEAD` requests for `/apt/`, `/dnf/`, `/pypi/`, `/alpine/`, and `/npm/` to internal package mirrors when enabled.

## Secret & Key Protection Overview

Sensitive credentials—including backend API tokens, vendor license keys, SSO bind secrets, LTI tool signing keys, LTI 1.1 shared secrets, MFA TOTP secrets, Safe Exam Browser config keys, webhook HMAC secrets, and Git bundle tokens—are envelope-encrypted at rest using AES-256-GCM wrapped by the external Key Encryption Key (`KEK_KEY_PATH`). Plaintext secrets are scrubbed from structured logs and never returned by API responses.

## Next Steps

- Choose Packet Tracer evaluation modes, govern offline Linux mirrors, and configure retention policies in [Packet Tracer Evaluation Modes, Mirrors & Data Retention Policies](/admin/packet-tracer-evaluation-and-backups).
- Review full role permissions in the [Role & Permission Matrix](/reference/role-capabilities-matrix).
