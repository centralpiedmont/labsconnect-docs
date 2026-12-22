# Troubleshooting & FAQs

Use this guide to diagnose common issues by area. Whenever an error banner appears in LabsConnect, note the **`Reference:`** line (error code and request ID) displayed at the bottom of the banner—select **Copy** and share it with your instructor or administrator so they can trace the exact event in logs.

---

## Authentication, SSO & Passkeys

### "Invalid credentials" or temporary account lockout on `/login`
- **Cause:** Wrong **Community slug**, mistyped username/password, or five consecutive failed password attempts within 15 minutes (which triggers a **30-minute lockout** and revokes active refresh tokens).
- **Resolution:**
  1. Confirm you entered the correct **Community slug** (unless visiting your community's dedicated hostname).
  2. Use **Show password** to verify your input, or click **Forgot password?** to request a single-use 30-minute reset token if your account uses local authentication.
  3. Wait 30 minutes if locked out, or ask your community administrator to verify your account status.

### "Password does not meet policy" when creating or resetting a password
- **Cause:** LabsConnect enforces NIST SP 800-63B-4 length rules and checks against breached passwords.
- **Resolution:** Enter at least **15 characters** (or at least **8 characters** if MFA is enabled on your account), up to 128 characters, and avoid commonly breached passwords.

### Campus SSO button is missing on `/login`
- **Cause:** Browser SSO buttons populate dynamically for enabled **OIDC** and **SAML 2.0** providers after you enter your **Community slug** (or visit your community's dedicated hostname). Community **LDAPS / StartTLS** providers are API-only (`POST /api/v1/auth/ldap/{community_slug}/login`) in `v2.3.0` and do not display a `/login` button or bridge.
- **Resolution:** Type your **Community slug** and wait for **Other sign-in options** to populate. Do **not** enter LDAP-only credentials into the standard `/login` form—it validates local LabsConnect passwords only, and repeated failed attempts can lock an existing account. If no OIDC/SAML button appears, launch from your LMS or ask your community administrator which sign-in method to use.

### Campus SSO returns "Unable to complete single sign-on" (`/auth/sso-callback`)
- **Cause:** The single-use SSO callback exchange code expired, was already consumed by a page refresh, or was blocked by browser state.
- **Resolution:** Return to `/login`, re-enter your **Community slug**, and click **Continue with `<Provider>`** again rather than refreshing `/auth/sso-callback`.

### System administrator cannot sign in via Campus SSO or LMS LTI
- **Cause:** By security policy, `system_admin` accounts cannot authenticate via federated SSO or LTI launches.
- **Resolution:** Sign in on `/login` using your `system_admin` local username, password, and mandatory 6-digit TOTP authenticator code.

### Lost phone / TOTP authenticator or Passkey
- **Cause:** All enrolled MFA devices were lost or replaced.
- **Resolution:** If you have a secondary passkey or authenticator enrolled, sign in with it and open **Security & Authenticators** (`/account/security`) to remove the old device and enroll a new one. Otherwise, ask your community administrator (or another `system_admin` for `system_admin` accounts) to reset your MFA enrollment.

---

## Reservations, Launch Queue, Idle Suspend & Always-Available Pods

### My launch says `WAITING_FOR_CAPACITY` with a queue position
- **Cause:** All compute slots or vendor device licenses for that topology are currently in use.
- **Resolution:** Keep the page open or check back shortly—your request advances automatically in **FIFO** order and launches as soon as capacity opens. If you no longer need the lab, click **Leave the line** to cancel cleanly. If the wait exceeds the class maximum wait window, the request expires with `CAPACITY_QUEUE_TIMEOUT` and you can retry later.

### Lab session suspended while I stepped away ("Idle warning" / "Lab suspended due to inactivity")
- **Cause:** No console, desktop, or IDE input was detected within the class inactivity threshold (Proctored Exams and active grading runs are exempt from idle suspend).
- **Resolution:**
  - Before suspension completes, type in a console or click **Keep session active** in the timer banner.
  - After suspension, your reservation and VM disk/memory state remain preserved: click **Resume Suspended Lab** to restore console and desktop access (typically within 60 seconds).

### Always-available pod takes longer to wake or missing **Open lab** (`POD_NOT_ALWAYS_AVAILABLE`)
- **Cause:** Deep-idle reclamation saves memory state and shuts down unused pods after extended inactivity, or the pod is not configured as an individual `PERSISTENT_RETAIN` always-available pod with a future retention date.
- **Resolution:**
  - Click **Open lab** in **Lab Workspace** (`/lab`) to wake a reclaimed persistent pod; your disk state is intact.
  - If **Open lab** fails with `POD_NOT_ALWAYS_AVAILABLE`, verify with your instructor whether the course uses scheduled reservations (`ST` / `OD`) in **My Labs** (`/my-labs`) instead.

### Unable to extend a running session ("Extension unavailable")
- **Cause:** Another reservation is already booked immediately after yours on that pod, or you have reached the class maximum session duration.
- **Resolution:** Click **Save and end session** in the session timer banner (if enabled for your class) to preserve your pod disks before the session ends, then resume later from **My Labs** (`/my-labs` -> **Saved labs**).

### Cannot schedule a reservation (cooldown or concurrency limit)
- **Cause:** Your class scheduling policy limits concurrent reservations per student or enforces cooldown hours between reservations.
- **Resolution:** Cancel unused upcoming reservations in **My Labs** (`/my-labs`) or wait for the cooldown interval to pass. Students with approved accommodations automatically receive their adjusted time multiplier and extra attempts.

---

## Console, Graphical Desktop, Audio & Captures

### Keyboard `Tab` or `Escape` stays trapped inside the terminal or `/desktop/`
- **Cause:** Interactive terminals (`xterm.js`) and Apache Guacamole `/desktop/` iframes capture keys for the remote device or guest OS.
- **Resolution:** Press **`Ctrl+Alt+Esc`** to return keyboard focus immediately to the **Lab controls** target in the Lab Workspace header.

### Cannot send `Ctrl+Alt+Del` or function keys (`F1`–`F12`) to a VM
- **Cause:** Your local operating system or browser intercepts `Ctrl+Alt+Del` or function keys before they reach the remote session.
- **Resolution:** Click **Touch Keys** in the console or desktop toolbar and click **`Ctrl+Alt+Del`**, **`F1`–`F12`**, or sticky **`Ctrl`** / **`Alt`** combinations directly.

### Paste or File Transfer is blocked inside **Graphical Desktop (`/desktop/`)**
- **Cause:** The **Desktop Clipboard & File Transfer Policy** banner above the desktop frame shows **Blocked** for **Paste In**, **Copy Out**, or **File Transfer**—either set by your pod/exercise/class policy or automatically overridden during **Proctored Exam Mode**.
- **Resolution:** Policy changes take effect when a desktop session opens (they are locked for active connections). For non-exam labs where clipboard transfer is needed, ask your instructor to adjust the exercise or class policy, then reopen `/desktop/`. During exams, clipboard and file transfer are intentionally disabled.

### No audio on **Graphical Desktop (`/desktop/`)** ("Guest audio unavailable")
- **Cause:** Guest audio playback is supported **only on Windows RDP desktop sessions**. VNC desktops (such as Linux workstations) and Serial/SSH consoles do not carry audio, or the **Desktop audio controls** bar may be muted.
- **Resolution:**
  - Confirm you selected a Windows RDP workstation device, then check that **Mute desktop audio** is unmuted and the volume slider is above `0%`.
  - If you need screen-reader output on a Linux or CLI device, toggle **Screen reader mode** and read the **Live CLI Output Transcript** in **Serial / CLI Console**.

### Clicking **Pop out** does nothing ("Pop-up blocked by browser")
- **Cause:** Your browser's pop-up blocker prevented opening the console or `/desktop/` in a new window.
- **Resolution:** Allow pop-ups for your LabsConnect domain in your browser's address bar settings and click **Pop out** again.

### Console disconnected mid-session
- **Cause:** Temporary Wi-Fi or network interruption.
- **Resolution:** Wait a moment—LabsConnect reconnects automatically and replays up to 64 KiB of recent console output, or click **Reconnect now**.

### Screenshot capture fails (`SCREENSHOT_LIMIT_EXCEEDED`) or `.pcap` capture stops early
- **Cause:** Each class enforces a per-session screenshot limit, and link packet captures are bounded at **5 minutes** or **50 MiB** per capture (`Bounds Reached`).
- **Resolution:**
  - Delete unneeded screenshots from **My Session Screenshots** before capturing new ones.
  - For large packet captures, apply a narrower **BPF filter** (for example `tcp port 22 or icmp`) before clicking **Start capture**.

### `GRADER_PROBE` device is missing from my device list
- **Cause:** `GRADER_PROBE` nodes are intentionally isolated from students and teaching assistants so grading scripts run out-of-band without interference.
- **Resolution:** No action needed—this is expected security isolation. Grade checks run automatically when you click **Check** or **Submit for grading**.

---

## Topology Studio & Packet Tracer Imports (`/studio`)

### **Save profile** or **Validate** reports missing image binding or `proxmox_template` error
- **Cause:** One or more non-probe devices in **Topology Designer** lacks a **BYOI Image**, specifies an incompatible **Guest OS class** (`macOS` is unsupported), or exceeds `max_interfaces` for the selected image.
- **Resolution:** Select each flagged node in **Topology Designer** (or via **Keyboard topology controls**), assign a valid **BYOI Image** and **Guest OS class** matching the selected **Realization profile**, and re-run **Validate**.

### Packet Tracer import (`.pka`, `.pkt`, `.pkz`) shows conversion warnings
- **Cause:** Certain Packet Tracer-only desktop utilities, unsupported proprietary hardware modules, or custom scripts may not map 1:1 to native Linux/FRR/cEOS/IOS containers or VMs.
- **Resolution:** Review the **Packet Tracer Conversion Summary** card's **Conversion notes**, download the generated `.clab.yml` and **CEL rubric JSON** if you want to refine them, and validate device bindings in **Topology Designer** before publishing.

### **Export .lcpak** says I must save or load a PodType first
- **Cause:** Signed `.lcpak` bundles require a persisted PodType version on the server to compute the canonical manifest and cryptographic signature.
- **Resolution:** Click **Save profile** first (or load an existing version under **Published versions**), then click **Export .lcpak**.

---

## Grading, Proctored Exams & LMS Gradebook

### Live task **Check** button is disabled or says "Cooldown" / "Exam Mode"
- **Cause:** Live task checks enforce a 30-second per-pod cooldown between runs, or **Proctored Exam Mode** is active (which disables live **Check** buttons and hints so only **Submit for grading** runs).
- **Resolution:** Wait for the cooldown timer to finish, or in an exam, complete all tasks and click **Submit for grading**.

### Task shows `PROVISIONAL_PRE_REBOOT` instead of `PASSED`
- **Cause:** The rubric requires reboot persistence verification. Your configuration passed the live pre-reboot check, but official credit only latches after a clean post-reboot verification during **Submit for grading**.
- **Resolution:** Save running device configurations to startup/persistent storage (for example `write memory` / `copy running-config startup-config` on network devices, or persistent service enablement on Linux/Windows), then click **Submit for grading**.

### My exam grade shows "Held / Pending" (`EXAM_SESSION_FROZEN`)
- **Cause:** Your instructor enabled **Hold Grades Until Release** on the proctored exam, and/or **Auto-Freeze at End Time** locked the pod for grading review.
- **Resolution:** Wait until your instructor clicks **Release Exam Grades** in **Instructor** (`/instructor`); your score will automatically appear in **My Labs**, **Submission Review**, and your LMS gradebook.

### Worksheet or LTI gradebook shows "PendingManual" / `PENDING_REVIEW`
- **Cause:** The worksheet contains open-ended reflection questions or items awaiting instructor adjudication.
- **Resolution:** Once your instructor clicks **Adjudicate** and updates the score, the finalized grade automatically syncs to the LMS gradebook.

### Custom Evaluation Suite won't publish (`DRY_RUN_REQUIRED` or `OCI_APPROVAL_REQUIRED`)
- **Cause:** LabsConnect blocks publishing any custom evaluation suite until it passes the **Run Dry-Run Gate** (baseline unconfigured pod fails below threshold AND reference solution pod passes 100%). Tier-3 `oci_grader_container` suites also require `system_admin` approval (**Approve OCI**).
- **Resolution:** In **Studio** (`/studio` -> **Probe Builder & Suites**), enter valid **Baseline pod ID** and **Reference pod ID**, run **Run Dry-Run Gate**, and (for Tier 3) request `system_admin` approval before clicking **Publish Suite**.

### Teaching Assistant sees `403 INSUFFICIENT_ROLE` on Exam or Revision panels
- **Cause:** Teaching assistants can monitor the **Live Class Wall**, resolve **Help Queue** tickets, shadow/assist non-exam sessions, and view revisions and class pins, but pinning class revisions, creating/editing/releasing proctored exams, publishing/archiving exercises, applying regrades, overriding grades, and viewing **Integrity review queue** / **Student Accommodations** require `instructor` or administrator privileges.
- **Resolution:** Ask the course instructor or community administrator to perform exam configuration, grade release, regrades, or accommodation updates.

---

## Admin: Compute, Pods & Authoring MCP

### `community_admin` cannot add compute backends, BYOI images, or vendor licenses on `/compute`
- **Cause:** `/compute` is **read-only** for `community_admin` (showing backend overview, BYOI catalog, and redacted license capacity). Creating or modifying compute backends, BYOI images, compatibility rules, and vendor licenses is restricted to `system_admin`.
- **Resolution:** Contact your `system_admin` to register new BYOI images (`Guest OS class`, `SHA-256`, `EULA`), compute backends, or vendor licenses.

### Instructor cannot click **Recover** on an `ERROR` pod in `/pods`
- **Cause:** Instructors can view pods, manage ACLs, manage **Instructor Checkpoints**, and run **`Reset to Golden`**, while **`Recover`** (recovering pods from `ERROR`) and pod CRUD require `community_admin` or `system_admin`.
- **Resolution:** Escalate `ERROR` pods to your community or system administrator to investigate the underlying host/storage error and run **Recover**.

### `system_admin` gets `403 INSUFFICIENT_ROLE` on Instructor Authoring MCP (`/api/v1/mcp`) or Skills/Scoreboard endpoints
- **Cause:** Untargeted `system_admin` calls to `/api/v1/mcp` are rejected unless an explicit target community is provided, and tenant-only endpoints (tagging skill statements, creating/claiming Open Badges rules, scoreboard rosters, and cross-team exercise approval) intentionally exclude `system_admin`.
- **Resolution:**
  - For `/api/v1/mcp`, pass `X-Target-Community-Id: <id>` in the request header or `target_community_id` in parameters.
  - For tenant-only workflows, perform the action as a community `instructor` or `community_admin` (note: cross-team exercise approval is strictly `community_admin` only).

### LTI 1.3 registration succeeds, but course launches are rejected
- **Cause:** Newly completed Dynamic Registrations (`LTI 1.3`) remain unbound until a `system_admin` binds the LMS `deployment_id` to a target community.
- **Resolution:** Open **LTI 1.3** (`/lti/dynamic-registration`) as `system_admin`, use **Bind Deployment to Community** with the exact LMS `deployment_id` and **Target community ID**, and retry the LMS launch.

---

## Frequently Asked Questions (FAQs)

### Do I lose my work if my browser closes or my internet drops?
No. Your pod continues running on the server until your reservation ends (or enters idle suspend if inactive). Re-open **Dashboard** (`/`), **My Labs** (`/my-labs`), or click your LMS assignment link to reconnect; your console replays recent output automatically.

### What is the difference between **Saved configurations** and **Saved labs** in **My Labs**?
- **Saved configurations** capture device startup/running config snapshots that you can click **Load** on to pre-populate your next session for the same exercise.
- **Saved labs** (created via **Save and end session** inside `/lab`) preserve your entire pod disk state across sessions so you can click **Resume** before the retention expiration date.

### How do I know if a lab uses a reservation or an always-available persistent pod?
If your course assigns an individual always-available persistent pod, **Lab Workspace** (`/lab`) displays the **Open lab** button so you can start or wake it without booking a reservation slot. Otherwise, schedule or quick-launch a reservation from **Dashboard** (`/`) or **My Labs** (`/my-labs`).

### Are similarity alerts in the **Integrity review queue** automatically penalized?
No. Similarity percentages and console input burst counters are **strictly advisory** (`Advisory Only — No Automatic Grade Penalty`). They never reduce student scores or block LMS grade delivery, and raw pasted console text or credentials are never stored.

### Where can I switch LabsConnect to Spanish (`es-US`) or High Contrast mode?
After signing in, open your **Profile menu** in the top-right header and select **Display & language** to change **Language / Locale**, **Color theme**, **Text scale** (`100%`–`200%`), **High contrast mode**, and **Reduce motion**. On the sign-in page (`/login`), use **Display & language** directly in the top bar.

## Related Pages

- [Role & Permission Matrix](/reference/role-capabilities-matrix)
- [Keyboard Shortcuts & Accessibility Reference](/reference/keyboard-shortcuts-and-accessibility)
- [Glossary](/reference/glossary)
