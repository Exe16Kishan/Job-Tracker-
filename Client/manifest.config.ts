import { defineManifest } from "@crxjs/vite-plugin";
import pkg from "./package.json";

export default defineManifest({
  manifest_version: 3,
  name: pkg.name,
  version: pkg.version,
  icons: {
    48: "public/logo.png",
  },
  action: {
    default_icon: {
      48: "public/logo.png",
    },
    default_popup: "src/popup/index.html",
  },
  permissions: ["sidePanel", "contentSettings"],
  content_scripts: [
    {
      js: ["src/content/main.tsx"],
      matches: [
        // Mainstream
        "https://*.linkedin.com/*",
        "https://*.indeed.com/*",
        "https://*.naukri.com/*",
        "https://*.glassdoor.com/*",

        // Developer-focused / remote-first
        "https://weworkremotely.com/*",
        "https://wellfound.com/*",
        "https://arc.dev/*",
        "https://remotive.com/*",
        "https://www.turing.com/*",
        "https://www.toptal.com/*",
        "https://lemon.io/*",
        "https://www.workatastartup.com/*",

        // Underrated but good quality
        "https://hiring.cafe/*",
        "https://nodesk.co/*",
        "https://www.remoterocketship.com/*",
        "https://www.workingnomads.com/*",
        "https://himalayas.app/*",
        "https://justremote.co/*",
      ],
    },
  ],
  background: {
    service_worker: 'src/background/index.ts',
    type: 'module',
  },
  side_panel: {
    default_path: "src/sidepanel/index.html",
  },
});
