# Automated Grading, Custom Evaluations & Capstone Scoring

LabsConnect grades student work server-side and out-of-band—never inside a student's browser or VM—and delivers finalized scores to your LMS gradebook via LTI 1.3 Assignment and Grade Services (AGS 2.0).

## 1. Visual Probe Catalog & Live Rubrics `[Web UI]`

In **Studio** (`/studio`) → **Probe Builder & Suites** tab, instructors can build declarative rubrics without hand-writing JSON or CEL:

1. Under **Typed Probe Catalog Builder**, filter by **Probe category**:
   - **All categories**
   - **Linux / OS** (`file_exists`, `systemd_service`, `firewalld_rule`, `selinux_state`, `package_installed`, `mount_point`, `container_running`)
   - **Windows** (`windows_qga_probe` checks)
   - **Network** (routing, neighbor, interface, and connectivity checks)
   - **GRADER_PROBE** (student-inaccessible VRF `source_vlan` external probes)
2. Click **Add probe** on each check you want to include.
3. Under **2. Configure Rubric & Compile Assertions**:
   - Enter **Rubric name**, **Domain** (`network`, `linux_os`, `windows_os`, `custom`, `hybrid`), **Submission mode** (`FINAL_SUBMISSION` or `PROGRESSIVE`), and **Feedback policy** (`HINTS_ONLY`, `SCORE_ONLY`, or `FULL_REVEAL`).
   - On each added probe card, set **Task ID**, **Target node**, **Points**, and probe-specific parameters (comma-separated values or JSON arrays are supported for list parameters).
4. Click **Compile Rubric** to validate and preview the generated CEL rubric JSON.
5. Select the target **Exercise** and click **Save Live Rubric**.

### Anti-Gaming Defaults & Submission Modes

- **`FINAL_SUBMISSION`** *(default)* — Evaluates only when the student clicks **Submit for grading** (`lab grade`).
- **`PROGRESSIVE`** — Allows milestone **Check** (`lab check`) clicks outside proctored exams. When **Reboot Before Grade** is active, pre-reboot checks display `PROVISIONAL_PRE_REBOOT` and credit latches only after post-reboot submission.
- **`HINTS_ONLY`** *(default)* — Shows score and safe hints without leaking answer keys or raw outputs. **`SCORE_ONLY`** hides per-item hints/breakdowns (enforced automatically during proctored exams).

## 2. 3-Tier Custom Evaluation Suites & Dry-Run Gate `[Web UI]`

Below the probe catalog on **Studio** (`/studio`) → **Probe Builder & Suites**, create custom evaluation suites across three execution tiers:

| Tier & Format | Best Used For | Approval Required? |
|---|---|---|
| **Tier 1 · `declarative_yaml`** | Structured assertions evaluated in the sandbox | No (dry-run gate only) |
| **Tier 2 · `pytest_testinfra` / `pester_ps1`** | Python `testinfra` (Linux) or Pester v5+ (Windows) suites executed in the isolated compute grader runner | No (dry-run gate only) |
| **Tier 3 · `oci_grader_container`** | Custom immutable container image (`@sha256:...` digest) | **Yes** — Requires `system_admin` **Approve OCI** before dry-run or publishing |

### Mandatory Baseline-Fail / Reference-Pass Dry-Run Gate

Before a custom suite can be published for live student grading:

1. Enter a **Baseline pod ID** (unsolved pod — must fail at or below the suite threshold) and a **Reference pod ID** (solved pod — must pass `100%`).
2. Click **Run Dry-Run Gate**.
3. Once **Dry-Run Gate** shows **Verified** (and **OCI Approved** for Tier 3), click **Publish Suite**.

## 3. Rubric Versions & Fact-Based Regrade `[Web UI]`

When you update CEL expressions or point values on an already-used rubric, **Instructor** (`/instructor`) → **Integrity & revisions** → **Rubric Versions & Fact-Based Regrade** lets you regrade historical submissions without re-running VMs:

1. Select the **Exercise**, **Rubric**, and **Target Rubric Version**.
2. Enter an optional **Regrade Reason** and click **Preview Regrade** to compare **Before Score** vs. **After Score** across stored assertion facts.
   - Assertions whose `target`, `driver`, `command`, or `probe` changed retain their original score (`kept original (needs live data)`), and brand-new assertions lacking stored facts fail safely with `422 REGRADE_NEEDS_LIVE_DATA`.
3. Click **Confirm & Apply Regrade** and confirm in the modal dialog to save updated scores, refresh skill evidence, write audit entries, and re-enqueue LMS grade delivery.

## 4. Grade Overrides & LMS Delivery Retries `[Admin API / MCP]`

The following governance workflows are performed via the REST API (no standalone Web UI button exists on `/instructor`):

- **Score Overrides (`POST /api/v1/grading/override`):** Available to the class instructor, `community_admin`, and `system_admin` (TAs receive `403 INSUFFICIENT_ROLE`). Requires a mandatory written `reason` (at least 3 characters), preserves the original `raw_score` alongside `override_score`, logs an audit entry, and automatically pushes the updated score to the LMS.
- **Resilient LMS Grade Delivery (`GET /api/v1/grading/deliveries`, `POST .../retry`, `POST .../retry-bulk`):** LabsConnect retries failed LTI 1.3 AGS 2.0 deliveries automatically across 11 attempts spanning over 24 hours (`PENDING` → `IN_FLIGHT` → `RETRYING` → `DELIVERED` or `DEAD_LETTER`). If an extended LMS outage exhausts retries (`DEAD_LETTER`), trigger a single or bulk retry via API once the LMS is back online.

## 5. Linux, Red Hat & Windows Performance Assessments `[Admin API / MCP]`

- **Linux / Red Hat Assessments:** Support the trigger-only `lab` workstation shim (`lab start`, `lab check`, `lab grade`, `lab finish`) with live workspace progress sync, QEMU Guest Agent (`proxmox_qga`) + management SSH fallback, two-phase **Reboot Before Grade** (`reboot_before_grade: true`, `150s` default timeout) checking `multi-user.target` (catching `emergency.target` failures), and **RH294/RHCE Ansible Idempotency** (`driver: "ansible_verify"`, enforcing clean-slate precondition + Run 1 `changed > 0` + Run 2 `changed == 0`). Offline Linux labs must use your entitled Red Hat Satellite/Academy mirror or open-source Rocky/AlmaLinux/Fedora mirrors.
- **Windows Assessments:** Inspect guests via QEMU Guest Agent (`powershell.exe -EncodedCommand`) with WinRM over HTTPS (`5986/TCP`) fallback, stream **Pester v5+** suites ephemerally, and enforce **Ordered Reboot Waves** (`reboot_waves`, e.g., Wave 1 Domain Controllers `240s` waiting on `NTDS`, `Netlogon`, `DNS` before Wave 2 member servers/workstations `150s`).
- **Interactive Windows Desktop Session Verification:** For per-user Group Policy, mapped drive, or logon script checks that cannot be observed in Windows Session 0, enable opt-in `windows_interactive_session` / `windows_user_check` checks (`opt_in: true`) to run `folder_redirection`, `mapped_drives`, and `logon_script_artifacts` checks inside the user's interactive desktop session using ephemeral per-run credentials that are scrubbed and removed automatically.
- **High-Stakes Offline Snapshot Inspection:** In `exam_mode`, both Linux and Windows assessments support read-only hypervisor disk snapshot inspection (`offline_snapshot_verify: true`) outside guest OS control.

## 6. Capstone Scoring, Assertion Packs, Failover & Reports `[Admin API / MCP]`

Complex multi-week capstone labs use the following API-authored features (combine with **Extra Credit Cap** in `/courses` for `>100%` totals):

- **Capstone Rich Task Kinds:** Each assertion in a rubric can declare `task_kind`:
  - `standard` *(default)* — Contributes to `max_score`.
  - `extra_credit` — Adds bonus points without inflating `max_score` (capped at `100%` unless the class enables **Allowed (>100%)** on `/courses`).
  - `penalty` — Deducts points on failure (`penalty_on: "fail"`) or prohibited match (`penalty_on: "pass"`), floored at `0.00`.
  - Supports five per-item states: `PASSED`, `FAILED`, `PARTIAL`, `NOT_CHECKED`, and `NEEDS_INSTRUCTOR_REVIEW` (which records `review_flags` and holds LMS gradebook passback at `PendingManual` until you apply an override).
- **Diagnostic Dry-Runs (`POST /api/v1/grading/rubrics/{rubric_id}/diagnostic-run`):** Instructors and TAs can test full or subset `task_ids` against a pod (`diagnostic_only: true`) returning `PARTIAL — NOT A GRADE` without consuming attempts or touching gradebooks/analytics.
- **Composable Carry-Forward Assertion Packs (`POST/GET /api/v1/grading/assertion-packs`):** Publish versioned, immutable `pack_key` assertion bundles and reference pinned versions via `includes: [{"pack_key": "...", "version": 1}]` in downstream capstone rubrics.
- **Multi-Phase Destructive Failover Grading:** Declare ordered `failover_phases` (`baseline` → `fault_inject` / `node_shutdown` / `link_down` → `failover_verify` → guaranteed `cleanup`) so HA/failover rubrics test real convergence and always restore links/nodes in `finally`.
- **Due-Date Persistent Pod Snapshots (`POST/GET /api/v1/classes/{class_id}/due-date-snapshots` & `.../grade-clone`):** Schedule or capture class-wide snapshots of `PERSISTENT_RETAIN` pods (`mode: "schedule"` or `"capture_now"`) and run destructive failover grading against isolated ephemeral clones without disrupting students' live persistent pods.
- **Capstone Report Uploads (`.docx` / `.pdf`) & Draft Approval:** Students and instructors attach `.docx`/`.pdf` reports via `POST /api/v1/submissions/{id}/reports` (`25 MiB` max). LabsConnect extracts deterministic facts (`word_count`, `headings`, `has_toc`, `figure_caption_count`, `keyword_hits`) plus instructor-only document authorship metadata (`instructor_traces_json`, hidden from students and AI prompts), and holds `draft_feedback_html` until an instructor approves it via `POST .../approve-feedback`.
- **FERPA Submission Anonymizer (`POST /api/v1/classes/{class_id}/submissions/export-anonymized`):** Exports an anonymized ZIP archive replacing student PII across filenames, text, `.docx`, `.pdf`, and `.pkt`/`.pka`/`.pkz` files with pseudonymous `acct_<account_id>` labels, and runs a post-redaction residual scanner (`X-LabsConnect-Warning: ANONYMIZATION_RESIDUAL_DETECTED` if any partial match remains for manual review).
