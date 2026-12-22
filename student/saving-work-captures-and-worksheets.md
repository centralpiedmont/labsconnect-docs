# Saving Work, Captures, Worksheets, Sandboxes & Scoreboards

LabsConnect gives you multiple ways to preserve lab progress, collect evidence screenshots and packet captures, experiment with link impairments, complete interactive worksheets or Capture the Flag (CTF) challenges, build custom capstone sandboxes, and join pseudonymous class scoreboards.

## Managing Session Time, Idle Warnings & Saving Work

### Live Countdown, Expiry Warnings & Extending Your Session

In **Lab Workspace** (`/lab`), the session timer banner below the header shows your remaining time and current session state:

1. **15-minute and 5-minute warnings:** Alert banners appear automatically as time runs out, and screen readers hear threshold-only announcements at **15 minutes**, **5 minutes**, **1 minute**, **zero**, and upon session extension (never second by second).
2. **One-click extension:** Whenever your class policy allows extensions and no next reservation conflicts on your pod, click **Extend session (+N min)** directly in the warning banner to add time without closing your console or desktop. When extensions are unavailable, the banner explains why in plain words.

### Inactivity Detection, Auto-Suspend & Resume

To conserve compute capacity when learners step away, classes can enable idle suspension on `ST` and `OD` sessions:

1. **5-minute idle warning:** If no console, desktop, or IDE input is detected, an **Idle warning** banner warns that your lab will suspend in under 5 minutes. Typing in the console, working in `/desktop/` or `/ide/`, or clicking **Keep session active** immediately cancels the countdown.
2. **Suspended state (`IDLE_SUSPENDED`):** If no activity arrives before the threshold, your pod suspends to disk while your reservation remains active. Click **Resume Suspended Lab** to power your devices back on within ~60 seconds with your memory and disk state preserved.
3. **Automatic exemptions:** Reservations in **Proctored Exam Mode** or with active grading in progress are exempt from idle suspension.

### Always-Available Pod Idle Warnings & Deep-Idle Reclamation

If you are working on a reservation-free **always-available** persistent pod (`always_available`):

- **Idle warning:** After a period of inactivity, **Lab Workspace** displays an idle warning notice letting you know the pod will hibernate or shut down in about 5 minutes unless activity is detected. Typing in the console, interacting with the graphical desktop or IDE, or clicking to stay active resets the timer.
- **Hibernate or shutdown:** If idle continues past your class's idle threshold, the pod either hibernates (suspends to disk/memory) or gracefully shuts down according to your class policy—while preserving all your disk state (and skipping automatically if an instructor is shadowing or grading is active).
- **Deep-idle reclamation:** If a hibernated always-available pod stays unused past the class's deep-idle threshold (configured in hours), LabsConnect performs a graceful shutdown to reclaim host RAM without deleting your files or disk state.
- **Auto-wake on reconnect:** Whenever you return to `/lab` and click **Open lab** (or reconnect), LabsConnect automatically wakes your pod from hibernation or cold-starts it from shutdown with your disk data intact.

### Saving Ephemeral Labs vs. Ending Without Saving

On non-exam ephemeral Proxmox pods, choose how to close your session from the session timer banner (both actions open a confirmation dialog with **Keep working** focused first):

- **Save and end session:** Asks **Save your lab and end the session?**, states how long your devices are kept, and preserves your pod's disks for later resumption under **My Labs → Saved labs**. If you hit your saved-lab limit, the dialog shows a **Go to Saved labs** link.
- **End session:** Explains what happens to your work based on your pod's persistence policy (ephemeral reset, persistent reset, or persistent retain) and offers **Save and end instead** when saving is allowed. *(Hidden during proctored exams—finish via **Submit exam**.)*

### After a Session Ends

Once your reservation ends, is saved, expires, or has not started yet, a focused **Session outcome panel** (`Session ended`, `Lab saved`, `Time is up`, `Lab not open yet`, or `Exam ended`) appears at the top of `/lab`, console reconnects stop with output left read-only, the graphical desktop closes, and **Back to My Labs** / **View grade** links are displayed.

### Resuming or Deleting Saved Labs (`/my-labs`)

Open **My Labs** (`/my-labs`) and scroll to **Saved labs** (or **Saved configurations** when viewing pre-saved snapshots):

1. Each saved lab displays its exercise title, pod name, class, and expiration date. Each class enforces a per-student saved-lab quota and retention window.
2. Click **Resume** to create a new session from your saved pod disks and launch back into **Lab Workspace** (`/lab`).
3. Click **Delete** and confirm in the dialog (**Delete saved lab**) to permanently remove saved disks you no longer need and free quota for future labs.

## Capturing & Managing Screenshots

You can capture PNG screenshots directly from your console or graphical desktop during any active, non-expired session:

1. In either the **Serial / CLI Console** toolbar or the **Graphical Desktop (`/desktop/`)** toolbar, optionally type a note in **Caption (optional)**.
2. Click **Capture**. A **`Screenshot saved.`** status confirms the PNG was uploaded to your session.
3. Scroll to **My Session Screenshots** in **Lab Workspace** (`/lab`) to manage your captures:
   - **Download:** Saves the PNG file locally (`session-<id>-screenshot-<id>.png`).
   - **Attach:** Enter a **Submission ID** at the top of the panel and click **Attach** on a screenshot to link it directly to your lab submission.
   - **Delete:** Removes a capture after confirming in the **Delete screenshot** dialog.

::: info Per-Session Capture Limits
Your class configures the maximum number of screenshots allowed per session (setting `0` disables capture). Captures are private to you and your course instructors—other students cannot view them.
:::

## Link Packet Capture (`.pcap`)

Capture live network traffic on any virtual or hybrid link in your pod and inspect it in Wireshark or `tcpdump`:

1. In **Lab Workspace** (`/lab`), scroll to **Link Packet Capture (`.pcap`)** (or click **Capture link** in the **Topology** header to start on the selected link immediately).
2. Choose the **Target link** (for example, `SW1:p2-R1:p1`).
3. *(Optional)* Enter a Berkeley Packet Filter expression in **BPF filter (optional)** (such as `icmp`, `arp`, or `tcp port 22`).
4. Click **Start capture**. Captures are automatically bounded to **5 minutes** or **50 MiB** per capture; if a capture hits either bound, it stops cleanly on a complete packet boundary and displays **`Bounds Reached`**.
5. Click **Stop capture** when you have collected enough traffic.
6. Once the row badge changes to **Completed**, click **Download `.pcap`** to save the standard `.pcap` file.

## Link Unplug & Netem Impairment

Test failover, convergence, and degraded WAN conditions directly from **Link Unplug & Netem Impairment** in **Lab Workspace** (`/lab`) *(disabled automatically during Exam Mode)*:

- **Unplug / Reconnect:** Click **Unplug** beside any link (`Up`, `Impaired`, or `Unplugged`) to simulate pulling a cable, and **Reconnect** to plug it back in.
- **Impairment parameters:** Choose a **Target link**, set **Latency (ms)** (`0`–`5000`), **Jitter (ms)** (`0`–`1000`), **Loss (%)** (`0`–`100`), and optional **Bandwidth (kbps)**, then click **Apply Impairment**.
- Click **Clear Impairment** to restore clean link performance.

## Interactive Worksheets & CTF Flags

LabsConnect includes **Interactive Worksheets & CTF Flags** in two convenient places so you can answer questions while working in your pod or return to them between sessions:

- **Inline in Lab Workspace (`/lab`):** Below **Task checklist** in the left pane, linked directly to your current exercise and class.
- **In My Labs (`/my-labs`):** Beneath **Grades** and **Saved labs**, where you can also choose a **Select worksheet** and **Submission class** when completing standalone worksheets.

### Completing Questions & Submitting CTF Flags

1. Select a worksheet from **Select worksheet**.
2. For **`flag (CTF)`** questions:
   - Enter the flag string you discovered in **Enter CTF flag...** and click **Submit Flag**.
   - A **`Flag Verified`** or **`Incorrect`** badge and point score appear immediately.
3. For other question types (`short_answer`, `ip_address`, `ip_range`, `mac_address`, `numeric`, `yes_no`, multiple-choice/multi-select, `table_entry`, and `reflection (AI)`):
   - Enter or select your answers in each question card.
   - Click **Save Draft** to store progress without finalizing, or click **Finalize & Submit** to score your worksheet and sync results to your gradebook (reflection answers awaiting instructor review show `Pending` until adjudicated).

## Student Capstone Sandboxes (`/my-labs`)

When your instructor enables **Student Capstone Sandboxes** and sets a class quota on **My Labs** (`/my-labs`), you can design and deploy your own multi-node topologies:

1. Check the quota badges at the top of **Student Capstone Sandboxes** showing your class's limits (maximum nodes, vCPU cores, memory in MB, and allowed image IDs).
2. Confirm your **Class ID**, enter a **Sandbox topology name**, set **TTL (minutes)**, and choose a **Profile kind** (`proxmox_vm`, `cml2`, or `containerlab`).
3. Click **Add Node** to add nodes (up to your class node cap) and pick each node's allowed image, or click the trash icon to remove extra nodes.
4. Click **Deploy Sandbox**.
5. Under **Active Sandboxes**, click **Open lab** to enter `/lab?podId=<id>`—or click **Terminate** and confirm in **Terminate sandbox** when finished to free your active sandbox slot.

## Pseudonymous Class Scoreboards

In **Lab Workspace** (`/lab`), select the **Scoreboard** tab under **Workspace tools** to view your class ranking when enabled by your instructor:

1. Enter a **Chosen handle** (2–64 characters, for example `cyber-falcon`).
2. Keep **Show my handle on class scoreboard** checked to appear on the peer leaderboard (or uncheck it to opt out and hide your handle from classmates).
3. Click **Save handle**.

::: info Privacy Protection
Peer scoreboard rankings display only student-chosen handles along with **Lab**, **Worksheet**, **Uptime**, and **Total** points. Real names, usernames, and email addresses are never shown to classmates.
:::
