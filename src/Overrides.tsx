import type React from "react";

// ─── Design tokens ────────────────────────────────────────────────────────────

const card: React.CSSProperties = {
  background: "rgba(255,255,255,0.03)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 10,
  padding: "18px 20px",
};

const muted = "#a3a3a3";
const fg = "#e5e5e5";

// ─── Stat card ────────────────────────────────────────────────────────────────

function StatCard({ label, value, accent = fg }: { label: string; value: React.ReactNode; accent?: string }) {
  return (
    <div style={card}>
      <p style={{ margin: 0, fontSize: 12, color: muted, letterSpacing: "0.04em", textTransform: "uppercase" }}>{label}</p>
      <p style={{ margin: "6px 0 0", fontSize: 28, fontWeight: 700, color: accent, lineHeight: 1 }}>{value}</p>
    </div>
  );
}

// ─── Status badge ─────────────────────────────────────────────────────────────

const STATUS_COLORS: Record<string, string> = {
  running: "#34d399",
  stopped: "#71717a",
  crashed: "#f87171",
  starting: "#facc15",
};

function StatusBadge({ status }: { status: string }) {
  const color = STATUS_COLORS[status] ?? muted;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      fontSize: 11, fontWeight: 600, color,
      background: `${color}18`, border: `1px solid ${color}40`,
      borderRadius: 20, padding: "2px 9px",
    }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: color, display: "inline-block" }} />
      {status}
    </span>
  );
}

// ─── Server row ───────────────────────────────────────────────────────────────

type Server = { id: string; name: string; gameType: string; status: string; currentPlayers: number; region: string };

function ServerRow({ server }: { server: Server }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "10px 14px", borderRadius: 8,
      border: "1px solid rgba(255,255,255,0.07)",
      background: "rgba(255,255,255,0.02)",
    }}>
      <div>
        <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: fg }}>{server.name}</p>
        <p style={{ margin: "2px 0 0", fontSize: 11, color: muted }}>{server.gameType} · {server.region}</p>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ fontSize: 12, color: muted }}>{server.currentPlayers} players</span>
        <StatusBadge status={server.status} />
      </div>
    </div>
  );
}

// ─── Section label ────────────────────────────────────────────────────────────

function SectionLabel({ text }: { text: string }) {
  return (
    <p style={{ margin: "0 0 12px", fontSize: 11, color: "#facc15", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>
      ✏️ Hello Plugin · {text}
    </p>
  );
}

// ─── Overrides ────────────────────────────────────────────────────────────────

type MetricsProps = { servers?: Server[]; runningServers?: Server[]; totalPlayers?: number; crashedCount?: number };

export function DashboardMetricsOverride({ servers = [], totalPlayers = 0, crashedCount = 0 }: MetricsProps) {
  const running = servers.filter(s => s.status === "running").length;
  return (
    <div>
      <SectionLabel text="dashboard.metrics" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12 }}>
        <StatCard label="Active Servers" value={running} accent="#34d399" />
        <StatCard label="Live Players" value={totalPlayers} accent="#60a5fa" />
        <StatCard label="Total Servers" value={servers.length} />
        <StatCard label="Incidents" value={crashedCount} accent={crashedCount > 0 ? "#f87171" : fg} />
      </div>
    </div>
  );
}

type ServersProps = { servers?: Server[] };

export function ServersListOverride({ servers = [] }: ServersProps) {
  return (
    <div>
      <SectionLabel text="servers.list" />
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {servers.map(s => <ServerRow key={s.id} server={s} />)}
      </div>
    </div>
  );
}

type Subscription = { plan: { name: string; tier: string; pricePerMonth: number; features: string[] }; status: string; interval: string; currentPeriodEnd: string };
type BillingProps = { subscription?: Subscription };

export function BillingPlanOverride({ subscription: sub }: BillingProps) {
  if (!sub) return null;
  return (
    <div style={card}>
      <SectionLabel text="billing.plan" />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <div>
          <p style={{ margin: 0, fontSize: 18, fontWeight: 700, color: fg }}>{sub.plan.name}</p>
          <p style={{ margin: "3px 0 0", fontSize: 12, color: muted, textTransform: "capitalize" }}>{sub.status} · {sub.interval}</p>
        </div>
        <p style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "#facc15" }}>
          ${sub.plan.pricePerMonth}<span style={{ fontSize: 13, fontWeight: 400, color: muted }}>/mo</span>
        </p>
      </div>
      <p style={{ margin: "0 0 8px", fontSize: 11, color: muted, textTransform: "uppercase", letterSpacing: "0.05em" }}>Renews {new Date(sub.currentPeriodEnd).toLocaleDateString("en-US", { dateStyle: "medium" })}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {sub.plan.features.map(f => (
          <span key={f} style={{ fontSize: 11, color: muted, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 20, padding: "2px 10px" }}>{f}</span>
        ))}
      </div>
    </div>
  );
}

export function SettingsProfileOverride() {
  return (
    <div style={card}>
      <SectionLabel text="settings.profile" />
      <p style={{ margin: 0, color: muted, fontSize: 13 }}>Profile section replaced by Hello plugin. No data is passed for this slot yet.</p>
    </div>
  );
}

type AdminMetricsProps = { users?: unknown[]; orgs?: unknown[]; suspendedUsers?: number; adminCount?: number };

export function AdminMetricsOverride({ users = [], orgs = [], suspendedUsers = 0, adminCount = 0 }: AdminMetricsProps) {
  return (
    <div>
      <SectionLabel text="admin.metrics" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12 }}>
        <StatCard label="Total Users" value={users.length} accent="#60a5fa" />
        <StatCard label="Organizations" value={orgs.length} accent="#a78bfa" />
        <StatCard label="Admins" value={adminCount} accent="#facc15" />
        <StatCard label="Suspended" value={suspendedUsers} accent={suspendedUsers > 0 ? "#f87171" : fg} />
      </div>
    </div>
  );
}
