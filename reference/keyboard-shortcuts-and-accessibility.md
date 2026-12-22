# Keyboard Shortcuts & Accessibility Reference

LabsConnect conforms to **WCAG 2.2 Level AA** across all application pages, embedded terminal consoles, Apache Guacamole graphical desktops, and the **Topology Designer**. Every interactive workflow is operable without a mouse, meets minimum `44px × 44px` touch/pointer target sizing, and provides visible `3px` `:focus-visible` focus indicators.

For step-by-step configuration instructions, also see [Display Preferences, Localization & Accessibility](/getting-started/accessibility-and-display).

---

## Global Navigation & Modal Shortcuts

These controls work across all authenticated LabsConnect pages:

| Shortcut / Control | Where It Works | Action |
|---|---|---|
| **`Tab`** (first stop on page) | Every page | Focuses the **Skip to main content** link; press **`Enter`** to jump past the top header and navigation directly to `#main-content`. |
| **`Escape`** | **Display & language preferences**, **Accessibility & Help**, mobile navigation drawer, confirmation dialogs | Closes the open panel or dialog and returns focus to the button that opened it. |
| **Accessibility & Help** button | Page footer on every route | Opens the **Accessibility & Keyboard Shortcuts** quick-reference dialog. |
| **Scrollable tables & regions** | Data tables & wide panels | Focusable with `Tab` (`tabIndex={0}`) and scrollable using **`Arrow`** keys, **`Page Up`**, and **`Page Down`**. |

---

## Lab Workspace: Escaping Consoles & Remote Desktops

Interactive terminal emulators (`xterm.js`) and remote desktop iframes (`/desktop/`) intentionally forward keys such as `Tab` and `Escape` to the lab device or guest OS. To move keyboard focus back to the LabsConnect page without clicking outside:

| Shortcut | Where It Works | Action |
|---|---|---|
| **`Ctrl+Alt+Esc`** | **Serial / CLI Console**, **Graphical Desktop (`/desktop/`)**, and Instructor **Shadow** console | Releases keyboard capture from the terminal or desktop iframe and moves focus to the visible **Lab controls** target in the **Lab Workspace** header (and announces the focus move to screen readers). |

::: tip When Using Pop-Out Windows
If you open a console or desktop in a separate window using **Pop out**, use your browser or operating system window switcher (`Alt+Tab` on Windows/Linux or `Cmd+~` / `Cmd+Tab` on macOS) to return to the main **Lab Workspace** window.
:::

---

## Touch Key Bar (**Touch Keys**)

Both the **Serial / CLI Console** toolbar and the **Graphical Desktop (`/desktop/`)** toolbar include a **Touch Keys** toggle button (which opens automatically on coarse-pointer touch devices, or on demand on any desktop browser). It is useful on tablets/phones and whenever your browser or local OS intercepts combinations like `Ctrl+Alt+Del`.

All **Touch Key Bar** buttons are keyboard-focusable (`44px × 44px` minimum) and include:

| Key Button | Behavior |
|---|---|
| **`Esc`**, **`Tab`** | Sends `Escape` or `Tab` directly to the active console or desktop. |
| **`Ctrl`**, **`Alt`** | Sticky modifier toggles (`aria-pressed`). Activate **`Ctrl`** and/or **`Alt`**, then press a target key (such as an arrow or function key); modifiers automatically reset after dispatch. |
| **`Ctrl+Alt+Del`** | Sends the full `Ctrl+Alt+Del` sequence directly to the guest OS or terminal without triggering your local computer's security screen. |
| **Arrow pad (`Left`, `Up`, `Down`, `Right`)** | Sends cursor navigation arrow keys. |
| **`F1` – `F12`** | Sends function keys `F1` through `F12` (helpful for BIOS/UEFI, Midnight Commander, or Cisco/Linux curses menus). |

---

## Topology Designer Keyboard Controls (`/studio`)

In **Studio** (`/studio`), the **Topology Designer** tab includes a dedicated **Keyboard topology controls** panel below the canvas so instructors can build, arrange, wire, and edit topologies without drag-and-drop. All changes are announced via an `aria-live="polite"` status banner.

### Keyboard Pad Shortcuts

Focus the **Keyboard movement pad** (labeled `Keyboard movement pad for <Node>. Use Arrow keys to move, Delete to remove.`) to use these direct keybindings:

| Shortcut | Action |
|---|---|
| **`ArrowUp`** / **`ArrowDown`** / **`ArrowLeft`** / **`ArrowRight`** | Moves the selected device node by the current **Move step** (`10 px`, `20 px` default, or `40 px`). |
| **`Shift + ArrowUp` / `ArrowDown` / `ArrowLeft` / `ArrowRight`** | Moves the selected device node by a coarse **`40 px`** step regardless of the selected dropdown step size. |
| **`[`** | Selects the previous device node in the topology. |
| **`]`** | Selects the next device node in the topology. |
| **`Delete`** or **`Backspace`** | Deletes the selected device node (and its attached links). At least one node must remain in the topology. |

### Single-Pointer & Form Controls in Keyboard Topology Controls

Every keyboard action also has an explicit single-pointer control in **Keyboard topology controls**:

- **Selected device node** dropdown + **Prev node** / **Next node** buttons
- **Add device role** dropdown (all 10 canonical roles) + **Add node** button
- **Move step** selector (`10 px`, `20 px`, `40 px`) + **Move left**, **Move up**, **Move down**, **Move right** buttons + live `Position: (x, y)` readout
- **Quick node subnet** input + **Update subnet** button
- **Delete node `<name>`** button, **Selected link** dropdown, and **Delete link** button
- **Wire canonical ports (`p1`, `p2`, ...)** form to connect any two nodes and ports (`ethernet` or `serial`, optional subnet annotation, and `requires_l2_transparency`)

---

## Assistive Console, Desktop Audio & Display Settings

### Serial / CLI Console Accessibility (`/lab`)

Inside the **Serial / CLI Console** toolbar:

- **Screen reader mode:** Enables the single-announcer, line-buffered **Live CLI Output Transcript** (`role="log"`) beneath the terminal and makes it a `Tab` stop (merging typed echo, re-announcing `--More--` pager replacements and paused output, and skipping repeated lines after reconnects).
- **Live CLI Output Transcript:** Keeps the latest 200 ANSI-stripped lines; stays hidden and silent (`aria-live="off"`) until **Screen reader mode** is turned on.
- **Topology Connections & Devices tables:** Inside the **Topology** drawer, **Connections** and **Devices** tables mirror the diagram as accessible text with **Open console** buttons for each device.
- **Console font scale** (**Decrease text size** / **Increase text size** / percentage selector `100%`–`200%`): Adjusts terminal text independently of the global UI text scale.
- **Copy** / **Paste:** Dedicated accessible toolbar buttons for clipboard interaction.

### Accessible RDP Guest Audio (`/desktop/`)

- **Windows RDP desktops** stream playback-only guest audio by default so NVDA, JAWS, and Windows Narrator speak directly in your browser.
- **Desktop audio controls** (**Mute desktop audio** / **Unmute desktop audio** and **Desktop audio volume** slider) sit outside the desktop iframe so you can reach them immediately after pressing **`Ctrl+Alt+Esc`**.
- **Proctored Exam Mode:** Guest audio playback remains enabled during exams (**Exam mode: Guest audio remains enabled**).
- **VNC / Serial devices:** Display a **Guest audio unavailable** notice stating that only RDP desktop sessions carry audio.

### Display & Language Preferences Summary

Open **Display & language** (or **Display** on narrow screens) from the top navigation bar:

| Preference | Options |
|---|---|
| **Language / Locale** | **Browser default**, **English (`en-US`)**, **Español (`es-US`)** |
| **Color theme** | **System default**, **Light**, **Dark** |
| **Text scale** | `100%`, `125%`, `150%`, `175%`, `200%` (with responsive reflow and no horizontal page overflow) |
| **High contrast mode** | Black/white surface palette with `#FFD84D` focus outlines; auto-enabled when OS `forced-colors: active` is detected |
| **Reduce motion** | Suppresses transitions/animations; auto-enabled when OS `prefers-reduced-motion: reduce` is active |
| **Reset to system defaults** | Clears overrides back to **System default** theme and **Browser default** language |

## Related Pages

- [Display Preferences, Localization & Accessibility](/getting-started/accessibility-and-display)
- [Lab Workspace, Topology & Serial / CLI Consoles](/student/lab-workspace-and-consoles)
- [Graphical Desktop (`/desktop/`), Audio & Browser IDE (`/ide/`)](/student/graphical-desktop-and-ide)
- [Topology Studio, Realization Profiles & Lab Guides](/instructor/topology-studio-and-exercises)
