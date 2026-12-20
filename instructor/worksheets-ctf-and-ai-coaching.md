# Worksheets, CTF Challenges, AI Coach & MCP Authoring

Combine standalone interactive worksheets and Capture-The-Flag (CTF) challenges with guardrailed AI coaching and external AI lab authoring over the LabsConnect Model Context Protocol (MCP) server.

## 1. Interactive Worksheets & CTF Flags `[Web UI]` + `[Admin API / MCP]`

### Creating Worksheets & Adding Questions `[Web UI]`

Open **Instructor** (`/instructor`) → **Exams & policies** focus → **Interactive Worksheets & CTF Flags** (visible to instructors and administrators; hidden from Teaching Assistants):

1. Fill in **Worksheet title**, optional **Exercise (optional)** link (`Standalone (no exercise)` or an existing lab), **Feedback policy** (`HINTS_ONLY`, `SCORE_ONLY`, or `FULL_REVEAL`), and **Max attempts** (`1`–`100`).
2. Click **Create Worksheet**.
3. Under the question builder row, enter **Question text**, choose **Question type**, set **Max score**, enter **Correct answer / Flag template** (for example, <code v-pre>FLAG{{{flag}}}</code> on `flag` questions, or an evaluation prompt on `reflection` questions), and click **Add Question**.

> **Web UI vs. API/MCP Question Types:**
> - **Selectable in the `/instructor` Web UI dropdown (8 types):** `short_answer`, `flag (CTF)`, `ip_address`, `ip_range`, `mac_address`, `numeric`, `yes_no`, and `reflection (AI)`.
> - **Authored via REST API (`POST /api/v1/worksheets/{id}/questions`) or MCP (`draft_worksheet`) and rendered for students in the UI:** `multiple_choice`, `multiple_select` (with optional `allow_partial_credit`), `table_entry` (multi-cell addressing tables), and `command_output` (CLI output matched against regex `key_patterns`).

### How CTF Flags & Anti-Gaming Work

- **Per-Student Deterministic Flags (`flag`):** Every student receives a unique, non-shareable HMAC-SHA256 flag derived from their class, account, exercise, and question ID. Submitting another student's flag awards `0` points.
- **Anti-Gaming Defaults:** When `Max attempts > 1`, per-item correctness for `multiple_choice` and `multiple_select` is withheld until the student's final attempt. Drafts save without locking; **Finalize & Submit** locks the attempt (`409 SUBMISSION_FINALIZED` on further edits).

### Reviewing & Adjudicating Quarantined or Reflection Answers `[Web UI]`

Open-ended `reflection` answers are evaluated by the prompt-injection-hardened AI grader (when enabled and within budget). If an answer triggers prompt-injection protection (`FLAGGED_FOR_REVIEW`) or hits your community's monthly AI budget cap (`AI_BUDGET_EXCEEDED`), deterministic questions are still graded immediately while that answer enters `PENDING_REVIEW` (`PendingManual` in the LMS gradebook).

To adjudicate:
1. Select the submission button (`Sub #<id> (<status>)`) in **Interactive Worksheets & CTF Flags**.
2. Inspect the student's response, enter the **Adjudication score** and **Adjudication reason**, and click **Adjudicate**.
3. Once all pending items are adjudicated, the submission recalculates its total score and transitions to `FINALIZED` (pushing `FullyGraded` to the LMS).

## 2. Class Scoreboards, Service Uptime & Cross-Team Ranges `[Web UI]` + `[Admin API / MCP]`

### Pseudonymous Class Scoreboard `[Web UI]`

Open **Instructor** (`/instructor`) → **Outcomes & scoreboard** focus → **Class Scoreboard**:

- Scoreboards are **disabled by default**. Instructors and community administrators can click **Enable Scoreboard** / **Disable Scoreboard**.
- Students choose an opt-in handle in **Lab Workspace** (`/lab`) or **My Labs** (`/my-labs`). Peer views never expose real names, usernames, or emails.
- Instructors and administrators can click **Show instructor handle roster** to inspect the private handle-to-student mapping.

### Service Uptime & Cross-Team Exercises `[Admin API / MCP]`

- **Periodic Service Uptime Scoring (`POST /api/v1/exercises/{id}/scored-services`):** Register `http`, `https`, `tcp`, or `dns` probes with a `source_vlan` (`1`–`4094`), `interval_seconds` (`10`–`3600`), and `points_per_check`. Probes run strictly out-of-band from the student-inaccessible `GRADER_PROBE` node.
- **Confined Cross-Team Ranges (`PUT /api/v1/exercises/{id}/cross-team`):** Configures isolated RFC 1918 inter-team attack/defense segments (`allow_campus_route = false`, `allow_internet_egress = false`, `default_action: "DROP"`). Cross-team exercises **cannot be scheduled until a `community_admin` approves them** (`POST .../cross-team/approve`).

## 3. Break-Fix Fault Injection & Parameterized Labs `[Admin API / MCP]`

Both break-fix fault catalogs and deterministic per-student parameterization are configured via the REST API (mark **Parameterized** in `/studio` → **Exercises & Guides**, then attach schemas and faults via API):

- **Break-Fix Fault Catalog (`POST /api/v1/fault-catalog`, `POST /api/v1/pods/{id}/faults/inject`):** Supports 5 sandboxed injection methods executed via the isolated remote runner (`cli_commands`, `ansible_playbook`, `linux_systemd`, `network_impairment`, `config_patch`). Faults inject automatically at pod boot in deterministic per-student order (or manually by an instructor) and are verified by `verification_cel` during live grading.
- **Deterministic Parameterization (`POST /api/v1/exercises/{id}/parameters/preview`, `POST /api/v1/pods/{id}/parameters`):** Generates reproducible per-student values (`rfc1918_subnet`, `rfc1918_ip`, `vlan_id`, `bgp_asn`, `ospf_area`, `ospf_process_id`, `port`, `integer`, `hostname`, `password`, `choice`) plus CTF <code v-pre>{{ flag }}</code> variables for Jinja2 startup config templates, lab guides, and live rubric `params` evaluation.

## 4. Guardrailed In-Lab AI Assistant & Post-Attempt Guidance `[Admin API / MCP]`

The **AI Assistant** drawer (`In-Lab Coach` and `Post-Attempt Guidance`) in **Lab Workspace** (`/lab`) is **disabled by default** for every class until an instructor or `community_admin` enables it via API:

- **Enable / Configure per Class (`GET/PUT/PATCH /api/v1/classes/{id}/assistant-settings`):** Toggle `lab_assistant_enabled` (in-lab coaching) and `post_attempt_guidance_enabled` (remediation summary after a graded attempt). Both are automatically disabled during Proctored Exam Mode.
- **Inspect Transcripts (`GET /api/v1/classes/{id}/assistant-transcripts`):** Class instructors and `community_admin`s can audit all student-assistant Q&A transcripts for their class.
- **Reference-Pod Assertion Suggestions (`POST /api/v1/grading/assertion-suggestions`):** Compares baseline vs. solved reference pod snapshots/facts to suggest strictly advisory (`auto_activated: false`) CEL assertions for new rubrics.

## 5. Instructor Authoring MCP Server (`/api/v1/mcp`) `[Admin API / MCP]`

External AI clients such as **Claude Code** and **Cursor** can connect to LabsConnect over **Streamable HTTP / SSE** at `https://<base-domain>/api/v1/mcp` to inspect assessments, author drafts, validate rubrics, and publish with human-in-the-loop confirmation.

### Authentication, Scopes & Role Rules

- Authenticate using a scoped API key issued via `POST /api/v1/api-keys` in the **`X-API-Key`** or **`Authorization: ApiKey <key>`** header (query-string tokens are always rejected).
- Calling `initialize` returns an **`Mcp-Session-Id`** header bound to your account, community, and API key; include it on subsequent `POST`, `GET` (SSE), and `DELETE` requests.
- **`system_admin` Tenant Targeting:** Untargeted `system_admin` calls fail with `403 INSUFFICIENT_ROLE`; pass **`X-Target-Community-Id`** or `params.target_community_id` to bind a single target community.
- **Students and Teaching Assistants** are blocked from all 12 authoring/inspection tools (`403 INSUFFICIENT_ROLE`).

### Complete MCP Authoring Tool & Scope Reference (12 Tools)

| Scope | MCP Tool Name | Purpose |
|---|---|---|
| `mcp:labs:write` | `draft_pod_type` | Create a new versioned logical topology (Pod Type) without mutating existing versions. |
| `mcp:labs:write` | `draft_realization_profile` | Bind logical topology nodes to backend images (`proxmox_vm`, `cml2`, `containerlab`, `physical_rack`, `hybrid`, `lightweight_workstation`). |
| `mcp:labs:write` | `draft_exercise` | Create a new `DRAFT` exercise or a new exercise revision draft without altering `PUBLISHED` versions in place. |
| `mcp:labs:write` | `draft_worksheet` | Draft a decoupled worksheet and rich questions (`short_answer`, `multiple_choice`, `multiple_select`, `numeric`, `ip_address`, `ip_range`, `mac_address`, `table_entry`, `command_output`, `yes_no`, `reflection`, `flag`). |
| `mcp:labs:write` | `convert_packet_tracer_to_draft` | Convert `.pka`/`.pkt`/`.pkz` into a Containerlab/Proxmox topology, starter config templates (`PT[1]` only), and CEL assertions (with optional `create_draft_topology: true`). |
| `mcp:assessments:write` | `draft_rubric` | Create a live grading rubric or new rubric version snapshot with CEL assertions. |
| `mcp:assessments:write` | `draft_custom_eval_suite` | Draft a versioned `declarative_yaml`, `pytest_testinfra`, `pester_ps1`, or `oci_grader_container` suite. |
| `mcp:assessments:write` | `draft_exam_configuration` | Draft an exam configuration for an exercise and class (secrets omitted from responses). |
| `mcp:assessments:write` | `inspect_assessment` | Inspect exercise revisions, rubrics, worksheets, and exam settings (all encrypted keys/secrets stripped). |
| `mcp:assessments:write` | `validate_authoring_draft` | Validate CEL expressions in the isolated sandbox evaluator, lab guide tokens, topology compatibility, and optional reference-pod dry-runs (`run_reference_pod_dry_run: true`). |
| `mcp:publish` | `preview_publish_draft` | Compute a before/after diff summary and issue a single-use, time-bounded `confirmation_token` (60–1800 seconds). |
| `mcp:publish` | `publish_draft` | Publish/promote a `DRAFT` `exercise`, `exercise_revision`, `rubric_version`, or `exam_configuration` only after consuming a valid `confirmation_token` (`409 MCP_CONFIRMATION_REQUIRED` / `MCP_CONFIRMATION_EXPIRED` otherwise). |

> **Read-Only Companion Tools:** Read-only API keys with `pods:read`, `reservations:read`, `grading:read`, or `courses:read` can also call `list_pods`, `get_pod_info`, `list_reservations`, `get_lab_progress`, `list_courses`, `get_exercise_guide`, and `list_assistant_transcript` over the same `/api/v1/mcp` endpoint.

Every authoring call, validation, publish preview, and confirmed publish is recorded in the tamper-evident community audit log.
