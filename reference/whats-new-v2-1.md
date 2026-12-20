# What's New in LabsConnect v2.1.0

LabsConnect `v2.1.0` delivers major capabilities across student ergonomics, instructor authoring and grading, Packet Tracer parity, accessibility, and platform operations. Below is a role-by-role guide to what is new and where to find each feature.

---

## For Students

### Always-Available Persistent Pods (Reservation-Free)
- **Instant lab access without booking slots:** For courses configured with individual persistent pods, click **Launch Pod** directly in **Lab Workspace** (`/lab`)—no reservation required.
- **Seamless auto-wake & deep-idle reclamation:** Idle persistent pods save state cleanly and wake automatically when you return.

### Interactive Guides, Timers, Idle Suspend & Save/Resume
- **Interactive Markdown Lab Guides:** Click **Send to console** on command blocks (with confirmation on multi-line commands) and trigger inline **Check** buttons directly beside steps.
- **Session timer & idle protection:** Get **15-minute** and **5-minute** expiry warnings, click **Extend session** when capacity allows, receive inactivity alerts with **Keep session active**, and click **Resume Suspended Lab** to restore an idle-suspended pod in under 60 seconds.
- **Save Lab at End & Saved Labs:** Preserve full ephemeral pod disks at the end of a session and click **Resume** later from **My Labs** (`/my-labs`).
- **FIFO Launch Queue & Calendar Feeds:** When capacity is full, track live **Queue position** (`WAITING_FOR_CAPACITY`) or click **Leave queue**; manage **Reservation email reminders** and revocable personal `.ics` calendar feeds on **Dashboard** (`/`).

### Console, Desktop Audio, Captures & Collaboration
- **Resilient consoles & Touch Key Bar:** Automatic WebSocket reconnect with up to 64 KiB output replay, **Pop out** windows, **Full screen**, **Screen reader mode**, **Live CLI Output Transcript**, and an on-screen **Touch Keys** bar (`Esc`, `Tab`, sticky `Ctrl`/`Alt`, `Ctrl+Alt+Del`, arrows, `F1`–`F12`).
- **Upgraded VM graphics & accessible RDP audio:** Graphical VMs enforce at least `32 MiB` video RAM and `16`-bit minimum (`24`-bit default) color depth, with playback-only **Desktop audio controls** enabled by default on Windows RDP desktops for NVDA, JAWS, and Narrator (including during Proctored Exams).
- **Clear Desktop Clipboard & File Transfer Policy banner:** Always see whether **Paste In**, **Copy Out**, and **File Transfer** are **Allowed** or **Blocked** before opening `/desktop/`.
- **Session screenshots & packet captures:** Capture PNG screenshots from Console or Desktop toolbars, manage them in **My Session Screenshots**, and attach them to submissions—alongside bounded `.pcap` link captures with optional BPF filters.
- **AI Lab Assistant & Open Badges 3.0:** Ask the guardrailed **In-Lab Coach** or review **Post-Attempt Guidance** (when enabled by your instructor), track **My Skills Mastery**, submit **CTF Flags** on pseudonymous **Scoreboards**, and claim verifiable **Open Badges 3.0** credentials.

---

## For Instructors & Teaching Assistants

### Vendor-Free Packet Tracer Import, Conversion & Parity
- **Zero-binary Packet Tracer grading & conversion:** LabsConnect decodes and grades `.pka`, `.pkt`, and `.pkz` files cleanly without requiring proprietary Packet Tracer binaries—including `<COMPARISONS>` checks, <code v-pre>{{RegEx:...}}</code> matching, `<VARIABLE_MANAGER>` pools, DHCP/wireless/dot1Q/IPv6/end-host services, and optional Apache-2.0 **Batfish** static verification for `ping`, `tracert`, `show_command`, `dhcp_renew`, `voip_phone_state`, and `failover_uplink_shut` probes.
- **Browser `.pka`/`.pkt`/`.pkz` Importer in Studio (`/studio`):** Upload any Packet Tracer activity directly in **Topology Designer** to convert it into a native Containerlab or Proxmox topology and CEL grading rubric, inspect the **Packet Tracer Conversion Summary** card, and download `.clab.yml` or CEL rubric JSON files.

### Capstone Grading, Multi-Phase Failover & Custom Evaluations
- **Rich capstone rubrics:** Support `standard`, `extra_credit`, and `penalty` task types, `allow_score_over_max` with class **Extra Credit Cap** controls, composable assertion packs, and partial/diagnostic dry-runs.
- **Ordered multi-phase failover & due-date snapshots:** Grade multi-step failover scenarios (`failover_uplink_shut`, restoration checks) and grade persistent pods asynchronously against due-date snapshots without interrupting student work.
- **Interactive Windows verification & Capstone report extraction:** Verify interactive Windows user-session states and upload `.docx`/`.pdf` student capstone reports for automated fact extraction and draft rubric review.
- **Visual Probe Builder & 3-Tier Custom Suites (`/studio`):** Assemble rubrics visually in **Probe Builder & Suites** or author Tier-1 YAML, Tier-2 Testinfra/Pester, and Tier-3 `@sha256:` OCI grader suites gated by a mandatory **Dry-Run Gate**.

### Instructor Authoring MCP Server & Classroom Operations
- **Instructor Authoring MCP (`/api/v1/mcp`):** Connect external AI clients (such as Claude Code or Cursor) with scoped `mcp:*` API keys to interactively draft topologies, exercises, guides, worksheets, rubrics, custom suites, exams, and Packet Tracer conversions—with reference-pod dry-run validation and confirmation-gated publishing.
- **Exercise Lifecycle, Revisions & Fact-Based Regrades (`/instructor`):** Manage `DRAFT` / `PUBLISHED` / `ARCHIVED` states, pin class sections to specific exercise revisions, preview and apply audited fact-based regrades across rubric versions, and import from the Platform Bundle Catalog or Git-linked `.lcpak` sources.
- **Live Class Wall, Screenshots & Analytics:** Monitor real-time progress and **Help Queue** tickets across multi-replica deployments, export student session screenshots as ZIP archives, review **Learning outcomes** with configurable at-risk flags, inspect the **Advisory Only** **Integrity review queue**, and tag curriculum against competency frameworks (such as NICE) and **Open Badges 3.0**.
- **Student Accommodations & Proctored Exams:** Configure confidential `1.00`–`3.00`x time multipliers and `0`–`10` extra attempts, enable **Record Desktop Session** in proctored exams, and export FERPA-anonymized submission packages.

---

## For Administrators

### Adaptive UI, Localization & Accessibility (WCAG 2.2 AA)
- **Light, Dark, High Contrast & `es-US` localization:** Adaptive semantic theme tokens, responsive mobile navigation drawer (`< 768 px`), focus-trapped confirmation dialogs for destructive actions, `100%`–`200%` text scaling, and **Live Branding & WCAG Contrast Preview** in `/courses` -> **Communities & Branding**.
- **Keyboard-operable Topology Designer:** Full keyboard and single-pointer node creation, movement, wiring, subnet editing, and deletion in `/studio`.

### Identity, LTI 1.3 Advantage & xAPI Learning Record Store
- **Passkeys, OIDC, SAML 2.0 & SCIM 2.0:** Passwordless WebAuthn passkeys, institutional OIDC/SP-initiated SAML SSO, and automated SCIM 2.0 directory provisioning.
- **LTI 1.3 Dynamic Registration, Submission Review & Context Copy:** Mint single-use registration links and bind LMS `deployment_id`s to communities in `/lti/dynamic-registration`; support LMS **Submission Review** and course copy notifications.
- **Built-in xAPI 1.0.3 / 2.0 LRS:** Store, query, and export xAPI learning records natively in LabsConnect with optional forwarding to an external LRS.

### Compute Reliability, Storage Pacing & Security
- **Placement-independent Proxmox pods & maintenance continuity:** Live node tracking, host drain/failover recovery, template-only linked clones with UEFI/TPM/MAC policies, per-storage disk-budget pacing, and automated orphan/lock repair.
- **Remote Grader Runner & Cloud Sandboxes:** Offload custom evaluations to an isolated compute-side rootless Podman mTLS grader runner, optionally connect AWS/Azure **Public Cloud Sandbox Pools**, and leverage fast **Lightweight Workstations** (`<= 15s` startup via API/MCP).
- **Batfish vs. Licensed PT Pool & Production Tooling:** Choose vendor-free Packet Tracer static + **Batfish** verification (`--profile batfish`) or optional licensed Packet Tracer 9.0 pools (`--profile pt-grading`), with authenticated SPA route protection (`?next=`) and full showback, AI budget, and tamper-evident audit chain verification in `/analytics`.

## Related Pages

- [Reference & Troubleshooting Overview](/reference/)
- [Role & Permission Matrix](/reference/role-capabilities-matrix)
- [Glossary](/reference/glossary)
