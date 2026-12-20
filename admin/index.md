# Platform & Community Administrator Guide Overview

LabsConnect separates administration into two distinct scopes—**System Administrator** (`system_admin`) and **Community Administrator** (`community_admin`)—so institutions can run multiple departments, campuses, or partner organizations on a single deployment while isolating tenant data, compute quotas, and integrations.

To keep expectations clear, every workflow in this guide is tagged with the exact surface where it is performed:

- **`[Web UI]`** — Available directly in the LabsConnect browser interface (with exact route, tab, and button names).
- **`[CLI]`** — Executed through the `labsconnect` operator command-line interface.
- **`[Admin API]`** — Configured via the REST API (and, where applicable, environment settings or Compose profiles) because no dedicated browser form exists for that operation.

## Administrator Role Scope Split

| Capability Area | `community_admin` (Tenant Scope) | `system_admin` (Platform Scope) |
|---|---|---|
| **Platform Setup & Global Settings** | No access | First-boot `labsconnect bootstrap-admin` (`[CLI]`), global settings & feature flags (`[Admin API]`) |
| **Communities & Branding** | View own community; edit own **Tenant Branding** (`[Web UI]` `/courses` → `Communities & Branding`) | Create, suspend, activate, and configure retention/vanity hosts across all communities (`[Web UI]` `/courses`, `[Admin API]`) |
| **Users, Bulk Ops, SSO, SCIM & API Keys** | Manage non-`system_admin` users, 5,000-row CSV imports, bulk resets/deactivations, SSO providers, SCIM 2.0, and scoped API keys within own community (`[Admin API]`) | Manage users and integrations across communities; cannot create/modify `system_admin` via tenant `/api/v1/users` or federate `system_admin` via SSO/LTI |
| **LTI 1.3 & LTI 1.1** | View read-only LTI 1.3 deployments bound to own community; manage opt-in LTI 1.1 consumers for own community (`[Admin API]`) | **LTI 1.3** Dynamic Registration & deployment bindings (`[Web UI]` `/lti/dynamic-registration`); manual LTI 1.3 registrations & key rotation (`[Admin API]`) |
| **xAPI LRS** | Query and export community xAPI 1.0.3 statements (`[Admin API]`) | Query/export community xAPI statements (`[Admin API]`) |
| **Compute Backends, BYOI & Licenses** | **Read-only** view of **Compute** (`/compute`), BYOI image catalog, and redacted license capacity (`[Web UI]`) | Full CRUD on compute backends, BYOI images, compatibility rules, vendor licenses (`[Web UI]` `/compute`), and cloud sandbox pools (`[Admin API]`) |
| **Pods, Checkpoints, ACLs & Pre-Warming** | Full pod lifecycle CRUD, **Recover**, **Reset to Golden**, checkpoints, ACLs, **Pre-Warming**, **Sandbox Quotas** (`[Web UI]` `/pods`); bulk clone/assign/delete (`[CLI]` / `[Admin API]`) | All community pod operations plus `MASTER` pods, storage pacing, node drain, rebalance, orphan sweeps, and template cleanup (`[Admin API]`) |
| **Cross-Team Cyber Ranges** | **Approve or revoke** cross-team exercises for own community (`[Admin API]`) | Excluded from community-level cross-team exercise approval (`community_admin` only) |
| **Analytics, AI Budgets & Audit Logs** | View usage/showback, export CSVs, configure AI budgets, verify tenant audit chain, review recordings (`[Web UI]` `/analytics`); FERPA anonymization & egress policies (`[Admin API]`) | All tenant analytics/audit capabilities plus global audit chain verification (`[Admin API]`) and Packet Tracer evaluator pool management |

## Important `system_admin` Tenant-Scoped Exclusions

By design, `system_admin` accounts operate at the platform governance layer rather than as an enrolled member of an individual class. Several tenant-scoped subsystems enforce explicit exclusions or targeting rules:

- **Instructor Authoring MCP Server (`/api/v1/mcp`):** Untargeted `system_admin` requests fail with `403 INSUFFICIENT_ROLE`. When authoring drafts inside a specific community, a `system_admin` must supply an explicit `X-Target-Community-Id` HTTP header or `target_community_id` parameter.
- **Competency Tagging & Open Badges 3.0:** A `system_admin` can import global immutable competency framework JSON files, but is excluded from tenant-only actions—tagging statements onto exercises/rubrics/questions, running class/course skills coverage reports, creating Open Badges 3.0 achievement rules, claiming badges, and revoking community-issued credentials.
- **CTF Scoreboards, Scored Services & Cross-Team Range Approval:** A `system_admin` is excluded from class scoreboard handles/rosters, scored service management, and cross-team exercise approval. Approving or revoking a cross-team range requires a `community_admin` in the owning community.
- **In-Lab AI Assistant & Post-Attempt Guidance:** Class assistant settings and in-lab chat transcripts are strictly tenant-scoped; `system_admin` callers are blocked from modifying class assistant settings or querying student transcripts.
- **Account Isolation:** `system_admin` accounts cannot authenticate through SSO (OIDC/SAML/LDAP) or LTI launches, and cannot be created, promoted, deactivated, or anonymized through tenant-scoped user endpoints.

## Administrator Web UI Navigation (`/courses`, `/pods`, `/compute`, `/lti/dynamic-registration`, `/analytics`)

When signed in, administrators see role-appropriate destinations in the primary navigation bar (`AppShell`):

- **Courses (`/courses`)** — Curriculum management (`Courses & Classes`, `Scheduling & Accommodations`) plus `Communities & Branding` for both `community_admin` and `system_admin`.
- **Pods (`/pods`)** — **Lifecycle and pod manager**, including canonical state filters, **Recover**, **Reset to Golden**, **Persistence policy**, **Instructor Checkpoints**, **Pod Access Control List (ACLs)**, **YAML Job Wizard (Dry Run)**, **Predictive Class Pre-Warming Schedules**, and **Student Sandbox Quotas**.
- **Compute (`/compute`)** — **Compute and image catalog**, including **Compute backends**, **BYOI Image catalog**, and **Vendor Device Licenses & Expiry Alerts** (`system_admin` write; `community_admin` read-only).
- **LTI 1.3 (`/lti/dynamic-registration`)** — **LTI 1.3 Dynamic Registration & Deployment Binding** (`system_admin` only).
- **Analytics (`/analytics`)** — **Analytics, showback and audit**, including **Usage**, **Showback**, **AI assistance budget**, **Tamper-Evident Audit Log** (`Verify audit chain`), **Recordings**, and **Skills & badges**.

Administrators also share instructor views on **Studio** (`/studio`) and **Instructor** (`/instructor`).

## Guides in This Section

1. [First-Boot Setup, Global Settings, Communities & Branding](/admin/platform-setup-and-communities) — `bootstrap-admin`, global settings, community lifecycle, vanity hosts, and WCAG-checked branding.
2. [Users, Roles, Bulk Operations, SSO, SCIM & API Keys](/admin/users-roles-sso-and-provisioning) — Local users, 5,000-row CSV imports, bulk resets/deactivation, LDAPS/SAML/OIDC, SCIM 2.0, passkeys, and CIDR-restricted API keys.
3. [LTI 1.3 Advantage, LTI 1.1 & xAPI Learning Record Store](/admin/lti-integrations-and-xapi) — Dynamic Registration, manual LTI 1.3, JWKS rotation, Context Copy, opt-in LTI 1.1, and xAPI LRS.
4. [Compute Backends, BYOI Image Catalog & Vendor Licenses](/admin/compute-backends-and-byoi) — Proxmox VE 9.x, CML 2.7+, Containerlab, Physical Racks, Lightweight Workstations, Public Cloud Sandbox Pools, graphics minimums, and licenses.
5. [Pod Lifecycle, Persistent Pods, Storage Pacing & Batch Automation](/admin/pod-lifecycle-and-automation) — `MASTER` pods, cloning/assignment, `labsconnect lifecycle delete`, `always_available` pods, storage pacing, node drain/rebalance, orphan sweeps, and cross-team approval.
6. [Security, FERPA Privacy, Egress Policies, AI Budgets & Audit Logs](/admin/security-privacy-and-egress) — Audit hash chains, FERPA erasure, isolated NAS homes, zero-trust egress allowlists, AI DPA/ZDR rules, and monthly AI budgets.
7. [Packet Tracer Evaluation Modes, Mirrors & Data Retention Policies](/admin/packet-tracer-evaluation-and-backups) — Vendor-free static + Batfish (`--profile batfish`) vs. licensed PT 9.0 pool (`--profile pt-grading`), offline Linux mirrors, remote Grader Runner enablement, and data retention/exports.

For a full permission matrix across all five roles, see the [Role & Permission Matrix](/reference/role-capabilities-matrix).
