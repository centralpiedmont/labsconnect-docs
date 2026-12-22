# Lab Guides, Task Checks, Live Grading & AI Assistant

Inside **Lab Workspace** (`/lab`), the left pane keeps your instructions, live task progress, authoritative grading status, and optional AI coaching side-by-side with your consoles and desktops.

## Prerequisites

- An active lab session for a course exercise launched from **Dashboard** (`/`), **My Labs** (`/my-labs`), or your LMS—either an `ACTIVE` reservation or a reservation-free **always-available** persistent pod assigned to your account.

## Following the Interactive Lab Guide

When your session or assigned **always-available** persistent pod is linked to a published exercise, the **Lab guide** section renders formatted instructions alongside interactive controls:

- **Reservation vs. reservation-free pod context:** During an active reservation, LabsConnect loads your guide from your active reservation (`reservation_id`). On a reservation-free **always-available** persistent pod, the workspace loads the guide directly from your pod context (`pod_id`) without requiring a calendar booking and ignores expired or unstarted reservations on that pod.
- **Inline task status & checks:** Embedded task blocks show each task's live status (`PENDING`, `PROVISIONAL_PRE_REBOOT`, `PASSED`, or `FAILED`) and a **Check** button right inside the reading flow.
- **Send to console:** Executable command blocks include a **Send to console** (or **Send to console · &lt;device&gt;**) button when you have the **Serial / CLI Console** tab open:
  1. Select the target device in **Pod devices** and make sure **Serial / CLI Console** is active.
  2. Click **Send to console · &lt;device&gt;**.
  3. Review the confirmation prompt showing the target device name and every line of commands (multi-line blocks execute immediately).
  4. Click **OK** to send the commands, or **Cancel** to leave the console unchanged.

::: warning Exam Mode & Private Credentials
In **Proctored Exam Mode**, Safe Exam Browser and testing-center network restrictions remain enforced (including when accessing guides by pod context), and both inline **Check** and **Send to console** buttons are automatically hidden. If an exercise guide displays temporary lab credentials, keep them private within your session.
:::

::: tip Troubleshooting Guide Access
- If **Lab guide** prompts you to open a reserved session, your pod is not configured as an always-available persistent pod—schedule or launch an active reservation in **My Labs** (`/my-labs`).
- If device IP addresses or temporary credentials display as `[unavailable]`, confirm your pod has finished starting and reload the workspace.
:::

## Tracking Progress with Task Checklist

Below the guide, **Task checklist** shows an overall `0%`–`100%` completion bar, earned vs. possible points, your grading policy (`Mode` and `Feedback`), and an individual card for every graded task.

### Task Status Badges

Each task badge pairs color with a distinct icon and text label:

| Status | Meaning |
|---|---|
| **`PENDING`** | Not yet checked during this reservation. |
| **`CHECKING`** | LabsConnect is actively verifying your device state for this task. |
| **`PROVISIONAL_PRE_REBOOT`** | Your configuration passed an intermediate check, **but this lab requires a reboot verification**. Official credit is only awarded after you click **Submit for grading** and the task still passes after your VMs reboot. |
| **`PASSED`** | Passed authoritative server-side verification; points are credited to your current reservation. |
| **`FAILED`** | The check did not meet the rubric criteria. Review any available hint, update your configuration, and try again. |

### Checking Tasks as You Go (`Check`)

In non-exam labs, click **Check** on any incomplete task card to run an out-of-band server-side check:

- **30-second cooldown per pod:** Milestone checks are limited to one check every 30 seconds per pod. If you click again too soon, a **`Cooldown: Ns`** badge and alert indicate when you can run the next check.
- **Remaining checks:** Each card shows how many checks remain for that task (for example, `9 of 10 checks remaining`). When a task reaches `0` checks remaining, **Check** is disabled, though you can still submit for final grading within your attempt limit.
- **Submission modes:**
  - **`PROGRESSIVE`** (without reboot requirement): Passing a check immediately credits points for that task.
  - **`FINAL_SUBMISSION`**: **Check** provides hints-only feedback without consuming a graded submission attempt; official scoring happens when you click **Submit for grading**.
- **Reboot-verified labs:** When the **`Reboot verification required`** badge appears, passing **Check** advances a task only to `PROVISIONAL_PRE_REBOOT` (`0` official points). You must click **Submit for grading** to reboot VMs and latch official credit.

### Using Hints

When your rubric uses **`HINTS_ONLY`** (default) or **`FULL_REVEAL`**, click **Show hint** on a task card to view guidance (and **Hide hint** to collapse it). Hints never reveal exact grader commands or answer keys. When a rubric or proctored exam uses **`SCORE_ONLY`**, hints and **Check** buttons are disabled.

## Submitting for Authoritative Grading

When you are ready for official grading and LMS score sync:

1. Verify your work is saved cleanly on your devices (for example, `write memory` / `copy running-config startup-config` on network devices, or persistent firewall/service rules on Linux and Windows hosts).
2. Click **Submit for grading** (**Submit exam** in a proctored exam) in the **Lab Workspace** header.
3. Confirm in the dialog (**Keep working** has focus first; attempt counts appear once known, and exams note that work cannot be changed after submitting). While running, the button stays disabled and reads **Grading...**.
4. Follow the live **Grading phase** stepper in the left pane as it advances automatically—when complete, a polite status notice summarizes your score with a **See task results** button:
   1. **`QUEUED`** — Submission accepted and queued for evaluation.
   2. **`REBOOTING`** *(when reboot verification is required)* — Lab VMs reboot to confirm configuration persistence across restarts.
   3. **`WAITING_QGA`** *(when reboot verification is required)* — Waiting for guest agents to report ready after boot.
   4. **`RUNNING_ASSERTIONS · VERIFYING N/M`** — Out-of-band grading assertions run one by one with live progress updates.
   5. **`SCORING`** — Authoritative score is computed and recorded.
   6. **`COMPLETED · SYNCED`** (or **`FAILED`**) — Task cards refresh with final status and scores, and grades sync back to your LMS course gradebook via LTI 1.3 AGS (unless held by a proctored exam until your instructor clicks **Release Exam Grades**).

## Using the Lab AI Assistant

When enabled by your instructor for a class (off by default, and always disabled during proctored exams and inside `?popout=1` windows), click **AI Assistant** in the **Lab Workspace** header to open the **Lab AI Assistant** drawer.

### Understanding the Coaching Guardrails

Every assistant panel and response displays the **`AI-Generated Coaching (May Contain Errors)`** badge and a reminder that it is **never authoritative grading**:

- **What it sees:** Your active lab guide, your own task progress, and hints already permitted by your rubric's feedback policy.
- **What it cannot see:** Rubric answer keys, grading commands, fault injection specs, credentials, or other students' work. Personal identifiers (names, usernames, emails, and source IPs) are scrubbed before reaching the AI service.
- **Instructor visibility:** Coaching transcripts are saved to your class history so your instructor can review them.

### Asking Questions (`In-Lab Coach`)

1. Ensure the **In-Lab Coach** tab is selected inside **Lab AI Assistant**.
2. Type a specific question in **Ask the Lab Assistant** (for example, *"Why is my OSPF neighbor stuck in INIT on R1?"*) and click **Ask assistant**.
3. Verify any suggested troubleshooting concepts against your lab guide and device output.

### Reviewing Missed Tasks (`Post-Attempt Guidance`)

After you submit a graded attempt in a class with post-attempt guidance enabled:

1. Switch to the **Post-Attempt Guidance** tab in **Lab AI Assistant** (or click **Refresh guidance**).
2. Review the AI-generated remediation summary listing missed tasks and permitted hints to guide your next attempt.

::: info Monthly AI Budget Caps
If your class or community reaches its monthly AI token or spending allowance, the assistant pauses cleanly without interrupting your running lab devices, consoles, or grading.
:::
