# Topology Studio, Realization Profiles & Lab Guides

Use **Studio** (`/studio`) to design hardware-independent lab topologies, validate image and interface compatibility, bind realization profiles across virtualization and physical-rack backends, author interactive Markdown lab guides, and manage exercise revisions.

> **Permission Note:** **Studio** (`/studio`) is available to `instructor`, `community_admin`, and `system_admin` accounts. Teaching Assistants do not have access to `/studio`.

## 1. Topology Designer `[Web UI]`

Open **Studio** (`/studio`). The **Topology Designer** tab is selected by default and consists of three columns:

![LabsConnect Topology and Profile Studio showing device role palette, 4-device topology canvas, keyboard controls, and Realization Profile panel](/screenshots/instructor-studio.png)

*The **Topology Designer** on `/studio` with canonical device roles on the left, a 4-device topology (`PC1`, `SW1`, `R1`, `PC2`) in the center canvas, keyboard positioning controls below, and realization profile rollback options on the right.*

- **Left — Device Palette:** Search (`Find a device role`) and drag or click any of the **10 canonical logical device roles** onto the canvas:

| Logical Role | Category | Default Guest OS | Typical Use |
|---|---|---|---|
| `L3_ROUTER` | Network | `LINUX` | Layer 3 routing appliance (FRR, VyOS, Cisco IOS/IOS-XE, etc.) |
| `L2_SWITCH` | Network | `LINUX` | Layer 2 switching and VLAN trunks |
| `L3_SWITCH` | Network | `LINUX` | Multilayer SVI and routed switching |
| `FIREWALL` | Network | `BSD_APPLIANCE` | Stateful firewall / NGFW |
| `LINUX_HOST` | Hosts & Apps | `LINUX` | Linux server or workstation |
| `WINDOWS_HOST` | Hosts & Apps | `WINDOWS` | Windows client or server (RDP) |
| `DEVOPS_IDE` | Hosts & Apps | `LINUX` | Browser IDE (`/ide/`) / automation container |
| `TRAFFIC_GEN` | Grading & Edge | `LINUX` | Synthetic packet / flow generator |
| `CLOUD_BRIDGE` | Grading & Edge | `ABSENT` | Policy-controlled external bridge |
| `GRADER_PROBE` | Grading & Edge | `LINUX` | VRF-isolated grading probe (hidden from students and TAs) |

> **GRADER_PROBE Isolation:** `GRADER_PROBE` nodes never appear in student or TA device lists and require no BYOI image binding in Studio. Their target subnet interfaces run inside isolated Linux VRFs solely for out-of-band verification.

### Keyboard-Accessible Topology Editing

You can build and edit an entire topology without mouse dragging using **Keyboard topology controls** directly below the canvas:

- Select a device node from **Selected device node** or step through with **Prev node** / **Next node**.
- Add nodes from **Add device role** + **Add node**.
- Move the selected node with the **Arrow keys** or directional buttons (`10 px` fine or `40 px` coarse step).
- Update **Quick node subnet** and click **Update subnet**, or remove the selected node/link with `Delete` / `Backspace` or the delete buttons.

### Wiring Canonical Ports (`p1`, `p2`, ...)

Either drag a handle between two nodes on the canvas, or use **Wire canonical ports (p1, p2, ...)**:

1. Select **Node A**, **Port A** (`p1`–`p8`), **Media type** (`ethernet` or `serial`), **Node B**, and **Port B**.
2. Enter an optional **Subnet annotation** (for example, `10.14.30.0/24`).
3. Keep **requires_l2_transparency (OVS wire / QinQ)** checked when 802.1Q VLAN trunks, STP, LACP, or CDP/LLDP frames must traverse the link transparently.
4. Click **Wire link**.

## 2. Realization Profiles, Fallback & Rollback `[Web UI]` + `[Admin API / MCP]`

The right-hand **Realization profile** inspector binds your logical topology to concrete infrastructure:

1. Enter a **Realization profile name** (for example, `Proxmox VE classroom`).
2. Choose **Profile kind**.

> **Web UI vs. API/MCP Surface Boundary:** The **Profile kind** dropdown in the `/studio` Web UI includes five options:
> - `proxmox_vm` (Proxmox VE 9.x)
> - `cml2` (Cisco Modeling Labs 2.7+)
> - `containerlab` (Containerlab KVM)
> - `physical_rack` (Physical Cisco Rack CSW/ATS)
> - `hybrid` (Hybrid multi-backend)
>
> The sixth backend profile kind, **`lightweight_workstation`** (sub-15-second container/microVM workstations), is supported by the backend, REST API, and MCP (`draft_realization_profile`) and **does not appear in the `/studio` UI dropdown**.

3. Click each non-probe device on the canvas to inspect and set:
   - **Subnet annotation**
   - **Guest OS class** (`WINDOWS`, `LINUX`, `BSD_APPLIANCE`, `ABSENT`)
   - **BYOI Image** (from your community's registered image catalog)
   - **vCPU** and **Memory (MB)** (automatically summed under **Per-pod footprint**)
4. Click **Validate** to run both local pre-checks and server **Compatibility check** (verifying image format compatibility, interface counts against `max_interfaces`, and Guest OS classes).
5. Click **Save profile** to save a new versioned `PodType` and `RealizationProfile`.

### Fallback Overflow & Immutable Rollback

- **Fallback profile:** Select an alternate realization profile (for example, a `proxmox_vm` or `containerlab` overflow target for a `physical_rack` profile) to handle capacity overflow automatically.
- **Realization Profile Rollback:** Under **Realization Profile Rollback**, choose a **Target profile (optional)** or check **Roll back to prior immutable image version**, enter an optional **Rollback reason**, and click **Roll Back Profile**.

## 3. Importing & Exporting Topologies and Bundles `[Web UI]`

- **Import (`Import` button in Studio header):** Accepts `.json`, signed `.lcpak` / `.zip` bundles, Containerlab `.yaml`/`.yml`, EVE-NG `.unl`, GNS3 `.gns3`, and Cisco Packet Tracer `.pka`/`.pkt`/`.pkz` files (see [Importing & Converting Packet Tracer Labs (.pka, .pkt, .pkz)](/instructor/packet-tracer-import-and-conversion)).
- **Export (`Export .lcpak`):** Exports a signed `.lcpak` archive (or preview JSON when working offline before saving) that preserves topology, realization profiles, and linked exercises.

## 4. Exercises & Interactive Markdown Lab Guides `[Web UI]`

Switch to the **Exercises & Guides** tab in **Studio** (`/studio`).

### Create or Edit an Exercise

1. Fill in **Exercise title**, **Course**, **Pod type**, **Sequence**, **Time limit (min)**, and **Publication state** (`DRAFT`, `PUBLISHED`, or `ARCHIVED`).
2. Check **Parameterized** if the exercise uses per-student deterministic addressing/variables (`parameter_schema` in startup templates—configured and previewed via `[Admin API / MCP]` `/api/v1/exercises/{id}/parameters/preview`).
3. Click **Save Exercise**.

### Author & Publish a Markdown Lab Guide

Select an exercise in the table to open **Markdown Lab Guide Editor** below:

- Insert live device tokens such as <code v-pre>{{device.R1.mgmt_ip}}</code>, <code v-pre>{{device.R1.name}}</code>, <code v-pre>{{desktop.url}}</code>, or <code v-pre>{{workstation.hostname}}</code> (click <code v-pre>+ {{device}}</code> for a quick snippet).
- Insert clickable **Send to console** blocks with ```` ```send ```` fences (click ```` + ```send ````).
- Insert inline rubric task check buttons with <code v-pre>{{check:task-id}}</code> (click <code v-pre>+ {{check}}</code>).
- Click **Preview Guide** to inspect rendered blocks, then click **Publish Guide**.

## 5. Exercise Revisions, Class Pins & Curriculum Catalog `[Web UI]`

Open **Instructor** (`/instructor`) → **Integrity & revisions** focus → **Exercise Lifecycle, Revisions & Fact-Based Regrade**:

- **Publish Exercise / Archive Exercise:** Transition exercises between `DRAFT`, `PUBLISHED`, and `ARCHIVED`. Students receive `409 EXERCISE_NOT_PUBLISHED` for `DRAFT` or `ARCHIVED` exercises.
- **Revision History & Class Revision Pin:** Editing a published exercise's guide, templates, or rubric creates a new numbered revision (`v1`, `v2`, ...). A class automatically pins to the active revision on first student launch; instructors can explicitly advance the pin with **Pin Revision for Class**.
- **Platform Bundle Catalog & Git-Linked Bundle Sources:** Click **Import Copy** on a platform-published `.lcpak` bundle to create an isolated copy in your community, or register an HTTPS Git repository (**Register Git Source**) and click **Sync Bundle** to pull and verify signed `.lcpak` updates.
