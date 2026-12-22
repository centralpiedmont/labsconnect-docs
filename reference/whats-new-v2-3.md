# What's New in LabsConnect v2.3.0

LabsConnect `v2.3.0` focuses on student clarity and safety, WCAG 2.2 AA accessibility across consoles and topologies, guided proctored exams, LMS embed resilience, and stronger privacy and account-erasure protections.

---

## For Students

### Clearer Sign-In & Guided QR Authenticator Setup
- **Scan-to-enroll authenticator apps:** Setting up two-step verification now displays a **QR code** (`Scan this QR code with the app`), an **Open in authenticator app** link on mobile, and a collapsible **Can't scan? Enter this key instead** section with a **Copy setup key** button.
- **Plain-language sentence-case buttons:** Sign-in actions now read **Sign in with a passkey**, **Continue with `<Provider Name>`**, **Set up two-step verification**, **Verify code**, and **I have a reset code**. Keyboard focus moves automatically with every sign-in, verification, and password-reset step, and form borders meet `3:1` contrast across Light, Dark, and High Contrast themes.

### Preventing Accidental Submissions, Ends & Double Bookings
- **Select-then-confirm booking on My Labs (`/my-labs`):** Picking a time slot marks it **Selected** without booking it immediately. Clicking **Reserve a lab** opens a **Review reservation** dialog showing the lab, pod, date/time, plain mode name (**On my own**, **With my team**, **On demand**, or **Class session**), and **Duration** list before you click **Reserve**. Honest loading and partial-error states ensure empty messages never appear before data finishes loading.
- **Confirmation before submitting for grading:** **Submit for grading** (**Submit exam** in exam mode) opens a confirmation dialog with **Keep working** focused first, shows attempt usage once known, disables the button as **Grading...** until a final result arrives, and displays a polite score summary with **See task results**.
- **Safer session ending & saving:** **Save Lab at End** is renamed **Save and end session** and opens a confirmation dialog explaining how long your devices are kept (plus a **Go to Saved labs** link if you hit your quota). **End session** explains what happens to your work based on your pod's persistence policy and offers **Save and end instead** when saving is allowed.
- **Consistent labels & queue messaging:** Persistent pods consistently use **Open lab**, the terminal focus-escape target is **Lab controls**, and capacity queue notices read **You are number N in line.** with **Leave the line**.

### Proctored Exam Start Flow & Session Outcome Panel
- **Dedicated proctored exam start page (`/exam/:reservationId`):** Exam reservations display a **Proctored exam** badge and **Open exam** button on **Dashboard** and **My Labs**. The start page displays exam rules, verifies Safe Exam Browser and network allowlist requirements (with **Check again**), requires acknowledging recording notices before enabling **Start exam**, and hides **End session** inside exam workspaces so you finish via **Submit exam**.
- **Session outcome panel:** When a reservation ends, is saved, is cancelled, expires, or has not started yet, a focused outcome panel appears at the top of `/lab`, the header switches to **Session ended**, console reconnects stop while keeping output read-only, the graphical desktop closes, and **Back to My Labs** / **View grade** links are shown.

### Accessibility, Plain-Language Errors & Faster Page Loads
- **Line-buffered screen-reader transcript:** **Screen reader mode** acts as the single announcer for console output—merging typed echo into full lines, announcing replaced `--More--` pager lines and paused output, and skipping already-shown output after reconnects.
- **Topology Connections & Devices tables:** The **Topology** drawer now pairs readable role labels on the diagram with accessible **Connections** and **Devices** tables (including **Open console** buttons).
- **Stacked responsive workspace (`< 1024 px`):** On narrow viewports or 200%–400% zoom, the guide, devices/console, and tools dock stack vertically without overlap or sideways scrolling, with a **Skip to lab devices** link.
- **Threshold-only timer announcements:** Screen readers hear countdown announcements only at **15 minutes**, **5 minutes**, **1 minute**, **zero**, and upon session extension (never second by second).
- **Plain-language error banners with `Reference:` line:** Error banners lead with what happened and what to do next, followed by a smaller **Reference:** line (`CODE · REQ-...`) with a `44px` **Copy** button (**Couldn't copy** fallback selects the text automatically).
- **Route code-splitting & resilient session refresh:** Application routes load on demand for much faster initial loads, and brief network or server blips during token refresh no longer sign you out mid-lab.
- **Hardened LMS embeds (`/lti-embed/*`):** Embedded My Labs links support `?exercise_id=` pre-selection, retry session exchange once automatically, show **Your course link has expired** inside the frame instead of redirecting to `/login`, and keep role-gated navigation hidden when signed out.

---

## For Instructors & Teaching Assistants

- **Held exam score privacy:** Exam grades configured with **Hold Grades Until Release** are withheld from live grading WebSocket messages until released.
- **Linux exam boot readiness:** Proctored `linux_os` exam rubrics using reboot-before-grade verify that the VM reaches `multi-user.target` before finalizing grades.
- **Parameterized self-checks & safer authoring validation:** Student **Check** runs evaluate parameterized lab variables consistently with official grading, and authoring MCP topology validation enforces the same guest OS and display-override rules as the web Studio.

---

## For Administrators

- **Expanded FERPA erasure & retention automation:**
  - Account anonymization returns both **`nas_home_keys`** (persistent student home directories) and **`session_home_keys`** (IDE workspace volumes) so operators can erase every storage artifact for an erased learner.
  - Deleting a student NAS home automatically validates and cleans configured custom `nas_root` paths for that community (reporting any unsafe skipped roots in `skipped_unsafe_roots` and recording audit entries even if one root fails after another root was erased).
  - A daily scheduled retention purge (`03:00 UTC`) anonymizes inactive, non-`system_admin` accounts past their community's configured retention days (excluding accounts with active or scheduled reservations) and records anonymized summary audit events.
- **Stronger LTI 1.1 identifier privacy:** Learner LTI 1.1 result identifiers are kept out of audit logs and stored grade delivery response summaries (`sourcedid_present` only).
- **Reliability & observability upgrades:** Cross-worker compute-backend cache resync, resilient launch-queue streaming, duplicate-award protection for overlapping CTF scoring, least-privilege LTI and sequence isolation, multiprocess Prometheus metrics, and updated Kubernetes HA deployment manifests.

## Related Pages

- [Reference & Troubleshooting Overview](/reference/)
- [What's New in LabsConnect v2.1.0](/reference/whats-new-v2-1)
- [Troubleshooting & FAQs](/reference/troubleshooting-and-faq)
- [Glossary](/reference/glossary)
