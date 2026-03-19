const presets = {
  newClient: {
    name: "New Client Welcome",
    signal: "The deal is closed and you need a strong first message that sets tone and direction.",
    email:
      "Great to have this underway. I want to make the first step clean so we move into delivery with the right inputs, timing, and expectations already in place.",
    nudge:
      "We are set to start. I just want to collect the key inputs so kickoff feels clean from both sides.",
    assets:
      "Suggested frame: ask only for the files, links, access, and contacts that directly unblock the first stage.",
    agenda:
      "Suggested kickoff structure: confirm outcome, gather missing inputs, align on milestones, and define who approves what.",
    delay:
      "If the inputs drift, name exactly what is missing and how that affects the start date rather than sending a vague reminder.",
  },
  redesign: {
    name: "Redesign Or Rebuild",
    signal: "The project needs source files, brand assets, logins, and historical context before useful work starts.",
    email:
      "To get this moving cleanly, I want to collect the existing assets and constraints up front so the redesign does not start from missing context or partial files.",
    nudge:
      "Before I move into the rebuild, I need the current assets and access pieces in one place.",
    assets:
      "Suggested frame: request source files, live links, brand references, logins, analytics access, and one approval owner.",
    agenda:
      "Suggested kickoff structure: review current state, define what stays, define what changes, and confirm launch dependencies.",
    delay:
      "If files or access are missing, make it explicit that build speed depends on those inputs landing first.",
  },
  sprint: {
    name: "Fast Sprint",
    signal: "The client wants speed, so onboarding needs to stay narrow and operational.",
    email:
      "Because this runs on a tighter timeline, I want onboarding to stay focused on only the inputs that unblock the sprint immediately.",
    nudge:
      "Fast start works best if we keep the onboarding tight and get the key blockers solved now.",
    assets:
      "Suggested frame: ask for only the assets tied to the first deliverable, not every possible future input.",
    agenda:
      "Suggested kickoff structure: define sprint goal, confirm dependencies, assign approval speed, and lock the first checkpoint.",
    delay:
      "For fast work, make the cost of slow inputs visible instead of hiding the timeline risk in polite wording.",
  },
  retainer: {
    name: "Monthly Retainer",
    signal: "The engagement will keep running, so communication norms and decision paths matter as much as assets.",
    email:
      "Since this is ongoing rather than one-and-done, I want to set the rhythm for requests, approvals, reporting, and handoffs before the work stack grows.",
    nudge:
      "For a retainer, the cleanest start is agreeing the operating rhythm first, not just the first task list.",
    assets:
      "Suggested frame: ask for access, points of contact, standing priorities, and where requests should enter the workflow.",
    agenda:
      "Suggested kickoff structure: define cadence, channels, priorities, turnaround expectations, and reporting rhythm.",
    delay:
      "If the operating rhythm is still fuzzy, say so directly before the retainer turns into unmanaged reactive work.",
  },
 handoff: {
    name: "Partner Handoff",
    signal: "Another partner or team is involved, so onboarding has to clarify boundaries and ownership early.",
    email:
      "To keep this smooth across teams, I want to make roles, inputs, and approvals explicit before work starts so the handoff does not create hidden friction later.",
    nudge:
      "I want to tighten ownership and inputs now so the handoff stays clean once work starts moving.",
    assets:
      "Suggested frame: request one source of truth for files, one lead contact, and a clear map of who owns what.",
    agenda:
      "Suggested kickoff structure: define team roles, file flow, approval path, escalation path, and update rhythm.",
    delay:
      "If ownership is blurred, say that directly before the project starts leaking revision time across teams.",
  },
};

const clientLabels = {
  founder: "founder",
  marketing: "marketing team",
  agency: "agency partner",
  operator: "operator",
};

const projectLabels = {
  brand: "brand or design project",
  web: "website or landing page",
  content: "content or messaging work",
  growth: "growth or marketing sprint",
};

const kickoffLabels = {
  async: "async kickoff",
  call: "live kickoff call",
  loom: "Loom or voice note handoff",
  doc: "document-first onboarding",
};

const toneLines = {
  calm: "Keep the tone calm, organized, and easy to trust.",
  warm: "Keep the tone warm while still guiding the process clearly.",
  firm: "Keep the tone firm and process-safe.",
  direct: "Keep the tone direct and operational.",
};

const firmnessLines = {
  1: "Use very light structure.",
  2: "Use soft structure with easy next steps.",
  3: "Use balanced structure and make missing inputs obvious.",
  4: "Use firm structure and name process dependencies directly.",
  5: "Use direct structure and tie progress to the right inputs landing first.",
};

const emphasisMap = {
  assets: "assets and source files",
  access: "access and logins",
  approvals: "who approves decisions",
  timeline: "timeline and milestones",
  comms: "communication norms",
};

const presetSelect = document.getElementById("preset");
const presetGrid = document.getElementById("presetGrid");
const form = document.getElementById("onboardForm");
const firmnessInput = document.getElementById("firmness");
const firmnessValue = document.getElementById("firmnessValue");
const sampleButton = document.getElementById("sampleButton");
const walletAddress = document.getElementById("walletAddress");
const copyWalletButton = document.getElementById("copyWalletButton");

const emailTitle = document.getElementById("emailTitle");
const nudgeTitle = document.getElementById("nudgeTitle");
const assetsTitle = document.getElementById("assetsTitle");
const emailText = document.getElementById("emailText");
const nudgeText = document.getElementById("nudgeText");
const assetsText = document.getElementById("assetsText");
const agendaText = document.getElementById("agendaText");
const delayText = document.getElementById("delayText");
const paymentText = document.getElementById("paymentText");

function selectedEmphasis() {
  return [...form.querySelectorAll('input[type="checkbox"]:checked')].map((input) => emphasisMap[input.value]);
}

function state() {
  return {
    presetKey: presetSelect.value,
    clientType: document.getElementById("clientType").value,
    projectType: document.getElementById("projectType").value,
    kickoffMode: document.getElementById("kickoffMode").value,
    tone: document.getElementById("tone").value,
    firmness: Number(firmnessInput.value),
    emphasis: selectedEmphasis(),
    context: document.getElementById("context").value.trim(),
  };
}

function firmnessLabel(level) {
  if (level <= 2) return "Soft";
  if (level === 3) return "Balanced";
  if (level === 4) return "Firm";
  return "Direct";
}

function renderPresetCards(activeKey) {
  presetGrid.innerHTML = "";

  Object.entries(presets).forEach(([key, preset]) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `preset-card${activeKey === key ? " is-active" : ""}`;
    card.innerHTML = `
      <p class="eyebrow">Preset</p>
      <h3>${preset.name}</h3>
      <strong>${preset.signal}</strong>
    `;

    card.addEventListener("click", () => {
      presetSelect.value = key;
      update();
    });

    presetGrid.appendChild(card);
  });
}

function emphasisLine(items) {
  if (!items.length) {
    return "Keep the onboarding focused on the inputs that unlock the first real step.";
  }

  return `Emphasize ${items.join(", ")}.`;
}

function contextLine(note) {
  if (!note) {
    return "Context: make the onboarding message more useful than ceremonial.";
  }

  return `Context: ${note}.`;
}

function buildReply(base, data, mode) {
  const closeLine =
    mode === "delay"
      ? "Tie timeline movement to the right inputs landing, not to vague good intentions."
      : "Close with one clear next action the client can actually complete.";

  return [
    base,
    "",
    `Client: ${clientLabels[data.clientType]}. Project: ${projectLabels[data.projectType]}. Kickoff mode: ${kickoffLabels[data.kickoffMode]}.`,
    toneLines[data.tone],
    firmnessLines[data.firmness],
    emphasisLine(data.emphasis),
    contextLine(data.context),
    closeLine,
  ].join("\n");
}

function buildOutput(data) {
  const preset = presets[data.presetKey];
  const email = buildReply(preset.email, data, "email");
  const nudge = buildReply(preset.nudge, data, "nudge");
  const assets = buildReply(preset.assets, data, "assets");
  const agenda = buildReply(preset.agenda, data, "agenda");
  const delay = buildReply(preset.delay, data, "delay");

  const payment = [
    "Preferred settlement: USDT or ETH to 0xB3e9568A9cbB624403743340358c85CCce130893",
    "",
    "Use this wallet for onboarding SOP kits, kickoff template packs, or custom delivery-system cleanup.",
  ].join("\n");

  return { preset, email, nudge, assets, agenda, delay, payment };
}

function update() {
  const data = state();
  const result = buildOutput(data);

  firmnessValue.textContent = firmnessLabel(data.firmness);
  emailTitle.textContent = `${result.preset.name} email`;
  nudgeTitle.textContent = `${result.preset.name} nudge`;
  assetsTitle.textContent = `${result.preset.name} request`;
  emailText.textContent = result.email;
  nudgeText.textContent = result.nudge;
  assetsText.textContent = result.assets;
  agendaText.textContent = result.agenda;
  delayText.textContent = result.delay;
  paymentText.textContent = result.payment;

  renderPresetCards(data.presetKey);
}

function fillPresetOptions() {
  Object.entries(presets).forEach(([key, preset]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = preset.name;
    presetSelect.appendChild(option);
  });
}

function randomChoice(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function loadSample() {
  presetSelect.value = randomChoice(Object.keys(presets));
  document.getElementById("clientType").value = randomChoice(Object.keys(clientLabels));
  document.getElementById("projectType").value = randomChoice(Object.keys(projectLabels));
  document.getElementById("kickoffMode").value = randomChoice(Object.keys(kickoffLabels));
  document.getElementById("tone").value = randomChoice(Object.keys(toneLines));
  firmnessInput.value = String(1 + Math.floor(Math.random() * 5));
  document.getElementById("context").value = randomChoice([
    "The client paid, but source files and logins are still scattered across different people.",
    "Kickoff is close, but no one has confirmed who owns approvals on the client side.",
    "The project is fast-moving, so the first week needs fewer inputs and tighter communication.",
  ]);

  [...form.querySelectorAll('input[type="checkbox"]')].forEach((checkbox) => {
    checkbox.checked = Math.random() > 0.5;
  });

  update();
}

async function copyText(button, text) {
  const original = button.textContent;
  await navigator.clipboard.writeText(text);
  button.textContent = "Copied";
  setTimeout(() => {
    button.textContent = original;
  }, 1400);
}

fillPresetOptions();
presetSelect.value = "newClient";

form.addEventListener("input", update);
form.addEventListener("change", update);
sampleButton.addEventListener("click", loadSample);

document.querySelectorAll(".copy-button").forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.target);
    copyText(button, target.textContent);
  });
});

copyWalletButton.addEventListener("click", () => copyText(copyWalletButton, walletAddress.textContent));

update();
