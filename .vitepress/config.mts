import { defineConfig } from 'vitepress';

const base = process.env.DOCS_BASE || '/';

export default defineConfig({
  base,
  lang: 'en-US',
  title: 'LabsConnect Documentation',
  description:
    'End-user guides for Students, Instructors, Teaching Assistants, and Administrators on LabsConnect v2.3.0',
  cleanUrls: false,
  ignoreDeadLinks: false,
  lastUpdated: false,

  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}logo.svg` }]],

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'LabsConnect Documentation',

    socialLinks: [
      { icon: 'github', link: 'https://github.com/centralpiedmont/labsconnect-docs' },
    ],

    search: {
      provider: 'local',
      options: {
        detailedView: true,
      },
    },

    nav: [
      { text: 'Getting Started', link: '/getting-started/' },
      { text: 'Student Guide', link: '/student/' },
      { text: 'Instructor & TA Guide', link: '/instructor/' },
      { text: 'Administrator Guide', link: '/admin/' },
      { text: 'Reference', link: '/reference/' },
    ],

    sidebar: {
      '/getting-started/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'Welcome & Core Concepts', link: '/getting-started/' },
            {
              text: 'Signing In, SSO, Passkeys & Account Security',
              link: '/getting-started/sign-in-and-security',
            },
            {
              text: 'Display Preferences, Localization & Accessibility',
              link: '/getting-started/accessibility-and-display',
            },
            {
              text: 'Launching Labs from Your LMS (LTI 1.3 & LTI 1.1)',
              link: '/getting-started/lms-launch-overview',
            },
          ],
        },
      ],

      '/student/': [
        {
          text: 'Student Guide',
          items: [
            { text: 'Student Guide Overview & Dashboard', link: '/student/' },
            {
              text: 'Reserving, Queueing & Launching Labs',
              link: '/student/reserving-and-launching-labs',
            },
            {
              text: 'Lab Workspace, Topology & Serial / CLI Consoles',
              link: '/student/lab-workspace-and-consoles',
            },
            {
              text: 'Graphical Desktop (/desktop/), Audio & Browser IDE (/ide/)',
              link: '/student/graphical-desktop-and-ide',
            },
            {
              text: 'Lab Guides, Task Checks, Live Grading & AI Assistant',
              link: '/student/guides-progress-and-ai-coach',
            },
            {
              text: 'Saving Work, Captures, Worksheets, Sandboxes & Scoreboards',
              link: '/student/saving-work-captures-and-worksheets',
            },
            {
              text: 'Team Labs, Help Queue, Accommodations & Open Badges',
              link: '/student/team-labs-help-and-accommodations',
            },
          ],
        },
      ],

      '/instructor/': [
        {
          text: 'Instructor & TA Guide',
          items: [
            { text: 'Instructor & TA Guide Overview', link: '/instructor/' },
            {
              text: 'Managing Courses, Classes, Enrollments & Teams',
              link: '/instructor/courses-classes-and-rosters',
            },
            {
              text: 'Class Policies, Accommodations, Pre-Warming & LMS Integration',
              link: '/instructor/scheduling-accommodations-and-lms',
            },
            {
              text: 'Topology Studio, Realization Profiles & Lab Guides',
              link: '/instructor/topology-studio-and-exercises',
            },
            {
              text: 'Importing & Converting Packet Tracer Labs (.pka, .pkt, .pkz)',
              link: '/instructor/packet-tracer-import-and-conversion',
            },
            {
              text: 'Automated Grading, Custom Evaluations & Capstone Scoring',
              link: '/instructor/grading-rubrics-and-custom-evals',
            },
            {
              text: 'Worksheets, CTF Challenges, AI Coach & MCP Authoring',
              link: '/instructor/worksheets-ctf-and-ai-coaching',
            },
            {
              text: 'Live Class Wall, Proctored Exams, Analytics & Credentials',
              link: '/instructor/live-classroom-exams-and-analytics',
            },
          ],
        },
      ],

      '/admin/': [
        {
          text: 'Administrator Guide',
          items: [
            {
              text: 'Platform & Community Administrator Guide Overview',
              link: '/admin/',
            },
            {
              text: 'First-Boot Setup, Global Settings, Communities & Branding',
              link: '/admin/platform-setup-and-communities',
            },
            {
              text: 'Users, Roles, Bulk Operations, SSO, SCIM & API Keys',
              link: '/admin/users-roles-sso-and-provisioning',
            },
            {
              text: 'LTI 1.3 Advantage, LTI 1.1 & xAPI Learning Record Store',
              link: '/admin/lti-integrations-and-xapi',
            },
            {
              text: 'Compute Backends, BYOI Image Catalog & Vendor Licenses',
              link: '/admin/compute-backends-and-byoi',
            },
            {
              text: 'Pod Lifecycle, Persistent Pods, Storage Pacing & Batch Automation',
              link: '/admin/pod-lifecycle-and-automation',
            },
            {
              text: 'Security, FERPA Privacy, Egress Policies, AI Budgets & Audit Logs',
              link: '/admin/security-privacy-and-egress',
            },
            {
              text: 'Packet Tracer Evaluation Modes, Mirrors & Data Retention Policies',
              link: '/admin/packet-tracer-evaluation-and-backups',
            },
          ],
        },
      ],

      '/reference/': [
        {
          text: 'Reference',
          items: [
            { text: 'Reference & Troubleshooting Overview', link: '/reference/' },
            { text: 'Role & Permission Matrix', link: '/reference/role-capabilities-matrix' },
            {
              text: 'Keyboard Shortcuts & Accessibility Reference',
              link: '/reference/keyboard-shortcuts-and-accessibility',
            },
            { text: 'Troubleshooting & FAQs', link: '/reference/troubleshooting-and-faq' },
            { text: "What's New in LabsConnect v2.3.0", link: '/reference/whats-new-v2-3' },
            { text: "What's New in LabsConnect v2.1.0", link: '/reference/whats-new-v2-1' },
            { text: 'Glossary', link: '/reference/glossary' },
          ],
        },
      ],
    },

    outline: {
      level: [2, 3],
      label: 'On this page',
    },

    docFooter: {
      prev: 'Previous page',
      next: 'Next page',
    },

    footer: {
      message: 'LabsConnect v2.3.0 End-User Documentation · WCAG 2.2 AA Accessible',
      copyright: 'LabsConnect',
    },
  },
});
