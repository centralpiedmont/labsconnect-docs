# Instructor & TA Guide Overview

This guide covers everything faculty, lab authors, and Teaching Assistants (TAs) need to build hands-on courses, configure policies and accommodations, author topologies and automated rubrics, import Packet Tracer activities, run proctored exams, and coach students in real time on LabsConnect `v2.3.0`.

## Web UI vs. API & MCP Workflows

Throughout this guide, each task indicates where you perform it:

- **`[Web UI]`** — Available directly in your browser from the LabsConnect navigation bar.
- **`[Admin API / MCP]`** — Configured through the LabsConnect REST API or the **Instructor Authoring MCP Server** (`/api/v1/mcp`) when no standalone Web UI form exists for that setting.

## Instructor vs. Teaching Assistant Permissions

LabsConnect separates full curriculum authoring and grade governance (**Instructor**) from live lab facilitation (**Teaching Assistant**). TAs can hold either a platform-level `teaching_assistant` role or a class-scoped `teaching_assistant` enrollment (`Course role`).

### Navigation & Page Access

| Area / Route | Teaching Assistant (`teaching_assistant`) | Instructor (`instructor`) |
|---|---|---|
| **Dashboard** (`/`) & **My Labs** (`/my-labs`) | Visible | Visible |
| **Courses** (`/courses`) | Hidden from primary navigation | Visible (`Courses & Classes`, `Scheduling & Accommodations`; `Communities & Branding` is admin-only) |
| **Studio** (`/studio`) | Hidden from primary navigation | Visible (`Topology Designer`, `Exercises & Guides`, `Probe Builder & Suites`) |
| **Instructor** (`/instructor`) | Visible for assigned sections | Visible for assigned sections |
| **Pods** (`/pods`) | Hidden from primary navigation | Visible with restrictions (view pods, manage Pod ACLs, manage Instructor Checkpoints, run **Reset to Golden**, manage class pre-warming & sandbox quotas; **Recover** and pod CRUD are admin-only) |
| **Compute** (`/compute`) | Hidden | Hidden from navigation (`Compute` UI is admin-only; instructors have read-only API access to BYOI images and licenses) |
| **Analytics** (`/analytics`) | Hidden from primary navigation | Visible (`Overview`, `Usage`, `Recordings`, `Skills & badges`; `Showback` departmental CSV, `AI assistance budget`, and `Audit log` require admin access) |
| **LTI Deep Linking** (`/deep-linking`) & **Submission Review** (`/submission-review`) | View submission breakdowns in `/submission-review` only | Full Deep Linking exercise selection (`/deep-linking`) and student submission review (`/submission-review`) |

### Exact Panel Visibility & Action Rules on `/instructor`

On **Instructor** (`/instructor`), what appears on screen and which write actions succeed depend on your role:

| Panel on `/instructor` | Visible to TA? | What a TA Can Do vs. Instructor-Only Actions |
|---|---|---|
| **Live Class Wall** & **Help Queue** | Yes | TAs can monitor student pods, click **Claim & Jump** / **Resolve**, open read-only **Shadow** sessions, and use **Take Control** / **Release Control** outside proctored exams. |
| **Session screenshots** (`ClassScreenshotGallery`) | Yes | TAs can filter, preview, and **Download ZIP** of class screenshots. |
| **Learning outcomes** & **Class Scoreboard** | Yes | TAs can view active time, at-risk flags, task/question outcomes, and the scoreboard; toggling scoreboard state requires an instructor or community administrator. |
| **Proctored Exams & Signed Evidence Bundles** | Renders in UI | TAs can inspect exam configurations, review submissions, and click **Download Evidence Bundle**. Creating, editing, or deleting exam configurations and clicking **Release Exam Grades** are restricted to instructors and administrators (rejected if attempted by a TA). |
| **Exercise Lifecycle, Revisions & Fact-Based Regrade** | Renders in UI | TAs can view revision history, class pins, and rubric versions. Publishing/archiving exercises, pinning class revisions, previewing/applying fact-based regrades, importing catalog bundles, and syncing Git sources are restricted to instructors and administrators (rejected if attempted by a TA). |
| **Integrity review queue** | **Hidden** | Visible only to `instructor`, `community_admin`, and `system_admin`. TAs cannot view similarity pairs or console burst counters. |
| **Class Scheduling Policy** | **Hidden** | Visible only to `instructor`, `community_admin`, and `system_admin`. |
| **Student Accommodations** | **Hidden** | Visible only to `instructor`, `community_admin`, and `system_admin`. |
| **Interactive Worksheets & CTF Flags** | **Hidden** | Visible only to `instructor`, `community_admin`, and `system_admin` on `/instructor`. |

In addition, TAs are blocked from accessing student-inaccessible `GRADER_PROBE` devices and cannot apply score overrides (`grading:override`). For the full cross-role comparison, see the [Role & Permission Matrix](/reference/role-capabilities-matrix).

## Typical Semester Workflow

1. **Set up courses, classes, and rosters:** Create your course, open term sections, enroll TAs and students (or sync from your LMS via **Sync roster**), and organize **Lab Teams** in [Managing Courses, Classes, Enrollments & Teams](/instructor/courses-classes-and-rosters).
2. **Configure policies, accommodations, and LMS links:** Set cooldowns, concurrency caps, time/attempt accommodations, pre-warming schedules, and LTI 1.3 Deep Linking in [Class Policies, Accommodations, Pre-Warming & LMS Integration](/instructor/scheduling-accommodations-and-lms).
3. **Design topologies or import Packet Tracer labs:** Build hardware-independent topologies and Markdown lab guides in [Topology Studio, Realization Profiles & Lab Guides](/instructor/topology-studio-and-exercises), or convert `.pka`/`.pkt`/`.pkz` files in [Importing & Converting Packet Tracer Labs (.pka, .pkt, .pkz)](/instructor/packet-tracer-import-and-conversion).
4. **Build automated grading and interactive checks:** Assemble no-code probes, 3-tier custom evaluation suites, capstone scoring rubrics, worksheets, CTF flags, and AI coaching in [Automated Grading, Custom Evaluations & Capstone Scoring](/instructor/grading-rubrics-and-custom-evals) and [Worksheets, CTF Challenges, AI Coach & MCP Authoring](/instructor/worksheets-ctf-and-ai-coaching).
5. **Run classes, proctored exams, and credentialing:** Monitor live pods, proctor exams, review integrity alerts, inspect recordings, and award Open Badges 3.0 in [Live Class Wall, Proctored Exams, Analytics & Credentials](/instructor/live-classroom-exams-and-analytics).
