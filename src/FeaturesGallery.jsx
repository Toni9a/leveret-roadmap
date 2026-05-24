import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase, uploadImage } from "./supabase.js";

const STATIC_SECTIONS = [
  {
    label: "Starting the Day",
    color: "#4EB8A0",
    features: [
      { name: "Dashboard / Home",       images: ["/images/leveret_dashboard.png"] },
      { name: "Day List Import",         images: ["/images/leveret_import-csv_1.png", "/images/leveret_import-csv_2.png"] },
    ]
  },
  {
    label: "Recording the Appointment",
    color: "#5B8FD4",
    features: [
      { name: "Microphone & Recording", images: ["/images/leveret_mic-listening.png"] },
      { name: "Live Transcription",     images: ["/images/leveret_transcription-live.png"] },
      { name: "Block Auto-Population",  images: ["/images/leveret_block-auto-fill.png"] },
      { name: "Transcription Review",   images: ["/images/leveret_transcription-review.png"] },
    ]
  },
  {
    label: "Building the Note",
    color: "#D4A847",
    features: [
      { name: "New Appointment Note",   images: ["/images/leveret_new-note_1.png", "/images/leveret_new-note_2.png", "/images/leveret_new-note_3.png"] },
      { name: "Universal Blocks",       images: ["/images/leveret_universal-blocks.png"] },
      { name: "Chief Complaint",        images: ["/images/leveret_chief-complaint.png"] },
      { name: "Examination Findings",   images: ["/images/leveret_examination.png"] },
      { name: "X-Ray Findings Block",   images: ["/images/leveret_xray-findings.png"] },
    ]
  },
  {
    label: "X-Ray Analysis",
    color: "#E8834A",
    features: [
      { name: "X-Ray Upload",           images: ["/images/leveret_xray-upload_1.png", "/images/leveret_xray-upload_2.png"] },
      { name: "AI Findings Display",    images: ["/images/leveret_xray-findings-display_1.png", "/images/leveret_xray-findings-display_2.png", "/images/leveret_xray-findings-display_3.png"] },
      { name: "Peri Calculator",        images: ["/images/leveret_peri-calculator.png"] },
    ]
  },
  {
    label: "Referrals & Automation",
    color: "#9B6DD4",
    features: [
      { name: "Referral Letter Preview",images: ["/images/leveret_referral-preview_1.png", "/images/leveret_referral-preview_2.png"] },
    ]
  },
  {
    label: "Templates & Settings",
    color: "#C4495A",
    features: [
      { name: "Template Library",       images: ["/images/leveret_template-library.png"] },
      { name: "Anaesthetic Preferences",images: ["/images/leveret_anaesthetic-prefs_1.png", "/images/leveret_anaesthetic-prefs_2.png"] },
      { name: "Charting Format",        images: ["/images/leveret_charting-format.png"] },
      { name: "Block Ordering",         images: ["/images/leveret_block-ordering.png"] },
    ]
  },
  {
    label: "Practice Management",
    color: "#4EB8A0",
    features: [
      { name: "Practice Plan",          images: ["/images/leveret_practice-plan_1.png", "/images/leveret_practice-plan_2.png"] },
      { name: "In-App Feedback",        images: ["/images/leveret_feedback-prompt.png"] },
    ]
  },
];

const ALL_SECTION_LABELS = STATIC_SECTIONS.map(s => s.label);

function FeatureCard({ name, images, color }) {
  const [idx, setIdx] = useState(0);
  const multi = images.length > 1;
  return (
    <div style={{ background: "#0f1117", border: "1px solid #1e2330", borderRadius: "6px", overflow: "hidden", display: "flex", flexDirection: "column" }}
      onMouseEnter={e => e.currentTarget.style.borderColor = color + "66"}
      onMouseLeave={e => e.currentTarget.style.borderColor = "#1e2330"}
    >
      <div style={{ position: "relative", background: "#080a0e" }}>
        <img src={images[idx]} alt={name} style={{ width: "100%", display: "block", maxHeight: "260px", objectFit: "cover", objectPosition: "top" }} />
        {multi && (
          <>
            <button onClick={() => setIdx(i => Math.max(0, i - 1))} style={arrowBtn("left")}>‹</button>
            <button onClick={() => setIdx(i => Math.min(images.length - 1, i + 1))} style={arrowBtn("right")}>›</button>
            <div style={{ position: "absolute", bottom: "8px", right: "8px", display: "flex", gap: "4px" }}>
              {images.map((_, i) => <button key={i} onClick={() => setIdx(i)} style={{ width: "6px", height: "6px", borderRadius: "50%", border: "none", background: i === idx ? color : "#ffffff44", cursor: "pointer", padding: 0 }} />)}
            </div>
          </>
        )}
      </div>
      <div style={{ padding: "12px 16px" }}>
        <div style={{ fontSize: "13px", color: "#c0b8a8", fontFamily: "'Georgia', serif" }}>{name}</div>
        {multi && <div style={{ fontSize: "10px", color: "#5a5650", marginTop: "3px", fontFamily: "monospace" }}>{idx + 1} / {images.length}</div>}
      </div>
    </div>
  );
}

function arrowBtn(side) {
  return { position: "absolute", top: "50%", transform: "translateY(-50%)", [side]: "8px", background: "rgba(0,0,0,0.55)", color: "#fff", border: "none", borderRadius: "4px", width: "26px", height: "26px", fontSize: "15px", cursor: "pointer" };
}

function AddFeatureModal({ onClose, onAdded, existingSections }) {
  const [section, setSection] = useState(existingSections[0] || "");
  const [newSection, setNewSection] = useState("");
  const [name, setName] = useState("");
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const isNewSection = section === "__new__";

  async function handleSave() {
    const sectionName = isNewSection ? newSection.trim() : section;
    if (!sectionName || !name.trim() || !file) { setError("Fill in all fields and pick an image"); return; }
    setUploading(true);
    try {
      const { url, path } = await uploadImage(file);
      await supabase.from("feature_uploads").insert({ section: sectionName, feature_name: name.trim(), image_path: path, image_url: url });
      onAdded();
      onClose();
    } catch (e) {
      setError(e.message);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center" }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background: "#13161e", border: "1px solid #2a2f3e", borderRadius: "10px", padding: "28px", width: "420px", display: "flex", flexDirection: "column", gap: "16px" }}>
        <div style={{ fontSize: "16px", fontFamily: "'Georgia', serif", color: "#e8e4dc" }}>Add Feature</div>
        <div>
          <div style={labelStyle}>Section</div>
          <select value={section} onChange={e => setSection(e.target.value)} style={inputStyle}>
            {existingSections.map(s => <option key={s} value={s}>{s}</option>)}
            <option value="__new__">+ New section…</option>
          </select>
        </div>
        {isNewSection && (
          <div>
            <div style={labelStyle}>New section name</div>
            <input value={newSection} onChange={e => setNewSection(e.target.value)} placeholder="e.g. Onboarding" style={inputStyle} />
          </div>
        )}
        <div>
          <div style={labelStyle}>Feature name</div>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Welcome Screen" style={inputStyle} />
        </div>
        <div>
          <div style={labelStyle}>Screenshot</div>
          <input type="file" accept="image/*" onChange={e => setFile(e.target.files[0])} style={{ ...inputStyle, padding: "6px 10px", cursor: "pointer" }} />
          {file && <div style={{ fontSize: "11px", color: "#4EB8A0", marginTop: "4px" }}>{file.name}</div>}
        </div>
        {error && <div style={{ fontSize: "12px", color: "#C4495A" }}>{error}</div>}
        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={handleSave} disabled={uploading} style={{ flex: 1, padding: "10px", borderRadius: "7px", background: "#4EB8A0", color: "#0d0f14", border: "none", fontWeight: "700", fontSize: "13px", cursor: uploading ? "not-allowed" : "pointer", opacity: uploading ? 0.7 : 1 }}>
            {uploading ? "Uploading…" : "Add Feature"}
          </button>
          <button onClick={onClose} style={{ padding: "10px 16px", borderRadius: "7px", background: "none", color: "#6a6660", border: "1px solid #2a2f3e", fontSize: "13px", cursor: "pointer" }}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

const labelStyle = { fontSize: "11px", color: "#5a5650", fontFamily: "monospace", letterSpacing: "0.05em", marginBottom: "6px", textTransform: "uppercase" };
const inputStyle = { width: "100%", padding: "8px 10px", borderRadius: "6px", border: "1px solid #2a2f3e", background: "#0d0f14", color: "#e8e4dc", fontSize: "13px", fontFamily: "'Georgia', serif", outline: "none" };

export default function FeaturesGallery() {
  const navigate = useNavigate();
  const [uploads, setUploads] = useState([]);
  const [showAdd, setShowAdd] = useState(false);

  async function fetchUploads() {
    const { data } = await supabase.from("feature_uploads").select("*").order("created_at");
    setUploads(data || []);
  }

  useEffect(() => { fetchUploads(); }, []);

  // Merge uploaded images into sections
  const dynamicSectionMap = {};
  uploads.forEach(u => {
    if (!dynamicSectionMap[u.section]) dynamicSectionMap[u.section] = {};
    if (!dynamicSectionMap[u.section][u.feature_name]) dynamicSectionMap[u.section][u.feature_name] = [];
    dynamicSectionMap[u.section][u.feature_name].push(u.image_url);
  });

  // Build merged sections: static + any dynamic additions to existing sections
  const sections = STATIC_SECTIONS.map(s => {
    const extra = dynamicSectionMap[s.label] || {};
    const extraFeatures = Object.entries(extra).map(([name, images]) => ({ name, images }));
    return { ...s, features: [...s.features, ...extraFeatures] };
  });

  // New dynamic-only sections
  Object.entries(dynamicSectionMap).forEach(([label, feats]) => {
    if (!STATIC_SECTIONS.find(s => s.label === label)) {
      sections.push({
        label,
        color: "#8a8070",
        features: Object.entries(feats).map(([name, images]) => ({ name, images })),
      });
    }
  });

  const allSectionLabels = [...ALL_SECTION_LABELS, ...Object.keys(dynamicSectionMap).filter(l => !ALL_SECTION_LABELS.includes(l))];

  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: "#0d0f14", minHeight: "100vh", color: "#e8e4dc" }}>
      <div style={{ padding: "40px 48px 28px", borderBottom: "1px solid #1e2330", display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "16px", flexWrap: "wrap" }}>
        <div>
          <div style={{ fontSize: "11px", letterSpacing: "0.25em", textTransform: "uppercase", color: "#4EB8A0", marginBottom: "8px", fontFamily: "monospace" }}>
            Feature Walkthrough · Leveret Notes
          </div>
          <h1 style={{ fontSize: "clamp(24px, 4vw, 40px)", fontWeight: "400", letterSpacing: "-0.02em", margin: 0 }}>Product in Action</h1>
          <p style={{ fontSize: "15px", color: "#8a8070", margin: "6px 0 0", fontStyle: "italic" }}>In the order a dentist experiences it</p>
        </div>
        <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
          <button onClick={() => setShowAdd(true)} style={{ padding: "8px 14px", borderRadius: "6px", background: "none", border: "1px solid #2a2f3e", color: "#5a5650", fontSize: "12px", fontFamily: "monospace", cursor: "pointer", letterSpacing: "0.05em" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#4EB8A0"; e.currentTarget.style.color = "#4EB8A0"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "#2a2f3e"; e.currentTarget.style.color = "#5a5650"; }}>
            + add
          </button>
          <button onClick={() => navigate("/coming-next")} style={pageNavBtn("#9B6DD4")}>Coming Next →</button>
          <button onClick={() => navigate("/")} style={pageNavBtn("#5a5650")}>← Roadmap</button>
        </div>
      </div>

      <div style={{ padding: "40px 48px", display: "flex", flexDirection: "column", gap: "52px" }}>
        {sections.map(section => (
          <div key={section.label}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "22px" }}>
              <div style={{ width: "3px", height: "18px", background: section.color, borderRadius: "2px" }} />
              <div style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: section.color, fontFamily: "monospace" }}>{section.label}</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "14px" }}>
              {section.features.map(f => <FeatureCard key={f.name} name={f.name} images={f.images} color={section.color} />)}
            </div>
          </div>
        ))}
      </div>

      <div style={{ padding: "20px 48px", borderTop: "1px solid #1e2330", display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontSize: "11px", color: "#3a3830", fontFamily: "monospace" }}>LEVERET · CONFIDENTIAL · 2026</span>
        <span style={{ fontSize: "11px", color: "#3a3830", fontFamily: "monospace" }}>AI DENTAL WORKFLOW AUTOMATION</span>
      </div>

      {showAdd && <AddFeatureModal onClose={() => setShowAdd(false)} onAdded={fetchUploads} existingSections={allSectionLabels} />}
    </div>
  );
}

function pageNavBtn(color) {
  return { background: "none", border: `1px solid ${color}33`, borderRadius: "4px", color, fontSize: "12px", fontFamily: "monospace", letterSpacing: "0.08em", padding: "8px 16px", cursor: "pointer" };
}
