# Display Preferences, Localization & Accessibility

LabsConnect conforms to **WCAG 2.2 Level AA** across web pages, embedded terminal consoles, Apache Guacamole graphical desktops, and the Topology Designer. You can customize visual contrast, text size, motion, and language at any time without leaving your current page.

## Display & Language Preferences

When signed in, click your **Profile** icon (your name / user button in the top-right header) and choose **Display & language** to open **Display & language preferences**. (On the sign-in page before logging in, **Display & language** appears directly in the top bar.) From there, you can customize:

| Setting | Options | Behavior |
|---|---|---|
| **Language / Locale** | **Browser default**, **English (`en-US`)**, **Español (`es-US`)** | Updates all interface labels, messages, and page language attributes immediately. Resolution order: saved account preference -> browser language -> `en-US`. |
| **Color theme** | **System default**, **Light**, **Dark** | **System default** follows your operating system's light or dark appearance automatically; **Light** and **Dark** override it explicitly. |
| **Text scale** | `100%`, `125%`, `150%`, `175%`, `200%` | Scales interface typography globally up to `200%` while preserving responsive reflow with zero horizontal scrolling. |
| **High contrast mode** | On / Off checkbox | Switches to a pure black/white palette (`#000000` / `#FFFFFF`) with high-visibility `#FFD84D` focus outlines and borders. Also activates automatically when OS `forced-colors: active` is detected. |
| **Reduce motion** | On / Off checkbox | Suppresses CSS transitions and animations. Also activates automatically when your OS or browser sets `prefers-reduced-motion: reduce`. |

- **Saving across sessions:** When you are signed in, changes save automatically to your user profile (`Saved display and language preferences.`) and follow you across browsers and devices. When signed out on `/login`, preferences apply locally in your current browser.
- **Resetting:** Click **Reset to system defaults** at the bottom of the panel to clear overrides and restore **System default** theme and **Browser default** language.
- **Closing with keyboard:** Press **`Escape`** to close the preferences dialog and return focus to your **Profile** menu trigger (or **Display & language** on the sign-in page).

## Global Navigation & Focus Escape Shortcuts

- **Skip to main content:** The first `Tab` stop on every page is a **Skip to main content** link that jumps directly past the header navigation to `#main-content`.
- **Accessibility & Help:** Every page includes an **Accessibility & Help** button in the footer that opens the **Accessibility & Keyboard Shortcuts** summary dialog (`Escape` closes and restores focus).
- **Focus indicators:** Interactive buttons, links, inputs, and controls render a `3px` solid `:focus-visible` outline that adapts to Light, Dark, High Contrast, and OS Forced Colors modes.
- **Touch & pointer targets:** Primary buttons, navigation links, device buttons, and form controls meet minimum `44px × 44px` target sizing.

### Escaping Embedded Consoles & Remote Desktops (`Ctrl+Alt+Esc`)

Because interactive terminal emulators (`xterm.js`) and remote desktop iframes (`/desktop/`) capture keys like `Tab` for the guest OS or router CLI:

- Press **`Ctrl+Alt+Esc`** at any time while focused inside a console or graphical desktop frame.
- Focus exits the embedded frame cleanly and lands on the visible **Workspace controls** button in the Lab Workspace header.

## Screen-Reader Console Mode & Transcript

Inside **Lab Workspace** (`/lab`), the **Serial / CLI Console** tab provides dedicated assistive controls:

1. Toggle **Screen reader mode** to enable structured screen-reader DOM output inside the terminal emulator and reveal the live CLI transcript pane below the terminal.
2. Even when **Screen reader mode** is off, the **Live CLI Output Transcript** remains active for assistive technology (`sr-only` `role="log"` live region) with ANSI escape sequences stripped.
3. Adjust **Console font scale** (`100%`–`200%`) or use **Decrease text size** / **Increase text size** independently of your global page text scale.
4. For touch devices or OS-intercepted keys, open **Touch Keys** to send `Esc`, `Tab`, `Ctrl`, `Alt`, `Ctrl+Alt+Del`, arrow keys, or `F1`–`F12`.

## Accessible RDP Guest Audio

When you open a Windows **Graphical Desktop** session over RDP:

- **Playback-only guest audio is enabled by default**, allowing screen readers inside the Windows VM (NVDA, JAWS, and Windows Narrator) to speak directly in your browser without extra plugins.
- Your local microphone is never captured or forwarded to the lab VM by default.
- Use **Mute desktop audio** / **Unmute desktop audio** and the **Desktop audio volume** slider in the **Desktop audio controls** bar inside the **Graphical Desktop** tab (outside the iframe, so you can always reach them with `Ctrl+Alt+Esc`).
- **Proctored Exam Mode:** Guest audio remains enabled during exams (**Exam mode: Guest audio remains enabled**), even when clipboard and file transfer are locked down.
- **Non-audio devices:** Serial/SSH consoles and Linux VNC desktops omit audio controls when audio is not applicable so your console view stays uncluttered.

## Accessible Topology Designer & Structured Errors

- **Topology Designer (`/studio`):** Every action available by drag-and-drop—adding device roles, selecting and moving nodes with `Arrow` keys, wiring `p1`/`p2` ports, editing subnet annotations, and deleting items with `Delete`/`Backspace`—is fully operable via **Keyboard topology controls** and single-pointer buttons.
- **Clear error reporting:** Failed actions display accessible alert banners containing a plain-language message, error code, and `request_id` so support teams can trace issues quickly.
- **Confirmation dialogs:** Destructive operations (ending an unsaved lab session, deleting saved labs or pods, revoking tokens, or sending multi-line guide commands to a console) require explicit confirmation before proceeding.

For a complete list of shortcuts, see [Keyboard Shortcuts & Accessibility Reference](/reference/keyboard-shortcuts-and-accessibility).
