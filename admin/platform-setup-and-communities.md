# First-Boot Setup, Global Settings, Communities & Branding

This guide explains how to initialize a new LabsConnect platform, manage global platform settings, create and govern tenant communities, and customize community branding with live WCAG 2.2 AA contrast verification.

## First-Boot Setup (`[CLI]`)

When deploying LabsConnect for the first time, run the one-time CLI bootstrap command to create the `system` community and the initial `system_admin` account:

```bash
labsconnect bootstrap-admin \
  --username sysadmin \
  --display-name "Platform Administrator" \
  --email admin@institution.edu
```

You can also invoke the CLI module directly inside the control-plane environment (`python3 -m labsconnect.cli bootstrap-admin ...`). The command prompts interactively for a password (15–128 characters per NIST SP 800-63B-4) with confirmation.

### Bootstrap Behavior & First Login

- **One-Time Atomic Guard:** `bootstrap-admin` succeeds only when no user accounts exist yet. If any account is already present, the command aborts and directs you to manage accounts through the user administration API.
- **System Community (`system`):** Automatically creates the `system` community (`UTC` timezone, 365-day default retention) and seeds the initial `system_admin` user with local authentication.
- **Mandatory TOTP MFA Enrollment:** The bootstrapped account is created with MFA disabled until first sign-in. On your first sign-in at `/login` using community slug `system`, LabsConnect displays **Enroll Authenticator** and requires you to bind a TOTP authenticator app and verify a 6-digit code before accessing administrative views.

## Managing Global Settings & Feature Flags (`[Admin API]`)

Platform-wide settings and global feature flags are restricted strictly to `system_admin`:

- **Read Global Settings:** `GET /api/v1/settings/global` returns the platform settings object and global `feature_flags` map.
- **Update Global Settings:** `PUT /api/v1/settings/global` accepts `settings` and `feature_flags` dictionaries and records scrubbed before/after diffs in the global audit log.

### Secret Protection Rule

Global settings reject any configuration key containing sensitive secret names (`password`, `secret`, `token`, `private_key`, `api_key`, `kek`) with HTTP `422`. Always externalize secrets in mounted secret files or envelope-encrypted credential stores rather than placing them in global settings JSON.

### Community & Global Feature Flags (`[Admin API]`)

In addition to `PUT /api/v1/settings/global`, administrators can inspect and manage feature flags via `/api/v1/feature-flags`:

- `GET /api/v1/feature-flags` — List active flags.
- `PUT /api/v1/feature-flags` — Upsert a flag (`flag_key`, `enabled`, or batch `flags`) at `community` scope (`community_admin` or `system_admin`) or `global` scope (`system_admin` only).
- `DELETE /api/v1/feature-flags/{flag_key}` — Remove a flag override.

## Creating & Governing Communities (`[Web UI]` & `[Admin API]`)

A **community** is an isolated tenant workspace (such as a department, campus, or partner academy) with its own slug, timezone, retention window, branding, users, courses, and pod inventory.

### Creating a Community (`[Web UI]` `/courses` — `system_admin` only)

1. Navigate to **Courses** (`/courses`) and select the **Communities & Branding** tab.
2. Under **Tenant Communities**, fill in the creation form at the bottom of the table:
   - **Community name:** Human-readable title (for example, `Cybersecurity Dept`).
   - **Slug:** Unique 3–100 character lowercase alphanumeric/hyphen identifier (for example, `cyber-dept`). Users enter this slug on `/login` unless a vanity hostname is configured.
   - **Timezone:** Valid IANA timezone (for example, `America/New_York` or `UTC`).
   - **Retention days:** Data retention window from `30` to `1095` days (default `180`).
3. Click **Create Community**.
   - LabsConnect automatically provisions an isolated per-community content storage directory (`settings.content_dir`) so uploaded course content cannot traverse across communities.

### Suspending or Reactivating a Community (`[Web UI]` `/courses` — `system_admin` only)

1. In the **Tenant Communities** table on `/courses` → **Communities & Branding**, use **Search communities** to filter by name or slug.
2. Click **Suspend** on an `ACTIVE` community and confirm in the dialog (**Suspend Community?**). Users in a suspended community cannot sign in or launch labs until reactivated.
3. Click **Activate** to restore an inactive community to `ACTIVE`.

### Configuring Vanity Hostnames & Settings (`[Admin API]`)

To allow learners and instructors to sign in without typing a community slug on `/login`:

1. Call `PATCH /api/v1/communities/{community_id}` (`system_admin` only) with `settings.vanity_host` (or `settings.custom_domain`) set to the community's dedicated hostname (for example, `cyber.labs.college.edu`).
2. When users visit that hostname, `/login` automatically resolves the matching community slug and displays its configured SSO buttons and passkey sign-in options.

You can also list communities (`GET /api/v1/communities` with optional `search`, `status`, `limit`, and `offset`) or update `name`, `timezone`, `retention_days`, `settings`, and `status` (`ACTIVE`, `SUSPENDED`, `ARCHIVED`) via `PATCH /api/v1/communities/{community_id}`. A `community_admin` can view only their own community.

## Customizing Community Branding (`[Web UI]` `/courses`)

Both `community_admin` (for their own community) and `system_admin` (for any community) can customize institutional logos, announcement banners, and theme colors.

1. Open **Courses** (`/courses`) and select the **Communities & Branding** tab.
2. In the **Tenant Branding** card, select the **Target community** (if you administer multiple communities) or click **Edit Branding** on a row in **Tenant Communities**.
3. Configure your visual assets and copy:
   - **Logo URL:** HTTPS URL, root-relative asset path (such as `/assets/logo.png`), or safe inline image data URI.
   - **Logo alt text:** Accessible alternative text read by screen readers (up to 255 characters).
   - **Banner announcement:** Optional institution-wide notice displayed beneath the top navigation bar (up to 1,000 characters; sanitized before rendering).
   - **Primary color (`#RRGGBB`):** Used for primary accents and buttons (default `#005D83`). Use the color picker or enter a 6-digit hex value.
   - **Secondary color (`#RRGGBB`):** Header bar background color in the preview (default `#54565A`).
   - **Accent color (`#RRGGBB`):** Highlight badge and active border color (default `#B4A269`).
4. Review the **Live Branding & WCAG Contrast Preview** panel before saving:
   - Inspect the rendered header bar, logo preview (warns if the logo URL fails to load), announcement banner, and sample badges.
   - Check the three automated WCAG 2.2 AA contrast badges (**Primary on white**, **Header on white**, and **Gold on dark text**). Colors achieving at least **4.5:1** show an `AA` badge; colors below 4.5:1 display a `Low` warning and are safely ignored by the runtime theme until adjusted to an accessible contrast ratio.
   - Individual users who enable **High contrast mode** in **Display & language** always override custom tenant colors with maximum-contrast system tokens.
5. Click **Save branding**.

## Next Steps

- Provision user accounts, bulk CSV imports, and campus SSO in [Users, Roles, Bulk Operations, SSO, SCIM & API Keys](/admin/users-roles-sso-and-provisioning).
- Connect Canvas, Moodle, or Blackboard in [LTI 1.3 Advantage, LTI 1.1 & xAPI Learning Record Store](/admin/lti-integrations-and-xapi).
