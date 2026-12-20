# Student Guide Overview & Dashboard

Welcome to the LabsConnect Student Guide. Whether you launch labs from your course Learning Management System (LMS) or sign in directly through the web portal, this guide walks you through scheduling labs, using consoles and graphical desktops, checking your progress, saving work, and collaborating with teammates and instructors.

## Your Student Navigation Bar

When you sign in as a student, the top navigation bar gives you direct access to your core pages and personal settings:

| Navigation Item | Route | Purpose |
|---|---|---|
| **Dashboard** | `/` (or `/dashboard`) | View active lab sessions, upcoming reservations, quick-launch presets, recent grades, and calendar reminders. |
| **My Labs** | `/my-labs` | Schedule reservations (`ST`, `TEAM`, `OD`, `ILT`), re-enter LMS labs, resume or delete saved labs, deploy capstone sandboxes, complete worksheets, and claim Open Badges 3.0 credentials. |
| **Lab Workspace** | `/lab` | Work inside your active pod with the topology view, **Serial / CLI Console**, **Graphical Desktop (`/desktop/`)**, **DevOps IDE (`/ide/`)**, **Lab guide**, **Task checklist**, **AI Assistant**, captures, and help queue. |
| **Display & language** | Header menu | Adjust language (`en-US` / `es-US`), color theme (**System default**, **Light**, **Dark**), **Text scale** (`100%`–`200%`), **High contrast mode**, and **Reduce motion**. |
| **Security** | `/account/security` | Register and manage passkeys, hardware security keys, and TOTP authenticator apps. |
| **Accessibility & Help** | Footer button | Open keyboard shortcuts (`Ctrl+Alt+Esc`) and WCAG 2.2 AA accessibility details from any page. |

::: info LMS Launches
If your instructor embeds or links labs inside Canvas, Moodle, or Blackboard, clicking an assignment link may open **Lab Workspace** (`/lab` or a `lab-<slug>` workspace) or **My Labs** (`/my-labs`) automatically. See [Launching Labs from Your LMS (LTI 1.3 & LTI 1.1)](/getting-started/lms-launch-overview).
:::

## Using the Student Dashboard (`/`)

After signing in on `/login` (or returning from campus SSO), you land on **Dashboard** (`/` or `/dashboard`).

![LabsConnect Student Dashboard showing Active sessions, Upcoming reservations, Quick launch, and Recent grades](/screenshots/student-dashboard.png)

*The Student Dashboard (`/dashboard`) displaying an active lab session, quick-launch cards, upcoming reservations, and recent grades.*

### Top Action Buttons & Live Banners

- **Security & passkeys:** Opens **Security & Authenticators** (`/account/security`) to manage your passkeys and authenticator apps.
- **View calendar** / **Reserve a lab:** Opens **My Labs** (`/my-labs`) to browse open time slots and manage bookings.
- **Launch Queue Status banner:** Appears automatically at the top of the dashboard when an on-demand launch is waiting for compute capacity (`WAITING_FOR_CAPACITY`), showing your live FIFO queue position and a **Leave queue** button.
- **Upcoming reservation banner:** Shows the start time and pod ID of your next scheduled reservation, with a **Reservation details** shortcut to **My Labs**.

### Active Sessions

The **Active sessions** card lists any reservation currently in `ACTIVE` or `INITIALIZING` state, along with its scheduled end time.

1. Locate the active session you want to enter.
2. Click **Resume lab** to open or reconnect directly to its **Lab Workspace** (`/lab`).

If you have no running sessions, click **Reserve a lab** inside the card to schedule or launch one.

### Upcoming Reservations

The **Upcoming reservations** table shows all `SCHEDULED` reservations (`Reservation`, `Pod`, `Mode`, `Starts`, and `Status`). Click **Open calendar** to switch to **My Labs** when you are ready to launch, modify, or cancel a booking.

### Quick Launch

When compute capacity is free, the **Quick launch** panel lets you start an immediate On-Demand (`OD`) practice session without booking a future slot on the calendar:

1. Find a practice preset in **Quick launch** (showing course and estimated duration).
2. Click **Launch**.
3. LabsConnect creates an immediate `OD` reservation and opens **Lab Workspace** (`/lab`).

::: tip Persistent Always-Available Labs
If your instructor assigned you a reservation-free **always-available** persistent pod, you do not need to book a time slot—open **Lab Workspace** (`/lab`) and click **Launch Pod**. See [Reserving, Queueing & Launching Labs](/student/reserving-and-launching-labs).
:::

### Recent Grades & Reminders

- **Recent grades:** Displays your latest lab scores. Finalized scores are calculated server-side and synced automatically to your LMS gradebook when your course uses LTI 1.3 Assignment and Grade Services.
- **Reminders & Calendar:** Toggle **Reservation email reminders** on or off, or generate a personal iCalendar (`.ics`) subscription link for your calendar app.

## What to Read Next

Follow the Student Guide in sequence or jump directly to the workflow you need:

1. [Reserving, Queueing & Launching Labs](/student/reserving-and-launching-labs) — Booking `ST`, `TEAM`, `OD`, and `ILT` slots, handling capacity queues, launching reservation-free persistent pods, and managing `.ics` calendar feeds.
2. [Lab Workspace, Topology & Serial / CLI Consoles](/student/lab-workspace-and-consoles) — Navigating devices, using the interactive terminal, font scaling, screen-reader mode, Touch Key Bar, and `Ctrl+Alt+Esc` focus escape.
3. [Graphical Desktop (`/desktop/`), Audio & Browser IDE (`/ide/`)](/student/graphical-desktop-and-ide) — Opening RDP/VNC desktops, reviewing clipboard/file-transfer policies, controlling RDP guest audio, and using the browser IDE.
4. [Lab Guides, Task Checks, Live Grading & AI Assistant](/student/guides-progress-and-ai-coach) — Following interactive guides, running task checks, tracking live grading phases, and using the guardrailed AI assistant.
5. [Saving Work, Captures, Worksheets, Sandboxes & Scoreboards](/student/saving-work-captures-and-worksheets) — Extending or saving sessions, always-available idle/deep-idle behavior, screenshots, `.pcap` packet captures, link impairments, worksheets, capstone sandboxes, and pseudonymous scoreboards.
6. [Team Labs, Help Queue, Accommodations & Open Badges](/student/team-labs-help-and-accommodations) — Raising your hand in the Help Queue, collaborating in `TEAM` pods, verifying accommodations and `/submission-review`, and claiming Open Badges 3.0.
