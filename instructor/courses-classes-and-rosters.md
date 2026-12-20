# Managing Courses, Classes, Enrollments & Teams

Instructors and administrators organize curriculum, academic term sections, student and TA enrollments, and collaborative **Lab Teams** from **Courses** (`/courses`), and synchronize LMS rosters from **Instructor** (`/instructor`).

> **Permission Note:** **Courses** (`/courses`) is available to `instructor`, `community_admin`, and `system_admin` accounts. Teaching Assistants (`teaching_assistant`) do not have access to `/courses` and cannot create courses, classes, enrollments, or teams.

## 1. Creating and Managing Courses `[Web UI]`

Open **Courses** (`/courses`) and select the **Courses & Classes** tab.

![LabsConnect Courses, Classes and Community Administration page showing NET-101 course table, course creation form, content registration, and classes table](/screenshots/instructor-courses.png)

*The **Courses & Classes** tab on `/courses` showing an active course (`NET-101`), content registration, and class sections.*

### Create or Edit a Course

1. Under **Courses & Content**, fill in:
   - **Course code** (for example, `NET-125`). Once created, the course code is fixed when editing.
   - **Course title** (for example, `Routing & Switching Essentials`).
   - **Description** (optional summary).
2. Click **Create course**.
3. To update an existing course, click **Edit** on its row, modify **Course title** or **Description**, and click **Save course** (or **Cancel**).
4. To remove an unused course, click **Delete** and confirm in the dialog.

### Register Course Content Metadata

You can attach verified curriculum file metadata (such as PDF workbooks or reference packets) to the currently selected course:

1. Click a course's **Course code** link in the **Courses & Content** table to select it.
2. Under **Register Course Content**, enter:
   - **Content title** (for example, `OSPF Workbook PDF`)
   - **MIME type** (for example, `application/pdf`)
   - **Storage path** (for example, `/content/lab-guide.pdf`)
   - **SHA-256 (64 hex)** digest of the file
3. Click **Add content**.

## 2. Creating Classes and Extra-Credit Caps `[Web UI]`

Each **class** represents a live term section of a course with its own schedule, roster, policies, and gradebook settings.

1. Select the parent course in the **Courses & Content** table.
2. Under **Classes, Enrollments & Teams**, enter:
   - **Class name** (for example, `NET-125 Section 02`)
   - **Semester** (for example, `Fall 2026`)
   - **Start date** and **End date**
3. Click **Create class**.

### Extra Credit Cap (`allow_score_over_max`)

In the classes table, the **Extra Credit Cap** column shows whether scores can exceed `100%` of standard points:

- **Capped (100%)** *(default)* — Extra-credit tasks help students recover missed standard points up to `max_score`, but final totals never exceed `100%`.
- **Allowed (>100%)** — Extra-credit tasks can push a student's total score above `max_score` (for example, `110 / 100`).

Click the status button in the **Extra Credit Cap** column to toggle between **Capped (100%)** and **Allowed (>100%)** for that class.

The classes table also displays **Default / Max** reservation minutes and whether **Reservations** are currently **Open** or **Closed**.

## 3. Enrolling Students, TAs, and Co-Instructors `[Web UI]`

1. Click a class name in the **Classes, Enrollments & Teams** table to select it.
2. Under **Enroll Account**, enter the user's **Account ID**.
3. Choose the **Course role**:
   - `student` — Standard learner access for that class.
   - `teaching_assistant` — Grants TA access to **Live Class Wall**, **Help Queue**, non-exam session control, **Session screenshots**, **Learning outcomes**, and **Class Scoreboard** for that section.
   - `instructor` — Grants co-instructor privileges for that class section.
4. Click **Enroll user**.

> **Security Note:** Class enrollments never grant platform-level administrator privileges and cannot escalate any account to `system_admin`.

## 4. Forming Lab Teams `[Web UI]`

For collaborative or team-based labs (`TEAM` reservations or shared persistent pods), group enrolled students into **Lab Teams**:

1. Select the target class in the **Classes, Enrollments & Teams** table.
2. Under **Create Lab Team**, enter a **Team name** (for example, `Blue Team Alpha`).
3. Enter **Member account IDs (comma-separated)** (for example, `101, 102`).
4. Click **Create team**.

Team members share access to `TEAM`-mode reservations, live teammate device focus indicators, and the synchronized **Shared Pod Scratchpad** in **Lab Workspace** (`/lab`). See [Team Labs, Help Queue, Accommodations & Open Badges](/student/team-labs-help-and-accommodations) for the student collaboration experience.

## 5. Syncing Rosters from Your LMS (LTI 1.3 NRPS) `[Web UI]`

If your class is bound to an LTI 1.3 LMS course (Canvas, Moodle, Blackboard, or D2L) with Names and Role Provisioning Services (NRPS 2.0) enabled:

1. Open **Instructor** (`/instructor`) and select the section in **Active Class**.
2. Click **Sync roster** in the page header.
3. LabsConnect queues or runs an NRPS 2.0 sync and displays a status banner reporting how many enrollments were **added**, **updated**, or **dropped**.

Teaching Assistants (`teaching_assistant`, including students holding a `teaching_assistant` course role) are always blocked from triggering NRPS roster synchronization (`403 INSUFFICIENT_ROLE`); only `instructor`, `community_admin`, and `system_admin` accounts can run **Sync roster**.

## Next Steps

- Configure reservation limits, student accommodations, and LMS Deep Linking in [Class Policies, Accommodations, Pre-Warming & LMS Integration](/instructor/scheduling-accommodations-and-lms).
- Build or import lab topologies in [Topology Studio, Realization Profiles & Lab Guides](/instructor/topology-studio-and-exercises).
