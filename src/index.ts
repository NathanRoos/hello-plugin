import { definePlugin } from "@kleffio/sdk";
import { HelloPage } from "./HelloPage";
import { HelloNavItem } from "./NavbarItem";
import {
  DashboardMetricsOverride,
  ServersListOverride,
  BillingPlanOverride,
  SettingsProfileOverride,
  AdminMetricsOverride,
} from "./Overrides";

export const helloPlugin = definePlugin({
  manifest: {
    id: "kleff.hello",
    name: "Hello World",
    version: "0.1.0",
    description: "A minimal hello world plugin.",
    icon: "Hand",
    slots: [
      {
        slot: "page",
        component: HelloPage,
        props: { path: "/hello" },
      },
      {
        slot: "navbar.item",
        component: HelloNavItem,
        props: { path: "/hello" },
      },
      { slot: "dashboard.metrics",  component: DashboardMetricsOverride },
      { slot: "servers.list",       component: ServersListOverride },
      { slot: "billing.plan",       component: BillingPlanOverride },
      { slot: "settings.profile",   component: SettingsProfileOverride },
      { slot: "admin.metrics",      component: AdminMetricsOverride },
    ],
  },
});

if (typeof window !== "undefined" && (window as any).__kleff__?.registry) {
  (window as any).__kleff__.registry.register(helloPlugin);
}
