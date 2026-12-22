# Packet Tracer Evaluation Modes, Mirrors & Data Retention Policies

This guide covers product-level administration choices for **Packet Tracer evaluation**, **offline Linux mirror governance**, **remote Grader Runner isolation**, and **community data-retention and export policies**.

::: info Web UI vs. CLI / Compose / Admin API Boundary
- **`[Web UI]`** `/courses` (**Communities & Branding**) configures per-community `Retention days` (`30`–`1095`), and `/analytics` exports Usage, Showback, Audit, and xAPI compliance data.
- **`[Admin API]`** & Compose profiles control optional Batfish (`--profile batfish`), optional licensed Packet Tracer evaluator pools (`--profile pt-grading` and `/api/v1/admin/packet-tracer/pool*`), offline Linux mirror validation, and xAPI/audit exports.
:::

## Choosing a Packet Tracer Evaluation Mode

LabsConnect `v2.3.0` provides two complementary paths for Packet Tracer (`.pka`, `.pkt`, `.pkz`) labs—a **vendor-free default** and an **optional licensed Packet Tracer 9.0 pool**:

| Capability | Vendor-Free Static + Batfish (`--profile batfish`) | Optional Licensed PT 9.0 Pool (`--profile pt-grading`) |
|---|---|---|
| **Vendor Binaries Required?** | **Zero** Cisco binaries or GPL libraries | Requires institutionally licensed Cisco Packet Tracer 9.0 media |
| **Decryption & Anti-Tamper Provenance** | Built-in clean-room decoder for PT 4.1–9.0 `.pka`/`.pkt`/`.pkz` (`PT[0]` scoped) | Same built-in provenance verification (`activity_uuid` + `assessment_tree_hash`) |
| **Static `<COMPARISONS>` Grading** | Built in by default (IOS hardening, routing, VLANs, ACLs, NAT, STP, HSRP, DHCP/wireless/dot1Q, IPv6, end-host services) | Supported |
| **Connectivity, Failover, `show`, DHCP & VoIP Probes** | Resolved vendor-free when `--profile batfish` is enabled (all 6 probe types) | Executed by PT evaluator pool |
| **Native Lab Conversion (`.clab.yml` / Proxmox + CEL)** | Built into `/studio` **Import** and `POST /api/v1/pt/convert-to-lab` | Optional (convert once and retire `.pka` dependency) |
| **Animated GUI Trace, Proprietary JS/IoT Scripts, Live SCCP** | Flagged as conversion warnings (not executed) | Supported by headless PT 9.0 evaluator |

### Option 1: Vendor-Free Static Grading & Optional Batfish (`--profile batfish`)

Out of the box, LabsConnect decrypts and grades `.pka`/`.pkt`/`.pkz` `<COMPARISONS>` rubrics with zero external services. To also resolve `<CONNECTIVITY_TESTS>`, routing/ACL reachability, `failover_uplink_shut`, mapped `show_command` checks, `dhcp_renew`, and `voip_phone_state` checks without Cisco binaries, enable the Apache-2.0 **Batfish** sidecar profile:

```bash
docker compose -f docker-compose.yml -f docker-compose.batfish.yml --profile batfish up -d
```

- Runs on an isolated internal network (`batfish_net`) with no internet egress and no Docker socket mounts.
- Unmapped arbitrary `show` commands fail closed (`501 BATFISH_PROBE_UNSUPPORTED`) rather than guessing results.
- Instructors can also convert `.pka`/`.pkt`/`.pkz` files directly into native Containerlab or Proxmox topologies and CEL rubrics in **Studio** (`/studio` → **Import**); see [Importing & Converting Packet Tracer Labs](/instructor/packet-tracer-import-and-conversion).

### Option 2: Optional Licensed PT 9.0 Evaluator Pool (`--profile pt-grading`)

Institutions that legally hold Cisco Packet Tracer 9.0 licenses for offline/headless assessment and require live Activity Wizard playback, proprietary scripting, or live SCCP packet emulation can deploy the dedicated evaluator host profile:

```bash
docker compose -f docker-compose.pt-host.yml --profile pt-grading up -d
```

- **Strict BYOI Policy:** LabsConnect distributes zero Packet Tracer binaries; institutions build `PT_EVALUATOR_IMAGE` privately from licensed media and deploy it on a dedicated host isolated from the control plane.
- **Hard 50-Submission Recycle Cap:** Each evaluator container processes at most `50` submissions (`PT_EVALUATOR_MAX_REUSE`, default `50`) before transitioning to `EXHAUSTED` and being replaced from the `WARM` pool (default min `3`, max `15`).
- **Pool Administration (`[Admin API]` — `system_admin` only):** Manage and inspect evaluators via `/api/v1/admin/packet-tracer/pool`:
  - List evaluator states (`WARM`, `BUSY`, `PAUSED`, `HEALTH_CHECK`, `EXHAUSTED`) and reuse counts.
  - Register, pause/unpause, transition states, or trigger pool recycling to purge `EXHAUSTED` instances and replenish `WARM` capacity.
- **Anti-Tamper Provenance:** Student submissions via `POST /api/v1/pt/submit` must include the `.pka`/`.pkt` archive bytes; LabsConnect verifies both `activity_uuid` and `assessment_tree_hash` before scoring (`422 PT_ACTIVITY_MISMATCH` on tampered weights or swapped files).

## Offline Linux Mirror Governance

Disconnected Linux and Red Hat lab pods must pull packages exclusively from governed internal `dnf` mirrors rather than public internet repositories. LabsConnect validates mirror declarations against institutional entitlement rules:

| Mirror Provider | Category | Governance Requirement |
|---|---|---|
| `rocky_linux` | Open RHEL-compatible | No Red Hat entitlement required |
| `almalinux` | Open RHEL-compatible | No Red Hat entitlement required |
| `fedora` | Open community Linux | No Red Hat entitlement required |
| `redhat_satellite` | Entitled Red Hat | Requires `https://` URL, non-empty `institutional_entitlement_ref`, and `agreement_attested: true` |
| `redhat_academy` | Entitled Red Hat | Requires `https://` URL, non-empty `institutional_entitlement_ref`, and `agreement_attested: true` |

- Attempting to register a `redhat_satellite` or `redhat_academy` mirror without an entitlement reference and attested agreement is rejected (`422 MIRROR_ENTITLEMENT_REQUIRED`).
- LabsConnect distributes zero proprietary Red Hat grading scripts.

### Workstation `lab` CLI Shim Enablement

For Linux performance-based labs, administrators can bake the standard-library trigger-only `lab` shim (`scripts/lab_shim.py` → `/usr/local/bin/lab`) into workstation templates and mint per-pod trigger tokens (`POST /api/v1/lab-shim/tokens`). Learners can then run `lab start`, `lab check`, `lab grade`, and `lab finish` inside the workstation terminal while all grading logic remains server-side.

## Remote Grader Runner Isolation Concept

For Linux Testinfra suites, Ansible idempotency checks, custom Tier-2/Tier-3 evaluation containers, and offline proctored-exam snapshot inspection, LabsConnect never mounts host container sockets on the control plane and never executes untrusted grading scripts inside control-plane worker processes.

Instead, when `GRADER_RUNNER_URL` is configured:

- Control-plane workers dispatch grading jobs over mutual TLS (`https://` with CA, hostname, and client-certificate verification) to a dedicated compute-side **Grader Runner** (`docker-compose.grader-runner.yml`).
- Control-plane secrets (database credentials, KEK, JWT keys, hypervisor tokens) are stripped before dispatch; the runner receives only sanitized target IPs, ephemeral per-pod SSH keys, and pre-collected facts.
- Each evaluation runs in an ephemeral rootless Podman container with dropped capabilities, read-only root filesystem, and bounded CPU/memory/PID limits attached only to the target pod's probe VLAN.
- If `GRADER_RUNNER_URL` is unset or unreachable, custom Testinfra/Ansible/OCI evaluations fail closed rather than falling back to local execution on the control plane.

## Community Data-Retention & Export Policies

### Setting Retention Windows (`[Web UI]` `/courses` & `[Admin API]`)

Each community defines a `retention_days` policy (`30` to `1,095` days; default `180`, or `365` for `system`):

- **`[Web UI]` (`/courses` → `Communities & Branding`):** Set **Retention days** when creating a new community (`system_admin`).
- **`[Admin API]`:** Update an existing community's retention window via `PATCH /api/v1/communities/{community_id}` (`{"retention_days": 365}`).
- **Class-Level Retention:** Instructors and administrators can also tune class-specific **Saved labs** retention and idle-suspend thresholds per class via `[Admin API]` so ephemeral saved disks reclaim automatically on schedule.

### Compliance & Institutional Data Exports

Administrators can export community records cleanly for institutional archiving, accreditation, or LMS audits:

| Export Type | Surface | Format & Scope |
|---|---|---|
| **Usage & Showback Reports** | `[Web UI]` `/analytics` (**Export CSV**, **Export Showback CSV**) or `[Admin API]` | Monthly CSV/JSON covering lab hours, compute, CML licenses, AI tokens/USD, and cloud spend |
| **Tamper-Evident Audit Logs** | `[Web UI]` `/analytics` (**Audit log** → **Verify audit chain**) or `[Admin API]` | Hash-chained audit entries (`tenant` or `system_admin` `global` scope) |
| **xAPI 1.0.3 Learning Records** | `[Admin API]` `/api/v1/xapi/statements/export` & `/api/v1/xapi/export` | JSON array, CSV, or NDJSON stream scoped to community |
| **Class Session Screenshots** | `[Web UI]` `/instructor` (**Session screenshots** → **Download ZIP**) | ZIP archive of student-captured console/desktop PNGs filtered by source or exercise |
| **Terminal Recordings** | `[Web UI]` `/analytics` (**Recordings** tab → `.cast`) | Decompressed asciinema v2 `.cast` files within active retention window |
| **Proctored Exam Evidence Bundles** | `[Web UI]` `/instructor` (**Proctored Exams & Signed Evidence Bundles** → **Download Evidence Bundle**) | Signed archive of exam submission evidence and integrity data |

## Next Steps

- Review security, audit verification, and FERPA anonymization in [Security, FERPA Privacy, Egress Policies, AI Budgets & Audit Logs](/admin/security-privacy-and-egress).
- Return to the [Platform & Community Administrator Guide Overview](/admin/).
