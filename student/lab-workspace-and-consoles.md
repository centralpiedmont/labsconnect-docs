# Lab Workspace, Topology & Serial / CLI Consoles

**Lab Workspace** (`/lab`, or `https://lab-<slug>.<domain>/` when launched in a dedicated lab subdomain) is your main environment for interacting with lab devices, reading lab guides, checking progress, and submitting graded work.

## Prerequisites

- An active lab session launched from **Dashboard** (`/`), **My Labs** (`/my-labs`), an LMS assignment link, or **Open lab** for an always-available persistent pod.

## Workspace Layout at a Glance

![LabsConnect console-first Lab Workspace showing the compact header, session timer strip, left lab guide and task checklist rail, pod device pills, segmented tool tabs, live console, and compact desktop policy bar](/screenshots/student-lab-workspace.png)

*The console-first **Lab Workspace** layout (`/lab`) adapts automatically to your pod's enabled capabilities—pairing optional guide/task/worksheet cards on the left with device pills, capability-gated tool tabs, and the live console on the right.*

1. **Compact Workspace Header:** Displays the course/pod badge, exercise or pod title, remaining session time (or **Session ended** once finished), **Collapse Guide / Show Guide** (only when left-rail panels apply), **Quick Switch (`⌘K`)**, the **Lab controls** keyboard focus landmark, **Open lab** (for `always_available` pods without a topology drawer), **AI Assistant** (when enabled and not in an exam), **Raise hand** (when Help Queue is enabled), and **Submit for grading** (**Submit exam** in exam mode, which opens a confirmation dialog and reads **Grading...** until complete).
2. **Session Lifecycle Strip & Outcome Panel:** Directly beneath the header, a sleek bar shows live countdown status (announced to screen readers only at **15 min**, **5 min**, **1 min**, **zero**, and extensions), **Save and end session** / **End session** buttons (hidden for **End session** in proctored exams), and high-contrast banners for expiry warnings (**Extend session**), idle warnings (**Keep session active**), or **Resume Suspended Lab**. Once a reservation ends, is saved, expires, or has not started yet, a focused **Session outcome panel** replaces active controls, stops console reconnects (keeping output read-only), closes the graphical desktop, hides **Submit**, **Raise hand**, **Check**, **Send to console**, and **Capture**, and offers **Back to My Labs** / **View grade**.
3. **Capability-Gated Resizable Left Rail (Guide & Progress):** Appears only when your lab configures a **Lab guide**, **Live grading / Task checklist**, or **Interactive Worksheets** (displaying plain-language feedback badges such as **Hints enabled**, **Score only**, or **Full feedback** alongside friendly question-type labels). On desktop (`>= 1024 px`), drag or focus the vertical split handle (`ArrowLeft` / `ArrowRight`) to resize the rail or collapse it via **Collapse Guide** / **`Ctrl+K`**. When none of those panels apply (such as a standalone Linux CLI VM), the left rail and toggle are omitted so your console or desktop occupies **100% of the workspace width**. On phones, tablets, and a laptop zoomed to 200 to 400 percent (below `1024 px`), the guide and the console stack one above the other instead: the guide comes first, with a **Skip to lab devices** link at its top, then the pod devices and console, then the tools dock. Nothing overlaps or scrolls sideways, and zooming or resizing across `1024 px` keeps the same console connection and scrollback.
4. **Right Primary Stage (Console-First):** Opens directly with a unified toolbar showing **Pod devices** on the left and capability-gated **Workspace tools** tabs on the right—showing **Serial / CLI Console**, **Graphical Desktop** (only when at least one device supports RDP/VNC), **Browser IDE** (only when a browser IDE device exists), and **Scoreboard** (only when enabled on the class). Clipboard/file-transfer policy and RDP audio controls appear inside the **Graphical Desktop** tab rather than beneath CLI consoles. When you visit `/lab` without an active session or pod URL, LabsConnect opens the **Lab Chooser** listing your active reservations and assigned always-available pods.
5. **Tools Dock & Slide-Over Drawers:** A calm dock bar below the primary stage opens only the drawers supported by your lab: **Topology** (multi-device topologies), **Network Tools** (**Link Unplug & Network Conditions** hidden in exam mode + **Link Packet Capture** when enabled), **Screenshots** (when class screenshot quota `> 0`), and **Collab & Help** (**Raise Hand Help Queue** and, strictly for `TEAM` pods, live teammate focus and shared scratchpad). Press **`Escape`** to close any drawer and return keyboard focus to its dock button.
6. **Quick Switcher (`Ctrl+K` / `Cmd+K`):** Opens a keyboard-navigable search dialog filtered strictly to your enabled devices, panes, tool drawers, and workspace actions.

## Navigating the Topology & Pod Devices

Switch active devices at any time from the **Pod devices** button group at the top of the right stage, via the **`Ctrl+K` / `Cmd+K`** quick switcher, or by clicking any device node in the **Topology** slide-over drawer:

1. Open **Topology** (when available) from the **Tools** dock bar and click any device node—or tab to the **Pod devices** button group at the top of the right stage and press **`Enter`** or **`Space`**—to select a device (for example, `R1 · Router`, `SW1 · Switch`, or `PC1 · Windows Desktop`).
2. When a lab designates a primary jump host or workstation, LabsConnect connects your initial console to that workstation automatically as soon as the workspace opens.
3. Below the diagram, two accessible tables present the same topology as text: **Connections** (Device, Interface, Connects to, Remote interface, Link type, plus link Status when network tools are enabled) and **Devices** (type and **Open console** button). Hidden `GRADER_PROBE` nodes and their links are excluded from both tables.
4. Switching devices updates the active console target and notifies teammates in `TEAM` pods of which device you are focusing on.

::: info Hidden Grading Probes
If your lab topology includes an automated `GRADER_PROBE` node, it is intentionally hidden from student and TA workspaces. Only student-accessible devices appear in **Topology** and **Pod devices**.
:::

## Using the Serial / CLI Console

Select the **Serial / CLI Console** tab under **Workspace tools** to interact with routers, switches, firewalls, and Linux/server terminals inside an embedded `xterm.js` terminal.

### Console Toolbar Controls

Every control in the console top bar and utility footer is keyboard-operable and meets `44px × 44px` minimum target sizing:

| Control | Location | What It Does |
|---|---|---|
| **Connection badge** | Top bar | Displays the live session status: `CONNECTING`, `CONNECTED`, `RECONNECTING`, `DISCONNECTED`, or `ERROR`. When disconnected or an error occurs, an inline banner explains the state and provides a **Reconnect** button. |
| **Copy** | Top bar | Copies your current terminal text selection (or the latest output line if nothing is selected). Also works with **`Ctrl+Shift+C`**. |
| **Paste** | Top bar | Pastes text from your browser clipboard into the active console. Also works with **`Ctrl+Shift+V`**. Disabled in read-only shadow views. |
| **Pop out** | Top bar | Opens the console in a dedicated same-origin window (`?popout=1`) without the side guide or **AI Assistant** drawer, so you can place it side-by-side with your main workspace. |
| **Full screen** / **Exit full screen** | Top bar | Expands the console to fill your entire display and automatically resizes terminal rows and columns. |
| **Decrease text size** / **Console font scale** / **Increase text size** | Utility footer | Scales terminal and transcript text independently between `100%`, `125%`, `150%`, `175%`, and `200%`. |
| **High contrast** / **High contrast: On** | Utility footer | Toggles pure black/white terminal and interface contrast (`#000000` / `#FFFFFF` with `#FFD84D` focus outlines). |
| **Screen reader mode** | Utility footer | Enables structured screen-reader terminal output and reveals the live CLI transcript pane below the terminal. |
| **Touch Keys** | Utility footer | Shows or hides the on-screen **Touch Key Bar** below the terminal. |
| **Capture** | Utility footer | Opens a compact popover with an optional caption field to save a PNG screenshot to **My Session Screenshots**. |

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
2. Keyboard focus exits the terminal cleanly and lands on the **Lab controls** button in the Lab Workspace header so you can continue navigating the page by keyboard.

### Live CLI Output Transcript

For screen-reader users, **Live CLI Output Transcript** (`role="log"`) acts as the single announcer when **Screen reader mode** is enabled (`xterm.js`'s native screen-reader mode stays off so nothing is announced twice). It merges typed echo into full lines, re-announces lines rewritten by the device (such as `--More--` pager replacements or paused `ping` output), keeps the latest 200 ANSI-stripped lines, and skips already-displayed lines after reconnects. While **Screen reader mode** is off, the transcript stays hidden and silent (`aria-live="off"`).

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
