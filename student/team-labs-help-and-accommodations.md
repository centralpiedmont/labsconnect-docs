# Team Labs, Help Queue, Accommodations & Open Badges

This guide covers live collaboration in `TEAM` pods, requesting instructor or TA assistance via the Help Queue, understanding accommodations and `/submission-review`, and claiming Open Badges 3.0 credentials.

## Requesting Help with the Raise Hand Help Queue

If you get stuck during a lab, you can notify your instructor and Teaching Assistants without leaving **Lab Workspace** (`/lab`):

### One-Click Header Shortcut

- Click **Raise hand** in the **Lab Workspace** header bar to submit a help request for your currently selected device immediately. The button updates to **Hand raised**; click it again to cancel your open ticket.

### Detailed Help Ticket (with Device & Note)

1. Scroll to the **Raise Hand Help Queue** card below your console/desktop pane in **Lab Workspace** (`/lab`).
2. *(Optional)* Enter or confirm the **Target Device (optional)** (for example, `R1`).
3. *(Optional)* Describe your question or symptom in **Note for Instructor / TA (optional)** (for example, *"BGP session stuck in Active between R1 and R2"*).
4. Click **Raise Hand**.
   - Your ticket enters the class queue with status **`OPEN`**.
   - When an instructor or TA claims your ticket, the status updates to **`CLAIMED`** so you know someone is jumping into your pod.
5. If you solve the issue before staff arrive, click **Cancel Help Request** to remove your ticket from the queue.

::: note One Open Ticket Per Pod
You can hold one active (`OPEN` or `CLAIMED`) help request per pod at a time. Cancel or wait for your current ticket to be resolved before submitting another.
:::

## Recognizing Instructor Shadow & Control Banners

When an instructor or TA connects to your active session from the **Live Class Wall** or **Help Queue**, a prominent status banner appears above both your **Serial / CLI Console** and your **Graphical Desktop (`/desktop/`)**:

- **`Instructor Viewing`** (**`Read-Only`**): Your instructor or TA is observing your screen or terminal output and cannot type or click inside your session.
- **`Instructor Assisting`**: Your instructor or TA has taken audited interactive control to help demonstrate a fix. Interactive takeover is **never allowed during Proctored Exam Mode**, where staff access is strictly read-only.

When your instructor releases control, the banner reverts to **`Instructor Viewing`** or disappears when they close the shadow session.

## Collaborating in a `TEAM` Pod

When you launch a **`TEAM`** reservation shared with classmates assigned to your Lab Team:

### Active Teammate Focus Indicators

In the **Team Collaboration** card in **Lab Workspace** (`/lab`), **Active Teammate Focus** shows which device each connected teammate currently has selected (for example, *Alice Kim on `R1`*). Watch this list before editing a router or host so two teammates do not overwrite each other's commands on the same device.

### Shared Pod Scratchpad

Use the **Shared Pod Scratchpad** inside **Team Collaboration** to share IP addressing plans, VLAN tables, and troubleshooting notes with your team:

1. Type or update notes in **Shared Pod Scratchpad**.
2. Click **Save Scratchpad**.
3. Connected teammates receive the updated text automatically along with the new version badge (for example, `v3`) and the name of the teammate who last saved it.

::: tip Simultaneous Edit Protection
If a teammate saves a newer version while you are editing, LabsConnect blocks overwriting their changes (`SCRATCHPAD_VERSION_CONFLICT`). Copy your draft, refresh to view the latest version, merge your notes, and save again. Only members of your assigned team (and class staff) can view or edit your pod's scratchpad.
:::

## Time & Attempt Accommodations

Instructors can grant confidential class accommodations—a **Time multiplier** (`1.00`–`3.00`x) and **Extra attempts** (`0`–`10`)—without storing any medical details or reasons:

- **Automatic application:** Extended session durations and extra submission attempts apply automatically whenever you schedule or launch a reservation in that class.
- **Updates during an active exam:** If your instructor adjusts your accommodation while an exam session is already open, refresh your reservation or workspace so the updated end time appears in the session timer banner.
- **Verify your end time:** Check the countdown and scheduled end time shown in **Lab Workspace** (`/lab`) or **Dashboard** (`/`). If your time or attempts look incorrect, contact your instructor privately.

## Reviewing Your Graded Submissions (`/submission-review`)

When your LMS course includes a gradebook or submission review link (`LtiSubmissionReviewRequest`), opening it takes you to **LTI 1.3 Submission Review** (`/submission-review` or `/lti/submission-review`):

- **Student access scope:** Students can view **only their own** latest live grading breakdown (task pass/fail status, earned vs. possible points, and permitted hints) and worksheet submission answers. Attempts to open another student's submission are blocked and logged.
- **Held or pending grades:** Proctored exams configured to hold grades display **`Held / Pending`**, and reflection questions awaiting manual grading show **`Awaiting manual review (AGS PendingManual)`**.
- **Withheld item breakdowns:** If a worksheet uses a `SCORE_ONLY` disclosure policy, per-question answers and correctness are withheld with an explanatory notice while your overall status remains visible.

## Tracking Skills Mastery & Claiming Open Badges 3.0

Open **My Labs** (`/my-labs`) and scroll to **Skills matrix, evidence & credentials** at the bottom of the page to track competency progress across your graded work:

### My Skills Mastery

Select the **My Skills Mastery** tab to view:

- **Overall Mastery** percentage and total earned vs. possible points across all tagged competency statements.
- A table listing each competency statement, its framework and version, points earned, and mastery percentage badge.

### Claiming and Verifying Open Badges 3.0

Select the **Open Badges 3.0** tab to earn portable digital credentials:

1. Browse **Available Achievement Rules** to see each badge's title, description, required score threshold (for example, `Requires 80%`), and your current mastery percentage.
2. When you meet the threshold, the badge status shows **`Eligible`** and a **Claim Open Badge** button appears—click it to issue your signed Open Badges 3.0 credential.
3. Under **My Issued Open Badges**, click **Verify** beside any claimed credential to check its cryptographic signature (`Valid` / `Invalid`) and live revocation status (`ACTIVE` or revoked in the Bitstring Status List).
