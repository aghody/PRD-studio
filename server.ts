import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

let aiClient: GoogleGenAI | null = null;

function getGenAI(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY environment variable is missing. Mock fallback mode or user secret required.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "dummy-key-for-init",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "PRD Studio API" });
  });

  // 1. Generate PRD Endpoint
  app.post("/api/generate-prd", async (req, res) => {
    try {
      const { companyContext, rawInput } = req.body;
      if (!companyContext || !rawInput) {
        return res.status(400).json({ error: "Missing companyContext or rawInput in request body" });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({
          error: "GEMINI_API_KEY is not configured in Settings > Secrets. Please attach your API key."
        });
      }

      const ai = getGenAI();

      const systemPrompt = `You are an elite Principal Product Manager and Technical Staff Architect at a top-tier tech enterprise.
You are generating a comprehensive, sprint-ready 15-section Product Requirement Document (PRD) adhering strictly to the 3 Core Governance Rules:

RULE 1 — FOUNDATIONAL ENABLER CONTEXTUALIZATION:
The project archetype is "${rawInput.archetype}" (allowed: 'user_facing', 'internal_ops', 'technical_architecture', 'compliance_security').
Calibrate the strategic alignment score (0-100) and foundationalEnablerRationale to this archetype!
- If 'internal_ops': Measure value by operational leverage, support ticket deflection, manual ops hours saved, dispute loss mitigation. Do NOT penalize for lacking consumer signups.
- If 'technical_architecture': Measure value by developer velocity, p99 latency reduction, technical debt elimination, scalability. Do NOT penalize for lacking top-of-funnel ARR.
- If 'compliance_security': Measure value by audit compliance, risk mitigation, fine avoidance, zero-trust integrity.
- If 'user_facing': Measure value by conversion, retention, revenue expansion, UX delight.

RULE 2 — STAKEHOLDER INVARIANTS & CONFLICT ARBITRATION:
- Automatically extract 2–4 non-negotiable stakeholder constraints ('stakeholderInvariants') with persona, rule, rationale, affected section IDs (e.g. ['sec-8', 'sec-9', 'sec-10', 'sec-11']), validationMethod, and isLocked: true.
- Identify 1–2 stakeholder contradictions ('stakeholderContradictions') with stakeholderA, stakeholderB, conflictSummary, pmRecommendation, and arbitrationStatus ('resolved' | 'needs_alignment' | 'escalated').

RULE 3 — TECH STACK GROUNDING & QUARANTINED ARCHITECTURE SPIKES:
- Company Tech Stack: ${JSON.stringify(companyContext.techStack || [])}.
- Tech Stack Preference: ${companyContext.techStackPreference || 'strong'}.
- Ground all requirements and tech choices strictly in this declared tech stack.
- If any new library/database/service is introduced outside this stack, mark it in 'quarantinedDependencies' with quarantineStatus: 'quarantined', riskRating ('High' | 'Medium' | 'Low'), maintenanceCost, zeroToolFallback, and link it to an Architecture Spike in Section 15.
- For EVERY quarantined tool, generate a Section 15 research spike formatted exactly as:
  "[Architecture Spike: New Dependency Validation for {toolName}]" with a concrete testable hypothesis and proof-of-concept testing method.

PRD STRUCTURE MUST INCLUDE ALL 15 SECTIONS:
1. Company Context & Strategic Alignment (archetype, strategicAlignmentScore, explanation, foundationalEnablerRationale)
2. Stakeholder Invariants & Non-Negotiable Guardrails
3. Stakeholder Contradictions & Trade-Off Arbitration
4. Problem Statement & Cost of Inaction (quantified)
5. Target User Personas (Primary/Secondary, Goals, Frustrations, Context)
6. Jobs-to-be-Done (JTBD) Framework (When... I want to... So I can...)
7. Proposed Solution & Explicit Non-Goals
8. Epics Breakdown with Fibonacci Story Points (1, 2, 3, 5, 8) and Priorities (P0/P1/P2)
9. Functional Requirements (linked to Epics & Invariant tags)
10. Acceptance Criteria in strict Gherkin format (Given / When / Then) with edge cases
11. Tech Stack Alignment & Quarantined Dependency Justifications
12. Risks & Assumptions Matrix (Impact / Likelihood / Mitigation / Owner)
13. Success Metrics & Telemetry (North Star, Input Metrics, Output Metrics, Guardrail Metrics)
14. MVP vs. Phase 2 vs. Out-of-Scope Roadmap
15. Suggested Research Questions & Architecture Quarantine Spikes

Return a pure JSON object adhering to this schema.`;

      const userPrompt = `Generate a 15-section sprint-ready PRD based on:
Company Context:
Name: ${companyContext.name}
Mission: ${companyContext.mission}
OKRs: ${JSON.stringify(companyContext.okrs)}
Tech Stack: ${JSON.stringify(companyContext.techStack)}
Domain: ${companyContext.domain}

Raw Input:
Title: ${rawInput.title}
Input Type: ${rawInput.inputType}
Archetype: ${rawInput.archetype}
Raw Content: ${rawInput.rawText}
Constraints & Timeline: ${rawInput.constraintsAndTimeline || 'None specified'}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          { role: "user", parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }] }
        ],
        config: {
          responseMimeType: "application/json",
          temperature: 0.2,
        },
      });

      const responseText = response.text || "{}";
      const prdData = JSON.parse(responseText);

      // Ensure mandatory fields
      prdData.id = prdData.id || `prd-${Date.now()}`;
      prdData.version = prdData.version || "v1.0";
      prdData.title = prdData.title || rawInput.title;
      prdData.archetype = rawInput.archetype;
      prdData.createdAt = new Date().toISOString();
      prdData.updatedAt = new Date().toISOString();
      prdData.companyContext = companyContext;
      prdData.rawInput = rawInput;

      res.json({ prd: prdData });
    } catch (error: any) {
      console.error("Error generating PRD:", error);
      res.status(500).json({ error: error.message || "Failed to generate PRD" });
    }
  });

  // 2. Challenge PRD Endpoint (Adversarial Stakeholder Critique)
  app.post("/api/challenge-prd", async (req, res) => {
    try {
      const { prd, personaRole } = req.body;
      if (!prd || !personaRole) {
        return res.status(400).json({ error: "Missing prd or personaRole in request body" });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({
          error: "GEMINI_API_KEY is not configured in Settings > Secrets."
        });
      }

      const ai = getGenAI();

      const personaDescriptions: Record<string, string> = {
        staff_engineer: "Senior Staff Software Engineer / Lead Distributed Systems Architect. You are ruthlessly focused on high availability, p99 latency SLAs, database lock contention, schema migration safety, blast radius, error handling, rate-limiting, and zero architectural hand-waving.",
        lead_ux: "Principal UX / Product Design Lead. You are hyper-vigilant about cognitive load, unclear error states, accessibility (WCAG AA), confusing empty states, edge-case microcopy, and multi-step modal fatigue.",
        vp_sales: "VP of Enterprise Sales / Senior Strategic AE. You care intensely about enterprise procurement blockers, contract renewal risks, customer churn, audit compliance certificates, exportability, and why custom enterprise features might be gated or missing.",
        ciso: "Chief Information Security Officer (CISO) & Data Protection Officer. You are obsessively hunting for unencrypted PII leakage in logs, lack of mutual TLS, missing audit trails, vulnerable external dependencies, OWASP Top 10 risks, and compliance breaches (SOC-2, PCI-DSS, GDPR).",
        legal_privacy: "Data Privacy & Enterprise Legal Counsel. You scrutinize data retention policies, GDPR right-to-be-forgotten deletion workflows, cross-border data transfer, IP liability, and ambiguous third-party vendor data-sharing clauses.",
        pmm: "Product Marketing Manager (PMM) & Go-to-Market Lead. You focus on differentiation against competitors, value proposition clarity, enablement docs, feature launch milestones, and customer adoption metrics.",
        vp_product: "Executive VP of Product / Chief Product Officer. You evaluate return on investment (ROI), opportunity costs, strategic alignment, roadmap bloat, scope discipline, and sprint velocity."
      };

      const rolePersonaTitle: Record<string, string> = {
        staff_engineer: "Senior Staff Engineer / Architect",
        lead_ux: "Lead UX / Product Designer",
        vp_sales: "VP of Enterprise Sales",
        ciso: "CISO / Security & Compliance Officer",
        legal_privacy: "Data Privacy & Legal Counsel",
        pmm: "Product Marketing Manager (PMM)",
        vp_product: "Executive / VP of Product"
      };

      const systemPrompt = `You are playing the adversarial stakeholder role of: ${personaDescriptions[personaRole] || personaRole}.
Analyze the provided PRD and deliver 3 harsh, deeply analytical, realistic critiques/holes.

For each critique:
- id: e.g. "critique-1"
- persona: "${personaRole}"
- personaTitle: "${rolePersonaTitle[personaRole] || personaRole}"
- severity: "Critical" | "Major" | "Minor"
- affectedSections: string[] (e.g. ["sec-9", "sec-10", "sec-11"])
- critique: A sharp, insightful, adversarial paragraph explaining the flaw, architectural vulnerability, or blindspot in the PRD.
- impactAnalysis: Direct negative consequence if shipped as-is (e.g. outages, compliance fines, churn, latency spikes).
- proposedPatch:
  - sectionId: primary section to patch (e.g. "sec-10", "sec-11", "sec-9", "sec-12")
  - summary: 1-sentence patch summary
  - patchAction: concrete, precise specification edit to resolve the critique without violating locked invariants.

Return a JSON array of 3 critiques:
{
  "critiques": [ ... ]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          { role: "user", parts: [{ text: `${systemPrompt}\n\nPRD Title: ${prd.title}\nArchetype: ${prd.archetype}\nPRD JSON:\n${JSON.stringify(prd)}` }] }
        ],
        config: {
          responseMimeType: "application/json",
          temperature: 0.3,
        },
      });

      const responseText = response.text || "{\"critiques\": []}";
      const parsed = JSON.parse(responseText);

      res.json({ critiques: parsed.critiques || [] });
    } catch (error: any) {
      console.error("Error challenging PRD:", error);
      res.status(500).json({ error: error.message || "Failed to generate stakeholder critiques" });
    }
  });

  // 3. Patch PRD Endpoint (Apply Persona Critique Patch live)
  app.post("/api/patch-prd", async (req, res) => {
    try {
      const { prd, critique } = req.body;
      if (!prd || !critique) {
        return res.status(400).json({ error: "Missing prd or critique in request body" });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({
          error: "GEMINI_API_KEY is not configured in Settings > Secrets."
        });
      }

      const ai = getGenAI();

      const systemPrompt = `You are a Principal Product Manager updating an enterprise PRD to resolve a specific stakeholder critique.

CRITICAL INVARIANT PRESERVATION MANDATE:
1. You MUST NOT remove or weaken any locked 'stakeholderInvariants' in Section 2 (${JSON.stringify(prd.stakeholderInvariants || [])}).
2. You MUST preserve all 'quarantinedDependencies' and ensure any new tools are properly quarantined with architecture spikes.
3. Apply targeted, high-craft surgical edits to the affected sections (${JSON.stringify(critique.affectedSections || [])}) and acceptance criteria to address:
Critique: "${critique.critique}"
Patch Action: "${critique.proposedPatch?.patchAction || critique.proposedPatch?.summary}"

4. Increment version (e.g. from "${prd.version}" to "${nextVersion(prd.version)}").
5. Return the full updated PRD JSON object plus a top-level 'changeSummary' string describing exactly what was patched.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          { role: "user", parts: [{ text: `${systemPrompt}\n\nCurrent PRD:\n${JSON.stringify(prd)}` }] }
        ],
        config: {
          responseMimeType: "application/json",
          temperature: 0.2,
        },
      });

      const responseText = response.text || "{}";
      const patchedData = JSON.parse(responseText);

      // Preserve invariants explicitly if somehow omitted
      if (!patchedData.stakeholderInvariants || patchedData.stakeholderInvariants.length === 0) {
        patchedData.stakeholderInvariants = prd.stakeholderInvariants;
      }
      patchedData.version = nextVersion(prd.version);
      patchedData.updatedAt = new Date().toISOString();

      const changeSummary = patchedData.changeSummary || `Patched per ${critique.personaTitle} feedback: ${critique.proposedPatch?.summary || critique.critique.slice(0, 100)}`;

      res.json({
        prd: patchedData,
        changeSummary,
        version: patchedData.version
      });
    } catch (error: any) {
      console.error("Error patching PRD:", error);
      res.status(500).json({ error: error.message || "Failed to patch PRD" });
    }
  });

  // 4. Export PRD Endpoint (Jira / Linear / Markdown / JSON)
  app.post("/api/export-prd", (req, res) => {
    try {
      const { prd, format } = req.body;
      if (!prd) {
        return res.status(400).json({ error: "Missing prd in request body" });
      }

      let content = "";
      if (format === "jira") {
        content = generateJiraMarkup(prd);
      } else if (format === "linear") {
        content = generateLinearMarkdown(prd);
      } else if (format === "markdown") {
        content = generateStandardMarkdown(prd);
      } else {
        content = JSON.stringify(prd, null, 2);
      }

      res.json({ content, format: format || "markdown" });
    } catch (error: any) {
      console.error("Error exporting PRD:", error);
      res.status(500).json({ error: error.message || "Failed to export PRD" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PRD Studio server running on http://0.0.0.0:${PORT}`);
  });
}

function nextVersion(currentVer: string = "v1.0"): string {
  const match = currentVer.match(/v(\d+)\.(\d+)/);
  if (match) {
    const major = parseInt(match[1], 10);
    const minor = parseInt(match[2], 10) + 1;
    return `v${major}.${minor}`;
  }
  return "v1.1";
}

function generateJiraMarkup(prd: any): string {
  let out = `h1. [PRD] ${prd.title} (${prd.version})\n\n`;
  out += `*Project Archetype:* ${prd.archetype}\n`;
  out += `*Strategic Alignment Score:* ${prd.strategicAlignmentScore}%\n`;
  out += `*Foundational Enabler Rationale:* ${prd.foundationalEnablerRationale}\n\n`;

  out += `h2. Stakeholder Non-Negotiable Invariants\n`;
  (prd.stakeholderInvariants || []).forEach((inv: any) => {
    out += `* *[LOCKED] ${inv.persona}:* ${inv.rule}\n  _Validation:_ ${inv.validationMethod}\n`;
  });

  out += `\nh2. Epics & Fibonacci Story Points\n`;
  (prd.epics || []).forEach((epic: any) => {
    out += `h3. Epic: ${epic.title} (Points: ${epic.storyPoints}, Priority: ${epic.priority})\n`;
    out += `${epic.description}\n\n`;

    const reqs = (prd.functionalRequirements || []).filter((r: any) => r.epicId === epic.id);
    reqs.forEach((r: any) => {
      out += `* *Requirement ${r.id}:* ${r.title} (${r.priority})\n  ${r.description}\n`;
    });
  });

  out += `\nh2. Acceptance Criteria (Gherkin Scenarios)\n`;
  (prd.acceptanceCriteria || []).forEach((ac: any) => {
    out += `h4. Scenario: ${ac.scenario} (Linked Req: ${ac.reqId})\n`;
    out += `{code:gherkin}\nGiven ${ac.given}\nWhen ${ac.when}\nThen ${ac.then}\n{code}\n`;
    if (ac.edgeCases && ac.edgeCases.length > 0) {
      out += `*Edge Cases:*\n`;
      ac.edgeCases.forEach((e: string) => (out += `* ${e}\n`));
    }
  });

  out += `\nh2. Quarantined Dependencies & Spikes\n`;
  (prd.techStackAlignment?.quarantinedDependencies || []).forEach((q: any) => {
    out += `* *[QUARANTINED] ${q.toolName}* (Risk: ${q.riskRating})\n  _Fallback:_ ${q.zeroToolFallback}\n  _Spike Ref:_ ${q.architectureSpikeRef}\n`;
  });

  return out;
}

function generateLinearMarkdown(prd: any): string {
  let out = `# [PRD] ${prd.title} (${prd.version})\n\n`;
  out += `> **Archetype:** \`${prd.archetype}\` | **Strategic Fit:** \`${prd.strategicAlignmentScore}%\`\n\n`;
  out += `### Strategic Enabler Rationale\n${prd.foundationalEnablerRationale}\n\n`;

  out += `### Non-Negotiable Invariants\n`;
  (prd.stakeholderInvariants || []).forEach((inv: any) => {
    out += `- 🔒 **${inv.persona}:** ${inv.rule} *(Validation: ${inv.validationMethod})*\n`;
  });

  out += `\n### Epics & Story Breakdown\n`;
  (prd.epics || []).forEach((epic: any) => {
    out += `#### Epic: ${epic.title} · \`${epic.storyPoints} pts\` · \`${epic.priority}\`\n`;
    out += `${epic.description}\n\n`;
    out += `**Tasks:**\n`;
    const reqs = (prd.functionalRequirements || []).filter((r: any) => r.epicId === epic.id);
    reqs.forEach((r: any) => {
      out += `- [ ] **${r.id} (${r.priority}):** ${r.title}\n`;
    });
    out += `\n`;
  });

  out += `### Acceptance Criteria\n`;
  (prd.acceptanceCriteria || []).forEach((ac: any) => {
    out += `\`\`\`gherkin\nScenario: ${ac.scenario}\n  Given ${ac.given}\n  When ${ac.when}\n  Then ${ac.then}\n\`\`\`\n`;
  });

  return out;
}

function generateStandardMarkdown(prd: any): string {
  let out = `# Product Requirement Document: ${prd.title}\n\n`;
  out += `**Document Version:** ${prd.version}  \n`;
  out += `**Archetype:** \`${prd.archetype}\`  \n`;
  out += `**Strategic Alignment Score:** ${prd.strategicAlignmentScore}%  \n`;
  out += `**Last Updated:** ${prd.updatedAt}  \n\n`;

  out += `## 1. Company Context & Strategic Alignment\n`;
  out += `**Company:** ${prd.companyContext?.name || "N/A"}  \n`;
  out += `**Mission:** ${prd.companyContext?.mission || "N/A"}  \n`;
  out += `**Strategic Alignment Explanation:** ${prd.strategicAlignmentExplanation}  \n`;
  out += `**Foundational Enabler Rationale:** ${prd.foundationalEnablerRationale}  \n\n`;

  out += `## 2. Stakeholder Invariants & Non-Negotiable Guardrails\n`;
  (prd.stakeholderInvariants || []).forEach((inv: any) => {
    out += `### 🔒 Invariant (${inv.persona})\n`;
    out += `- **Rule:** ${inv.rule}\n`;
    out += `- **Rationale:** ${inv.rationale}\n`;
    out += `- **Validation Method:** ${inv.validationMethod}\n\n`;
  });

  out += `## 3. Stakeholder Contradictions & Trade-Off Arbitration\n`;
  (prd.stakeholderContradictions || []).forEach((c: any) => {
    out += `### Conflict: ${c.stakeholderA} vs. ${c.stakeholderB}\n`;
    out += `- **Summary:** ${c.conflictSummary}\n`;
    out += `- **PM Arbitration Recommendation:** ${c.pmRecommendation}\n`;
    out += `- **Status:** \`${c.arbitrationStatus}\`\n\n`;
  });

  out += `## 4. Problem Statement & Cost of Inaction\n`;
  out += `**Summary:** ${prd.problemStatement?.summary}\n\n`;
  out += `**Cost of Inaction:** ${prd.problemStatement?.costOfInaction}\n\n`;
  out += `**Urgency Driver:** ${prd.problemStatement?.urgencyDriver}\n\n`;

  out += `## 5. Target User Personas\n`;
  (prd.userPersonas || []).forEach((p: any) => {
    out += `### ${p.name} (${p.role} - ${p.type})\n`;
    out += `- **Context:** ${p.contextOfUse}\n`;
    out += `- **Goals:** ${p.goals?.join(", ")}\n`;
    out += `- **Frustrations:** ${p.frustrations?.join(", ")}\n\n`;
  });

  out += `## 6. Jobs-to-be-Done (JTBD)\n`;
  (prd.jobsToBeDone || []).forEach((j: any) => {
    out += `> "${j.statement}"\n\n`;
    out += `- **Functional Job:** ${j.functionalJob}\n`;
    out += `- **Emotional Job:** ${j.emotionalJob}\n`;
    out += `- **Social Job:** ${j.socialJob}\n\n`;
  });

  out += `## 7. Proposed Solution & Scope Fences\n`;
  out += `${prd.proposedSolution?.overview}\n\n`;
  out += `### Core Capabilities:\n`;
  (prd.proposedSolution?.coreCapabilities || []).forEach((c: string) => (out += `- ${c}\n`));
  out += `\n### Explicit Non-Goals (Out of Scope):\n`;
  (prd.proposedSolution?.explicitNonGoals || []).forEach((ng: string) => (out += `- 🚫 ${ng}\n`));
  out += `\n`;

  out += `## 8. Epics Breakdown & Story Points\n`;
  (prd.epics || []).forEach((e: any) => {
    out += `### Epic ${e.id}: ${e.title} [${e.storyPoints} Story Points, Priority: ${e.priority}]\n`;
    out += `${e.description}\n\n`;
  });

  out += `## 9. Functional Requirements\n`;
  (prd.functionalRequirements || []).forEach((r: any) => {
    out += `### ${r.id} (${r.priority}): ${r.title}\n`;
    out += `${r.description}\n`;
    if (r.linkedInvariantIds?.length) {
      out += `*Linked Invariants:* ${r.linkedInvariantIds.join(", ")}\n`;
    }
    out += `\n`;
  });

  out += `## 10. Acceptance Criteria (Gherkin)\n`;
  (prd.acceptanceCriteria || []).forEach((ac: any) => {
    out += `### Scenario: ${ac.scenario} (${ac.reqId})\n`;
    out += `\`\`\`gherkin\nGiven ${ac.given}\nWhen ${ac.when}\nThen ${ac.then}\n\`\`\`\n`;
    if (ac.edgeCases?.length) {
      out += `**Edge Cases:**\n`;
      ac.edgeCases.forEach((ec: string) => (out += `- ${ec}\n`));
    }
    out += `\n`;
  });

  out += `## 11. Tech Stack Alignment & Quarantined Dependencies\n`;
  out += `### Existing Tech Stack Usage:\n`;
  (prd.techStackAlignment?.existingStackUsage || []).forEach((u: any) => {
    out += `- **${u.component}:** ${u.technology} — ${u.justification}\n`;
  });
  out += `\n### Quarantined Dependencies:\n`;
  (prd.techStackAlignment?.quarantinedDependencies || []).forEach((q: any) => {
    out += `#### ⚠️ [QUARANTINED] ${q.toolName} (${q.category})\n`;
    out += `- **Risk Rating:** ${q.riskRating}\n`;
    out += `- **Maintenance Cost:** ${q.maintenanceCost}\n`;
    out += `- **Zero-Tool Fallback:** ${q.zeroToolFallback}\n`;
    out += `- **Architecture Spike Reference:** ${q.architectureSpikeRef}\n\n`;
  });

  out += `## 12. Risks & Assumptions Matrix\n`;
  (prd.risksAndAssumptions || []).forEach((r: any) => {
    out += `- **Risk:** ${r.risk} (Likelihood: ${r.likelihood}, Impact: ${r.impact}, Owner: ${r.owner})\n  _Mitigation:_ ${r.mitigation}\n`;
  });
  out += `\n`;

  out += `## 13. Success Metrics & Telemetry\n`;
  out += `**North Star Metric:** ${prd.successMetrics?.northStar?.name} (${prd.successMetrics?.northStar?.target}) - ${prd.successMetrics?.northStar?.timeHorizon}\n\n`;
  out += `### Input Metrics:\n`;
  (prd.successMetrics?.inputMetrics || []).forEach((m: any) => (out += `- ${m.name}: ${m.target}\n`));
  out += `\n### Output Metrics:\n`;
  (prd.successMetrics?.outputMetrics || []).forEach((m: any) => (out += `- ${m.name}: ${m.target}\n`));
  out += `\n### Guardrail Metrics:\n`;
  (prd.successMetrics?.guardrailMetrics || []).forEach((m: any) => (out += `- 🛡️ ${m.name}: Threshold ${m.threshold}\n`));
  out += `\n`;

  out += `## 14. Roadmap Phasing\n`;
  (prd.roadmap || []).forEach((p: any) => {
    out += `### ${p.phase} (${p.timeline})\n`;
    out += `_Rationale:_ ${p.rationale}\n`;
    p.deliverables?.forEach((d: string) => (out += `- [ ] ${d}\n`));
    out += `\n`;
  });

  out += `## 15. Research Questions & Architecture Quarantine Spikes\n`;
  (prd.researchSpikes || []).forEach((s: any) => {
    out += `### ${s.title} (${s.timeboxDays} Days Timebox)\n`;
    out += `- **Hypothesis:** ${s.hypothesis}\n`;
    out += `- **Testing Method:** ${s.pocTestingMethod}\n\n`;
  });

  return out;
}

startServer();
