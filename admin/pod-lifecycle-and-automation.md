# Pod Lifecycle, Persistent Pods, Storage Pacing & Batch Automation

Administrators manage day-to-day pod inventory, recovery, checkpoints, ACLs, pre-warming, and sandbox quotas in the Web UI, while bulk teardown, storage pacing, node drains, rebalances, orphan sweeps, and cross-team range approvals run through the CLI and Admin API.

::: info Web UI vs. CLI vs. Admin API Boundary
- **`[Web UI]`** `/pods` (**Lifecycle and pod manager**) gives `community_admin` and `system_admin` full pod recovery, **Reset to Golden**, **Persistence policy**, **Instructor Checkpoints**, **Pod Access Control List (ACLs)**, **YAML Job Wizard (Dry Run)**, **Predictive Class Pre-Warming Schedules**, and **Student Sandbox Quotas**. (`instructor` accounts can only view assigned pods, manage ACLs/checkpoints, and run **Reset to Golden**.)
- **`[CLI]`** `labsconnect lifecycle delete` performs dry-run-default bulk pod deletion and guarded live teardown.
- **`[Admin API]`** manages `always_available` persistent pods, `MASTER` pods, parallel YAML/JSON cloning, idempotent roster assignment, batch pod transitions, storage pacing, node drains, explicit cluster rebalancing, Proxmox orphan/lock/template cleanup, and cross-team exercise approval (`community_admin` only).
:::

## Managing Pod Inventory, Checkpoints, ACLs & Pre-Warming (`[Web UI]` `/pods`)

![LabsConnect Lifecycle and pod manager page showing Pod inventory table, state filter, selected pod Controls, persistence policy, checkpoints, and ACLs](/screenshots/admin-pods.png)

*The **Lifecycle and pod manager** (`/pods`) showing three demo pods (`demo-linux-pod-01`, `demo-linux-pod-02`, `demo-win11-pod-01`), persistence controls, checkpoints, and Pod Access Control Lists (ACLs).*

1. Open **Pods** (`/pods`) from the top navigation bar.
2. Filter the **Pod inventory** table:
   - Use **Canonical State** (`All states`, `OFFLINE`, `PROVISIONING`, `ONLINE`, `CONFIGURING`, `ACTIVE`, `TERMINATING`, `ERROR`, or `MAINTENANCE`).
   - Click **Maintenance window** in the header to toggle quickly to pods in `MAINTENANCE` state (click again to restore all states).
3. Run per-pod recovery or reset actions in the table:
   - **Recover** *(appears on `ERROR` pods for `community_admin` and `system_admin`)* — Recovers the pod back to a clean operational state.
   - **Reset to Golden** — Click and confirm in the dialog to discard runtime changes and revert the pod to its `GOLDEN` baseline snapshot.
4. Click any pod name in the table to open its **Controls** panel on the right:
   - **Persistence policy:** Choose `EPHEMERAL`, `PERSISTENT_RESET`, or `PERSISTENT_RETAIN` and click **Save policy**.
   - **Instructor Checkpoints:** Enter a snapshot name (within the pod's `max_snapshots` limit) and click **Checkpoint**, or click **Remove** and confirm to delete an existing checkpoint.
   - **Pod Access Control List (ACLs):** Select principal type (`account`, `class`, or `team`), enter the principal ID, choose permission (`view`, `reserve`, `control`, or `admin`), and click **Grant ACL**. Click **Revoke** and confirm to remove an entry.
5. Validate bulk job specs locally in **YAML Job Wizard (Dry Run)**:
   - Edit the YAML snippet and click **Run dry run** to preview the affected pod range and confirm zero conflicts before running bulk jobs via the CLI or Admin API.
6. Configure **Predictive Class Pre-Warming Schedules** and **Student Sandbox Quotas** at the bottom of `/pods` (see [Class Policies, Accommodations, Pre-Warming & LMS Integration](/instructor/scheduling-accommodations-and-lms) for schedule fields).

## Enabling Always-Available Persistent Pods (`[Admin API]`)

Reservation-free **always-available persistent pods** allow individual learners to open **Lab Workspace** (`/lab`) and click **Launch Pod** at any time without booking a calendar slot or consuming class reservation quotas.

### Eligibility Rules & Configuration

A pod qualifies as always-available only when **all** of the following hold:

- `always_available` is `true` (via `POST /api/v1/pods`, `PATCH /api/v1/pods/{pod_id}`, or `PUT /api/v1/pods/{pod_id}/always-available`).
- `persistence_policy` is `PERSISTENT_RETAIN`.
- `assigned_account_id` is set to a single student (never team-assigned; `assigned_team_id` must be unset).
- `retain_until` is set to a future timestamp.

When enabled, LabsConnect automatically wakes hibernated or stopped pods when the learner returns, applies class idle-warning and deep-idle reclamation policies, and queues launches into the FIFO capacity queue if cluster resources are temporarily full.

## Protected `MASTER` Pods, Parallel Cloning & Roster Assignment (`[Admin API]`)

### `MASTER` Pods (`/api/v1/master-pods`)

- **Create (`system_admin` only):** `POST /api/v1/master-pods` creates a protected golden source pod (`pod_role: "MASTER"`), tags its hypervisor VMs with `lc-master`, and ensures a `GOLDEN` snapshot exists.
- **Deletion Protection:** Standard pod deletion and bulk lifecycle deletion never destroy `MASTER` pods (`409 MASTER_POD_PROTECTED`, or automatically listed under `skipped_master_pods`). To intentionally remove a `MASTER` pod, a `system_admin` calls `DELETE /api/v1/master-pods/{pod_id}` with an exact `confirm_hostname` matching `BASE_DOMAIN`.

### Parallel Bulk Cloning (`POST /api/v1/lifecycle/clone`)

Clone up to `200` pods in parallel from a verified `MASTER` pod using JSON fields or `spec_yaml` (`master_pod_id` or `master_pod_name`, `pod_name_prefix` or `pod_names`, `count`, `start_index`, `pod_role`, `persistence_policy`, `assigned_class_id`, `encap_type` `vlan`/`qinq`/`vxlan`, `max_concurrency`, `create_golden_snapshot`, `preserve_macs`, and `dry_run`).

- Pre-existing pods with matching names are skipped safely on reruns without modification.
- If a cloned pod fails backend completeness verification, LabsConnect first attempts single-VM repair, then up to 2 full pod replacements, and marks unrecoverable pods `ERROR` after cleaning up leftover disks—never leaving incomplete pods in `ONLINE`.

### Idempotent Roster Assignment (`POST /api/v1/lifecycle/assign`)

Synchronize pod ACLs and ownership against active class enrollments across three modes:

- `OPEN_SHARED` — Grants class-level access across active community classes and clears single-class/student locks.
- `CLASS_SHARED` — Binds target pods to a single `class_id` and removes stale ACEs.
- `PERSISTENT_1TO1` — Deterministically maps active enrolled students 1:1 to pods with `PERSISTENT_RETAIN` and `retain_until`, preserving valid assignments across reruns and removing dropped students.

### Batch State Transitions (`POST /api/v1/pods/batch-transition`)

Execute `online`, `offline`, `reset`, or `maintenance` across up to `200` pods (`pod_ids`, `force`, `max_concurrency`) with per-pod error isolation so a single pod fault never aborts sibling pods.

## Bulk Pod Deletion (`[CLI]` `labsconnect lifecycle delete` & `[Admin API]`)

Both `labsconnect lifecycle delete` (`[CLI]`) and `POST /api/v1/lifecycle/delete` (`[Admin API]`) **default to `dry_run=true`**, returning an exact impact plan (`pods_to_delete`, `vm_ids`, `skipped_master_pods`, `blocked_active_reservations`) with zero database or hypervisor mutations.

### CLI Walkthrough (`[CLI]`)

```bash
# 1. Inspect impact plan (safe dry-run default — zero mutations)
labsconnect lifecycle delete -f jobs/delete_job.yml --json-output

# 2. Optional 24-hour soft-delete quarantine before disk removal
labsconnect lifecycle delete -f jobs/delete_job.yml \
  --execute \
  --confirm-hostname "labs.college.edu" \
  --quarantine-hours 24

# 3. Execute live teardown targeting a community and class
labsconnect lifecycle delete \
  --community networking-dept \
  --class-id 12 \
  --execute \
  --confirm-hostname "labs.college.edu"
```

### Live Deletion Safeguards

- **Role Gate:** Restricted to `community_admin` (own community) and `system_admin`.
- **Hostname Confirmation:** Passing `--execute` requires `--confirm-hostname` matching the server's configured `BASE_DOMAIN` (fail-closed if mismatched or unset).
- **Active Reservation Guard:** Refuses deletion if any target pod has a `SCHEDULED`, `INITIALIZING`, `ACTIVE`, or `POSTING` reservation (`--force` override is `system_admin` only).
- **Honest Failure Reporting:** `MASTER` pods are always skipped; any backend teardown error marks the pod `ERROR` with exact `last_error` details rather than masking partial failures.

## Storage Pacing, Node Drain, Rebalance & Orphan Sweeps (`[Admin API]`)

### Per-Storage Pacing Settings (`system_admin`)

Prevent clone/delete bursts from saturating shared storage pools (such as Ceph RBD or shared NFS):

- `GET /api/v1/compute-backends/{backend_id}/storage-settings` — List storage pacing rules.
- `PUT /api/v1/compute-backends/{backend_id}/storage-settings/{storage_name}` — Set `disk_budget` (`1`–`256`, default `12`) and `stagger_interval_ms` (`0`–`60000`, default `300`).
- `DELETE /api/v1/compute-backends/{backend_id}/storage-settings/{storage_name}` — Revert to platform defaults.
- **Unified Budget & Timeout Exclusion:** Clones, warm pools, reservation starts, and reservation teardowns share the same per-storage disk budget. Jobs waiting on storage enter `WAITING_FOR_STORAGE`, and wait time is excluded from initialization retry limits and stuck-reservation reapers. Template base-disk destroys are capped at half the pool's `disk_budget`.
- **Per-Job Overrides:** `system_admin` operators may pass `pacing_override` (`{"disk_budget": N, "stagger_interval_ms": M}`) and `first_wave_only: true` on `/api/v1/lifecycle/clone` or `/delete` (repairs and orphan sweeps revert to normal pacing when `first_wave_only` is enabled).

### Node Drain, Failure Recovery & Explicit Rebalance (`system_admin`)

LabsConnect treats Proxmox clusters as placement-independent: a `host_group` mismatch is only advisory, and LabsConnect **never** automatically migrates VMs back when a node returns `ONLINE`.

- **Node Drain (`POST /api/v1/lifecycle/drain`):** Verifies capacity across remaining `ONLINE` nodes, sets the target node to `MAINTENANCE`, and live-migrates running VMs off the node (supports `dry_run`, `with_local_disks`, `max_concurrency`, `verify_link_continuity`).
- **Explicit Rebalance (`POST /api/v1/lifecycle/rebalance`):** Audits and migrates VMs back to healthy `ONLINE` nodes in their designated `host_group` (`online: true` for live migration, `dry_run: true` to preview).
- **Node Status & Health Probe (`PATCH /api/v1/compute-backends/{backend_id}/nodes/{node_name}` & `POST /api/v1/compute-backends/{backend_id}/nodes/health-probe`):** Mark nodes `ONLINE`, `OFFLINE`, or `MAINTENANCE`, or run automated node failure detection and recovery (`auto_recover: true`) without disrupting pods on healthy nodes.

### Proxmox Orphan Sweeps, Stale Locks & Template Destruction (`system_admin`)

- **Two-Pass Orphan Sweep (`POST /api/v1/lifecycle/proxmox/orphan-sweep`):** Runs automatically after clone/delete jobs and on demand. Waits 10 seconds before deleting confirmed orphan template-child volumes or small orphans (`<= 4 MiB`), never deletes active parent/base images, and reports larger unattributed volumes for manual review.
- **Stale Lock Report (`GET /api/v1/lifecycle/proxmox/stale-locks`):** Reports VMs holding Proxmox locks (`clone`, `backup`, `migrate`, `snapshot`) with no matching running cluster task so operators can inspect safely.
- **Confirmed Template Destruction (`POST /api/v1/lifecycle/proxmox/templates/destroy`):** Automatically clears orphaned child volumes, refuses to delete templates with live blocking VMs (`409 DESTROY_BLOCKED_BY_VMS`), and requires both `confirm_delete_blocking_vms: true` and an explicit list of every live `confirmed_blocking_vmids` before proceeding.

## Cross-Team Exercise Approval (`[Admin API]` — `community_admin` only)

For multi-team cyber defense or adversarial exercises:

1. An instructor or `community_admin` configures cross-team network confinement (`PUT /api/v1/exercises/{exercise_id}/cross-team`). Any edit clears prior approval so scheduling remains blocked until reviewed.
2. Strictly a **`community_admin`** in that community approves the exercise (`POST /api/v1/exercises/{exercise_id}/cross-team/approve`) after reviewing confinement rules (`GET /api/v1/exercises/{exercise_id}/cross-team/confinement`). `system_admin` accounts are excluded from tenant cross-team approval.
3. To halt scheduling for an approved cross-team range, a `community_admin` calls `POST /api/v1/exercises/{exercise_id}/cross-team/revoke`.

## Next Steps

- Monitor capacity, audit trails, AI spend, and privacy controls in [Security, FERPA Privacy, Egress Policies, AI Budgets & Audit Logs](/admin/security-privacy-and-egress).
- Configure compute backends and graphics baselines in [Compute Backends, BYOI Image Catalog & Vendor Licenses](/admin/compute-backends-and-byoi).
