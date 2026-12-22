# Glossary

Plain-language definitions of terms used throughout LabsConnect `v2.3.0`.

---

## A

**Accommodations (Student Accommodations)**
Confidential, class-specific adjustments configured by an instructor or administrator granting a student a time multiplier (`1.00`–`3.00`x) and/or extra grading attempts (`0`–`10`) without storing medical or diagnostic reasons. See [Class Policies, Accommodations, Pre-Warming & LMS Integration](/instructor/scheduling-accommodations-and-lms).

**AGS (Assignment and Grade Services)**
The LTI 1.3 standard used by LabsConnect to automatically deliver graded lab, worksheet, and exam scores back to an LMS gradebook (including `PendingManual` status when instructor review is required).

**Always-Available Pod**
An individual persistent pod (`PERSISTENT_RETAIN` with a future retention date) configured so an assigned student can click **Open lab** directly in **Lab Workspace** (`/lab`) without scheduling a reservation slot. Idle always-available pods hibernate or shut down cleanly and auto-wake on return.

**Audit Chain (Tamper-Evident Audit Log)**
A chronological, SHA-256 hash-chained log of security, administrative, grading, and classroom control events viewed in **Analytics** (`/analytics`), where administrators can click **Verify audit chain** to confirm log integrity.

---

## B

**Batfish**
An optional open-source (Apache 2.0) static network verification engine (`--profile batfish`) used by LabsConnect for vendor-free verification of Packet Tracer and network topologies—supporting `ping`, `tracert`, `show_command`, `dhcp_renew`, `voip_phone_state`, and `failover_uplink_shut` probes.

**BYOI (Bring Your Own Image)**
LabsConnect's image governance model: LabsConnect ships zero proprietary vendor OS binaries. System administrators register institutionally licensed virtual device images in **Compute** (`/compute`) with SHA-256 digests, Guest OS classes (`WINDOWS`, `LINUX`, `BSD_APPLIANCE`, or `ABSENT`), and institutional EULA attestation.

---

## C

**Canonical Pod States**
The eight lifecycle states tracked for every pod in **Pods** (`/pods`): `OFFLINE`, `PROVISIONING`, `CONFIGURING`, `ONLINE`, `ACTIVE`, `TERMINATING`, `MAINTENANCE`, and `ERROR`.

**CEL (Common Expression Language)**
A fast, side-effect-free expression language used to evaluate automated grading rubric assertions against facts collected from lab devices or converted Packet Tracer configurations.

**CML2 (Cisco Modeling Labs 2.7+)**
An optional compute backend driver enabling LabsConnect to realize topologies on institutional Cisco Modeling Labs servers.

**Community**
An isolated tenant workspace (such as a campus, department, or training program) with its own slug, optional dedicated hostname, branding, users, courses, pods, and egress policies.

**Containerlab**
An open-source container-based network topology runner supported as a realization backend (`containerlab`) for fast, lightweight network labs and converted Packet Tracer topologies.

---

## D

**Deep Linking (LTI 1.3 Deep Linking 2.0)**
The LMS assignment-picker workflow (`/deep-linking`) where instructors select one or more LabsConnect exercises, set points and launch targets, and return signed links directly into Canvas, Moodle, or Blackboard modules.

**Desktop Policy (Clipboard & File Transfer Policy)**
A hierarchical security policy (`Exam mode override` > `Class policy` > `Exercise policy` > `Pod type policy` > `Default`) controlling **Paste In**, **Copy Out**, and **File Transfer** inside **Graphical Desktop (`/desktop/`)** sessions.

**Dry-Run Gate**
A mandatory validation step before publishing a **Custom Evaluation Suite** in **Studio** (`/studio`): the suite must fail on an unconfigured **Baseline pod** and pass 100% on a **Reference pod**.

---

## E

**Evidence Bundle**
A cryptographically signed archive generated for **Proctored Exam Mode** submissions containing the submission record, rubric facts, timestamps, and optional desktop recording metadata for academic integrity auditing.

---

## F

**Fabric Domain**
A shared Layer 2 / VXLAN network transport domain linking compute backends and physical racks so multi-host lab topologies pass VLAN and trunk traffic transparently.

**FERPA Submission Anonymizer**
An instructor/administrator export feature that strips personally identifiable student fields from grading submissions and artifacts before sharing or external evaluation.

---

## G

**Golden Snapshot (`GOLDEN`)**
The clean, baseline snapshot of a pod's virtual disks and device configs. Instructors and administrators can revert a pod to its baseline via **Reset to Golden** in **Pods** (`/pods`).

**GRADER_PROBE**
One of the 10 canonical logical device roles in **Topology Designer**. `GRADER_PROBE` nodes run out-of-band grading assertions in isolated network VRFs and are strictly hidden and blocked from students and teaching assistants.

**Guacamole (`/desktop/`)**
Same-origin Apache Guacamole gateway embedded in **Lab Workspace** (`/lab`) providing browser-based RDP (with accessible guest audio) and VNC graphical desktop sessions.

---

## I

**Idle Suspend**
Automatic suspension of an inactive non-exam lab session to disk/memory after the class inactivity warning window expires. Students preserve their reservation and click **Resume Suspended Lab** to restore access within 60 seconds.

**ILT (Instructor-Led Training)**
A reservation mode (`ILT`) reserved for scheduled, instructor-led class sessions.

**Instructor Checkpoint**
A named pod snapshot created by an instructor or administrator in **Pods** (`/pods`) up to the pod's configured `max_snapshots` limit.

---

## L

**LCPAK (`.lcpak`)**
LabsConnect Portable Lab Package—a cryptographically signed archive format used to export, verify, import, and share topologies, realization profiles, exercises, and rubrics across communities or Git-linked bundle sources.

**Live Class Wall**
The real-time instructor and TA monitoring view in **Instructor** (`/instructor`) showing active student pods, live status thumbnails, milestone completion ratios, and **Help Queue** badges.

**LRS (Learning Record Store)**
A repository for xAPI learning activity statements. LabsConnect includes a built-in xAPI 1.0.3 / 2.0 LRS and can optionally forward statements to an institutional external LRS.

**LTI 1.3 Advantage**
The 1EdTech standard connecting Learning Management Systems (Canvas, Moodle, Blackboard, Brightspace) to LabsConnect for single sign-on launches, Deep Linking 2.0, Assignment and Grade Services (AGS), Names and Role Provisioning Services (NRPS), Dynamic Registration, and Submission Review.

---

## M

**MASTER Pod**
A privileged master template pod managed exclusively by `system_admin` in **Pods** (`/pods`).

**MCP (Instructor Authoring MCP Server)**
An optional Model Context Protocol endpoint (`/api/v1/mcp`) allowing instructors to connect external AI clients (such as Claude Code or Cursor) using scoped `mcp:*` API keys to draft, validate, and confirmation-publish labs and assessments.

---

## N

**NetEm (Link Unplug & Netem Impairment)**
In-lab network emulation controls in **Lab Workspace** (`/lab`) enabling students to unplug/reconnect topology links or inject latency, jitter, packet loss, and bandwidth limits (disabled during **Proctored Exam Mode**).

**NRPS (Names and Role Provisioning Services)**
The LTI 1.3 service used by instructors (**Sync roster** in **Instructor**) to synchronize class enrollments from the connected LMS.

---

## O

**OD (On-Demand)**
A reservation mode (`OD`) that launches an immediate lab session when compute capacity is available (used by **Quick launch** on **Dashboard** and direct LMS assignment launches).

**Open Badges 3.0**
Verifiable digital credentials earned by learners upon meeting **Achievement Rules** defined against competency frameworks (such as the NICE Framework), verifiable via LabsConnect's public status list.

---

## P

**Passkey**
A phishing-resistant FIDO2/WebAuthn credential (such as Touch ID, Face ID, Windows Hello, or a hardware security key) enrolled in **Security & Authenticators** (`/account/security`) for passwordless sign-in on `/login`.

**Persistence Policy**
The disk-retention behavior configured on a pod: `EPHEMERAL` (discarded at session end unless saved via **Save and end session**), `PERSISTENT_RESET` (persists across sessions until reset to `GOLDEN`), or `PERSISTENT_RETAIN` (assigned persistent student pods with a retention expiration date).

**Pester / Testinfra**
Declarative automated assessment frameworks used in Tier-2 **Custom Evaluation Suites**—**Testinfra** (Python/pytest) for Linux/Red Hat systems and **Pester** (PowerShell) for Windows Server/Client systems.

**Pod**
An isolated, provisioned instance of a topology (virtual machines, containers, or physical rack devices plus isolated network links) assigned to a reservation, team, class, or individual student.

**PodType**
A versioned logical topology definition created in **Studio** (`/studio`) containing logical device nodes, canonical port wiring (`p1`, `p2`, ...), and optional subnet/L2 transparency metadata.

**Proctored Exam Mode**
A locked-down assessment mode configurable per exercise/class in **Instructor** (`/instructor`) supporting Safe Exam Browser (SEB) Config Key verification, testing-center CIDR allowlists, **Auto-Freeze** / **Auto-Grade**, **Record Desktop Session**, **Hold Grades Until Release**, disabled live **Check**/hints/`netem`/console takeover, and **Signed Evidence Bundles**.

---

## Q

**QGA (QEMU Guest Agent)**
An out-of-band hypervisor channel used by LabsConnect to verify VM readiness and run authoritative OS grading checks cleanly without depending on student-configured guest networking.

**QinQ**
IEEE 802.1ad double-VLAN tunneling used with Layer-2 transparency (`requires_l2_transparency`) so student trunks, STP, CDP/LLDP, and dot1Q frames pass cleanly across physical and virtual switches.

---

## R

**Realization Profile**
A binding configured in **Studio** (`/studio`) that maps each logical device in a `PodType` to a concrete compute backend (`proxmox_vm`, `cml2`, `containerlab`, `physical_rack`, `hybrid`, or API-configured `lightweight_workstation`) and specific **BYOI** images, CPU, and memory allocations.

---

## S

**Sandbox (Student Capstone Sandbox)**
A self-service custom topology deployed by a student in **My Labs** (`/my-labs`) within node, vCPU, memory, TTL, and allowed-image quotas set by instructors or administrators in **Pods** (`/pods`).

**SCIM 2.0**
System for Cross-domain Identity Management—an automated provisioning API allowing institutional identity providers to create, update, and deactivate LabsConnect accounts and group memberships.

**SEB (Safe Exam Browser)**
A locked-down browser environment enforced during **Proctored Exam Mode** via a write-only **Safe Exam Browser Config Key**.

**Showback**
Departmental and class-level resource accounting in **Analytics** (`/analytics`) tracking compute hours, CML license hours, AI tokens/spend, and cloud sandbox lease costs with CSV export.

**ST (Self-Timed)**
A reservation mode (`ST`) where an individual student schedules a future lab time window in **My Labs** (`/my-labs`).

---

## T

**TEAM (Group Reservation)**
A reservation mode (`TEAM`) where members of a **Lab Team** share a single pod, view active teammate focus indicators, and edit a synchronized **Shared Pod Scratchpad**.

**Touch Key Bar (`Touch Keys`)**
An accessible on-screen toolbar in **Serial / CLI Console** and **Graphical Desktop (`/desktop/`)** providing `Esc`, `Tab`, sticky `Ctrl`/`Alt`, `Ctrl+Alt+Del`, arrow keys, and `F1`–`F12`.

---

## W

**WAITING_FOR_CAPACITY**
The status shown when compute slots or vendor licenses are temporarily full; the launch enters a FIFO queue and starts automatically as soon as capacity becomes available.

---

## X

**xAPI (Experience API)**
An interoperability standard (`1.0.3` / `2.0`) for structured learning event statements stored in LabsConnect's built-in **LRS** or forwarded externally.
