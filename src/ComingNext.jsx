import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase, uploadImage } from "./supabase.js";

const COMING_SECTIONS = [
  {
    label: "Completing the Note",
    color: "#D4A847",
    context: "The full clinical note covers seven universal blocks. The core blocks are live — these four complete the picture for a full appointment record.",
    features: [
      {
        name: "History Block",
        slug: "history",
        detail: "Captures medical history, dental history, and social history in a single structured block. Follow-up appointments skip this automatically — it's only required on first contact. Verbatim patient phrasing is preserved throughout.",
      },
      {
        name: "Treatment Carried Out",
        slug: "treatment-carried",
        detail: "Documents exactly what was done in the appointment — materials used, tooth references in Palmer or FDI notation, anaesthetic administered. The transcription maps spoken treatment descriptions directly to the correct fields.",
      },
      {
        name: "Treatment Plan",
        slug: "treatment-plan",
        detail: "What's happening next. Often dictated verbally at the end of the appointment — Leveret captures the plan from the discussion and structures it into the treatment plan block automatically.",
      },
      {
        name: "Discussion Block",
        slug: "discussion",
        detail: "The most clinically nuanced block — capturing the open conversation between dentist and patient. Options discussed, patient questions, referral decisions. Verbatim accuracy here matters most: this is what gets used in clinical audits and medico-legal contexts.",
      },
    ]
  },
  {
    label: "Day List & Patient Queue",
    color: "#5B8FD4",
    context: "The day list import is live. These three screens complete the daily scheduling workflow — turning a patient list into a structured, prompts-based appointment queue.",
    features: [
      {
        name: "Appointment Queue View",
        slug: "appointment-queue",
        detail: "Once the day list is imported, all patients are laid out in time order. Each appointment shows name, time, and treatment type. The queue updates as appointments are completed.",
      },
      {
        name: "Auto-Appointment Selection",
        slug: "auto-select",
        detail: "At the start of each appointment, Leveret auto-selects the next patient based on the current time — surfacing their name and appointment type without the dentist needing to navigate. Reduces the cognitive overhead of note management mid-session.",
      },
      {
        name: "Start Note Prompt",
        slug: "start-note-prompt",
        detail: "A prompt fires when it's time for the next appointment: 'Start note for [Patient Name]?' One tap begins the note. This is the habit-formation trigger — the feature that makes Leveret the first thing a dentist opens each morning.",
      },
    ]
  },
  {
    label: "Referral Automation",
    color: "#9B6DD4",
    context: "The referral letter preview is live. These are the surrounding steps that make the full referral workflow hands-free — from detection through to a downloadable PDF on practice letterhead.",
    features: [
      {
        name: "Referral Trigger Detection",
        slug: "referral-trigger",
        detail: "When the dentist says 'I'm going to refer you to…' during the appointment, Leveret flags this automatically in the discussion block. The referral workflow is initiated without any manual action — it's detected from the transcription.",
      },
      {
        name: "Practice Letterhead Upload",
        slug: "letterhead-upload",
        detail: "Each practice uploads their letterhead template once at onboarding. All generated referral letters are automatically formatted to that template — logo, practice address, phone number, clinician sign-off. No reformatting required per letter.",
      },
      {
        name: "PDF Download / Export",
        slug: "referral-pdf",
        detail: "The completed referral letter is generated as a downloadable PDF — pre-filled with patient name, DOB, date, referral reason, and destination. Ready to attach to an email in one click. This is the primary competitive advantage over Kiroku, which has no referral generation.",
      },
    ]
  },
  {
    label: "Visit Types",
    color: "#E8834A",
    context: "Not every appointment is a full clinical session. These modes prevent template fatigue by letting dentists skip to what they actually need.",
    features: [
      {
        name: "Standard Full Visit",
        slug: "full-visit",
        detail: "The default flow — all seven universal blocks available, in the dentist's preferred order. Used for new patients and complete appointment records.",
      },
      {
        name: "Follow-Up (History Pre-Filled)",
        slug: "follow-up",
        detail: "History is already on record. Follow-up mode skips straight to examination and treatment — the fields that change visit to visit. Saves 2–3 minutes per returning patient.",
      },
      {
        name: "Discussion-Only Mode",
        slug: "discussion-only",
        detail: "Some appointments are entirely verbal — no treatment, no examination, just conversation. Discussion-only mode opens directly to the discussion block. No clinical template, no forced structure.",
      },
      {
        name: "Pre-Screening Visit",
        slug: "pre-screening",
        detail: "A lighter intake flow for initial assessments before the full clinical appointment. Captures chief complaint and relevant history only — no treatment fields.",
      },
    ]
  },
  {
    label: "Patient Consent",
    color: "#4EB8A0",
    context: "Built primarily for markets where PMS-integrated consent isn't available — initially Nigeria. A QR-based flow that logs signed consent to the appointment record.",
    features: [
      {
        name: "QR Code Generation",
        slug: "consent-qr",
        detail: "A unique QR code is generated per patient appointment. The dentist or receptionist shows it on screen or prints it. Patient scans with their phone — no app required.",
      },
      {
        name: "Patient Consent Form (Mobile)",
        slug: "consent-form",
        detail: "A clean, mobile-optimised consent form — treatment consent and data consent in plain language. Completed by the patient on their own phone before the appointment begins.",
      },
      {
        name: "Consent Confirmation / Logged",
        slug: "consent-logged",
        detail: "Once submitted, the signed consent is attached to the appointment record in Leveret. Timestamped and stored. The dentist sees a confirmation badge on the appointment entry.",
      },
    ]
  },
  {
    label: "Dentist Profile & Preferences",
    color: "#C4495A",
    context: "Preference profiles and custom phrases are partially live. These are the remaining setup screens that tailor Leveret to each individual dentist.",
    features: [
      {
        name: "Dentist Preference Setup",
        slug: "preference-setup",
        detail: "The onboarding profile screen — where dentists set their preferred anaesthetics, charting format (Palmer or FDI), default block order, and any recurring custom phrases. Applied to all future notes automatically.",
      },
      {
        name: "Custom Template Phrases",
        slug: "custom-phrases",
        detail: "Dentists use the same phrases repeatedly — standard examination findings, common treatment descriptions, boilerplate discussion text. These are saved once and auto-populated when the transcription matches them.",
      },
    ]
  },
  {
    label: "X-Ray + Notes Integration",
    color: "#E8834A",
    context: "Currently in development. This closes the loop between Phase 1 (X-ray viewer) and Phase 4 (ambient note-taking) — bringing X-ray analysis into the daily note-taking flow.",
    features: [
      {
        name: "X-Ray + Notes Integration",
        slug: "xray-notes-integration",
        detail: "Dentist uploads an X-ray from their PMS into Leveret. AI analyses it and surfaces findings. The microphone captures the dentist's verbal explanation to the patient. Both the AI findings and the verbal explanation are stored together in the X-ray block of the note — completing the clinical record without any additional admin.",
      },
    ]
  },
];

function UploadSlot({ featureSlug, featureName, color, existingUrl, onUploaded }) {
  const [uploading, setUploading] = useState(false);
  const [localUrl, setLocalUrl] = useState(existingUrl || null);

  async function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const { url, path } = await uploadImage(file);
      await supabase.from("feature_uploads").insert({
        section: "coming-next",
        feature_name: featureName,
        image_path: path,
        image_url: url,
      });
      setLocalUrl(url);
      onUploaded && onUploaded();
    } catch (e) {
      console.error(e);
    } finally {
      setUploading(false);
    }
  }

  if (localUrl) {
    return (
      <div style={{ position: "relative", borderRadius: "6px", overflow: "hidden" }}>
        <img src={localUrl} alt={featureName} style={{ width: "100%", display: "block", maxHeight: "220px", objectFit: "cover", objectPosition: "top", borderRadius: "6px" }} />
        <label style={{ position: "absolute", bottom: "8px", right: "8px", background: "rgba(0,0,0,0.6)", color: "#fff", fontSize: "11px", padding: "4px 10px", borderRadius: "4px", cursor: "pointer", fontFamily: "monospace" }}>
          Replace
          <input type="file" accept="image/*" onChange={handleFile} style={{ display: "none" }} />
        </label>
      </div>
    );
  }

  return (
    <label style={{
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      border: `1px dashed ${color}44`, borderRadius: "6px", padding: "28px 16px",
      cursor: uploading ? "not-allowed" : "pointer", gap: "8px", transition: "all 0.2s",
      background: "#080a0e",
    }}
      onMouseEnter={e => e.currentTarget.style.borderColor = color + "99"}
      onMouseLeave={e => e.currentTarget.style.borderColor = color + "44"}
    >
      <div style={{ fontSize: "22px", opacity: 0.4 }}>📷</div>
      <div style={{ fontSize: "11px", color: "#5a5650", fontFamily: "monospace", textAlign: "center" }}>
        {uploading ? "uploading…" : "add screenshot"}
      </div>
      <input type="file" accept="image/*" onChange={handleFile} style={{ display: "none" }} disabled={uploading} />
    </label>
  );
}

export default function ComingNext() {
  const navigate = useNavigate();
  const [uploads, setUploads] = useState({});

  async function fetchUploads() {
    const { data } = await supabase.from("feature_uploads").select("*").eq("section", "coming-next");
    const map = {};
    (data || []).forEach(u => { map[u.feature_name] = u.image_url; });
    setUploads(map);
  }

  useEffect(() => { fetchUploads(); }, []);

  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: "#0d0f14", minHeight: "100vh", color: "#e8e4dc" }}>
      {/* Header */}
      <div style={{ padding: "40px 48px 28px", borderBottom: "1px solid #1e2330", display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "16px", flexWrap: "wrap" }}>
        <div>
          <div style={{ fontSize: "11px", letterSpacing: "0.25em", textTransform: "uppercase", color: "#9B6DD4", marginBottom: "8px", fontFamily: "monospace" }}>
            In Development · Leveret Notes
          </div>
          <h1 style={{ fontSize: "clamp(24px, 4vw, 40px)", fontWeight: "400", letterSpacing: "-0.02em", margin: 0 }}>Coming Next</h1>
          <p style={{ fontSize: "15px", color: "#8a8070", margin: "6px 0 0", fontStyle: "italic" }}>Features in active build or immediately queued — with context on what they do and why they matter</p>
        </div>
        <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
          <button onClick={() => navigate("/features")} style={navBtn("#4EB8A0")}>← Features</button>
          <button onClick={() => navigate("/")} style={navBtn("#5a5650")}>← Roadmap</button>
        </div>
      </div>

      {/* Sections */}
      <div style={{ padding: "40px 48px", display: "flex", flexDirection: "column", gap: "60px" }}>
        {COMING_SECTIONS.map(section => (
          <div key={section.label}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
              <div style={{ width: "3px", height: "18px", background: section.color, borderRadius: "2px" }} />
              <div style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: section.color, fontFamily: "monospace" }}>{section.label}</div>
            </div>
            <p style={{ fontSize: "13px", color: "#6a6660", marginBottom: "24px", paddingLeft: "15px", lineHeight: "1.6", fontStyle: "italic" }}>{section.context}</p>

            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {section.features.map(feat => (
                <div key={feat.slug} style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: "24px", alignItems: "start", background: "#0f1117", border: "1px solid #1e2330", borderRadius: "6px", padding: "24px" }}>
                  <div>
                    <div style={{ fontSize: "15px", color: "#e8e4dc", marginBottom: "10px", fontWeight: "400" }}>{feat.name}</div>
                    <p style={{ fontSize: "13px", color: "#8a8070", lineHeight: "1.7", margin: 0 }}>{feat.detail}</p>
                  </div>
                  <UploadSlot
                    featureSlug={feat.slug}
                    featureName={feat.name}
                    color={section.color}
                    existingUrl={uploads[feat.name] || null}
                    onUploaded={fetchUploads}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ padding: "20px 48px", borderTop: "1px solid #1e2330", display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontSize: "11px", color: "#3a3830", fontFamily: "monospace" }}>LEVERET · CONFIDENTIAL · 2026</span>
        <span style={{ fontSize: "11px", color: "#3a3830", fontFamily: "monospace" }}>AI DENTAL WORKFLOW AUTOMATION</span>
      </div>
    </div>
  );
}

function navBtn(color) {
  return { background: "none", border: `1px solid ${color}33`, borderRadius: "4px", color, fontSize: "12px", fontFamily: "monospace", letterSpacing: "0.08em", padding: "8px 16px", cursor: "pointer" };
}
