# Class Policies, Accommodations, Pre-Warming & LMS Integration

Configure reservation limits, confidential time and attempt accommodations, predictive pod pre-warming, session idle/retention behavior, and LTI 1.3 LMS course integration from **Courses** (`/courses`), **Instructor** (`/instructor`), **Pods** (`/pods`), and LTI launch routes.

## 1. Class Scheduling Policy `[Web UI]`

Reservation limits prevent a single student from monopolizing pod capacity while ensuring fair session durations.

1. Open **Courses** (`/courses`) → **Scheduling & Accommodations** tab (or **Instructor** `/instructor` → **Exams & policies** focus).
2. Choose the section under **Active Class**.
3. Under **Class Scheduling Policy**, configure:
   - **Cooldown hours between reservations** — Minimum wait time required after one reservation ends before a student can start another.
   - **Max concurrent reservations per student** — Maximum simultaneous active or upcoming reservations allowed per learner.
   - **Default reservation (min)** — Pre-selected duration when students schedule a lab.
   - **Max reservation (min)** — Upper limit on reservation length (must be greater than or equal to **Default reservation (min)**).
4. Click **Save scheduling policy**.

> **Note for Always-Available Persistent Pods:** When a pod is configured as `always_available`, student launches via **Open lab** on `/lab` do not consume `Max concurrent reservations` or `Cooldown hours` quotas.

## 2. Confidential Student Accommodations `[Web UI]`

Instructors, community administrators, and system administrators can grant per-student time extensions and extra grading attempts without storing any medical or diagnostic data.

1. Open **Courses** (`/courses`) → **Scheduling & Accommodations** tab (or **Instructor** `/instructor` → **Exams & policies**). **Student Accommodations** is hidden from Teaching Assistants and students.
2. Select the **Active Class**.
3. Under **Student Accommodations**, enter the student's **Account ID** and optionally click **Lookup adjustment** to view any existing setting.
4. Set:
   - **Time multiplier (1.00–3.00)** — Multiplies the student's allowed reservation and exam duration (for example, `1.50` for time-and-a-half or `2.00` for double time).
   - **Extra attempts (0–10)** — Adds extra graded attempts above the rubric or worksheet `Max attempts` limit.
5. Click **Save adjustment**.
   - If the student already has upcoming scheduled reservations that conflict with their extended end time, LabsConnect displays a conflict warning listing the affected reservation IDs so you can adjust slots if needed.
6. To restore standard class limits, click **Remove adjustment** and confirm in the dialog.

> **Privacy Protection:** LabsConnect stores **only** numeric `time_multiplier` and `extra_attempts` values. Never enter diagnoses, medical notes, or accommodation reasons anywhere in policy fields.

## 3. Session Idle-Suspend & Saved-Lab Retention Policies `[Admin API / MCP]`

While reservation duration and accommodations are managed in the Web UI, per-class **session idle-suspend**, **always-available idle action**, **saved-lab retention**, and **screenshot cap** policies are configured via the REST API (`GET/PUT /api/v1/classes/{id}/session-policy`, available to class instructors and administrators):

| Setting | Default | Behavior |
|---|---|---|
| `idle_suspend_minutes` | Community / class default (set `null` to disable) | Minutes of zero console, desktop, or IDE input before sending a 5-minute idle warning and suspending the session to disk. Active proctored exams, active grading (`QUEUED`, `REBOOTING`, `RUNNING`), and active instructor shadowing are automatically exempt. |
| `always_available_idle_action` | `hibernate` | For `always_available` persistent pods: `hibernate` suspends guest memory/disk to preserve fast resume, while `shutdown` performs a graceful guest stop. |
| `idle_shutdown_hours` | Optional (`null` skips) | Hours after hibernation before an `always_available` pod performs a graceful shutdown (discarding RAM while retaining disk state until `retain_until`). |
| `max_saved_labs_per_student` | `2` | Maximum number of ephemeral saved labs each student can keep via **Save and end session**. |
| `saved_lab_retention_days` | `7` | Days before an unused saved lab expires and its storage is reclaimed. |
| `max_screenshots_per_session` | Platform default (`0` disables) | Maximum PNG screenshots a student can capture per active session. |

## 4. Predictive Class Pre-Warming `[Web UI]`

To eliminate boot wait times at the start of a synchronous lab or exam, configure predictive pre-warming schedules so pods clone and boot ahead of class time.

1. Open **Pods** (`/pods`)—or click **Pre-warm pods** in the top-right header of **Instructor** (`/instructor`)—and scroll to **Predictive Class Pre-Warming Schedules**.
2. Fill in:
   - **Class** — Target class section.
   - **Pod type** and **Realization profile** — Topology and backend profile to warm.
   - **Cron expression** — Recurring UTC schedule (for example, `0 13 * * 1,3` for Mondays and Wednesdays at 13:00 UTC).
   - **Target pod count** — Number of standby pods to prepare.
   - **Lead minutes** — How many minutes before the scheduled cron time warming begins.
3. Click **Create Pre-Warm Schedule**.
4. Use **Trigger Now** to warm pods immediately, **Pause** / **Enable** to toggle a schedule, **Attach to Pre-Warmed Pod** to bind a reservation directly to a warmed pod, or delete unused schedules behind the confirmation dialog.

## 5. LMS Integration: LTI 1.3 Deep Linking, Context Copy & Submission Review

### Select Exercises in Your LMS (`[Web UI]` `/deep-linking` / `/lti/deep-linking`)

1. In Canvas, Moodle, Blackboard, or D2L, add an **External Tool** / **Deep Linking** item pointing to LabsConnect.
2. LabsConnect opens **LTI 1.3 Deep Linking 2.0** (`Select LabsConnect Exercises for LMS Course`). Only `instructor`, `community_admin`, and `system_admin` accounts can select items.
3. Filter by course code or exercise title, select one or multiple exercises (depending on your LMS's `accept_multiple` setting), choose the **Launch Target** (`iframe`, `window`, or `embed`), and set **Points Possible** if gradebook line items are enabled.
4. Click **Add Selected Lab to LMS**. LabsConnect signs an `LtiDeepLinkingResponse` token and posts the item(s) back to your LMS module or assignment.

### Copied LMS Courses & LTI Context Copy (PNS) `[Admin API / MCP]`

When an instructor copies a course shell from one semester to the next inside an LMS:

- **Automatic Copied-Course Launches:** When a student launches a deep-linked assignment in the copied LMS course, LabsConnect automatically resolves the linked exercise within your community without carrying over prior semester enrollments or submissions.
- **LTI Context Copy Notice (PNS):** If your LMS supports LTI 1.3 Platform Notification Service (`LtiContextCopyNotice` sent automatically by the LMS to `/lti/1.3/pns`), LabsConnect creates a new matching class section carrying forward course references and scheduling policies with an empty roster—ready for **Sync roster** (NRPS) or student launches.

### Reviewing Student LMS Submissions (`[Web UI]` `/submission-review` / `/lti/submission-review`)

When an instructor or student opens a submission review link (`LtiSubmissionReviewRequest`) from the LMS gradebook:

- **Instructors & Admins** view the target student's (`for_user`) latest live-grading assertion breakdown and/or worksheet responses.
- **Students** can view only their own submission breakdown (subject to the exercise or worksheet's feedback disclosure policy, such as withholding item details under `SCORE_ONLY`).
- **Pending Manual Review (`PendingManual`):** Whenever a worksheet contains a quarantined/reflection item awaiting adjudication, or a capstone rubric has an assertion in `NEEDS_INSTRUCTOR_REVIEW`, LabsConnect reports `PendingManual` to the LMS gradebook until you adjudicate or override the submission, at which point `FullyGraded` is synced automatically.
