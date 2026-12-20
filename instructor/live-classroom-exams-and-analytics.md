# Live Class Wall, Proctored Exams, Analytics & Credentials

Monitor active student pods in real time, assist learners via the Help Queue and console/desktop shadowing, run locked-down Proctored Exams, manage permitted pod operations, and issue verifiable Open Badges 3.0 credentials.

## 1. Live Class Wall, Help Queue & Session Shadowing `[Web UI]`

Open **Instructor** (`/instructor`) and select your section in **Active Class** (use **Live classroom** or **All sections** focus). Both **Instructors** and **Teaching Assistants** can use these live classroom tools.

![LabsConnect Live Class Wall showing NET-101 section KPI bar, active student console thumbnail tile with Shadow button, and Help Queue](/screenshots/instructor-classroom.png)

*The **Live Class Wall** on `/instructor` displaying live student thumbnail tiles (`Demo Student` on `linux-01`), **Shadow**, **Sync Roster**, **Pre-Warm Pods**, and the **Help Queue**.*

### Gold Summary Strip & Live Class Wall

At the top of `/instructor`, the summary strip displays live counts for **students in session**, **average task completion**, **raised hands waiting**, and **active section term**.

Below it, **Live Class Wall** shows each active student pod with:
- Periodic thumbnail refreshes (plus **Refresh Wall** on demand)
- **Last CLI** activity timestamp and milestone completion bar
- **Exam Mode** and **Hand Up** status badges
- A **Shadow** button to open the live session view

### Help Queue (`Claim & Jump` and `Resolve`)

When a student clicks **Raise Hand** in their workspace, a ticket enters the **Help Queue** in FIFO order:
1. Click **Claim & Jump** to assign the ticket to yourself and navigate directly to the student's pod workspace.
2. When finished helping, click **Resolve** to close the ticket.

### Shadowing vs. Audited Take Control

Inside an active **Shadow** view:
- Choose between **Console** and **Desktop (/desktop/)** tabs. By default, your session opens in **Instructor Viewing · Read-Only** mode (the student sees an **Instructor Viewing** banner).
- Outside proctored exams, click **Take Control** to switch to **Instructor Assisting · Control Active** (the student sees **Instructor Assisting**) and type or interact directly with the student's console or desktop.
- Click **Release Control** to return to read-only observation, or **End Shadow** to disconnect. Every takeover, release, and shadow end records an immutable audit event ID.
- **Exam Mode Restriction:** During an active proctored exam, **Take Control** is blocked (`Exam Mode (Read-Only Proctoring)`).

### Session Screenshots Gallery (`ClassScreenshotGallery`)

Below **Live Class Wall**, **Session screenshots** displays PNG captures taken by students in the class:
- Filter by **Source** (**All**, **Console**, **Desktop**) and **Exercise**.
- Click **Preview full size** to inspect any capture, or **Download ZIP** to export the filtered set.

## 2. Proctored Exams & Signed Evidence Bundles `[Web UI]`

Open **Instructor** (`/instructor`) → **Exams & policies** focus → **Proctored Exams & Signed Evidence Bundles**.

### Creating an Exam Configuration

> **Role Rule:** Creating, editing, or deleting exam configurations and clicking **Release Exam Grades** require `instructor`, `community_admin`, or `system_admin`. While the panel renders for TAs so they can view configurations and download evidence bundles, write actions are rejected if attempted by a TA.

1. Under **New Exam Configuration**, choose the **Exercise** and configure:
   - **Auto-Freeze at End Time** — Switches student consoles and `/desktop/` sessions to read-only at `end_time`.
   - **Auto-Grade at End Time** — Extracts final device configs and runs authoritative grading automatically.
   - **Offline Snapshot Verification** — Inspects stopped VM disk snapshots read-only outside guest control.
   - **Record Desktop Session** — Records the student's graphical desktop session during the exam (disclosed to the student before opening `/desktop/`).
   - **Hold Grades Until Release** — Withholds scores from students and holds LMS passback until you click **Release Exam Grades**.
   - **Testing-Center CIDR Allowlist (comma-separated)** — Restricts access to testing-center IPv4/IPv6 subnets.
   - **Safe Exam Browser Config Key (write-only)** — Enforces per-request Safe Exam Browser `X-SafeExamBrowser-ConfigKeyHash` verification (encrypted at rest; never displayed after saving).
2. Click **Create Exam Configuration** (or **Edit** / **Save Exam Configuration** on an existing row).

### Automatic Exam Lockdown Guarantees

While a student is in an active exam reservation:
- Milestone **Check** buttons, hints, and the **AI Assistant** are disabled (`SCORE_ONLY` policy).
- Instructor **Take Control** and **Reset to Golden** are blocked.
- **Desktop Clipboard & File Transfer Policy** unconditionally blocks **Paste In**, **Copy Out**, and **File Transfer** (RDP guest audio remains available for accessibility).

### Releasing Grades & Downloading Evidence Bundles

- Click **Release Exam Grades** on an exam configuration to reveal held scores to students and enqueue withheld LMS AGS/xAPI deliveries.
- Under **Grading Submissions & Evidence Bundles**, click **Download Evidence Bundle** on any submission to download a ZIP containing submission metadata, raw grader output, final configs, worksheet responses, asciinema recordings, hash-chained audit timeline, and `manifest.sha256` + RS256 `manifest.sig`.

## 3. Desktop Clipboard & File Transfer Policy `[Admin API / MCP]`

Outside proctored exams, **Paste In** (`clipboard_to_guest`), **Copy Out** (`clipboard_from_guest`), and **File Transfer** (`file_transfer`) default to **Blocked** (`false`) across `/desktop/` connections. Instructors and administrators configure these three booleans via REST API across three precedence tiers (most specific non-`null` wins, with **Exam Mode Override** always winning):

1. **Class:** `PATCH /api/v1/classes/{class_id}` (class instructor or admin)
2. **Exercise:** `PATCH /api/v1/exercises/{exercise_id}`
3. **Pod Type:** `PATCH /api/v1/pod-types/{pod_type_id}`

The resolved policy freezes at desktop connect time and is disclosed to students in the **Desktop Clipboard & File Transfer Policy** banner.

## 4. Pod Management & Instructor Restrictions on `/pods` `[Web UI]` + `[Admin API / MCP]`

Instructors can open **Pods** (`/pods`) to manage class-assigned pods, pre-warm schedules, and student sandbox quotas—with strict safety boundaries compared to administrators:

| Action on `/pods` | Allowed for `instructor`? | Notes |
|---|---|---|
| **View pod inventory & filter by Canonical State** | **Yes** | View assigned class pods and states (`OFFLINE`, `PROVISIONING`, `ONLINE`, `CONFIGURING`, `ACTIVE`, `TERMINATING`, `ERROR`, `MAINTENANCE`). |
| **Pod Access Control List (ACLs)** | **Yes** | Grant or revoke `view`, `reserve`, `control`, or `admin` permissions for `account`, `class`, or `team` principals. |
| **Instructor Checkpoints** | **Yes** | Create named snapshots (excluding reserved `GOLDEN`) up to `max_snapshots` (0–20) and remove older checkpoints. |
| **`Reset to Golden`** | **Yes** *(outside exam mode)* | Explicitly reverts the pod to `GOLDEN` (blocked during active proctored exams). |
| **Predictive Class Pre-Warming Schedules** | **Yes** *(own classes)* | Create, trigger, pause/enable, or delete pre-warm schedules for classes you teach. |
| **Student Sandbox Quotas** | **Yes** *(own classes)* | Set node/CPU/RAM/idle bounds and allowed image IDs for student capstone sandboxes. |
| **`Recover` (`ERROR` → `OFFLINE`)** | **No** *(admin-only)* | Restricted to `community_admin` and `system_admin`. |
| **Pod CRUD & Persistence Policy (`Save policy`)** | **No** *(admin-only)* | Creating, editing, deleting pods, or changing `EPHEMERAL` / `PERSISTENT_RESET` / `PERSISTENT_RETAIN` requires `community_admin` or `system_admin` (`MASTER` pods require `system_admin`). |

> **Always-Available Persistent Pods `[Admin API / MCP]`:** To enable reservation-free **Launch Pod** access for an individual student on a `PERSISTENT_RETAIN` pod with a future `retain_until` deadline, an instructor or administrator calls `PUT /api/v1/pods/{id}/always-available`.

## 5. Learning Outcomes, Integrity Queue, Recordings, Skills & xAPI

![LabsConnect Analytics, showback and audit page showing KPI tiles, Overview/Usage/Showback/Audit Log/Recordings/Skills tabs, and AI assistance budget card](/screenshots/instructor-analytics.png)

*The **Analytics, showback and audit** view (`/analytics`) with utilization KPIs, compliance and skills tabs, CSV export, audit chain verification, and AI budget visibility.*

### Learning Outcomes & Class Scoreboard (`[Web UI]` `/instructor`)

- **Learning outcomes:** Track active time, **Inactive days**, and **Best score after all attempts** flags (click **Edit thresholds** to adjust or clear flags), plus per-task pass rates / median checks and worksheet question discrimination metrics.
- **Integrity review queue** *(instructor/admin only — hidden for TAs)*: Displays strictly **advisory** pairwise similarity percentages (**Device Config** and **Worksheet Text**, excluding per-student parameterized values) and **Console input burst counters** (`>64 B / 50 ms`, numeric totals only—never raw keystrokes). Choose an **Exercise to scan**, click **Run integrity scan**, and record **Acknowledge** or **Dismiss** with an **Optional audit note…**. Similarity alerts never reduce student scores.

### Analytics, Session Recordings & Open Badges 3.0 (`[Web UI]` `/analytics`)

Instructors have access to **Analytics** (`/analytics`) for:
- **Overview & Usage:** Group lab hours by **Course**, **Class**, **Student / Account**, **Realization Kind**, or **Community**, and click **Export CSV**. *(Note: **Export Showback CSV**, departmental **Showback** tables, **AI assistance budget** editing, and **Audit log** / **Verify audit chain** require `community_admin` or `system_admin`.)*
- **Recordings (`Terminal Session Recordings (asciinema v2)`):** Click **Play** for interactive terminal playback with speed controls and transcript, or download `.cast` files.
- **Skills & badges (`Skills matrix, evidence & credentials`):**
  - **Coverage & Tagging:** Bind competency statements from imported frameworks (NIST NICE / IMS CASE) to an **Exercise**, **Rubric Task**, or **Worksheet Question**, click **Load coverage report**, and click **Export Skills CSV**. *(Importing new frameworks in **Framework Catalog** is `system_admin` only.)*
  - **Open Badges 3.0:** Under **Create Open Badges 3.0 Achievement Rule**, set **Badge title**, optional **Required statement**, **Min score %**, and **Description**, then click **Create Achievement Rule**. Eligible students claim signed W3C Open Badges 3.0 credentials from **My Labs**, and instructors/admins can click **Revoke** under **Community Issued Credentials** to publish an immediate revocation to the public `BitstringStatusListCredential`.

### Querying & Exporting xAPI Statements (`[Admin API / MCP]`)

Instructors and TAs can query (`GET /api/v1/xapi/statements`) and export (`GET /api/v1/xapi/statements/export?format=csv` or `format=json`, or `/api/v1/xapi/export?format=ndjson`) pseudonymous xAPI 1.0.3/2.0 learning records (`acct_<account_id>` actors) scoped to classes they teach or assist.
