import type { AuthConfig } from "convex/server";

export default {
  providers: [
    {
      domain: "https://your-clerk-frontend-api.clerk.accounts.dev",
      applicationID: "convex",
    },
  ],
} satisfies AuthConfig;
