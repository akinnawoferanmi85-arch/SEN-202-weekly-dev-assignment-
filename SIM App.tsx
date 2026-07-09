import React, { useState } from "react";
import { Shield, MapPin, AlertTriangle, Lock, Send, CheckCircle2, ChevronLeft, Flame } from "lucide-react";

const INCIDENT_TYPES = [
  { id: "theft", label: "Theft" },
  { id: "harassment", label: "Harassment" },
  { id: "vandalism", label: "Vandalism" },
  { id: "stabbing", label: "Stabbing / Assault" },
  { id: "other", label: "Other" },
];

const LOCATIONS = [
  "30CQ", "Intercon", "Senate Building", "Resource Center (RC)",
  "Fasa Lecture Theatre", "Agric Lecture Theatre", "ETF", "Health Center",
  "Obj Hall", "School Gate", "Off-campus Lodge", "Other",
];

const HOTSPOTS = [
  { name: "30CQ", level: "High" },
  { name: "Fasa LT", level: "High" },
  { name: "Resource Center", level: "Medium" },
  { name: "Outside School Gate", level: "Medium" },
];

function levelColor(level) {
  if (level === "High") return "#C0392B";
  if (level === "Medium") return "#C97A2B";
  return "#2E8B57";
}

export default function App() {
  const [screen, setScreen] = useState("home"); // home | report | success
  const [anonymous, setAnonymous] = useState(true);
  const [incidentType, setIncidentType] = useState(null);
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [refCode, setRefCode] = useState("");

  const canSubmit = incidentType && location;

  function submit() {
    const code = "SIM-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    setRefCode(code);
    setScreen("success");
  }

  function resetAndHome() {
    setScreen("home");
    setIncidentType(null);
    setLocation("");
    setDescription("");
    setAnonymous(true);
  }

  return (
    <div style={styles.page}>
      <div style={styles.phone}>
        <Header screen={screen} onBack={() => setScreen("home")} />
        <div style={styles.body}>
          {screen === "home" && <Home onReport={() => setScreen("report")} />}
          {screen === "report" && (
            <ReportForm
              anonymous={anonymous}
              setAnonymous={setAnonymous}
              incidentType={incidentType}
              setIncidentType={setIncidentType}
              location={location}
              setLocation={setLocation}
              description={description}
              setDescription={setDescription}
              canSubmit={canSubmit}
              onSubmit={submit}
            />
          )}
          {screen === "success" && <Success refCode={refCode} anonymous={anonymous} onDone={resetAndHome} />}
        </div>
      </div>
    </div>
  );
}

function Header({ screen, onBack }) {
  return (
    <div style={styles.header}>
      {screen === "report" ? (
        <button style={styles.backBtn} onClick={onBack} aria-label="Back">
          <ChevronLeft size={20} color="#F7F5F0" />
        </button>
      ) : (
        <Shield size={20} color="#F5A623" />
      )}
      <div>
        <div style={styles.headerTitle}>SIM</div>
        <div style={styles.headerSub}>Security Incident Mapping</div>
      </div>
    </div>
  );
}

function Home({ onReport }) {
  return (
    <div style={styles.homeWrap}>
      <div style={styles.heroCard}>
        <AlertTriangle size={26} color="#F5A623" />
        <div style={styles.heroHeadline}>See something?<br />Report it — safely.</div>
        <div style={styles.heroSub}>
          Your report can be fully anonymous. No login required. It takes under a minute.
        </div>
        <button style={styles.ctaBtn} onClick={onReport}>
          <Send size={16} color="#0F1B2D" />
          <span>Report an incident</span>
        </button>
      </div>

      <div style={styles.sectionLabel}>CAMPUS HOTSPOTS THIS TERM</div>
      <div style={styles.hotspotList}>
        {HOTSPOTS.map((h) => (
          <div key={h.name} style={styles.hotspotRow}>
            <div style={styles.hotspotLeft}>
              <MapPin size={15} color="#6b7280" />
              <span style={styles.hotspotName}>{h.name}</span>
            </div>
            <span style={{ ...styles.levelPill, background: levelColor(h.level) }}>{h.level}</span>
          </div>
        ))}
      </div>

      <div style={styles.trustCard}>
        <Lock size={16} color="#2E8B57" />
        <span style={styles.trustText}>
          Reports go straight to Campus Security &amp; can't be traced back to you unless you choose to share your identity.
        </span>
      </div>
    </div>
  );
}

function ReportForm({
  anonymous, setAnonymous, incidentType, setIncidentType,
  location, setLocation, description, setDescription, canSubmit, onSubmit,
}) {
  return (
    <div style={styles.formWrap}>
      <div style={styles.formTitle}>Report a security incident</div>

      <div style={styles.toggleRow}>
        <div>
          <div style={styles.toggleLabel}>Report anonymously</div>
          <div style={styles.toggleHint}>Your name won't be attached to this report</div>
        </div>
        <button
          role="switch"
          aria-checked={anonymous}
          onClick={() => setAnonymous(!anonymous)}
          style={{ ...styles.switch, background: anonymous ? "#2E8B57" : "#374151" }}
        >
          <div style={{ ...styles.switchDot, transform: anonymous ? "translateX(18px)" : "translateX(0px)" }} />
        </button>
      </div>

      <div style={styles.fieldLabel}>Incident type</div>
      <div style={styles.chipGrid}>
        {INCIDENT_TYPES.map((t) => (
          <button
            key={t.id}
            onClick={() => setIncidentType(t.id)}
            style={{
              ...styles.chip,
              ...(incidentType === t.id ? styles.chipActive : {}),
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div style={styles.fieldLabel}>Location</div>
      <select
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        style={styles.select}
      >
        <option value="">Select where it happened</option>
        {LOCATIONS.map((l) => (
          <option key={l} value={l}>{l}</option>
        ))}
      </select>

      <div style={styles.fieldLabel}>What happened? (optional)</div>
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Add any details that could help security respond — time, what you saw, anyone involved..."
        style={styles.textarea}
        rows={4}
      />

      <button
        style={{ ...styles.submitBtn, opacity: canSubmit ? 1 : 0.45 }}
        disabled={!canSubmit}
        onClick={onSubmit}
      >
        <Send size={16} color="#0F1B2D" />
        <span>Submit report</span>
      </button>
    </div>
  );
}

function Success({ refCode, anonymous, onDone }) {
  return (
    <div style={styles.successWrap}>
      <div style={styles.successIconWrap}>
        <CheckCircle2 size={54} color="#2E8B57" />
      </div>
      <div style={styles.successTitle}>Report received</div>
      <div style={styles.successSub}>
        {anonymous
          ? "It was submitted anonymously. Campus Security has been notified."
          : "Campus Security has been notified and may follow up with you."}
      </div>
      <div style={styles.refCard}>
        <div style={styles.refLabel}>Reference code</div>
        <div style={styles.refCode}>{refCode}</div>
        <div style={styles.refHint}>Save this to check the status of your report later</div>
      </div>
      <button style={styles.secondaryBtn} onClick={onDone}>
        Done
      </button>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#E7E2D6",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px 12px",
    fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
  },
  phone: {
    width: 380,
    minHeight: 680,
    background: "#F7F5F0",
    borderRadius: 28,
    overflow: "hidden",
    boxShadow: "0 30px 60px rgba(15,27,45,0.25)",
    border: "8px solid #0F1B2D",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    background: "#0F1B2D",
    padding: "18px 18px",
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  backBtn: {
    background: "transparent",
    border: "none",
    padding: 0,
    display: "flex",
    cursor: "pointer",
  },
  headerTitle: {
    color: "#F7F5F0",
    fontWeight: 800,
    fontSize: 16,
    letterSpacing: 1,
  },
  headerSub: {
    color: "#9CA3AF",
    fontSize: 10.5,
    letterSpacing: 0.5,
  },
  body: {
    flex: 1,
    overflowY: "auto",
    padding: "20px 18px 28px",
  },
  homeWrap: { display: "flex", flexDirection: "column", gap: 22 },
  heroCard: {
    background: "#0F1B2D",
    borderRadius: 18,
    padding: "24px 20px",
    color: "#F7F5F0",
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  heroHeadline: {
    fontSize: 22,
    fontWeight: 800,
    lineHeight: 1.25,
    marginTop: 4,
  },
  heroSub: {
    fontSize: 12.5,
    color: "#C7CCD6",
    lineHeight: 1.5,
  },
  ctaBtn: {
    marginTop: 10,
    background: "#F5A623",
    border: "none",
    borderRadius: 12,
    padding: "13px 16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    fontWeight: 700,
    fontSize: 14,
    color: "#0F1B2D",
    cursor: "pointer",
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 1,
    color: "#6b7280",
  },
  hotspotList: { display: "flex", flexDirection: "column", gap: 8, marginTop: -12 },
  hotspotRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "#FFFFFF",
    borderRadius: 12,
    padding: "11px 14px",
    border: "1px solid #E5E1D6",
  },
  hotspotLeft: { display: "flex", alignItems: "center", gap: 8 },
  hotspotName: { fontSize: 13, color: "#1f2937", fontWeight: 600 },
  levelPill: {
    fontSize: 10.5,
    fontWeight: 700,
    color: "#fff",
    padding: "3px 10px",
    borderRadius: 999,
  },
  trustCard: {
    display: "flex",
    gap: 10,
    alignItems: "flex-start",
    background: "#EAF3EC",
    borderRadius: 12,
    padding: "12px 14px",
  },
  trustText: { fontSize: 11.5, color: "#2f4a37", lineHeight: 1.5 },

  formWrap: { display: "flex", flexDirection: "column", gap: 6 },
  formTitle: { fontSize: 18, fontWeight: 800, color: "#0F1B2D", marginBottom: 8 },
  toggleRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "#FFFFFF",
    border: "1px solid #E5E1D6",
    borderRadius: 12,
    padding: "12px 14px",
    marginBottom: 14,
  },
  toggleLabel: { fontSize: 13, fontWeight: 700, color: "#1f2937" },
  toggleHint: { fontSize: 10.5, color: "#6b7280", marginTop: 2 },
  switch: {
    width: 40,
    height: 22,
    borderRadius: 999,
    border: "none",
    position: "relative",
    cursor: "pointer",
    padding: 2,
  },
  switchDot: {
    width: 18,
    height: 18,
    borderRadius: "50%",
    background: "#fff",
    transition: "transform 0.15s ease",
  },
  fieldLabel: { fontSize: 12, fontWeight: 700, color: "#374151", marginTop: 10, marginBottom: 8 },
  chipGrid: { display: "flex", flexWrap: "wrap", gap: 8 },
  chip: {
    border: "1px solid #D8D3C6",
    background: "#FFFFFF",
    borderRadius: 999,
    padding: "8px 14px",
    fontSize: 12.5,
    color: "#1f2937",
    cursor: "pointer",
  },
  chipActive: {
    background: "#0F1B2D",
    color: "#F7F5F0",
    borderColor: "#0F1B2D",
  },
  select: {
    width: "100%",
    padding: "12px 12px",
    borderRadius: 10,
    border: "1px solid #D8D3C6",
    fontSize: 13,
    color: "#1f2937",
    background: "#fff",
  },
  textarea: {
    width: "100%",
    padding: "12px 12px",
    borderRadius: 10,
    border: "1px solid #D8D3C6",
    fontSize: 13,
    color: "#1f2937",
    resize: "vertical",
    fontFamily: "inherit",
  },
  submitBtn: {
    marginTop: 20,
    background: "#F5A623",
    border: "none",
    borderRadius: 12,
    padding: "14px 16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    fontWeight: 700,
    fontSize: 14,
    color: "#0F1B2D",
    cursor: "pointer",
  },
  successWrap: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    paddingTop: 20,
    gap: 4,
  },
  successIconWrap: { marginBottom: 6 },
  successTitle: { fontSize: 19, fontWeight: 800, color: "#0F1B2D" },
  successSub: { fontSize: 12.5, color: "#4b5563", lineHeight: 1.5, marginTop: 6, maxWidth: 280 },
  refCard: {
    marginTop: 22,
    background: "#FFFFFF",
    border: "1px dashed #D8D3C6",
    borderRadius: 14,
    padding: "16px 20px",
    width: "100%",
  },
  refLabel: { fontSize: 10.5, color: "#6b7280", fontWeight: 700, letterSpacing: 0.5 },
  refCode: { fontSize: 20, fontWeight: 800, color: "#0F1B2D", marginTop: 4, letterSpacing: 1 },
  refHint: { fontSize: 10.5, color: "#9CA3AF", marginTop: 6 },
  secondaryBtn: {
    marginTop: 24,
    background: "transparent",
    border: "1px solid #D8D3C6",
    borderRadius: 12,
    padding: "12px 20px",
    fontSize: 13,
    fontWeight: 700,
    color: "#0F1B2D",
    cursor: "pointer",
  },
};
