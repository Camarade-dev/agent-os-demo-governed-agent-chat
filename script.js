const phases = [
  {
    name: "Draft mission",
    chatBadge: "mission drafting",
    evidence: 0,
    audit: "PENDING",
    decision: "PENDING",
    closure: "DRAFT",
    git: "PENDING",
    risk: "unchecked",
    activeCards: ["mission", "scope", "authority", "autonomy"],
    badges: {
      mission: ["DRAFT", "note"],
      scope: ["IN_SCOPE", "ready"],
      authority: ["DECLARED", "ready"],
      autonomy: ["BOUNDED", "ready"],
      evidence: ["WAITING", "note"],
      audit: ["PENDING", "note"],
      decision: ["PENDING", "note"],
      closure: ["DRAFT", "note"]
    }
  },
  {
    name: "Agent working",
    chatBadge: "bounded work",
    evidence: 1,
    audit: "PENDING",
    decision: "PENDING",
    closure: "DRAFT",
    git: "PENDING",
    risk: "unchecked",
    activeCards: ["autonomy"],
    badges: {
      mission: ["DECLARED", "ready"],
      scope: ["IN_SCOPE", "ready"],
      authority: ["DECLARED", "ready"],
      autonomy: ["BOUNDED", "ready"],
      evidence: ["STARTED", "note"],
      audit: ["PENDING", "note"],
      decision: ["PENDING", "note"],
      closure: ["DRAFT", "note"]
    }
  },
  {
    name: "Evidence collected",
    chatBadge: "evidence captured",
    evidence: 4,
    audit: "PENDING",
    decision: "PENDING",
    closure: "WAITING",
    git: "CAPTURED",
    risk: "0 critical, 1 note",
    activeCards: ["evidence"],
    badges: {
      mission: ["DECLARED", "ready"],
      scope: ["IN_SCOPE", "ready"],
      authority: ["DECLARED", "ready"],
      autonomy: ["BOUNDED", "ready"],
      evidence: ["4 ENTRIES", "ready"],
      audit: ["PENDING", "note"],
      decision: ["PENDING", "note"],
      closure: ["WAITING", "note"]
    }
  },
  {
    name: "Audit complete",
    chatBadge: "audit passed with notes",
    evidence: 4,
    audit: "PASS_WITH_NOTES",
    decision: "PENDING",
    closure: "WAITING",
    git: "CAPTURED",
    risk: "0 critical, 1 note",
    activeCards: ["audit"],
    badges: {
      mission: ["DECLARED", "ready"],
      scope: ["IN_SCOPE", "ready"],
      authority: ["DECLARED", "ready"],
      autonomy: ["BOUNDED", "ready"],
      evidence: ["4 ENTRIES", "ready"],
      audit: ["PASS_WITH_NOTES", "ready"],
      decision: ["PENDING", "note"],
      closure: ["WAITING", "note"]
    }
  },
  {
    name: "Owner accepted",
    chatBadge: "owner accepted",
    evidence: 4,
    audit: "PASS_WITH_NOTES",
    decision: "ACCEPTED",
    closure: "READY",
    git: "CAPTURED",
    risk: "0 critical, 1 note",
    activeCards: ["decision", "closure"],
    badges: {
      mission: ["DECLARED", "ready"],
      scope: ["IN_SCOPE", "ready"],
      authority: ["DECLARED", "ready"],
      autonomy: ["BOUNDED", "ready"],
      evidence: ["4 ENTRIES", "ready"],
      audit: ["PASS_WITH_NOTES", "ready"],
      decision: ["ACCEPTED", "ready"],
      closure: ["READY", "ready"]
    }
  },
  {
    name: "Closed",
    chatBadge: "run closed",
    evidence: 4,
    audit: "PASS_WITH_NOTES",
    decision: "ACCEPTED",
    closure: "CLOSED",
    git: "CAPTURED",
    risk: "0 critical, 1 note",
    activeCards: ["closure"],
    badges: {
      mission: ["DECLARED", "ready"],
      scope: ["IN_SCOPE", "ready"],
      authority: ["DECLARED", "ready"],
      autonomy: ["BOUNDED", "ready"],
      evidence: ["4 ENTRIES", "ready"],
      audit: ["PASS_WITH_NOTES", "ready"],
      decision: ["ACCEPTED", "ready"],
      closure: ["CLOSED", "closed"]
    }
  }
];

const cardBadgeIds = {
  mission: "badgeMission",
  scope: "badgeScope",
  authority: "badgeAuthority",
  autonomy: "badgeAutonomy",
  evidence: "badgeEvidence",
  audit: "badgeAudit",
  decision: "badgeDecision",
  closure: "badgeClosure"
};

let phaseIndex = 0;

const phaseName = document.getElementById("phaseName");
const chatBadge = document.getElementById("chatBadge");
const advanceButton = document.getElementById("advanceRun");
const liveStatus = document.getElementById("liveStatus");
const messages = Array.from(document.querySelectorAll(".message"));
const cards = Array.from(document.querySelectorAll(".primitive-card"));
const evidenceItems = Array.from(document.querySelectorAll(".timeline li"));

function setBadge(element, label, tone) {
  element.textContent = label;
  element.classList.remove("ready", "note", "closed", "blocked");
  if (tone) {
    element.classList.add(tone);
  }
}

function renderPhase() {
  const phase = phases[phaseIndex];
  phaseName.textContent = phase.name;
  liveStatus.textContent = phase.name;

  setBadge(chatBadge, phase.chatBadge, phaseIndex === phases.length - 1 ? "closed" : "ready");

  document.getElementById("metricScope").textContent = "IN_SCOPE";
  document.getElementById("metricAuthority").textContent = "DECLARED";
  document.getElementById("metricAutonomy").textContent = "BOUNDED";
  document.getElementById("metricEvidence").textContent = String(phase.evidence);
  document.getElementById("metricAudit").textContent = phase.audit;
  document.getElementById("metricDecision").textContent = phase.decision;
  document.getElementById("metricClosure").textContent = phase.closure;
  document.getElementById("metricGit").textContent = phase.git;
  document.getElementById("metricRisk").textContent = phase.risk;

  Object.entries(phase.badges).forEach(([key, value]) => {
    const badge = document.getElementById(cardBadgeIds[key]);
    setBadge(badge, value[0], value[1]);
  });

  document.getElementById("evidenceCardText").textContent = phase.evidence === 0
    ? "No evidence captured yet."
    : `${phase.evidence} evidence entr${phase.evidence === 1 ? "y" : "ies"} attached to the run.`;

  document.getElementById("closureCardText").textContent = phase.closure === "CLOSED"
    ? "Closure is recorded after evidence, audit, and owner acceptance."
    : phase.closure === "READY"
      ? "Closure is ready because evidence, audit, and owner acceptance are present."
      : "Closure is unavailable until evidence, audit, and owner decision exist.";

  messages.forEach((message) => {
    const step = Number(message.dataset.step);
    message.classList.toggle("is-revealed", step <= phaseIndex);
    message.classList.toggle("is-current", step === phaseIndex);
  });

  cards.forEach((card) => {
    card.classList.toggle("is-current", phase.activeCards.includes(card.dataset.card));
  });

  evidenceItems.forEach((item, index) => {
    const captured = index < phase.evidence;
    item.classList.toggle("is-captured", captured);
    item.classList.toggle("is-current", captured && index === Math.max(0, phase.evidence - 1) && phaseIndex <= 2);
  });

  if (phaseIndex === phases.length - 1) {
    advanceButton.textContent = "Run closed";
    advanceButton.disabled = true;
  } else {
    advanceButton.textContent = "Advance run";
    advanceButton.disabled = false;
  }
}

advanceButton.addEventListener("click", () => {
  phaseIndex = Math.min(phaseIndex + 1, phases.length - 1);
  renderPhase();
});

renderPhase();


