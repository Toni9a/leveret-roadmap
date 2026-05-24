import { useState } from "react";

const phases = [
  {
    id: "phase1",
    label: "Phase 1",
    period: "Jan 2025",
    title: "Leveret Viewer",
    subtitle: "X-Ray Analysis Engine",
    status: "complete",
    color: "#4EB8A0",
    icon: "🦷",
    summary: "Launched with OPG X-ray analysis, then expanded to Periapical and Bitewing — the most common X-ray types in general practice.",
    features: [
      {
        title: "OPG X-Ray Analysis",
        detail: "Initial AI-powered analysis of full-mouth panoramic X-rays, surfacing pathology and findings in plain language."
      },
      {
        title: "Periapical & Bitewing Detection",
        detail: "Pivoted to the most common X-ray types in daily dentistry, training custom models on anonymised practice data via RoboFlow."
      },
      {
        title: "Custom Annotation Platform",
        detail: "Built proprietary annotation tooling to accelerate dataset labelling — reducing reliance on RoboFlow's native interface."
      },
      {
        title: "Explainable AI for Patients",
        detail: "Visual outputs designed to help dentists explain findings to patients in plain language, improving chair-side communication."
      }
    ],
    challenge: "Dataset bias from referral-only cases limited generalisability. Annotation bottleneck slowed model validation.",
    pivot: "Recognised that X-ray analysis is a per-case workflow aid, not a daily speed optimiser. Pivoted to note-taking."
  },
  {
    id: "phase2",
    label: "Phase 2",
    period: "Mid 2025",
    title: "Leveret Notes",
    subtitle: "Click-to-Fill Template Engine",
    status: "complete",
    color: "#5B8FD4",
    icon: "📋",
    summary: "Every dental appointment requires a note. Leveret entered the daily workflow — building a structured, template-driven note-taking system with split testing across dentist users.",
    features: [
      {
        title: "Universal Blocks",
        detail: "Modular note sections (chief complaint, history, examination, discussion, treatment) that snap together into a full appointment record."
      },
      {
        title: "PMS-Aligned Templates",
        detail: "Mirrored the template structures dentists already use in their Practice Management Systems — reducing learning curve."
      },
      {
        title: "Click-to-Fill Interface",
        detail: "Dentists tap structured options to populate fields — no free typing, no voice required. Fast and accurate."
      },
      {
        title: "Web-First Architecture",
        detail: "Designed for browser access — any device, any chair, no installation. Split-tested UX flows with real dentist users."
      },
      {
        title: "Verbatim Capture Logic",
        detail: "Notes must reflect exactly what patients say — not paraphrased. Blocks are structured to capture verbatim statements for clinical and legal accuracy."
      }
    ],
    challenge: null,
    pivot: null
  },
  {
    id: "phase3",
    label: "Phase 3",
    period: "Late 2025 – Early 2026",
    title: "Pilot & First Revenue",
    subtitle: "Go-to-Market, Paid Seats & Feedback Loops",
    status: "complete",
    color: "#D4A847",
    icon: "💷",
    summary: "After the transcription feature landed, Leveret moved from product to commercial. First paying customers acquired at £20/seat across four practices in Greater London, Mottingham, Orpington, Ashford, and Gravesend — generating £80 MRR. A structured free trial and weekly in-person pilots drove rapid iteration on the universal blocks. Many pilot users subsequently churned — directly informing the retention features built in Phase 4.",
    features: [
      {
        title: "First Paid Seats — £80 MRR",
        detail: "Converted pilot users to paying customers at £20/seat. Four seats sold across the pilot cohort — practices in Greater London, Mottingham, Orpington, Ashford, and Gravesend. First real commercial validation."
      },
      {
        title: "Free Trial with Live Auto-Fill",
        detail: "Offered a free tier with microphone transcription enabled — lowering the barrier to experience the core differentiator before committing to a paid plan."
      },
      {
        title: "Automated Feedback Collection",
        detail: "In-app feedback requests auto-forwarded to the founder's email. Continuous signal from active users without manual outreach."
      },
      {
        title: "Weekly In-Practice Visits",
        detail: "On-site sessions across Greater London, Mottingham, Orpington, Ashford, and Gravesend. Direct observation of live appointment workflows informed universal block refinements."
      },
      {
        title: "Monthly Call-Ins",
        detail: "Structured monthly check-ins with pilot practices to gather higher-level feedback, track adoption, and identify blockers to daily use."
      },
      {
        title: "Practice Plan Launch — £80/4 Seats",
        detail: "Introduced a practice-level plan — moving from individual to team billing, aligned with how dental practices actually buy software."
      },
      {
        title: "Kiroku Conversion Strategy",
        detail: "Identified Kiroku users (paying £39/month) via a collaborator's network as the highest-value conversion target. Key pain points: no referral generation, manual post-appointment admin."
      },
      {
        title: "Microphone Hardware Discovery",
        detail: "Most practices lack built-in desktop microphones. Kiroku users already had compatible hardware — lower onboarding friction for conversions. New installs require hardware procurement as an onboarding step."
      },
      {
        title: "Churn Observed",
        detail: "A significant portion of pilot users churned. Identified causes: irregular login habits, no prompt to start the day with Leveret, missing templates for their specific visit types. Led directly to the retention features built in Phase 4."
      }
    ],
    challenge: "Transcription underperformed on discussion sections and X-ray verbal explanations — the most clinically nuanced, unstructured parts of appointments. Churn from pilot cohort highlighted that habit formation and template breadth were as critical as core transcription quality.",
    pivot: null
  },
  {
    id: "phase4",
    label: "Phase 4",
    period: "Feb 2026 – Now",
    title: "Live Auto-Fill & Retention",
    subtitle: "Ambient Transcription, Usage Tracking & Habit Formation",
    status: "active",
    color: "#E8834A",
    icon: "🎙️",
    summary: "Current phase as of late May 2026. Dentists no longer click — the microphone listens and fills universal blocks in real time. Alongside the transcription build, significant work has gone into retention: usage tracking to identify drop-off, a feedback button across all UI screens, continuous new template additions, and the day list feature as an entry point that builds the habit of opening Leveret at the start of every working day.",
    features: [
      {
        title: "Ambient Microphone Transcription",
        detail: "Real-time speech capture during appointments. AI maps spoken content to the correct universal block fields automatically — dentist faces the patient throughout."
      },
      {
        title: "Usage Tracking",
        detail: "Monitoring when users are logging on, how frequently, and at what points they drop off. Identifies which practices are actively using Leveret vs going quiet — allows proactive outreach before churn happens."
      },
      {
        title: "Feedback Button — All UI Screens",
        detail: "A persistent feedback button has been added across every screen in the product. Users can ask questions, flag issues, or request features at any point in their workflow. Responses go directly to the founder. Addresses the gap where churned users had unanswered friction but no easy way to surface it."
      },
      {
        title: "Continuous Template Additions",
        detail: "New appointment templates are being added on an ongoing basis based on pilot feedback. Different treatment types, specialisms, and visit structures require different block configurations — the template library grows with each practice onboarded."
      },
      {
        title: "Patient Day List Import",
        detail: "Dentists import their daily patient schedule at the start of the day. Leveret prompts note-starting for each appointment in sequence — building the habit of opening Leveret first thing, rather than as an afterthought mid-appointment."
      },
      {
        title: "Dentist Preference Profiles",
        detail: "Captures preferred anaesthetics, charting format (Palmer / FDI numbering), block ordering, and custom phrasing. Applied to all future notes — reduces setup friction per appointment."
      },
      {
        title: "Flexible Visit Types",
        detail: "Follow-up appointments (skip history blocks), consultation-only visits, and pre-screening flows — not every appointment needs every block. Prevents template fatigue."
      },
      {
        title: "X-Ray + Notes Integration (partial)",
        detail: "X-ray upload from PMS into Leveret is partially built. AI analysis and verbal X-ray explanation will be captured and linked together in the X-ray block. In active development."
      }
    ],
    challenge: null,
    pivot: null
  },
  {
    id: "phase5",
    label: "Phase 5",
    period: "May–Jun 2026",
    title: "Workflow Automation",
    subtitle: "Referrals, Consent & Downstream Docs",
    status: "parallel",
    color: "#9B6DD4",
    icon: "⚙️",
    summary: "Running in parallel with Phase 4 right now. Extending Leveret beyond note capture into the downstream paperwork that consumes post-appointment time. Referral generation is the primary competitive differentiator against Kiroku and the main conversion argument for their existing user base.",
    features: [
      {
        title: "Automated Referral Generation",
        detail: "Microphone captures the verbal referral during the appointment. Leveret generates a formatted PDF referral letter using the practice's pre-uploaded letterhead — name, DOB, date, clinical reason, destination all pre-filled. Ready to attach to email."
      },
      {
        title: "Practice Letterhead Upload",
        detail: "Practices upload their letter template once at onboarding. All generated referrals are auto-formatted to that standard — no manual reformatting."
      },
      {
        title: "Patient Consent (QR / Link)",
        detail: "QR code or shareable link sent to patient pre-appointment. They complete consent on their own phone. Response logs to the appointment record. Built for markets without PMS-integrated consent — initially Nigeria."
      },
      {
        title: "Discussion-Only Visit Mode",
        detail: "Some appointments are entirely verbal. Dentist skips straight to the discussion block — no clinical template, no forced structure."
      }
    ],
    challenge: null,
    pivot: "USP vs Kiroku: Kiroku has no referral generation. This is the primary conversion argument for the £39/month Kiroku user base our collaborator has access to."
  },
  {
    id: "phase6",
    label: "Phase 6",
    period: "Q3 2026",
    title: "GTM & Scale",
    subtitle: "GDC Outreach, Loom Demos & Nigeria Expansion",
    status: "planned",
    color: "#C4495A",
    icon: "🚀",
    summary: "Q3 2026. With the core product stable, first revenue validated, and retention tooling in place, the focus shifts to scaling acquisition. Three parallel GTM tracks: structured cold outreach via the GDC registered dentist email list in controlled batches, Loom demo + Calendly booking flows for inbound conversion, and expanding the Nigeria pilot to gather non-UK market feedback across note-taking and consent workflows.",
    features: [
      {
        title: "GDC Email List — Batches of 50",
        detail: "The General Dental Council maintains a public register of all practising dentists in the UK. Outreach runs in batches of 50 emails at a time — testing subject lines, hooks, and CTAs before scaling up. Controlled batching protects domain reputation and allows rapid messaging iteration."
      },
      {
        title: "Loom Demo in Every Outreach Email",
        detail: "Every cold email includes a Loom walkthrough — specifically the live auto-fill in action during a real appointment. Video converts better than text for a tool that needs to be seen. Keeps the email short; the Loom does the selling."
      },
      {
        title: "Calendly Booking Flow",
        detail: "Every outreach email and Loom ends with a direct Calendly link. No back-and-forth scheduling — book a 15-minute call or demo in one click. Removes friction from interest to conversation."
      },
      {
        title: "Nigeria Pilot Expansion",
        detail: "Expanding beyond the consent-focused initial use case. Gathering feedback on note-taking workflows, block preferences, and template needs in a market with different PMS infrastructure. Will inform whether a localised product version is needed."
      },
      {
        title: "Kiroku Conversion Campaign",
        detail: "Structured campaign targeting existing Kiroku users via the collaborator's network. Leveret matches Kiroku's core feature set plus adds automated referral generation. Kiroku users already have microphone hardware — zero hardware friction to switch."
      }
    ],
    challenge: null,
    pivot: null
  }
];

const statusConfig = {
  complete: { label: "Complete", bg: "#1a2e2a", border: "#4EB8A0", text: "#4EB8A0" },
  active: { label: "In Progress", bg: "#2e1e0f", border: "#E8834A", text: "#E8834A" },
  parallel: { label: "Parallel Build", bg: "#1e1530", border: "#9B6DD4", text: "#9B6DD4" },
  planned: { label: "Planned", bg: "#2a1215", border: "#C4495A", text: "#C4495A" }
};

export default function LeveretRoadmap() {
  const [activePhase, setActivePhase] = useState("phase1");
  const [expandedFeature, setExpandedFeature] = useState(null);

  const current = phases.find(p => p.id === activePhase);
  const sc = statusConfig[current.status];

  return (
    <div style={{
      fontFamily: "'Georgia', 'Times New Roman', serif",
      background: "#0d0f14",
      minHeight: "100vh",
      color: "#e8e4dc",
      padding: "0"
    }}>
      {/* Header */}
      <div style={{
        padding: "48px 48px 32px",
        borderBottom: "1px solid #1e2330",
        background: "linear-gradient(135deg, #0d0f14 0%, #111520 100%)"
      }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{
              fontSize: "11px",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#4EB8A0",
              marginBottom: "8px",
              fontFamily: "'Courier New', monospace"
            }}>
              Product Roadmap · 2025–2026 · Updated May 2026
            </div>
            <h1 style={{
              fontSize: "clamp(32px, 5vw, 52px)",
              fontWeight: "400",
              margin: "0 0 8px",
              letterSpacing: "-0.02em",
              lineHeight: 1.1
            }}>
              Leveret
            </h1>
            <p style={{
              fontSize: "16px",
              color: "#8a8070",
              margin: 0,
              fontStyle: "italic"
            }}>
              AI-powered dental workflow automation
            </p>
          </div>
          <div style={{
            display: "flex",
            gap: "24px",
            alignItems: "center",
            flexWrap: "wrap"
          }}>
            {Object.entries(statusConfig).map(([key, val]) => (
              <div key={key} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: val.text }} />
                <span style={{ fontSize: "11px", color: "#6a6660", fontFamily: "'Courier New', monospace", letterSpacing: "0.05em" }}>
                  {val.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Phase selector */}
      <div style={{
        padding: "0 48px",
        borderBottom: "1px solid #1e2330",
        display: "flex",
        gap: "0",
        overflowX: "auto"
      }}>
        {phases.map((phase, i) => {
          const isActive = phase.id === activePhase;
          return (
            <button
              key={phase.id}
              onClick={() => { setActivePhase(phase.id); setExpandedFeature(null); }}
              style={{
                background: "none",
                border: "none",
                borderBottom: isActive ? `2px solid ${phase.color}` : "2px solid transparent",
                padding: "20px 28px",
                cursor: "pointer",
                color: isActive ? phase.color : "#5a5650",
                fontSize: "13px",
                fontFamily: "'Courier New', monospace",
                letterSpacing: "0.05em",
                whiteSpace: "nowrap",
                transition: "all 0.2s",
                marginBottom: "-1px"
              }}
            >
              <span style={{ opacity: 0.5, marginRight: "6px" }}>0{i + 1}</span>
              {phase.title}
            </button>
          );
        })}
      </div>

      {/* Main content */}
      <div style={{ padding: "40px 48px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px" }}>

        {/* Left: Phase overview */}
        <div>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "24px"
          }}>
            <span style={{ fontSize: "32px" }}>{current.icon}</span>
            <div>
              <div style={{
                display: "inline-block",
                background: sc.bg,
                border: `1px solid ${sc.border}`,
                color: sc.text,
                fontSize: "10px",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                padding: "3px 10px",
                borderRadius: "2px",
                fontFamily: "'Courier New', monospace",
                marginBottom: "6px"
              }}>
                {sc.label} · {current.period}
              </div>
              <h2 style={{
                fontSize: "28px",
                fontWeight: "400",
                margin: "0",
                letterSpacing: "-0.01em"
              }}>
                {current.title}
              </h2>
              <p style={{
                fontSize: "14px",
                color: "#6a6660",
                margin: "2px 0 0",
                fontStyle: "italic"
              }}>
                {current.subtitle}
              </p>
            </div>
          </div>

          <p style={{
            fontSize: "15px",
            lineHeight: "1.7",
            color: "#c0b8a8",
            marginBottom: "28px",
            borderLeft: `3px solid ${current.color}`,
            paddingLeft: "16px"
          }}>
            {current.summary}
          </p>

          {current.challenge && (
            <div style={{
              background: "#16121a",
              border: "1px solid #2a2030",
              borderRadius: "4px",
              padding: "16px 20px",
              marginBottom: "16px"
            }}>
              <div style={{
                fontSize: "10px",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#C4495A",
                fontFamily: "'Courier New', monospace",
                marginBottom: "8px"
              }}>
                ⚠ Challenge
              </div>
              <p style={{ fontSize: "13px", color: "#9a9080", margin: 0, lineHeight: "1.6" }}>
                {current.challenge}
              </p>
            </div>
          )}

          {current.pivot && (
            <div style={{
              background: "#101820",
              border: `1px solid ${current.id === "phase5" ? "#3a2a55" : "#1a2535"}`,
              borderRadius: "4px",
              padding: "16px 20px"
            }}>
              <div style={{
                fontSize: "10px",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: current.id === "phase5" ? "#9B6DD4" : "#5B8FD4",
                fontFamily: "'Courier New', monospace",
                marginBottom: "8px"
              }}>
                {current.id === "phase5" ? "★ USP Note" : "→ Pivot"}
              </div>
              <p style={{ fontSize: "13px", color: "#9a9080", margin: 0, lineHeight: "1.6" }}>
                {current.pivot}
              </p>
            </div>
          )}
        </div>

        {/* Right: Feature list */}
        <div>
          <div style={{
            fontSize: "11px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#5a5650",
            fontFamily: "'Courier New', monospace",
            marginBottom: "20px"
          }}>
            Features & Capabilities
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {current.features.map((feat, i) => {
              const isOpen = expandedFeature === i;
              return (
                <div
                  key={i}
                  onClick={() => setExpandedFeature(isOpen ? null : i)}
                  style={{
                    background: isOpen ? "#13161e" : "#0f1117",
                    border: `1px solid ${isOpen ? current.color + "55" : "#1e2330"}`,
                    borderRadius: "4px",
                    padding: "14px 18px",
                    cursor: "pointer",
                    transition: "all 0.2s"
                  }}
                >
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px"
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <span style={{
                        fontSize: "10px",
                        fontFamily: "'Courier New', monospace",
                        color: current.color,
                        opacity: 0.6,
                        minWidth: "20px"
                      }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span style={{
                        fontSize: "14px",
                        color: isOpen ? "#e8e4dc" : "#c0b8a8",
                        fontWeight: isOpen ? "600" : "400"
                      }}>
                        {feat.title}
                      </span>
                    </div>
                    <span style={{
                      color: current.color,
                      opacity: 0.5,
                      fontSize: "12px",
                      transform: isOpen ? "rotate(180deg)" : "none",
                      transition: "transform 0.2s",
                      flexShrink: 0
                    }}>
                      ▼
                    </span>
                  </div>
                  {isOpen && (
                    <p style={{
                      fontSize: "13px",
                      color: "#8a8070",
                      margin: "12px 0 0 32px",
                      lineHeight: "1.65"
                    }}>
                      {feat.detail}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Timeline bar */}
      <div style={{
        padding: "32px 48px",
        borderTop: "1px solid #1e2330"
      }}>
        <div style={{
          fontSize: "11px",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "#5a5650",
          fontFamily: "'Courier New', monospace",
          marginBottom: "20px"
        }}>
          Timeline Overview
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gap: "8px"
        }}>
          {phases.map((phase) => {
            const sc = statusConfig[phase.status];
            const isActive = phase.id === activePhase;
            return (
              <div
                key={phase.id}
                onClick={() => { setActivePhase(phase.id); setExpandedFeature(null); }}
                style={{
                  background: isActive ? "#13161e" : "#0f1117",
                  border: `1px solid ${isActive ? phase.color : "#1e2330"}`,
                  borderRadius: "4px",
                  padding: "14px 16px",
                  cursor: "pointer",
                  transition: "all 0.2s"
                }}
              >
                <div style={{
                  fontSize: "10px",
                  fontFamily: "'Courier New', monospace",
                  color: phase.color,
                  marginBottom: "4px"
                }}>
                  {phase.period}
                </div>
                <div style={{
                  fontSize: "13px",
                  color: isActive ? "#e8e4dc" : "#8a8070",
                  marginBottom: "6px",
                  fontWeight: isActive ? "600" : "400"
                }}>
                  {phase.title}
                </div>
                <div style={{
                  fontSize: "10px",
                  color: sc.text,
                  fontFamily: "'Courier New', monospace",
                  letterSpacing: "0.05em"
                }}>
                  {sc.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div style={{
        padding: "20px 48px",
        borderTop: "1px solid #1e2330",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <span style={{ fontSize: "11px", color: "#3a3830", fontFamily: "'Courier New', monospace" }}>
          LEVERET · CONFIDENTIAL · 2026
        </span>
        <span style={{ fontSize: "11px", color: "#3a3830", fontFamily: "'Courier New', monospace" }}>
          AI DENTAL WORKFLOW AUTOMATION
        </span>
      </div>
    </div>
  );
}
