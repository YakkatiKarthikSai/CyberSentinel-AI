import { Bell, ChevronDown, ShieldCheck } from "lucide-react";

export default function Navbar({ title, subtitle, health }) {
  const providersReady = health?.providers?.groq_configured && health?.providers?.hindsight_configured;
  return (
    <header className="topbar">
      <div className="topbar-heading">
        <p className="eyebrow">SECURITY OPERATIONS / {title.toUpperCase()}</p>
        <h1>{title}</h1>
        <p className="muted">{subtitle}</p>
      </div>
      <div className="topbar-actions">
        <div className={`service-status ${providersReady ? "ready" : "pending"}`}>
          <span className="pulse-dot" /> {providersReady ? "Providers configured" : "Provider setup needed"}
        </div>
        <button className="icon-button" aria-label="Notifications"><Bell size={18} /></button>
        <div className="operator-pill"><div className="operator-avatar">A</div><span>Analyst</span><ChevronDown size={14} /></div>
      </div>
      {health?.status === "ok" && !providersReady && (
        <div className="provider-note"><ShieldCheck size={14} /> Configure Groq and Hindsight credentials in backend environment variables.</div>
      )}
    </header>
  );
}
