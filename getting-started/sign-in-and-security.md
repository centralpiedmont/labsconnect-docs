# Signing In, SSO, Passkeys & Account Security

LabsConnect supports local password sign-in, passwordless passkeys, browser-based institutional Single Sign-On (OIDC and SAML 2.0), API-based LDAPS directory sign-in, and TOTP multi-factor authentication (MFA). You can manage your passkeys and authenticator apps at any time on **Security & Authenticators** (`/account/security`).

## Signing In with a Username and Password

![LabsConnect Sign in to LabsConnect page showing Institution dropdown, Username, Password, and Sign in with a passkey button](/screenshots/login.png)

*The LabsConnect sign-in page (`/login`) with the institution selected and passkey option displayed below the local password form.*

1. Open `/login` (**Sign in to LabsConnect**).
2. Select your **Institution** from the dropdown (for example, your department or college name). If you visit your institution's dedicated LabsConnect hostname, your institution is preselected automatically. If the directory is temporarily unavailable, the field falls back to a text input where you can enter your institution's identifier directly.
3. Enter your **Username** and **Password**.
   - Use the **Show password** / **Hide password** eye button inside the password field if you want to verify what you typed.
   - Password managers and paste are fully supported in password and verification code fields.
4. Click **Sign in**.

::: warning Account Lockout Protection
Five consecutive failed password attempts within 15 minutes temporarily lock the account for **30 minutes** and revoke active refresh sessions. Wait until the lockout window expires or contact your community administrator if you are locked out.
:::

## Signing In with a Passkey

If you have registered a FIDO2/WebAuthn passkey on your account:

1. Open `/login` and confirm your **Institution** is selected.
2. Under **Other sign-in options**, click **Sign in with a passkey**.
3. Follow your browser or operating system prompt (Touch ID, Face ID, Windows Hello, device PIN, or hardware security key) to sign in without typing a password.

## Signing In with Campus Single Sign-On (OIDC or SAML 2.0)

When your community administrator configures institutional SSO:

1. Open `/login` and select your **Institution**. Available SSO providers appear automatically under **Other sign-in options** whenever you change institutions.
2. Click **Continue with `<Provider Name>`**.
3. Authenticate on your institution's login portal.
4. Your browser returns through `/auth/sso-callback` (**Campus Single Sign-On**) and redirects you to your dashboard or requested page.

::: info LDAPS / Active Directory Sign-In (API Only in v2.3.0)
The browser `/login` form authenticates **local LabsConnect passwords only** (`POST /api/v1/auth/login`). Entering directory-only LDAP/Active Directory credentials in `/login` fails and can trigger account lockout on an existing local account. LDAPS / StartTLS authentication is exposed via `POST /api/v1/auth/ldap/{community_slug}/login` for custom portals or programmatic clients and has no frontend `/login` caller in `v2.3.0`; for browser campus SSO, use **OIDC**, **SAML 2.0**, or an LMS LTI launch.
:::

::: info Platform Administrator Restriction
For security isolation, `system_admin` accounts cannot sign in through federated SSO or LTI launches. System administrators always sign in with local credentials and mandatory TOTP MFA.
:::

## Completing TOTP Multi-Factor Authentication (MFA)

If MFA is enabled on your account—or required by your role (`community_admin` and `system_admin` accounts require MFA)—entering your password or completing SSO advances to the **Enter your verification code** step, and keyboard focus moves to the code field:

1. If your account already has an authenticator enrolled, open your authenticator app, enter the **6-digit verification code**, and click **Verify code**.
2. If first-time enrollment is required, the **Set up two-step verification** screen guides you through three steps (you have 5 minutes to finish; if time runs out, go back and sign in again):
   - **Install an authenticator app:** Install Microsoft Authenticator, Google Authenticator, Duo Mobile, or another TOTP app on your phone.
   - **Scan this QR code with the app:** Add an account in your app and point your phone's camera at the QR code (on mobile, you can also select **Open in authenticator app**). If you cannot scan, expand **Can't scan? Enter this key instead** and copy the **Setup key** using **Copy setup key** (time-based).
   - **Enter the 6-digit code:** Type the 6-digit code shown by your app and click **Verify code** to activate MFA and finish signing in.

Keyboard focus moves automatically with each sign-in, verification, and password-reset step, and a wrong verification code clears and refocuses the code field. Text fields and selects meet `3:1` border contrast across Light, Dark, and High Contrast themes.

## Resetting a Forgotten Password

If you use a local LabsConnect account (non-SSO) and have an email address on file:

1. On `/login`, click **Forgot password?** to open **Request password reset**.
2. Confirm your **Institution**, enter your **Username or email**, and click **Send reset link**.
   - LabsConnect always shows the same confirmation message so account existence is never disclosed.
   - Single-use reset tokens expire after **30 minutes**.
3. Open the reset link from your email—or click **I have a reset code** on `/login` to open **Complete password reset**—paste the **Reset code**, enter your **New password**, and click **Update password**.

### Password Length Policy

Following NIST SP 800-63B-4 guidelines, LabsConnect enforces length and breached-password checks without arbitrary symbol/uppercase composition rules:

- **Standard accounts (without MFA):** Minimum **15 characters** (up to 128 characters).
- **Accounts with MFA enabled:** Minimum **8 characters** (up to 128 characters).
- Passwords found in the breached-password corpus are rejected.

## Managing Passkeys & Authenticators (`/account/security`)

After signing in, open your **Profile menu** in the top-right header and choose **Account security and passkeys** to go to **Security & Authenticators** (`/account/security`).

![Security and Authenticators page showing authenticator label field, Add a passkey button, and Add TOTP App button](/screenshots/account-security.png)

*The **Security & Authenticators** page (`/account/security`) for registering FIDO2/WebAuthn passkeys and TOTP authenticator apps.*

### Registering a Passkey

1. In **Passkeys & Multi-Factor Authenticators**, optionally enter a descriptive **Authenticator label** (for example, `Work Laptop Passkey` or `YubiKey 5C`).
2. Click **Add a passkey**.
3. Complete your browser or device prompt to save the discoverable passkey.

### Adding a TOTP Authenticator App

1. Optionally enter an **Authenticator label** (for example, `Phone TOTP`).
2. Click **Add TOTP App**.
3. Scan the QR code shown under **Scan this QR code with the app** (or select **Open in authenticator app**). If you cannot scan, expand **Can't scan? Enter this key instead** and click **Copy setup key**.
4. Enter the current 6-digit code from your app and click **Verify code**.

### Renaming or Removing an Authenticator

- Click **Rename** beside any enrolled passkey, security key, or TOTP entry, update its label, and click **Save**.
- Click **Remove** and confirm in the dialog to revoke an authenticator you no longer use.

::: tip Keep a Backup Authenticator
Before removing an old phone or security key, enroll a replacement passkey or TOTP app so you do not lose access to MFA-protected workflows.
:::
