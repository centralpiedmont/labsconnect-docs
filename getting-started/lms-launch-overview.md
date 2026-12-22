# Launching Labs from Your LMS (LTI 1.3 & LTI 1.1)

If your school or organization connects LabsConnect to Canvas, Moodle, Blackboard, or another Learning Management System (LMS), you can launch labs directly from your course modules or assignments without managing a separate password.

## How LMS Launch & Identity Provisioning Work

1. Sign in to your LMS course and click a LabsConnect assignment or module link.
2. Your LMS initiates an **LTI 1.3** OpenID Connect launch (or, where configured by an administrator for legacy platforms, an **LTI 1.1** OAuth launch).
3. LabsConnect verifies the signed launch, matches your institutional community, and automatically creates or signs into your account with your course role (`student`, `teaching_assistant`, or `instructor`).

::: info Administrator Account Isolation
Platform-wide `system_admin` accounts cannot be entered via LTI launches. If you are a system administrator testing a course, use a dedicated instructor or student test account.
:::

## Embedded (Iframe) vs. New-Tab Launches

Your instructor or LMS administrator chooses whether an assignment opens inside an LMS iframe or in a new browser tab:

- **New-tab (top-level) launches** open the full LabsConnect interface, including the top navigation bar, **My Labs**, **Lab Workspace**, or **Studio**.
- **Embedded (iframe) launches** open a streamlined view inside your LMS window (such as `/lti-embed/my-labs`, `/lti-embed/studio`, or an embedded **Lab Workspace**). LabsConnect uses partitioned cookies (CHIPS) and LTI Platform Storage recovery so modern browsers with strict third-party cookie controls still launch reliably inside an iframe.
  - Embedded **My Labs** links support `?exercise_id=<id>` to pre-select an assignment lab and carry embed mode through launch and return links.
  - If an LMS session exchange fails (after one automatic retry) or expires inside an iframe, LabsConnect displays **Your course link has expired** inside the frame rather than redirecting to `/login`, and hides role-gated navigation while signed out.
  - Embedded **Studio** (`/lti-embed/studio`) is restricted to instructors and administrators.

::: tip Pop-Out Consoles & Desktops
Even when launched inside an LMS iframe, you can use **Pop out** or **Full screen** inside the **Lab Workspace** to work comfortably in a larger window (make sure pop-ups are allowed for your LabsConnect site if your browser blocks the new window).
:::

## Where You Land After Clicking an LMS Link

Depending on the link type and your current reservation status, LabsConnect routes you automatically:

| Launch Type | What Happens | Destination |
|---|---|---|
| **Exercise link (active or on-demand LTI session)** | Automatically attaches to your existing on-demand LTI session for that assignment, or provisions/reserves a pod if configured. | **Lab Workspace** (`/lab` or `lab-<slug>`) |
| **Exercise link (no auto-attached session yet)** | Shows the linked exercise in **My Labs** so you can schedule or launch a slot. | **My Labs** (`/my-labs?exercise_id=...`) or `/lti-embed/my-labs` |
| **General course link (student)** | Opens your course lab list and reservations. | **My Labs** (`/my-labs` or `/lti-embed/my-labs`) |
| **General course link (instructor / admin)** | Opens topology and exercise authoring when no specific exercise is attached. | **Studio** (`/studio` or `/lti-embed/studio`) |
| **Deep Linking picker (`LtiDeepLinkingRequest`)** | Instructors browse community exercises, set launch targets and points, and click **Add Selected Lab to LMS**. | **LTI 1.3 Deep Linking** (`/deep-linking`) |
| **Submission Review (`LtiSubmissionReviewRequest`)** | Opens the latest graded lab and worksheet breakdown from the LMS gradebook. | **Submission Review** (`/submission-review`) |

### Re-Entering an Active LMS Lab

If you close your browser tab or return to your LMS while your on-demand LTI reservation is still active:

- Clicking the same LMS assignment link again reconnects you to the **same active reservation and pod** rather than starting a duplicate pod.
- You can also open **My Labs** (`/my-labs`) and click **Re-enter lab** in the **Launched from your course (LTI 1.3)** card while your session remains active.

## Reviewing Submissions (`/submission-review`)

When opened from an LMS gradebook or assignment submission link (`LtiSubmissionReviewRequest`), LabsConnect displays **LTI 1.3 Submission Review** (`/submission-review`):

- **Students** can view only their **own** latest live grading breakdown (task pass/fail badges, earned vs. possible points, and permitted hints) and worksheet submission answers. Attempts to view another student's submission are blocked and audited.
- **Instructors and Teaching Assistants** can open a target student's latest live grading breakdown and worksheet answers directly from the LMS speed-grader/gradebook (`for_user`), including manual review badges (`PENDING_REVIEW`) and any override scores.
- **Withheld breakdown notice:** When a worksheet uses a `SCORE_ONLY` disclosure policy (for example during an exam), per-question answers and correctness are withheld with an explanatory notice while total score status remains visible.

## Automatic Grade Sync to Your LMS

When you click **Submit for grading** in a lab workspace or **Finalize & Submit** on a worksheet:

1. LabsConnect runs server-authoritative verification out-of-band against your pod or evaluates your worksheet answers.
2. Scores are synced back to your LMS gradebook automatically via **LTI 1.3 Assignment and Grade Services (AGS)** (or LTI 1.1 Basic Outcomes when legacy LTI 1.1 is enabled).
3. If your assignment is a **Proctored Exam** configured with **Hold Grades Until Release**, your score shows as **Held / Pending** until your instructor clicks **Release Exam Grades**.
4. For open-ended reflection questions awaiting instructor adjudication, the LMS receives a `PendingManual` status until grading is finalized.
