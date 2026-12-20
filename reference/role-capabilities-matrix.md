# Role & Permission Matrix

LabsConnect enforces dual-scope Role-Based Access Control (RBAC):

1. **Platform role** assigned to your account (`student`, `instructor`, `community_admin`, or `system_admin`).
2. **Course-level enrollment role** assigned per class section (`student`, `teaching_assistant`, or `instructor`).

Every tenant-scoped operation is also isolated to your active community so users in one community cannot view or modify another community's courses, pods, grades, or learners.

## Summary of Roles

| Role | Scope | Primary Purpose |
|---|---|---|
| `student` | Enrolled classes & assigned pods within one community | Reserve or launch labs, work in consoles/desktops/IDE, submit work, capture evidence, collaborate in teams, earn Open Badges. |
| `teaching_assistant` | Assigned class sections (`teaching_assistant` course role) | Monitor live student progress, answer **Help Queue** requests, shadow sessions, assist via non-exam console/desktop takeover, and view class analytics/scoreboards. |
| `instructor` | Own courses/classes & community authoring workspace | Author topologies, exercises, guides, rubrics, and custom eval suites; import Packet Tracer labs; run proctored exams; review integrity alerts; manage pod ACLs/checkpoints/golden resets. |
| `community_admin` | All classes, users, pods, and policies within a single community | All instructor capabilities across the community plus user management, tenant branding, pod CRUD/recovery, pre-warming, sandbox quotas, AI budgets, showback, audit logs, and cross-team range approval. |
| `system_admin` | Platform-wide infrastructure & cross-community governance | Initial `bootstrap-admin`, creating/suspending communities, LTI 1.3 Dynamic Registration & deployment bindings, compute backends, BYOI images, vendor licenses, `MASTER` pods, Tier-3 OCI grader approval, skill framework imports, and PT evaluator pool governance (with specific tenant-only exclusions noted below). |

---

## Navigation & Feature Matrix

**Legend:** **Full** = full read/write access · **Own / Enrolled** = limited to the user's own items or enrolled classes · **Read-Only** = view/inspect only · **UI Visible / Write Blocked** = visible in UI, mutations return `403 INSUFFICIENT_ROLE` · **No** = blocked / hidden.

### General, Authentication & Account Security

| Capability / Route | `student` | `teaching_assistant` | `instructor` | `community_admin` | `system_admin` |
|---|---|---|---|---|---|
| **Dashboard** (`/` or `/dashboard`): active/upcoming sessions, quick launch, recent grades, **Reminders & Calendar** (`.ics` calendar feed) | Own | Own | Own | Own | Own |
| **Security & Authenticators** (`/account/security`: Passkeys, TOTP) | Own | Own | Own | Own | Own |
| Campus SSO (OIDC & SAML 2.0 on `/login`; LDAPS via API) & LTI launch | Yes | Yes | Yes | Yes | **No** (local auth + TOTP only) |
| **Display & language** preferences (`en-US`/`es-US`, theme, scale, high contrast) | Yes | Yes | Yes | Yes | Yes |

### Student Lab Experience & Collaboration

| Capability / Route | `student` | `teaching_assistant` | `instructor` | `community_admin` | `system_admin` |
|---|---|---|---|---|---|
| **My Labs** (`/my-labs`): schedule `ST`/`TEAM`/`OD`/`ILT`, saved labs/configs, grades, sandboxes, worksheets | Own | Own (enrolled) | Own / Staff preview | Full (community) | Full (when targeting community) |
| **Lab Workspace** (`/lab` / `lab-<slug>`): Console, `/desktop/`, `/ide/`, captures, `.pcap`, `netem` | Own active pods | Own active pods (plus shadow/assist) | Yes | Yes | Yes |
| Launch **always-available** persistent pods (`Launch Pod`) | Assigned pods | Assigned pods | Assigned / permitted | Full (community) | Full |
| Access `GRADER_PROBE` isolated devices in `/lab` | **No** (hidden & blocked) | **No** (hidden & blocked) | Yes | Yes | Yes |
| **Raise Hand Help Queue** (submit/cancel own ticket) | Own | Own (if enrolled) | — | — | — |
| **Scoreboard** handle opt-in & view peer rankings | Own handle / Class view | Class view | Class view + handle roster | Class view + handle roster | **Excluded** (tenant-only) |
| **LTI 1.3 Submission Review** (`/submission-review`) | **Own submissions only** (viewing others returns `403`) | Enrolled class review (via LTI reviewer launch) | Class submissions | Community submissions | Platform submissions (with target community) |
| **My Skills Mastery** & claim **Open Badges 3.0** | Own | Own (if tenant evidence exists) | Own | Own | **Excluded** (tenant-only) |

### Courses, Studio & Content Authoring

| Capability / Route | `student` | `teaching_assistant` | `instructor` | `community_admin` | `system_admin` |
|---|---|---|---|---|---|
| **Courses** (`/courses`) navigation link & **Courses & Classes** tab | **No** | **No** | Full (own/created courses & classes) | Full (community) | Full (create/suspend communities) |
| **Scheduling & Accommodations** tab (`/courses` & `/instructor`) | **No** | **No** (hidden in UI & blocked) | Full (own classes) | Full (community) | Full |
| **Communities & Branding** tab (`/courses`) | **No** | **No** | **No** (hidden in UI; community management endpoints return 403) | Edit branding for own community (cannot create/suspend communities) | Create/suspend communities & edit any branding |
| **Studio** (`/studio`): **Topology Designer**, **Exercises & Guides**, **Probe Builder & Suites** | **No** | **No** | Full (community-scoped) | Full (community-scoped) | Full (requires target community for MCP) |
| Import Packet Tracer (`.pka`, `.pkt`, `.pkz`) & convert to lab/CEL | **No** | **No** | Yes | Yes | Yes |
| Publish to Platform Bundle Catalog & delete catalog bundles | **No** | **No** | **No** (can import copies only) | **No** (can import copies only) | **Yes** (`system_admin` only) |
| Approve Tier-3 `@sha256:` OCI grader images | **No** | **No** | **No** | **No** | **Yes** (`system_admin` only) |
| **Instructor Authoring MCP** (`/api/v1/mcp`) | **No** (`tools/list` filtered empty) | **No** (`tools/list` filtered empty) | Yes (with `mcp:*` scoped API key) | Yes (community-scoped) | Requires explicit target community (`X-Target-Community-Id` or `target_community_id`; untargeted returns `403`) |

### Live Classroom, Grading & Proctored Exams (`/instructor`)

| Capability / Panel | `student` | `teaching_assistant` | `instructor` | `community_admin` | `system_admin` |
|---|---|---|---|---|---|
| **Instructor** (`/instructor`) navigation link | **No** | **Yes** | **Yes** | **Yes** | **Yes** |
| **Live Class Wall**, **Help Queue** (`Claim & Jump`, `Resolve`), **Session screenshots** gallery | **No** | **Yes** (assigned classes) | **Yes** (assigned classes) | **Yes** (community) | **Yes** |
| **Shadow** (read-only) & **Take Control / Release Control** (non-exam only) | **No** | **Yes** (blocked during Exam Mode) | **Yes** (blocked during Exam Mode) | **Yes** (blocked during Exam Mode) | **Yes** (blocked during Exam Mode) |
| **Learning outcomes** & **Class Scoreboard** view | **No** | **Yes** (read-only) | **Yes** (can toggle scoreboard & view handle roster) | **Yes** (can toggle scoreboard & view handle roster) | **Excluded** from tenant scoreboard roster/handle endpoints |
| **Proctored Exams & Signed Evidence Bundles** (`ProctoredExamsPanel`) | **No** | **UI Visible / Write Blocked** (can list/view; create, edit, delete, and `Release Exam Grades` return `403 INSUFFICIENT_ROLE`) | **Yes** (own classes) | **Yes** (community) | **Yes** |
| **Exercise Lifecycle, Revisions & Fact-Based Regrade** (`ExerciseRevisionPanel`) | **No** | **UI Visible / Write Blocked** (can view revisions and class pins; pinning a class revision via **Pin Revision for Class**, publishing/archiving exercises, and applying regrades return `403 INSUFFICIENT_ROLE`) | **Yes** (own classes/exercises) | **Yes** (community) | **Yes** |
| **Integrity review queue** (`IntegrityReviewQueue`) | **No** | **No** (hidden in UI & blocked) | **Yes** | **Yes** | **Yes** |
| **Class Scheduling Policy**, **Student Accommodations**, **Interactive Worksheets & CTF Flags** (`WorksheetPanel`) | **No** (student takes worksheets in `/my-labs` & `/lab`) | **No** (hidden in UI & blocked for authoring/adjudication) | **Yes** | **Yes** | **Yes** |
| Grading score overrides & LTI 1.3 NRPS **Sync roster** | **No** | **No** | **Yes** (own classes) | **Yes** | **Yes** |
| Cross-team exercise approval (`/exercises/.../cross-team/approve`) | **No** | **No** | **No** (can configure draft) | **Yes (`community_admin` only)** | **No** (`community_admin` only) |

### Pods, Compute, LTI Administration & Analytics

| Capability / Route | `student` | `teaching_assistant` | `instructor` | `community_admin` | `system_admin` |
|---|---|---|---|---|---|
| **Pods** (`/pods`) navigation link | **No** | **No** | **Yes** | **Yes** | **Yes** |
| View pods, manage **Pod Access Control List (ACLs)**, **Instructor Checkpoints**, and **`Reset to Golden`** | **No** | **No** | **Yes** (own/accessible pods; `Reset to Golden` blocked in active Exam Mode) | **Yes** | **Yes** |
| **`Recover`** (`ERROR` pods), Pod CRUD (create/update/delete), persistence policy, pre-warming, sandbox quotas | **No** | **No** | **No** (`Recover` & pod CRUD return `403 INSUFFICIENT_ROLE`) | **Yes** (community pods; cannot create/mutate `MASTER` pods) | **Yes** (including `MASTER` pods & inline device materialization) |
| **Compute** (`/compute`) navigation link | **No** | **No** | **No** (hidden in nav; read-only API access to BYOI images & licenses only) | **Yes (Read-Only)** | **Yes (Full Read/Write)** |
| **Compute backends**, **Register image** (BYOI), compatibility rules, **Vendor Device Licenses** CRUD | **No** | **No** | Read-only API for BYOI images & licenses; backends blocked | **Read-Only** in `/compute` (backends, catalog, redacted license capacity; all writes return `403 INSUFFICIENT_ROLE`) | **Full CRUD** (`system_admin` only) |
| **LTI 1.3** (`/lti/dynamic-registration`): Dynamic Registration links & deployment bindings | **No** | **No** | **No** | **No** | **Yes (`system_admin` only)** |
| **Analytics** (`/analytics`): Usage & **Recordings** | **No** | **No** | **Yes** (usage & class recordings) | **Yes** (community-wide) | **Yes** (platform-wide) |
| **Showback**, **AI assistance budget**, **Tamper-Evident Audit Log**, `Verify audit chain` | **No** | **No** | Usage showback only (no AI budget/departmental showback/audit log) | **Yes** (community-scoped) | **Yes** (global & per-community) |
| Competency Frameworks JSON import (`Import Framework`) | **No** | **No** | **No** | **No** | **Yes (`system_admin` only)** |
| Tag skill statements, create/edit Open Badges achievement rules, revoke community credentials | **No** | **No** | **Yes** | **Yes** | **Excluded** (tenant-only; returns `403 INSUFFICIENT_ROLE`) |
| Packet Tracer evaluator pool & global platform settings (`bootstrap-admin`, feature flags) | **No** | **No** | **No** | **No** | **Yes (`system_admin` only)** |

---

## Understanding `system_admin` Tenant-Scoped Exclusions

Even though `system_admin` is the highest platform-level role, several endpoints intentionally reject `system_admin` calls to preserve tenant isolation and data integrity:

1. **Untargeted Instructor Authoring MCP calls (`/api/v1/mcp`):** A `system_admin` caller without an explicit community target (`X-Target-Community-Id` header or `target_community_id` parameter) is rejected with `403 INSUFFICIENT_ROLE`.
2. **Tenant-only competency tagging & Open Badges workflows:** `system_admin` imports global immutable competency frameworks, while tagging statements onto exercises/rubrics, creating Open Badges 3.0 achievement rules, claiming badges, and revoking community credentials require a tenant account (`instructor`, `community_admin`, or `student` for claiming).
3. **Cross-team exercise approval & scoreboard roster:** Approving cross-team exercises is restricted strictly to `community_admin`, and scoreboard handle registration/roster inspection require a tenant-scoped community member or staff role (`system_admin` is excluded).
4. **Federated SSO & LTI launches:** `system_admin` accounts cannot be entered through campus SSO or LMS LTI launches and must sign in locally with TOTP MFA.

## Related Pages

- [Welcome & Core Concepts](/getting-started/)
- [Instructor & TA Guide Overview](/instructor/)
- [Platform & Community Administrator Guide Overview](/admin/)
- [Troubleshooting & FAQs](/reference/troubleshooting-and-faq)
