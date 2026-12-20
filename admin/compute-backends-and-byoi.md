# Compute Backends, BYOI Image Catalog & Vendor Licenses

LabsConnect separates logical lab topologies from the underlying execution infrastructure so the same curriculum can target Proxmox VE clusters, Cisco Modeling Labs (CML), Containerlab KVM workers, physical Cisco racks, fast-starting lightweight workstations, or public cloud sandbox pools.

::: info Web UI vs. Admin API Boundary
- **`[Web UI]`** `/compute` (**Compute and image catalog**) is **full write for `system_admin`** and **read-only for `community_admin`**. Only `system_admin` can register BYOI images or create, revoke, and delete vendor licenses. `community_admin` sees backends, catalog images, and redacted license capacity (without `issued_to` or key material). The **Compute** navigation link is hidden from `instructor`, `teaching_assistant`, and `student` accounts.
- **`[Admin API]`** manages registering and updating compute backends, storage pacing, node status, image compatibility rules, Windows desktop audio inspection, `lightweight_workstation` profiles, and public cloud sandbox account pools.
:::

## Viewing Compute & Image Inventory (`[Web UI]` `/compute`)

![LabsConnect Compute and image catalog page showing KPI summary cards, Compute backends table, and BYOI Image catalog](/screenshots/admin-compute.png)

*The **Compute and image catalog** page (`/compute`) showing backend inventory KPIs, status badges, and verified BYOI virtual device images.*

1. Sign in as `system_admin` or `community_admin` and click **Compute** (`/compute`) in the top navigation bar.
2. Review the top KPI summary strip (**Running pods**, **Cluster memory**, **Registered BYOI images**, and **Needs attention**).
3. Inspect **Compute backends** to view registered clusters, node counts, pod counts, load percentages, and health badges.
4. Search **BYOI Image catalog** using **Search images** (by vendor, product, or version) to check runtime formats, Guest OS classes, CPU/RAM allocations, license tiers, and **SHA-256 Verified** badges.
5. Scroll to **Vendor Device Licenses & Expiry Alerts** to monitor active vs. maximum concurrent nodes, available capacity, and 30-day / 7-day / expired alerts.

## Registering BYOI Virtual Device Images (`[Web UI]` `/compute` & `[Admin API]`)

LabsConnect ships **zero** proprietary vendor binaries. Administrators register institution-supplied ("Bring Your Own Image") appliances with mandatory SHA-256 digest and EULA attestation.

### Registering an Image (`[Web UI]` `/compute` — `system_admin` only)

1. Open **Compute** (`/compute`) and click **Register image**.
2. Optionally choose a **Profile category** (`cisco`, `open_source`, `free_vendor_lab`, or `commercial_academic`) and select a **Built-in BYOI profile template** to auto-fill vendor defaults, slot mappings, and compatibility rules.
3. Verify or fill in the image fields:
   - **Vendor**, **Product**, and **Version** (for example, `VyOS` `1.5`).
   - **Runtime format:** `proxmox_template`, `cml_node_def`, `oci_container`, or `vrnetlab`.
   - **Guest OS class:** `WINDOWS`, `LINUX`, `BSD_APPLIANCE`, or `ABSENT` (macOS guests are strictly prohibited).
   - **License tier:** `open_source`, `free_vendor_lab`, `cml_refplat`, or `commercial_licensed`.
   - **Image ref:** Backend template or image identifier (for example, `local-lvm:vm-9010-vyos` or a shared-storage Proxmox reference).
   - **SHA-256 (64 hex):** Exact 64-character hexadecimal digest of the verified artifact.
4. Check **Institutional EULA attested** to confirm your institution holds valid licensing rights for the image.
5. Click **Save image**.

### Advanced Image Controls (`[Admin API]`)

When registering or updating images via `POST /api/v1/images` or `PATCH /api/v1/images/{image_id}`, `system_admin` can also configure:

- **Firmware State Stripping (`strip_firmware_state`):** Strips UEFI/TPM state during cloning when required by appliance images.
- **Compatibility Rules (`/api/v1/images/{image_id}/compatibility-rules`):** Add `UNSUPPORTED_CAPABILITY`, `HYBRID_LINK_QUIRK`, `MEDIA_CONSTRAINT`, or `MAX_PORT_LIMIT` rules (`ERROR` or `WARNING` severity) checked by **Studio** validation.
- **Slot Resolution (`POST /api/v1/images/{image_id}/resolve-interfaces`):** Inspect how canonical topology ports (`p1`, `p2`, `s1`, `mgmt`) map to native NOS or Containerlab interfaces.
- **Windows Audio Readiness (`POST /api/v1/images/{image_id}/inspect-audio`):** Verify Windows template audio service readiness for RDP guest audio playback.

### VM Graphics & Desktop Color Depth Minimums

To prevent distorted or unusable graphical workstations in browser sessions, LabsConnect enforces display baselines at image registration, topology/profile validation, and desktop launch:

- **Minimum VRAM (`>= 32 MiB`):** Graphical VMs (`graphics_mode: "graphical"`) require `vram_mb >= 32` (up to `512 MiB`). Headless serial-only network appliances (`graphics_mode: "headless"`, `serial0` or `none`) are exempt from the VRAM floor.
- **VirtIO-GPU Selection:** Graphical Proxmox VMs select `virtio` with at least `32 MiB` VRAM when `virtio_gpu_available` is enabled, and fall back to `std` with at least `32 MiB` VRAM otherwise.
- **Guacamole Color Depth (`16`-bit min / `24`-bit default):** Remote desktop sessions through `/desktop/` require at least `16`-bit color depth (`16`, `24`, or `32`-bit permitted; **`24`-bit default**). Requests for `8`-bit color depth are rejected.

## Managing Vendor Device Licenses (`[Web UI]` `/compute` — `system_admin` only)

For licensed appliances (such as Cisco CML Enterprise or commercial firewalls), LabsConnect tracks concurrent node usage across active reservations:

1. On **Compute** (`/compute`), locate **Vendor Device Licenses & Expiry Alerts**.
2. Fill in **Image ID**, **License type** (for example, `cisco_cml_enterprise`), **License key (write-only)**, **Issued to**, **Max concurrent nodes**, and **Expires at**.
3. Click **Save license**. The license key is envelope-encrypted at rest and never returned in the UI or API.
4. To withdraw a license before expiry, click **Revoke** and confirm. To remove an unused license with zero active nodes, click the delete icon and confirm.
5. Expiry alerts highlight licenses expiring within 30 days, within 7 days, or already expired.

## Registering & Configuring Compute Backends (`[Admin API]`)

Platform administrators (`system_admin`) register and update compute backends live without restarting the control plane via `/api/v1/compute-backends` (`GET`, `POST`, `PATCH`, and `/routing/select`). Every backend belongs to a network fabric definition (`fabric_domain_id`) defining its VLAN (`2`–`4094`) and optional VXLAN VNI (`1`–`16777215`) allocation pools.

All backend API tokens and private keys must be passed inside the envelope-encrypted `credentials` object—plaintext secrets inside `config` are rejected with `422`.

### Proxmox VE 9.x (`backend_type: "proxmox"`)

Proxmox VE 9.x is the primary hypervisor backend:

- **Cluster Failover & Timeout:** Supply primary `api_url` plus secondary cluster endpoints in `api_urls`, and adjust `request_timeout_seconds` (`1`–`600`, default `60`).
- **Strict TLS:** Supply `tls_ca_bundle` for internal/private cluster CAs (or omit for system-trusted CAs).
- **Cluster-Shared Storage & 85% Full-Clone Fallback:** Multi-node clusters require cluster-shared storage (`shared=1`). Pods clone strictly from Proxmox VM templates (never non-template VM snapshots). When primary template storage exceeds `85%` utilization, LabsConnect automatically falls back to a full clone on healthy secondary shared storage; if both pools exceed `85%`, admission fails cleanly.
- **L2 Transparency & Networking:** Multi-node pods bridge over cluster-wide SDN zones or trunk bridges, enforcing **MTU `>= 1600`** on links flagged `requires_l2_transparency`.
- **UEFI/TPM & Per-NIC MAC Policies:** Clones receive independent `efidisk0` and `tpmstate0` volumes (unless `strip_firmware_state` is enabled) and configurable `keep`, `unique`, or explicit MAC policies before the `GOLDEN` snapshot is taken.

### Cisco Modeling Labs (`backend_type: "cml2"`)

Register CML `2.7+` controllers with `cml2` backend type, API URL, and `cml_node_def` BYOI images. Concurrent licensed nodes are enforced against registered `Vendor Device Licenses`.

### Containerlab KVM Workers (`backend_type: "containerlab"`)

Register Containerlab KVM workers with `containerlab` backend type to run `oci_container` and `vrnetlab` appliances (such as FRR, Arista cEOS, Nokia SR Linux, or converted Packet Tracer labs) inside isolated KVM/OVS worker pods.

### Physical Cisco Racks (`backend_type: "physical_rack"`)

Register physical rack hardware with `physical_rack` backend type, associating control switches (CSW), power distribution units (PDU with SNMPv3 credentials), and access terminal servers (ATS) for real-hardware labs.

### Lightweight Workstations (`profile_kind: "lightweight_workstation"`)

LabsConnect supports fast-starting (`<= 15s` P95) hardware-virtualized microVMs (Firecracker, Kata Containers, Cloud Hypervisor, or Podman microVM) without standing warm pools:

::: warning API / MCP Profile Only
`lightweight_workstation` is a backend **Admin API / Instructor Authoring MCP** `profile_kind` (`POST /api/v1/pod-types/{pod_type_id}/realizations` or `draft_realization_profile`). It does **not** appear in the **Realization profile** dropdown inside the `/studio` Web UI.
:::

- Register the microVM host under `/api/v1/compute-backends` (`backend_type` `"containerlab"` or `"proxmox"`, `config.driver: "lightweight_workstation"`, `config.microvm_runtime`, pre-pulled rootfs/kernel refs, and mTLS certificates in `credentials`).
- Shared-kernel container runtimes (`runc`, `crun`, `docker`, `lxc`) are rejected—every lightweight workstation boots an isolated guest kernel with full console, Guacamole `/desktop/`, and grading parity.

### Public Cloud Sandbox Pools (`backend_type: "cloud_account_pool"`)

For AWS and Azure labs, register a `cloud_account_pool` backend and enroll institution-owned cloud accounts or subscriptions via `[Admin API]` (`system_admin` only):

- **Pool Member Management (`/api/v1/cloud-pools/accounts`):** Register (`POST /api/v1/cloud-pools/accounts`), list (`GET /api/v1/cloud-pools/accounts`), inspect (`GET /api/v1/cloud-pools/accounts/{member_id}`), manually wipe (`POST /api/v1/cloud-pools/accounts/{member_id}/wipe`), release from quarantine (`POST /api/v1/cloud-pools/accounts/{member_id}/release`), or remove unleased members (`DELETE /api/v1/cloud-pools/accounts/{member_id}`).
- **Pre-Credential Guardrails:** Before issuing short-lived AWS STS or Azure RBAC credentials (`POST /api/v1/cloud-pools/reservations/{id}/credentials`, capped `<= reservation.end_time`), LabsConnect verifies that AWS Organizations SCPs / IAM boundaries or Azure Policies match the exercise's `cloud_guardrails` (`allowed_regions`, `allowed_services`, `allowed_instance_sizes`).
- **Lease Budget Enforcement:** When cumulative spend reaches `cloud_budget_usd`, credentials are revoked, active lab sessions close, the reservation terminates as `FAILED`, and the account wipes immediately.
- **Post-Reservation Wipe & Quarantine:** When a reservation ends, the leased account enters `WIPING`. If cleanup leaves any residual resources or fails verification, the account moves to `QUARANTINED` and cannot be leased again until a `system_admin` verifies cleanup and calls `/api/v1/cloud-pools/accounts/{member_id}/release`. Cloud spend rolls up automatically into [Analytics & Departmental Showback](/admin/security-privacy-and-egress).

## Next Steps

- Provision, clone, drain, and govern pods in [Pod Lifecycle, Persistent Pods, Storage Pacing & Batch Automation](/admin/pod-lifecycle-and-automation).
- Check role permissions across compute and pod tools in the [Role & Permission Matrix](/reference/role-capabilities-matrix).
