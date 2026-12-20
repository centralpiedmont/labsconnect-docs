# Graphical Desktop (`/desktop/`), Audio & Browser IDE (`/ide/`)

In addition to serial and SSH consoles, LabsConnect provides same-origin graphical workstation desktops via Apache Guacamole (`/desktop/`) and a browser-based code editor (`/ide/`) directly inside **Lab Workspace** (`/lab`).

## Prerequisites

- An **active** lab session launched from **Dashboard** (`/`), **My Labs** (`/my-labs`), your LMS, or **Launch Pod** (for an always-available pod). Opening `/desktop/` without an active session prompts you to launch your reservation first.
- A workstation device in your pod (typically a `WINDOWS_HOST` running RDP or a `LINUX_HOST` / `DEVOPS_IDE` running VNC or browser IDE).

## Opening a Graphical Desktop (`/desktop/`)

1. In **Lab Workspace** (`/lab`), select the workstation device in **Topology** or **Pod devices** (for example, `PC1 · WINDOWS_HOST`).
2. Click the **Graphical Desktop (`/desktop/`)** tab under **Workspace tools**—or click **Open desktop** in the **Topology** header.
3. LabsConnect mints and exchanges a single-use 60-second desktop token strictly on the server and opens your workstation inside a same-origin frame without exposing guest passwords to the browser.

### Responsive Scaling & Color Depth

- **Automatic resolution fit:** Drag the bottom resize handle of the desktop pane, resize your browser window, or click **Full screen**—the remote RDP/VNC display resolution automatically updates to match your pane dimensions (displayed in the header as `Resolution: <width>×<height>`).
- **High-color graphics quality:** Desktop sessions automatically negotiate **`24`-bit** color depth by default (or **`32`-bit** when required by a lab image) and enforce a strict **`16`-bit minimum**—low-quality `8`-bit color sessions are never used.

### Pop-Out, Full Screen & Touch Keys

Use the desktop toolbar above the frame to customize your view:

- **Touch Keys:** Opens the on-screen **Touch Key Bar** (`Esc`, `Tab`, sticky `Ctrl` / `Alt`, `Ctrl+Alt+Del`, Arrow keys, and `F1`–`F12`), ideal for sending `Ctrl+Alt+Del` to Windows login screens or using a tablet.
- **Caption (optional)** + **Capture:** Saves a PNG screenshot of the desktop pane to **My Session Screenshots**.
- **Pop out:** Opens `/desktop/` in a separate `1280×840` window (`?popout=1`) while keeping your lab guide and task checklist in the main window.
- **Full screen** / **Exit full screen:** Expands the graphical desktop across your entire screen.

### Escaping Focus with `Ctrl+Alt+Esc`

When working inside the remote desktop frame, keystrokes such as `Tab` and `Alt+Tab` go to the guest OS. To return keyboard focus to the LabsConnect web interface at any time, press **`Ctrl+Alt+Esc`**. Focus moves immediately out of the desktop frame onto **Workspace controls** in the header.

## Desktop Clipboard & File Transfer Policy

Directly above the **Workspace tools** tabs, the **Desktop Clipboard & File Transfer Policy** banner discloses whether copy/paste and file transfers are permitted for your session:

| Setting | Direction | Meaning |
|---|---|---|
| **Paste In** | Browser to guest clipboard | Whether you can paste text from your local computer into the remote desktop. |
| **Copy Out** | Guest to browser clipboard | Whether you can copy text from the remote desktop back to your local computer. |
| **File Transfer** | Drive redirection & upload/download | Whether Guacamole file upload/download and virtual drive redirection are enabled. |

- Each item displays **`Allowed`** or **`Blocked`** along with the policy source (**Pod type policy**, **Exercise policy**, **Class policy**, **Exam mode override**, or **Default (restricted)**).
- Policy timing shows **`Applied when desktop session opens`** before connecting and **`Locked for active desktop connection`** once open.
- **Proctored Exam Mode Override:** During a proctored exam, LabsConnect enforces **`Exam Mode Override active: Paste In, Copy Out, and File Transfer are disabled for this session.`**

## Exam Desktop Recording Notice

When an exam configuration enables desktop recording, a warning banner (**Exam Desktop Recording Enabled**) appears above the desktop tabs:

- **Before opening:** Notifies you that opening the graphical desktop will record your session and retain it under your community retention policy.
- **While active:** Confirms that your graphical desktop session is currently being recorded for exam review.

## Accessible RDP Guest Audio Controls

For learners who rely on Windows screen readers (NVDA, JAWS, or Windows Narrator) or audio feedback during labs, LabsConnect delivers **playback-only guest audio** over Windows **RDP** sessions by default with zero browser plugins.

### Controlling Desktop Audio

Above the workspace tabs, **Desktop audio controls** provides keyboard-accessible audio settings outside the remote desktop iframe (so you can reach them anytime with `Ctrl+Alt+Esc`):

1. **Mute desktop audio** / **Unmute desktop audio:** Toggles guest audio playback on or off.
2. **Desktop audio volume:** Adjusts playback volume from `0%` to `100%` (default `80%`). When focused on the slider:
   - **`ArrowRight` / `ArrowUp`:** Increase by `5%`
   - **`ArrowLeft` / `ArrowDown`:** Decrease by `5%`
   - **`PageUp` / `PageDown`:** Adjust by `10%`
   - **`Home` / `End`:** Jump to `0%` (muted) or `100%`
   - **`M`:** Toggle mute
3. **Proctored Exam Mode:** Guest audio remains active during exams (**Exam mode: Guest audio remains enabled**), even while clipboard and file transfers are locked down.
4. **Microphone privacy:** Your local microphone is never captured or forwarded to the lab VM by default.

### Pre-Open Notice on VNC and Serial Consoles

Only Windows **RDP** desktop sessions deliver guest audio output. If you select a Linux **VNC** workstation or a **Serial / SSH** router/switch console, LabsConnect displays a **Guest audio unavailable** notice before you open the session explaining which device and protocol are selected.

## Using the Browser DevOps IDE (`/ide/`)

For labs that include a DevOps or coding workstation (`DEVOPS_IDE`):

1. In **Lab Workspace** (`/lab`), click the **DevOps IDE (`/ide/`)** tab under **Workspace tools**.
2. LabsConnect requests a single-use session ticket and opens your browser-based code editor directly at `/ide/` inside the authenticated lab workspace so you can edit scripts, Ansible playbooks, Terraform configs, or application code without leaving your browser.
3. Activity inside `/ide/` automatically counts toward keeping your session active so you are not marked idle while coding.

## Troubleshooting

- **`SESSION_REQUIRED` when opening desktop:** Launch your reservation from **Dashboard** (`/`) or **My Labs** (`/my-labs`) first rather than navigating directly to `/lab` without an active session.
- **No sound on Windows desktop:** Check that the **Desktop audio controls** bar is not muted, verify volume is above `0%`, and confirm the selected device is using `RDP` (not `VNC` or `SERIAL`).
- **Desktop cut off or blurry:** Resize the desktop pane or toggle **Full screen** to trigger an automatic resolution sync.
