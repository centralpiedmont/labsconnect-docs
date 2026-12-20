# Importing & Converting Packet Tracer Labs (`.pka`, `.pkt`, `.pkz`)

LabsConnect provides vendor-free Packet Tracer parity: you can convert existing Cisco Packet Tracer activities (`.pka`, `.pkt`, and `.pkz` bundles) directly into native Containerlab or Proxmox VM topology drafts and CEL grading rubrics with zero Cisco binaries required—or grade `.pkt`/`.pka` student submissions offline using clean-room XML decoding and optional Batfish static analysis.

## 1. Converting Packet Tracer Files in Topology Studio `[Web UI]`

Instructors, community administrators, and system administrators can import Packet Tracer archives directly in **Studio** (`/studio`):

1. Open **Studio** (`/studio`) on the **Topology Designer** tab.
2. Click **Import** in the Studio header and select any `.pka`, `.pkt`, or `.pkz` file (whether legacy uncompressed/zlib PT 4.x–5.x, encrypted PT 7.x–9.0, or ZIP-wrapped `.pkz`).
3. LabsConnect decodes the archive server-side, populates the interactive topology canvas with converted devices and canonical links, and opens the **Packet Tracer Conversion Summary** card showing:
   - **Format** badge (`.pka`, `.pkt`, or `.pkz`) and **Source** network badge (`PT[1]` Initial Network or `PT[0]` Working Network).
   - Counts for **devices**, **links**, **startup configs**, **CEL assertions**, and **connectivity probes**.
   - **Conversion notes** (including warnings if non-boilerplate `<SCRIPT_MODULE>` code or unsupported Packet Tracer-only devices were detected).
4. From the summary card, you can:
   - Click **Download .clab.yml** to export the generated Containerlab topology YAML.
   - Click **Download CEL rubric JSON** to export the extracted CEL grading assertions.
   - Click **Dismiss summary** once you have reviewed the conversion notes.
5. In the **Realization profile** sidebar, bind any remaining image references, click **Validate**, and click **Save profile** to store the converted topology as a LabsConnect `PodType` and `RealizationProfile`.

> **Web UI Default vs. API/MCP Options:** In the **Studio** browser UI, Packet Tracer import defaults to **`containerlab`** target backend and **`frr`** NOS flavor. To target **`proxmox_vm`** or choose **`ceos`**, **`srlinux`**, or **`ios`** NOS translation directly at conversion time, use the REST API or MCP tool described below.

## 2. Converting via REST API or MCP `[Admin API / MCP]`

For automated bulk migrations or custom target backend/NOS selection:

- **REST API:** `POST /api/v1/pt/convert-to-lab` (`instructor`, `community_admin`, or `system_admin`; students and TAs receive `403 INSUFFICIENT_ROLE`) accepting:
  - `pka_content_base64` (or `pt_content_base64`)
  - `name`
  - `target_backend`: `containerlab` *(default)* or `proxmox_vm`
  - `nos_flavor`: `frr` *(default)*, `ceos`, `srlinux`, or `ios`
  - `use_initial_network`: `true` *(default)*
  - `include_rubric_assertions`: `true` *(default)*
- **MCP Authoring Tool (`convert_packet_tracer_to_draft`):** Available to external AI authoring clients via `/api/v1/mcp` using the `mcp:labs:write` scope. Passing `create_draft_topology: true` persists the converted topology immediately as a new versioned `DRAFT` `PodType` without altering any existing published lab.

## 3. What Gets Translated & Answer-Network Security

### Non-Leak Answer-Network Protection

When converting `<PACKETTRACER5_ACTIVITY>` `.pka` archives:
- Starter device configurations are extracted strictly from **`PT[1]` (Initial Network)** when present (falling back to `PT[0]` Working Network if no `PT[1]` exists).
- **`PT[2]` (Answer Network)** solutions are **never** copied into student starter templates or exposed to students.

### Multi-NOS & End-Host Translation

- **Routers & Switches:** Translates Cisco IOS interface/IP/routing constructs into the selected `nos_flavor` (`frr`, `ceos`, `srlinux`, or `ios`) plus companion Linux bridge-VLAN scripts where needed.
- **End Hosts (`PC`, `Server`, `Laptop`):** Generates `alpine:3.21` Containerlab hosts with `exec:` boot hooks configuring IPv4/IPv6 addresses, `udhcpc` DHCP clients, default gateways, and DNS resolvers.
- **Companion Services:** Emits companion `dnsmasq.conf` DHCP server starters and Asterisk `pjsip.conf` VoIP/CME starters when matching services appear in the Packet Tracer topology.
- **Rubric & Probe Extraction:** Translates `<COMPARISONS>` activity trees (including upper-course IOS, DHCP/wireless/dot1Q, IPv6, and end-host service checks) into sandboxed CEL assertions, and converts `<CONNECTIVITY_TESTS>` into ping/reachability probes.

## 4. Grading Packet Tracer Submissions Directly `[Admin API / MCP]`

If your course still collects `.pka` or `.pkt` files from students rather than converting them to live pods:

- **Upload & Submit:** `/api/v1/pt/upload` and `/api/v1/pt/submit` decode `.pka`/`.pkt`/`.pkz` files without Cisco binaries (supporting `async_grade: true` for background grading), validate `activity_uuid` and `assessment_tree_hash` to prevent tampering (`422 PT_ACTIVITY_MISMATCH`), and evaluate facts inside the isolated sandbox evaluator.
- **Optional Batfish Static Verification & Live IPC Pool:** Administrators can enable Apache-2.0 Batfish static topology verification (`--profile batfish`) or an optional isolated Packet Tracer evaluator pool (`--profile pt-grading`) for live IPC/VoIP/failover probes (`dhcp_renew`, `ping`, `tracert`, `show_command`, `voip_phone_state`, `failover_uplink_shut`). See [Packet Tracer Evaluation Modes, Mirrors & Data Retention Policies](/admin/packet-tracer-evaluation-and-backups).
