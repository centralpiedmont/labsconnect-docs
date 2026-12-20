# Welcome & Core Concepts

LabsConnect is a multi-tenant hands-on learning platform for networking, cybersecurity, cloud, Linux, Windows, and DevOps labs. Whether you enter directly through the web portal or launch an assignment from your Learning Management System (LMS), a few core concepts explain how your workspace fits together.

## Platform Mental Model

### Communities

A **community** is an isolated tenant workspace—for example, a university department, campus, or training organization. Each community has its own slug (such as `networking-dept`), optional dedicated hostname, branding (logo, colors, and announcement banner), courses, user accounts, and pod inventory.

### Courses, Classes, and Teams

- **Courses** hold shared curriculum definitions, course content files, topologies, exercises, and grading rubrics.
- **Classes** represent specific sections or academic terms (for example, `NET-125 Section 02 · Fall 2026`) with enrolled rosters, scheduling rules, student accommodations, and optional **Lab Teams**.
- **Teams** allow two or more students in a class to share a single pod, collaborate on devices, and edit a synchronized **Shared Pod Scratchpad**.

### Topologies, Realization Profiles, and Pods

- A **topology** defines the logical devices (routers, switches, firewalls, Linux or Windows hosts, DevOps IDE workstations, traffic generators, and isolated grading probes) and the links between them.
- A **realization profile** maps that logical topology to actual infrastructure—such as Proxmox VE virtual machines, Cisco Modeling Labs (CML), Containerlab, physical Cisco racks, hybrid setups, or lightweight workstations.
- A **pod** is a live, isolated instance of a topology assigned to you, your team, or your class. Each pod has its own dedicated virtual or physical devices and isolated network links.

### Reservations vs. Always-Available Persistent Pods

LabsConnect supports two ways to run labs, depending on how your instructor configures the course:

1. **Scheduled & On-Demand Reservations:**
   - **ST (Self-Timed):** Reserve a specific future time slot from **My Labs** (`/my-labs`).
   - **TEAM (Group):** Reserve a shared time slot for your assigned **Lab Team**.
   - **OD (On-Demand):** Start an immediate session via **Quick launch** on **Dashboard** (`/`) or by launching directly from an LMS assignment link.
   - **ILT (Instructor-Led):** Join or launch a scheduled class session coordinated by your instructor.
   - If compute capacity is temporarily full, your launch enters a FIFO capacity queue (`WAITING_FOR_CAPACITY`) and starts automatically when a slot opens.

2. **Always-Available Persistent Pods:**
   - For courses configured with persistent pods, you do not need to book a time slot in advance.
   - Open **Lab Workspace** (`/lab`) and click **Launch Pod** to wake or start your dedicated pod.
   - Your disk state persists across sessions, and idle pods hibernate or shut down cleanly and auto-wake when you return.

### Sessions & Workspace Tools

An active lab **session** gives you browser-based access to your pod over a dedicated, same-origin workspace (`lab-<slug>` or `/lab`):

- **Topology & Pod devices:** Inspect device status and switch between devices with one click or keyboard navigation.
- **Serial / CLI Console:** Interactive terminal access with automatic reconnect, output replay, font scaling, screen-reader transcript, and a Touch Key Bar.
- **Graphical Desktop (`/desktop/`):** Same-origin Apache Guacamole RDP/VNC workstation view with configurable clipboard/file-transfer policy and RDP guest audio for Windows screen readers.
- **DevOps IDE (`/ide/`):** Browser-based code editor mounted directly inside your authenticated lab session.
- **Lab guide, Task checklist & AI Assistant:** Step-by-step Markdown guides with clickable command blocks, live task checks, authoritative grading submission, and optional guardrailed coaching.

## User Roles at a Glance

Your account role determines which navigation items and actions appear in the LabsConnect interface:

| Role | Typical Person | What You Can Do |
|---|---|---|
| **Student** (`student`) | Enrolled learner | Launch and reserve labs, use consoles/desktops/IDE, run task checks, submit labs and worksheets, capture screenshots and `.pcap` files, raise hand for help, earn Open Badges. |
| **Teaching Assistant** (`teaching_assistant`) | Lab TA or peer mentor | Monitor **Live Class Wall**, claim and resolve **Help Queue** tickets, shadow student consoles/desktops, take non-exam control to assist, and view class analytics and scoreboards. |
| **Instructor** (`instructor`) | Course faculty or lab author | All TA actions plus managing courses/classes/accommodations, building topologies and rubrics in **Studio**, importing Packet Tracer files, configuring proctored exams, reviewing integrity alerts, resetting pods to golden snapshots, and managing checkpoints/ACLs. |
| **Community Administrator** (`community_admin`) | Department or tenant admin | All instructor actions across every class in the community plus tenant branding, pod recovery/CRUD, pre-warming, sandbox quotas, AI budgets, departmental showback, and audit log verification (read-only view of **Compute**). |
| **System Administrator** (`system_admin`) | Platform owner | Platform-wide setup (`bootstrap-admin`), creating/suspending communities, LTI 1.3 Dynamic Registration & deployment bindings, and managing compute backends, BYOI images, and vendor licenses. |

For the complete feature-by-feature breakdown, see the [Role & Permission Matrix](/reference/role-capabilities-matrix).

## Next Steps

- **Signing in directly?** Follow [Signing In, SSO, Passkeys & Account Security](/getting-started/sign-in-and-security).
- **Coming from Canvas, Moodle, or Blackboard?** Read [Launching Labs from Your LMS (LTI 1.3 & LTI 1.1)](/getting-started/lms-launch-overview).
- **Need high contrast, larger text, Spanish (`es-US`), or screen-reader mode?** See [Display Preferences, Localization & Accessibility](/getting-started/accessibility-and-display).
