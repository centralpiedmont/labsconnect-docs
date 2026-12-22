# Reserving, Queueing & Launching Labs

Depending on how your course is set up, you will either schedule and launch a **reservation** from **My Labs** (`/my-labs`), launch an assigned **always-available persistent pod** directly from **Dashboard**, **My Labs**, or the `/lab` **Lab Chooser**, or connect through an LMS assignment link.

## Prerequisites

- An active LabsConnect account enrolled in your course section (see [Signing In, SSO, Passkeys & Account Security](/getting-started/sign-in-and-security) or [Launching Labs from Your LMS (LTI 1.3 & LTI 1.1)](/getting-started/lms-launch-overview)).
- For **With my team** (`TEAM`) reservations, your instructor must have already assigned you to a Lab Team in the class.

## Understanding Reservation Modes

On **My Labs** (`/my-labs`), the **Schedule a lab** calendar lets you select one of four reservation modes:

| Mode | Full Label | When to Use |
|---|---|---|
| **`ST`** | **On my own** (`ST`) | Individual self-paced lab work scheduled on a future or immediate time slot. |
| **`TEAM`** | **With my team** (`TEAM`) | Shared lab session for members of your assigned Lab Team on a shared team pod. |
| **`OD`** | **On demand** (`OD`) | Immediate lab session launched when compute capacity is available (including on-demand LMS assignment links). |
| **`ILT`** | **Class session** (`ILT`) | Instructor-led class blocks coordinated during live sessions. |

### Class Scheduling Rules

Your instructor configures class-level scheduling rules to ensure fair pod availability for everyone in the section:

- **Active class dates:** Student reservations can only be created while your enrollment is active and before the class end date.
- **Default and maximum duration:** **Schedule a lab** displays your class's **Default duration** (in minutes). Reservations cannot exceed the class maximum duration.
- **Concurrent reservation limit:** You can hold only up to your class's maximum number of concurrent active or scheduled reservations at once.
- **Cooldown period:** If your class enforces a cooldown window between reservations, wait until the spacing period passes before booking another slot.
- **No double-booking:** Each pod allows only one active or scheduled reservation at a time.

::: info Time and Attempt Accommodations
If your instructor has granted you extended time (`1.00`–`3.00`x) or extra attempts (`0`–`10`), those adjustments apply automatically to your reservations and graded attempts. See [Team Labs, Help Queue, Accommodations & Open Badges](/student/team-labs-help-and-accommodations).
:::

## Scheduling and Launching a Lab from My Labs (`/my-labs`)

![LabsConnect My Labs page showing active sessions, weekly Schedule a lab calendar grid, and Active/Scheduled reservations](/screenshots/student-my-labs.png)

*The **My Labs** page (`/my-labs`) showing your assigned pods, weekly rolling slot picker populated with your enrolled exercises, and active reservation launch controls.*

### Book a Time Slot (Select, Review, Confirm)

Booking takes three steps—nothing is booked until you confirm in the **Review reservation** dialog:

1. Open **My Labs** (`/my-labs`) from the top navigation bar.
2. In the **Schedule a lab** card, choose a **Lab** from your active courses and select a **Mode** (**On my own**, **With my team**, **On demand**, or **Class session**).
3. Click an open time slot in the upcoming 7-day grid—it is marked **Selected** and nothing is booked yet. Times already started are marked **Past**, and your own overlapping bookings appear as **Your lab: *lab name***.
4. Click **Reserve a lab** to open **Review reservation**. Check the lab, pod, date/time, mode, and **Duration** list, then click **Reserve** (or **Change** to return to the grid with your time still selected). While saving, the button reads **Reserving...** and the grid stays disabled so a second click cannot double-book.
5. A confirmation message appears (for example, `Booked: Lab 6: OSPF, Tue, Dec 22 at 10:00 AM for 2 hours.`), and focus moves to the new row under **Your bookings**.

*(While loading, **My Labs** displays **Loading labs...** and disables booking until data arrives; if part of the page fails to load, **We could not load your labs** or **Some of this page did not load** appears with a **Try again** button and a **Reference:** line instead of misleading empty states.)*

### Proctored Exams (`/exam/:reservationId`)

Proctored exam reservations display a **Proctored exam** badge on **Dashboard** and **My Labs**, with an **Open exam** button instead of **Launch**. Opening `/exam/:reservationId` shows:

1. The scheduled start window, duration, and **Exam rules** (console recording, desktop recording when enabled, Safe Exam Browser requirement, held grades, disabled clipboard/file transfers, and final submission).
2. An **Environment check** verifying Safe Exam Browser and network allowlist requirements, with a **Check again** button if a check fails.
3. A required recording acknowledgement checkbox that enables **Start exam** only after all checks pass (plus **Cancel exam booking** if you need to cancel beforehand). Inside an exam workspace, **End session** is hidden so you finish through **Submit exam**.

### Launch or Re-Enter a Reservation

1. To start a `SCHEDULED` reservation when its window opens, click **Launch #&lt;id&gt;** in **My Labs**.
2. Whenever you have an `ACTIVE` or `INITIALIZING` reservation (whether booked here or launched from Canvas, Moodle, or Blackboard), click **Resume lab** / **Re-enter lab** on **Dashboard** (`/`), **My Labs**, or the `/lab` **Lab Chooser**—finished (`COMPLETED`, `CANCELLED`, or `FAILED`) reservations never show a stale re-entry link.
3. LabsConnect opens **Lab Workspace** (`/lab`) with your authenticated session.

::: tip Automatic Startup Retries
If a virtual machine or network backend hits a temporary startup hiccup while `INITIALIZING`, LabsConnect automatically retries startup up to three total attempts before marking a pod as failed.
:::

### Cancel a Reservation

If your plans change and you no longer need a `SCHEDULED` or `ACTIVE` reservation:

1. In **My Labs** (`/my-labs`), locate the reservation under **Schedule a lab** and click **Cancel #&lt;id&gt;**.
2. Review the **Cancel reservation #&lt;id&gt;?** confirmation dialog—canceling ends any running lab session on that reservation immediately.
3. Click **Cancel reservation** to confirm.

## Launching Always-Available Persistent Pods (No Reservation Needed)

For courses configured with individual persistent practice or project pods (`always_available`), you do **not** need to schedule a reservation slot on the calendar.

### How to Launch an Always-Available Pod

1. Find your assigned persistent pod (for example, `demo-linux-pod-01`) on **Dashboard** (`/`), **My Labs** (`/my-labs`), or the **Lab Chooser** at `/lab`.
2. Click **Open lab** (including inside the workspace header or **Topology** drawer for multi-device always-available pods).
3. What happens next depends on your pod's current state:
   - **First launch:** LabsConnect checks compute admission capacity, assigns your persistent workspace session without creating a reservation or counting against your class reservation limits (`max concurrent` or `cooldown`), and provisions your devices.
   - **Subsequent launches (auto-wake on reconnect):** If your pod was hibernated or gracefully shut down after sitting idle, clicking **Open lab** or reconnecting automatically wakes your pod and restores your workspace with all saved disk contents intact.
   - **If capacity is temporarily full:** When launch queueing is enabled on your class, your pod launch enters the capacity queue (`WAITING_FOR_CAPACITY`) and starts automatically when capacity frees up.

::: note Scope of Always-Available Pods
Always-available launch applies only to individual persistent pods assigned to your account with an active retention date. Shared `TEAM` pods and ephemeral class pods continue to use standard reservations. For details on idle warnings and deep-idle reclamation on persistent pods, see [Saving Work, Captures, Worksheets, Sandboxes & Scoreboards](/student/saving-work-captures-and-worksheets).
:::

## Capacity Queueing (`WAITING_FOR_CAPACITY`)

When all compute hosts or vendor licenses for a class are temporarily busy during an On-Demand (`OD`) or always-available pod launch (and your class has launch queueing enabled), your request enters the capacity queue instead of failing immediately.

### What to Expect While Queued

1. A blue **Launch Queue Status** banner appears on **Dashboard** (`/`) showing:
   - **You are number N in line.**
   - **`WAITING_FOR_CAPACITY`** status badge
   - A **`Live`** (real-time WebSocket) or **`Standard`** (periodic refresh) connection badge
   - The remaining wait time before automatic timeout (default maximum is `15` minutes, configurable per class)
2. Requests on the same compute backend are admitted strictly in **first-in, first-out (FIFO)** order—later requests cannot jump ahead of yours.
3. As soon as a pod or compute slot opens, your reservation is promoted automatically and a confirmation banner notifies you that it is ready to launch.
4. To withdraw from the queue at any time, click **Leave the line**. If capacity does not open before the maximum queue window expires, the queued launch expires automatically (`CAPACITY_QUEUE_TIMEOUT`).

## Managing Reminders & Personal Calendar Feeds

On **Dashboard** (`/`), use the **Reminders & Calendar** card to control email alerts and subscribe from your personal calendar app:

### Email Reminders

- Use the **Reservation email reminders** switch (**On** / **Off**) to opt out of or re-enable reminder emails sent before scheduled (`ST`, `ILT`, and `TEAM`) labs begin.

### Personal iCalendar (`.ics`) Feed

1. In **Reminders & Calendar**, click **Generate feed URL** (or **Rotate feed URL** if a feed is already active).
2. Copy the **Feed URL (shown once)** immediately using **Copy** and add it as a subscribed calendar in Apple Calendar, Google Calendar, or Outlook.
   - For security, only the SHA-256 hash of the 256-bit token is stored on the server, so the full URL cannot be displayed again after you leave the page.
   - The `.ics` feed contains only reservation start/end timestamps and exercise titles—never your email address, username, or internal pod IDs.
3. If a calendar link is ever shared accidentally, click **Revoke feed tokens** and confirm in the dialog. Existing `.ics` URLs stop working immediately (`HTTP 401`) until you generate a new link.

## Troubleshooting

- **Cannot book a reservation (`RESERVATION_CONFLICT` or policy error):** Check that you have not reached your class's concurrent reservation limit, that enough cooldown hours have passed since your last reservation, and that the duration does not exceed your class maximum.
- **Queued launch timed out:** Retry during off-peak hours or schedule an `ST` slot in **My Labs** (`/my-labs`) ahead of time.
- **Need help with a broken pod?** See [Troubleshooting & FAQs](/reference/troubleshooting-and-faq).
