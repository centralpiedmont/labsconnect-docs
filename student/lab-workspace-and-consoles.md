# Lab Workspace, Topology & Serial / CLI Consoles

**Lab Workspace** (`/lab`, or `https://lab-<slug>.<domain>/` when launched in a dedicated lab subdomain) is your main environment for interacting with lab devices, reading lab guides, checking progress, and submitting graded work.

## Prerequisites

- An active lab session launched from **Dashboard** (`/`), **My Labs** (`/my-labs`), an LMS assignment link, or **Launch Pod** for an always-available persistent pod.

## Workspace Layout at a Glance

![LabsConnect Lab Workspace showing header controls, Grading Phase strip, Task Checklist, Topology canvas, Clipboard Policy, and Console tabs](/screenshots/student-lab-workspace.png)

*The **Lab Workspace** layout (`/lab`) showing the session header, grading phase progress, interactive topology canvas, clipboard/file-transfer policy badges, and console/desktop/IDE tabs (captured from the live demo environment as the reservation timer reached `0 s remaining` and console transport reconnected).*

1. **Workspace Header:** Displays the course and pod identifier, remaining session time, the **Workspace controls** keyboard focus landmark, **AI Assistant** toggle (when enabled and not in an exam), **Raise hand** button, and **Submit for grading** button.
2. **Session Lifecycle Banner:** Below the header, displays live countdown status, expiry warnings (**Extend session**), idle warnings (**Keep session active**), **Resume Suspended Lab** (when suspended), and **Save Lab at End** / **End Session** buttons.
3. **Left Pane:** Houses the **Lab guide**, **Grading phase** stepper, **Task checklist**, inline **Interactive Worksheets & CTF Flags**, and (when opened) the **Lab AI Assistant** drawer.
4. **Right Pane:** Houses the **Topology** diagram and **Pod devices** selector, desktop policy and audio disclosures, tabbed **Workspace tools** (**Serial / CLI Console**, **Graphical Desktop (`/desktop/`)**, **DevOps IDE (`/ide/`)**, and **Scoreboard**), **Link Unplug & Netem Impairment**, **Link Packet Capture (`.pcap`)**, and **My Session Screenshots**.
5. **Bottom Collaboration Section:** Houses **Raise Hand Help Queue** and **Team Collaboration** (**Active Teammate Focus** and **Shared Pod Scratchpad**).

## Navigating the Topology & Pod Devices

At the top of the right pane, the **Topology** card shows the logical devices and network links in your pod.

1. Click any device node in the diagram—or tab to the **Pod devices** button group below the diagram and press **`Enter`** or **`Space`**—to select a device (for example, `R1 · L3_ROUTER`, `SW1 · L2_SWITCH`, or `PC1 · WINDOWS_HOST`).
2. When a lab designates a primary jump host or workstation, LabsConnect connects your initial console to that workstation automatically as soon as the workspace opens.
3. Switching devices updates the active console target and notifies teammates in `TEAM` pods of which device you are focusing on.

::: info Hidden Grading Probes
If your lab topology includes an automated `GRADER_PROBE` node, it is intentionally hidden from student and TA workspaces. Only student-accessible devices appear in **Topology** and **Pod devices**.
:::

## Using the Serial / CLI Console

Select the **Serial / CLI Console** tab under **Workspace tools** to interact with routers, switches, firewalls, and Linux/server terminals inside an embedded `xterm.js` terminal.

### Console Toolbar Controls

Every control in the console header is keyboard-operable and meets `44px × 44px` minimum target sizing:

| Control | What It Does |
|---|---|
| **Connection badge** | Displays `READY`, `CONNECTING`, `CONNECTED`, or `RECONNECTING`. |
| **Copy** | Copies your current terminal text selection (or the latest output line if nothing is selected). Also works with **`Ctrl+Shift+C`**. |
| **Paste** | Pastes text from your browser clipboard into the active console. Also works with **`Ctrl+Shift+V`**. Disabled in read-only shadow views. |
| **Caption (optional)** + **Capture** | Captures a PNG screenshot of the console pane and saves it to **My Session Screenshots**. |
| **Screen reader mode** | Enables structured screen-reader terminal output for assistive technologies. |
| **High contrast** / **High contrast: On** | Toggles pure black/white terminal and interface contrast (`#000000` / `#FFFFFF` with `#FFD84D` focus outlines). |
| **Decrease text size** / **Console font scale** / **Increase text size** | Scales terminal and transcript text independently between `100%`, `125%`, `150%`, `175%`, and `200%`. |
| **Touch Keys** | Shows or hides the on-screen **Touch Key Bar** below the terminal. |
| **Pop out** | Opens the console in a dedicated same-origin window (`?popout=1`) without the side guide or **AI Assistant** drawer, so you can place it side-by-side with your main workspace. |
| **Full screen** / **Exit full screen** | Expands the console to fill your entire display and automatically resizes terminal rows and columns. |

### Automatic Reconnect & 64 KiB Output Replay

If a temporary network blip interrupts your terminal WebSocket connection:

1. A warning banner appears showing **`Console connection interrupted. Reconnecting automatically (attempt N)…`** along with a **Reconnect now** button if you want to retry immediately.
2. LabsConnect automatically obtains a fresh single-use connection ticket and reconnects with exponential backoff—no page reload is required.
3. Upon reconnecting, the console automatically replays up to the most recent **64 KiB** of terminal output from your active device session and displays a green replay confirmation banner (which you can dismiss with **Dismiss**).

### Resizing & PTY Fit

Whenever you resize your browser window, change **Console font scale**, or toggle **Full screen**, LabsConnect automatically recalculates terminal columns and rows and sends a resize update to the guest device so line wrapping and pagers (`less`, `top`, `show running-config`) stay aligned.

## Keyboard Escape, Screen-Reader Transcript & Touch Key Bar

### Escaping Terminal Focus (`Ctrl+Alt+Esc`)

Because an active terminal sends `Tab` and `Escape` keystrokes directly to the lab device:

1. Press **`Ctrl+Alt+Esc`** at any time while typing in the console.
2. Keyboard focus exits the terminal cleanly and lands on the **Workspace controls** button in the Lab Workspace header so you can continue navigating the page by keyboard.

### Live CLI Output Transcript

Directly beneath the terminal frame, **Live CLI Output Transcript** (`Screen-reader live log`) streams incoming console lines in a `role="log"` live region with ANSI color/control sequences stripped. Screen readers announce new output automatically, and you can focus the transcript box (`Tab`) to scroll and review previous lines.

### On-Screen Touch Key Bar

On touchscreens—or whenever you click **Touch Keys**—the toolbar below the terminal provides `44px × 44px` buttons for keys that mobile keyboards or browsers may intercept:

- **`Esc`** and **`Tab`**
- Sticky **`Ctrl`** and **`Alt`** modifiers (tap once to arm, then tap your target key)
- **`Ctrl+Alt+Del`**
- **Arrow keys** (`Left`, `Up`, `Down`, `Right`)
- Function keys **`F1`** through **`F12`**

## Troubleshooting

- **Pop-out window blocked:** Allow pop-ups for your LabsConnect domain in your browser settings, then click **Pop out** again.
- **Cannot paste into console:** Verify the console status shows `CONNECTED` (not `Read-Only`) and grant clipboard read permission if your browser prompts for it.
- **For display-wide preferences** (`Text scale`, `High contrast mode`, `Reduce motion`, or `Español (es-US)`), see [Display Preferences, Localization & Accessibility](/getting-started/accessibility-and-display).
