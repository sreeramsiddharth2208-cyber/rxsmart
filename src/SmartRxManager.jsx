import { useState, useEffect, useRef } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');`;

const styles = `
  ${FONTS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; }

  .app {
    min-height: 100vh;
    background: #F5F2EE;
    color: #1A1714;
  }

  .header {
    background: #1A1714;
    color: #F5F2EE;
    padding: 1.25rem 2rem;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .header-icon {
    width: 36px; height: 36px;
    background: #D4E8C2;
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px;
  }

  .header h1 {
    font-family: 'Syne', sans-serif;
    font-size: 20px;
    font-weight: 700;
    letter-spacing: -0.3px;
  }

  .header p {
    font-size: 12px;
    color: #9B9790;
    margin-left: auto;
  }

  .nav {
    background: #1A1714;
    border-top: 1px solid #2E2B27;
    display: flex;
    padding: 0 2rem;
    gap: 0;
  }

  .nav button {
    background: none;
    border: none;
    color: #9B9790;
    padding: 0.75rem 1rem;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    cursor: pointer;
    border-bottom: 2px solid transparent;
    transition: all 0.2s;
  }

  .nav button.active {
    color: #D4E8C2;
    border-bottom-color: #D4E8C2;
  }

  .nav button:hover:not(.active) { color: #F5F2EE; }

  .main { padding: 1.5rem 2rem; max-width: 900px; margin: 0 auto; }

  .section-title {
    font-family: 'Syne', sans-serif;
    font-size: 22px;
    font-weight: 700;
    margin-bottom: 1.5rem;
    color: #1A1714;
  }

  .upload-zone {
    border: 2px dashed #C8C3BC;
    border-radius: 16px;
    padding: 3rem 2rem;
    text-align: center;
    cursor: pointer;
    transition: all 0.2s;
    background: white;
    position: relative;
  }

  .upload-zone:hover, .upload-zone.dragging {
    border-color: #5C8A3C;
    background: #F0F7E8;
  }

  .upload-zone input { position: absolute; inset: 0; opacity: 0; cursor: pointer; }

  .upload-icon {
    width: 56px; height: 56px;
    background: #D4E8C2;
    border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    font-size: 28px;
    margin: 0 auto 1rem;
  }

  .upload-zone h3 {
    font-family: 'Syne', sans-serif;
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 0.5rem;
  }

  .upload-zone p { font-size: 14px; color: #6B665F; }

  .btn {
    padding: 0.625rem 1.25rem;
    border-radius: 8px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    border: none;
    transition: all 0.15s;
  }

  .btn-primary {
    background: #1A1714;
    color: #F5F2EE;
  }
  .btn-primary:hover { background: #2E2B27; }
  .btn-primary:disabled { background: #C8C3BC; cursor: not-allowed; }

  .btn-ghost {
    background: none;
    border: 1.5px solid #C8C3BC;
    color: #1A1714;
  }
  .btn-ghost:hover { border-color: #1A1714; }

  .btn-danger {
    background: none;
    border: 1.5px solid #E8A0A0;
    color: #C84B4B;
    font-size: 12px;
    padding: 0.375rem 0.75rem;
  }
  .btn-danger:hover { background: #FDEAEA; }

  .card {
    background: white;
    border-radius: 16px;
    padding: 1.25rem 1.5rem;
    margin-bottom: 1rem;
    border: 1px solid #E8E3DC;
  }

  .card-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    margin-bottom: 1rem;
  }

  .card-header h3 {
    font-family: 'Syne', sans-serif;
    font-size: 16px;
    font-weight: 600;
  }

  .badge {
    font-size: 11px;
    padding: 3px 10px;
    border-radius: 20px;
    font-weight: 500;
  }

  .badge-green { background: #D4E8C2; color: #2E5A1A; }
  .badge-amber { background: #FAECC8; color: #7A5A10; }
  .badge-blue  { background: #C8DDF5; color: #1A3E6A; }
  .badge-red   { background: #FDEAEA; color: #C84B4B; }

  .med-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 1rem;
    margin-top: 1rem;
  }

  .med-card {
    background: #F5F2EE;
    border-radius: 12px;
    padding: 1rem;
    position: relative;
  }

  .med-card-name {
    font-family: 'Syne', sans-serif;
    font-size: 14px;
    font-weight: 600;
    margin-bottom: 4px;
    padding-right: 20px;
  }

  .med-card p {
    font-size: 12px;
    color: #6B665F;
    line-height: 1.5;
  }

  .med-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: #5C8A3C;
    position: absolute;
    top: 1rem; right: 1rem;
  }

  .appt-row {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.875rem 0;
    border-bottom: 1px solid #F0EDE8;
  }
  .appt-row:last-child { border-bottom: none; }

  .appt-date-box {
    width: 50px; height: 54px;
    background: #1A1714;
    border-radius: 10px;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    color: #F5F2EE;
    flex-shrink: 0;
  }

  .appt-date-box .day {
    font-family: 'Syne', sans-serif;
    font-size: 22px;
    font-weight: 700;
    line-height: 1;
  }

  .appt-date-box .mon {
    font-size: 10px;
    letter-spacing: 1px;
    color: #9B9790;
    text-transform: uppercase;
  }

  .appt-info h4 {
    font-size: 14px;
    font-weight: 500;
    margin-bottom: 2px;
  }

  .appt-info p {
    font-size: 12px;
    color: #6B665F;
  }

  .reminder-list { display: flex; flex-direction: column; gap: 10px; }

  .reminder-item {
    display: flex;
    align-items: center;
    gap: 14px;
    background: white;
    border: 1px solid #E8E3DC;
    border-radius: 12px;
    padding: 0.875rem 1rem;
  }

  .reminder-time {
    font-family: 'Syne', sans-serif;
    font-size: 15px;
    font-weight: 600;
    min-width: 60px;
    color: #1A1714;
  }

  .reminder-icon {
    width: 34px; height: 34px;
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 16px;
    flex-shrink: 0;
  }

  .reminder-icon.pill { background: #D4E8C2; }
  .reminder-icon.appt { background: #C8DDF5; }
  .reminder-icon.food { background: #FAECC8; }

  .reminder-body h4 { font-size: 14px; font-weight: 500; }
  .reminder-body p  { font-size: 12px; color: #6B665F; }

  .reminder-check {
    margin-left: auto;
    width: 22px; height: 22px;
    border: 2px solid #C8C3BC;
    border-radius: 6px;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.15s;
    flex-shrink: 0;
  }
  .reminder-check.done { background: #5C8A3C; border-color: #5C8A3C; color: white; font-size: 13px; }

  .loader {
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    padding: 3rem 1rem; gap: 1rem;
    color: #6B665F; font-size: 14px;
  }

  .spinner {
    width: 36px; height: 36px;
    border: 3px solid #E8E3DC;
    border-top-color: #5C8A3C;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin { to { transform: rotate(360deg); } }

  .tag-row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px; }
  .tag {
    font-size: 11px;
    padding: 3px 10px;
    border-radius: 20px;
    background: #E8E3DC;
    color: #4A4540;
  }

  .empty-state {
    text-align: center;
    padding: 3rem 1rem;
    color: #9B9790;
  }

  .empty-state p { font-size: 14px; margin-top: 0.5rem; }

  .stats-row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    margin-bottom: 1.5rem;
  }

  .stat-card {
    background: white;
    border-radius: 14px;
    padding: 1.125rem;
    border: 1px solid #E8E3DC;
  }

  .stat-card .num {
    font-family: 'Syne', sans-serif;
    font-size: 28px;
    font-weight: 700;
    color: #1A1714;
  }

  .stat-card .lbl {
    font-size: 12px;
    color: #9B9790;
    margin-top: 2px;
  }

  .file-preview {
    display: flex; align-items: center; gap: 12px;
    background: #F5F2EE;
    border-radius: 10px;
    padding: 0.75rem 1rem;
    margin-top: 1rem;
    font-size: 13px;
  }

  .file-preview .file-icon { font-size: 22px; }
  .file-preview .file-name { font-weight: 500; }
  .file-preview .file-size { color: #9B9790; font-size: 11px; }

  .progress-bar {
    height: 4px; background: #E8E3DC; border-radius: 2px; overflow: hidden;
    margin-top: 0.75rem;
  }
  .progress-fill {
    height: 100%; background: #5C8A3C; border-radius: 2px;
    transition: width 0.4s ease;
  }

  .modal-bg {
    position: fixed; inset: 0;
    background: rgba(26,23,20,0.5);
    display: flex; align-items: center; justify-content: center;
    z-index: 100;
    padding: 1rem;
  }

  .modal {
    background: white;
    border-radius: 20px;
    padding: 1.75rem;
    width: 100%; max-width: 440px;
    max-height: 80vh;
    overflow-y: auto;
  }

  .modal h2 {
    font-family: 'Syne', sans-serif;
    font-size: 18px;
    font-weight: 700;
    margin-bottom: 1.25rem;
  }

  .form-group { margin-bottom: 1rem; }
  .form-group label { font-size: 13px; color: #6B665F; display: block; margin-bottom: 4px; }
  .form-group input, .form-group select, .form-group textarea {
    width: 100%;
    padding: 0.625rem 0.875rem;
    border: 1.5px solid #E8E3DC;
    border-radius: 8px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    background: white;
    transition: border-color 0.15s;
    color: #1A1714;
  }
  .form-group input:focus, .form-group select:focus {
    outline: none;
    border-color: #5C8A3C;
  }

  .modal-actions { display: flex; gap: 10px; margin-top: 1.25rem; justify-content: flex-end; }

  textarea { resize: vertical; min-height: 80px; }
`;

const DEMO_PRESCRIPTION = {
  patientName: "Ravi Kumar",
  doctorName: "Dr. Priya Sharma",
  clinic: "Apollo Wellness Clinic",
  date: "2026-05-15",
  medications: [
    { name: "Metformin 500mg", dosage: "500mg", frequency: "Twice daily", timing: "After meals", duration: "90 days", notes: "Take with breakfast and dinner" },
    { name: "Atorvastatin 10mg", dosage: "10mg", frequency: "Once daily", timing: "At bedtime", duration: "90 days", notes: "Avoid grapefruit juice" },
    { name: "Vitamin D3 1000IU", dosage: "1000IU", frequency: "Once daily", timing: "Morning", duration: "60 days", notes: "Take with milk or fatty food" }
  ],
  appointments: [
    { date: "2026-06-15", time: "10:30 AM", doctor: "Dr. Priya Sharma", type: "Follow-up", notes: "Bring blood sugar log" },
    { date: "2026-07-10", time: "11:00 AM", doctor: "Dr. Priya Sharma", type: "Lab review", notes: "HbA1c, lipid profile" }
  ],
  instructions: [
    "Monitor blood sugar twice daily — fasting and 2 hours post-meal",
    "Low-carb diet; avoid sugary drinks",
    "30 minutes brisk walk daily",
    "Return immediately if blood sugar exceeds 300 mg/dL"
  ],
  diagnosis: "Type 2 Diabetes Mellitus, Dyslipidemia"
};

function parseDateBox(dateStr) {
  const d = new Date(dateStr);
  return {
    day: d.getDate(),
    mon: d.toLocaleString("en", { month: "short" }).toUpperCase(),
    full: d.toLocaleDateString("en-IN", { weekday: "short", year: "numeric", month: "long", day: "numeric" })
  };
}

function daysUntil(dateStr) {
  const diff = new Date(dateStr) - new Date();
  return Math.ceil(diff / 86400000);
}

function buildReminders(meds, appts) {
  const timeMap = {
    "Morning": "08:00", "After meals": "08:00", "At bedtime": "21:30",
    "Twice daily": "08:00", "Once daily": "08:00"
  };
  const items = [];
  meds.forEach(m => {
    const t = timeMap[m.timing] || "08:00";
    items.push({ time: t, label: m.name, sub: m.timing + " • " + m.dosage, type: "pill" });
    if (m.frequency === "Twice daily") {
      items.push({ time: "19:00", label: m.name, sub: "Evening dose • " + m.dosage, type: "pill" });
    }
  });
  appts.forEach(a => {
    const du = daysUntil(a.date);
    if (du <= 14 && du >= 0) {
      items.push({ time: a.time.replace(" AM","").replace(" PM",""), label: a.type + " — " + a.doctor, sub: a.date, type: "appt" });
    }
  });
  items.sort((a, b) => a.time.localeCompare(b.time));
  return items;
}

export default function SmartRxManager() {
  const [tab, setTab] = useState("upload");
  const [rx, setRx] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loadMsg, setLoadMsg] = useState("");
  const [file, setFile] = useState(null);
  const [checked, setChecked] = useState({});
  const [dragging, setDragging] = useState(false);
  const [showAddMed, setShowAddMed] = useState(false);
  const [showAddAppt, setShowAddAppt] = useState(false);
  const [newMed, setNewMed] = useState({ name: "", dosage: "", frequency: "Once daily", timing: "Morning", duration: "", notes: "" });
  const [newAppt, setNewAppt] = useState({ date: "", time: "", doctor: "", type: "Follow-up", notes: "" });
  const fileInputRef = useRef();

  const reminders = rx ? buildReminders(rx.medications, rx.appointments) : [];

  async function handleFile(f) {
    if (!f) return;
    setFile(f);
  }

  async function analyzeFile() {
    if (!file) return;
    setLoading(true);
    setProgress(10);
    setLoadMsg("Reading your prescription…");

    const messages = [
      {
        loadMsg: "Reading your prescription…",
        progress: 10
      }
    ];

    try {
      const base64 = await new Promise((res, rej) => {
        const r = new FileReader();
        r.onload = () => res(r.result.split(",")[1]);
        r.onerror = rej;
        r.readAsDataURL(file);
      });

      setProgress(30);
      setLoadMsg("Extracting prescription data with AI…");

      const isImage = file.type.startsWith("image/");
      const isPdf = file.type === "application/pdf";

      let contentBlock;
      if (isImage) {
        contentBlock = { type: "image", source: { type: "base64", media_type: file.type, data: base64 } };
      } else if (isPdf) {
        contentBlock = { type: "document", source: { type: "base64", media_type: "application/pdf", data: base64 } };
      } else {
        throw new Error("Unsupported file type. Please upload an image or PDF.");
      }

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1500,
          messages: [{
            role: "user",
            content: [
              contentBlock,
              {
                type: "text",
                text: `Extract ALL data from this medical prescription. Return ONLY valid JSON (no markdown, no backticks) in exactly this shape:
{
  "patientName": "",
  "doctorName": "",
  "clinic": "",
  "date": "YYYY-MM-DD",
  "diagnosis": "",
  "medications": [
    { "name": "", "dosage": "", "frequency": "", "timing": "", "duration": "", "notes": "" }
  ],
  "appointments": [
    { "date": "YYYY-MM-DD", "time": "", "doctor": "", "type": "", "notes": "" }
  ],
  "instructions": []
}
If a field is not found, use an empty string or empty array. For date, use today's date if not found. For appointments, if a follow-up date is mentioned anywhere, include it. Return ONLY the JSON object.`
              }
            ]
          }]
        })
      });

      setProgress(70);
      setLoadMsg("Processing extracted data…");

      const data = await res.json();
      const text = data.content?.map(i => i.text || "").join("") || "";
      const clean = text.replace(/```json|```/g, "").trim();

      let parsed;
      try {
        parsed = JSON.parse(clean);
      } catch {
        throw new Error("Could not parse AI response. Try a clearer image.");
      }

      if (!parsed.medications || parsed.medications.length === 0) {
        throw new Error("No medications found. Please upload a clearer prescription image.");
      }

      setProgress(100);
      setLoadMsg("Done!");
      setTimeout(() => {
        setRx(parsed);
        setLoading(false);
        setTab("overview");
      }, 500);

    } catch (err) {
      console.error(err);
      setLoading(false);
      alert("Error: " + err.message);
    }
  }

  function loadDemo() {
    setRx(DEMO_PRESCRIPTION);
    setTab("overview");
  }

  function addMedication() {
    if (!newMed.name) return;
    setRx(r => ({ ...r, medications: [...r.medications, { ...newMed }] }));
    setNewMed({ name: "", dosage: "", frequency: "Once daily", timing: "Morning", duration: "", notes: "" });
    setShowAddMed(false);
  }

  function addAppointment() {
    if (!newAppt.date) return;
    setRx(r => ({ ...r, appointments: [...r.appointments, { ...newAppt }] }));
    setNewAppt({ date: "", time: "", doctor: "", type: "Follow-up", notes: "" });
    setShowAddAppt(false);
  }

  function deleteMed(i) { setRx(r => ({ ...r, medications: r.medications.filter((_, idx) => idx !== i) })); }
  function deleteAppt(i) { setRx(r => ({ ...r, appointments: r.appointments.filter((_, idx) => idx !== i) })); }

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <h2 className="sr-only" style={{position:"absolute",width:1,height:1,overflow:"hidden",clip:"rect(0,0,0,0)"}}>Smart Prescription Manager — manage medications, reminders, and appointments</h2>

        <div className="header">
          <div className="header-icon">💊</div>
          <h1>RxSmart</h1>
          {rx && <span className="badge badge-green" style={{marginLeft:"auto", fontSize:12}}>Active Prescription</span>}
        </div>

        <div className="nav">
          {[
            { id: "upload", label: "📤 Upload" },
            { id: "overview", label: "📋 Overview" },
            { id: "medicines", label: "💊 Medicines" },
            { id: "appointments", label: "🗓 Appointments" },
            { id: "reminders", label: "🔔 Today's Plan" },
          ].map(t => (
            <button
              key={t.id}
              className={tab === t.id ? "active" : ""}
              onClick={() => setTab(t.id)}
            >{t.label}</button>
          ))}
        </div>

        <div className="main">

          {/* UPLOAD TAB */}
          {tab === "upload" && (
            <div>
              <p className="section-title">Upload Prescription</p>

              {!loading && (
                <>
                  <div
                    className={`upload-zone${dragging ? " dragging" : ""}`}
                    onDragOver={e => { e.preventDefault(); setDragging(true); }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={e => { e.preventDefault(); setDragging(false); const f = e.dataTransfer.files[0]; if (f) handleFile(f); }}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <input
                      type="file"
                      accept="image/*,application/pdf"
                      ref={fileInputRef}
                      onChange={e => handleFile(e.target.files[0])}
                    />
                    <div className="upload-icon">📄</div>
                    <h3>Drop your prescription here</h3>
                    <p>Supports JPG, PNG, PDF • Powered by Claude AI</p>
                  </div>

                  {file && (
                    <div className="file-preview">
                      <span className="file-icon">{file.type.includes("pdf") ? "📑" : "🖼"}</span>
                      <div>
                        <div className="file-name">{file.name}</div>
                        <div className="file-size">{(file.size / 1024).toFixed(1)} KB</div>
                      </div>
                      <button
                        className="btn btn-primary"
                        style={{ marginLeft: "auto" }}
                        onClick={analyzeFile}
                      >
                        Analyze with AI →
                      </button>
                    </div>
                  )}

                  <div style={{ textAlign: "center", margin: "2rem 0 1rem", color: "#9B9790", fontSize: 13 }}>— or —</div>

                  <div style={{ textAlign: "center" }}>
                    <button className="btn btn-ghost" onClick={loadDemo}>
                      Try with demo prescription
                    </button>
                    <p style={{ fontSize: 12, color: "#9B9790", marginTop: 8 }}>
                      Loads a sample to explore all features
                    </p>
                  </div>
                </>
              )}

              {loading && (
                <div className="loader">
                  <div className="spinner" />
                  <p>{loadMsg}</p>
                  <div className="progress-bar" style={{ width: 260 }}>
                    <div className="progress-fill" style={{ width: progress + "%" }} />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* OVERVIEW TAB */}
          {tab === "overview" && (
            <div>
              <p className="section-title">Overview</p>
              {!rx ? (
                <div className="empty-state">
                  <div style={{ fontSize: 36 }}>📄</div>
                  <p>No prescription uploaded yet.</p>
                  <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => setTab("upload")}>Upload now →</button>
                </div>
              ) : (
                <>
                  <div className="stats-row">
                    <div className="stat-card">
                      <div className="num">{rx.medications.length}</div>
                      <div className="lbl">Medications</div>
                    </div>
                    <div className="stat-card">
                      <div className="num">{rx.appointments.length}</div>
                      <div className="lbl">Appointments</div>
                    </div>
                    <div className="stat-card">
                      <div className="num">{rx.appointments.length ? daysUntil(rx.appointments[0].date) : "—"}</div>
                      <div className="lbl">Days to next appt.</div>
                    </div>
                  </div>

                  <div className="card">
                    <div className="card-header">
                      <div>
                        <div style={{ fontSize: 12, color: "#9B9790", marginBottom: 4, textTransform: "uppercase", letterSpacing: 1 }}>Patient</div>
                        <h3>{rx.patientName || "—"}</h3>
                      </div>
                      <span className="badge badge-blue">{rx.date}</span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                      {[
                        ["Doctor", rx.doctorName],
                        ["Clinic", rx.clinic],
                        ["Diagnosis", rx.diagnosis],
                      ].map(([k, v]) => v ? (
                        <div key={k}>
                          <div style={{ fontSize: 11, color: "#9B9790", textTransform: "uppercase", letterSpacing: 0.8 }}>{k}</div>
                          <div style={{ fontSize: 13, fontWeight: 500, marginTop: 2 }}>{v}</div>
                        </div>
                      ) : null)}
                    </div>
                  </div>

                  {rx.instructions?.length > 0 && (
                    <div className="card">
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                        <span style={{ fontSize: 18 }}>📝</span>
                        <h3 style={{ fontFamily: "Syne", fontSize: 15, fontWeight: 600 }}>Doctor's Instructions</h3>
                      </div>
                      <ul style={{ paddingLeft: 18 }}>
                        {rx.instructions.map((ins, i) => (
                          <li key={i} style={{ fontSize: 13, color: "#4A4540", lineHeight: 1.7 }}>{ins}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* MEDICINES TAB */}
          {tab === "medicines" && (
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
                <p className="section-title" style={{ margin: 0 }}>Medicines</p>
                {rx && <button className="btn btn-primary" onClick={() => setShowAddMed(true)}>+ Add</button>}
              </div>

              {!rx ? (
                <div className="empty-state">
                  <div style={{ fontSize: 36 }}>💊</div>
                  <p>Upload a prescription to see your medicines.</p>
                </div>
              ) : (
                rx.medications.map((m, i) => (
                  <div className="card" key={i}>
                    <div className="card-header">
                      <div>
                        <h3>{m.name}</h3>
                        <div className="tag-row">
                          {m.frequency && <span className="tag">{m.frequency}</span>}
                          {m.timing && <span className="tag">{m.timing}</span>}
                          {m.duration && <span className="tag">{m.duration}</span>}
                        </div>
                      </div>
                      <button className="btn btn-danger" onClick={() => deleteMed(i)}>Remove</button>
                    </div>
                    {m.notes && (
                      <p style={{ fontSize: 13, color: "#6B665F", marginTop: 4 }}>📌 {m.notes}</p>
                    )}
                  </div>
                ))
              )}

              {showAddMed && (
                <div className="modal-bg" onClick={e => e.target === e.currentTarget && setShowAddMed(false)}>
                  <div className="modal">
                    <h2>Add Medication</h2>
                    {[
                      { label: "Medicine name", key: "name", type: "text", placeholder: "e.g. Paracetamol 500mg" },
                      { label: "Dosage", key: "dosage", type: "text", placeholder: "e.g. 500mg" },
                      { label: "Duration", key: "duration", type: "text", placeholder: "e.g. 30 days" },
                      { label: "Notes", key: "notes", type: "text", placeholder: "Any special instructions" },
                    ].map(f => (
                      <div className="form-group" key={f.key}>
                        <label>{f.label}</label>
                        <input type={f.type} placeholder={f.placeholder} value={newMed[f.key]} onChange={e => setNewMed(p => ({ ...p, [f.key]: e.target.value }))} />
                      </div>
                    ))}
                    <div className="form-group">
                      <label>Frequency</label>
                      <select value={newMed.frequency} onChange={e => setNewMed(p => ({ ...p, frequency: e.target.value }))}>
                        {["Once daily", "Twice daily", "Thrice daily", "As needed"].map(o => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Timing</label>
                      <select value={newMed.timing} onChange={e => setNewMed(p => ({ ...p, timing: e.target.value }))}>
                        {["Morning", "Afternoon", "Evening", "At bedtime", "After meals", "Before meals"].map(o => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                    <div className="modal-actions">
                      <button className="btn btn-ghost" onClick={() => setShowAddMed(false)}>Cancel</button>
                      <button className="btn btn-primary" onClick={addMedication}>Add Medicine</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* APPOINTMENTS TAB */}
          {tab === "appointments" && (
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
                <p className="section-title" style={{ margin: 0 }}>Appointments</p>
                {rx && <button className="btn btn-primary" onClick={() => setShowAddAppt(true)}>+ Add</button>}
              </div>

              {!rx ? (
                <div className="empty-state">
                  <div style={{ fontSize: 36 }}>🗓</div>
                  <p>Upload a prescription to see your appointments.</p>
                </div>
              ) : rx.appointments.length === 0 ? (
                <div className="empty-state">
                  <div style={{ fontSize: 36 }}>🗓</div>
                  <p>No appointments found. Add one manually.</p>
                </div>
              ) : (
                <div className="card">
                  {rx.appointments.map((a, i) => {
                    const d = parseDateBox(a.date);
                    const du = daysUntil(a.date);
                    return (
                      <div className="appt-row" key={i}>
                        <div className="appt-date-box">
                          <span className="day">{d.day}</span>
                          <span className="mon">{d.mon}</span>
                        </div>
                        <div className="appt-info" style={{ flex: 1 }}>
                          <h4>{a.type} — {a.doctor}</h4>
                          <p>{a.time} {a.notes ? "• " + a.notes : ""}</p>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                          <span className={`badge ${du <= 3 ? "badge-red" : du <= 7 ? "badge-amber" : "badge-green"}`}>
                            {du === 0 ? "Today" : du < 0 ? "Past" : `In ${du}d`}
                          </span>
                          <button className="btn btn-danger" onClick={() => deleteAppt(i)}>Remove</button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {showAddAppt && (
                <div className="modal-bg" onClick={e => e.target === e.currentTarget && setShowAddAppt(false)}>
                  <div className="modal">
                    <h2>Add Appointment</h2>
                    {[
                      { label: "Date", key: "date", type: "date" },
                      { label: "Time", key: "time", type: "time" },
                      { label: "Doctor", key: "doctor", type: "text", placeholder: "Dr. Name" },
                      { label: "Notes", key: "notes", type: "text", placeholder: "Bring reports, etc." },
                    ].map(f => (
                      <div className="form-group" key={f.key}>
                        <label>{f.label}</label>
                        <input type={f.type} placeholder={f.placeholder} value={newAppt[f.key]} onChange={e => setNewAppt(p => ({ ...p, [f.key]: e.target.value }))} />
                      </div>
                    ))}
                    <div className="form-group">
                      <label>Type</label>
                      <select value={newAppt.type} onChange={e => setNewAppt(p => ({ ...p, type: e.target.value }))}>
                        {["Follow-up", "Lab review", "General check-up", "Specialist", "Surgery"].map(o => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                    <div className="modal-actions">
                      <button className="btn btn-ghost" onClick={() => setShowAddAppt(false)}>Cancel</button>
                      <button className="btn btn-primary" onClick={addAppointment}>Add Appointment</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* REMINDERS TAB */}
          {tab === "reminders" && (
            <div>
              <p className="section-title">Today's Plan</p>
              {!rx ? (
                <div className="empty-state">
                  <div style={{ fontSize: 36 }}>🔔</div>
                  <p>Upload a prescription to get your daily plan.</p>
                </div>
              ) : (
                <>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
                    <p style={{ fontSize: 13, color: "#9B9790" }}>
                      {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}
                    </p>
                    <span className="badge badge-amber">{reminders.filter(r => !checked[r.time + r.label]).length} pending</span>
                  </div>

                  <div className="reminder-list">
                    {reminders.map((r, i) => {
                      const key = r.time + r.label;
                      const done = !!checked[key];
                      return (
                        <div
                          className="reminder-item"
                          key={i}
                          style={{ opacity: done ? 0.55 : 1 }}
                        >
                          <span className="reminder-time">{r.time}</span>
                          <div className={`reminder-icon ${r.type}`}>
                            {r.type === "pill" ? "💊" : r.type === "appt" ? "🗓" : "🥗"}
                          </div>
                          <div className="reminder-body">
                            <h4 style={{ textDecoration: done ? "line-through" : "none" }}>{r.label}</h4>
                            <p>{r.sub}</p>
                          </div>
                          <div
                            className={`reminder-check${done ? " done" : ""}`}
                            onClick={() => setChecked(c => ({ ...c, [key]: !c[key] }))}
                            role="checkbox"
                            aria-checked={done}
                          >
                            {done && "✓"}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {reminders.length === 0 && (
                    <div className="empty-state">
                      <div style={{ fontSize: 36 }}>✅</div>
                      <p>No reminders scheduled for today!</p>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

        </div>
      </div>
    </>
  );
}
