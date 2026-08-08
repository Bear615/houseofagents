import "./styles.css";

const sessions = [
  {
    id: "release-checklist",
    title: "Release checklist",
    group: "Today",
    updated: "10:24",
    date: "Today · 10:24",
    context: "12.4k",
    turns: [
      {
        id: "release-user-1",
        role: "user",
        time: "00:00:00",
        blocks: [
          {
            type: "paragraph",
            text: "Build a local release checklist for this repository. Keep it practical and verify the scripts before you recommend commands.",
          },
        ],
      },
      {
        id: "release-assistant-1",
        role: "assistant",
        time: "00:00:06",
        blocks: [
          {
            type: "paragraph",
            text: "I checked the release surfaces first. Here’s the short path I’d use for a local candidate build:",
          },
          {
            type: "list",
            items: [
              { title: "Confirm the tree", text: "Review git status and keep unrelated work out of the release." },
              { title: "Install exactly", text: "Use the lockfile and the repository’s supported runtime." },
              { title: "Run the narrow checks", text: "Lint, type-check, and test the packages that changed." },
              { title: "Build the artifact", text: "Use the project build command and inspect its output." },
              { title: "Smoke-test locally", text: "Exercise the install or launch path a user will actually take." },
              { title: "Review the diff", text: "Check generated files, version metadata, and the final changelog entry." },
            ],
          },
          {
            type: "cue",
            title: "Inspected release surfaces · 4 files",
            time: "00:00:18",
            kicker: "Sample tool trace",
            detail: "The cue stays attached to the exact point where repository evidence changed the answer.",
            output: "package.json\npackage-lock.json\nscripts/release.py\n.github/workflows/release.yml",
          },
          {
            type: "paragraph",
            text: "The key detail is to use the repository’s own test wrapper and release script rather than substituting generic npm commands. I’d stop immediately if the generated artifact changes tracked files unexpectedly.",
          },
        ],
      },
    ],
  },
  {
    id: "api-error-triage",
    title: "API error triage",
    group: "Today",
    updated: "09:11",
    date: "Today · 09:11",
    context: "8.7k",
    turns: [
      {
        id: "api-user-1",
        role: "user",
        time: "00:00:00",
        blocks: [{ type: "paragraph", text: "Find out why retries spike after a provider rate limit. Diagnose only; don’t change code yet." }],
      },
      {
        id: "api-assistant-1",
        role: "assistant",
        time: "00:00:09",
        blocks: [
          { type: "paragraph", text: "The retry burst comes from two clocks advancing independently: the provider cooldown and the request queue’s backoff. When the cooldown expires, several queued requests become eligible on the same tick." },
          {
            type: "cue",
            title: "Traced retry and cooldown ownership",
            time: "00:00:31",
            kicker: "Read-only trace",
            detail: "The queue resumes every eligible request before the shared limiter records the first new failure.",
            output: "queue wake → limiter eligible → concurrent retry fan-out\nfirst 429 → shared cooldown restored",
          },
          { type: "paragraph", text: "The safest fix boundary is the queue wake-up path: admit one probe per provider bucket, then release the remainder only after that probe succeeds." },
        ],
      },
    ],
  },
  {
    id: "plugin-manifest",
    title: "Plugin manifest",
    group: "Today",
    updated: "08:42",
    date: "Today · 08:42",
    context: "5.2k",
    turns: [
      {
        id: "plugin-user-1",
        role: "user",
        time: "00:00:00",
        blocks: [{ type: "paragraph", text: "Review this plugin manifest for scope problems and missing metadata." }],
      },
      {
        id: "plugin-assistant-1",
        role: "assistant",
        time: "00:00:05",
        blocks: [
          { type: "paragraph", text: "The manifest is structurally sound, but two declarations are broader than the implementation: the tool namespace claims write access while every exposed action is read-only, and the compatibility range includes a host version the package has not tested." },
          {
            type: "list",
            items: [
              { title: "Narrow the permission", text: "Declare the read capability the current tools actually use." },
              { title: "Tighten compatibility", text: "Keep the upper range at the newest verified host release." },
              { title: "Add ownership", text: "Include the support URL and the plugin’s data-handling statement." },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "tui-layout-audit",
    title: "TUI layout audit",
    group: "Yesterday",
    updated: "16:40",
    date: "Yesterday · 16:40",
    context: "19.1k",
    turns: [
      {
        id: "tui-user-1",
        role: "user",
        time: "00:00:00",
        blocks: [{ type: "paragraph", text: "Audit the narrow terminal layout. The status line clips before the composer does." }],
      },
      {
        id: "tui-assistant-1",
        role: "assistant",
        time: "00:00:12",
        blocks: [
          { type: "paragraph", text: "The status line owns a fixed minimum width, while the composer is allowed to shrink. Below 62 columns, the status content therefore overflows into the composer’s reserved row." },
          { type: "code", label: "Layout boundary", code: "available = terminalWidth - railWidth\nstatus = min(contentWidth, available)\ncomposer = max(minComposerWidth, available - status)" },
          { type: "paragraph", text: "Move the breakpoint decision to the shared layout calculation so both regions collapse from the same measured width." },
        ],
      },
    ],
  },
  {
    id: "docs-refresh",
    title: "Provider docs refresh",
    group: "Yesterday",
    updated: "14:06",
    date: "Yesterday · 14:06",
    context: "6.8k",
    turns: [
      {
        id: "docs-user-1",
        role: "user",
        time: "00:00:00",
        blocks: [{ type: "paragraph", text: "Turn the provider setup notes into a concise troubleshooting page." }],
      },
      {
        id: "docs-assistant-1",
        role: "assistant",
        time: "00:00:07",
        blocks: [
          { type: "paragraph", text: "I’d organize it by the point of failure rather than by provider. That lets readers start from the symptom they can observe: authentication, model discovery, request routing, or streaming output." },
          {
            type: "list",
            items: [
              { title: "Name the symptom", text: "Lead each section with the exact error or missing behavior." },
              { title: "Give one check", text: "Provide the smallest command that confirms or rules out the cause." },
              { title: "End with recovery", text: "State what success looks like after the fix." },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "onboarding-notes",
    title: "Onboarding notes",
    group: "Earlier",
    updated: "Mon",
    date: "Monday · 11:38",
    context: "3.4k",
    turns: [
      {
        id: "onboarding-user-1",
        role: "user",
        time: "00:00:00",
        blocks: [{ type: "paragraph", text: "What should a first-time Hermes user understand before their first task?" }],
      },
      {
        id: "onboarding-assistant-1",
        role: "assistant",
        time: "00:00:04",
        blocks: [
          { type: "paragraph", text: "Three things: Hermes can act through tools, it preserves useful context across sessions, and the user remains in control of consequential actions." },
          { type: "paragraph", text: "The first task should make all three concrete: use a real workspace, show the work as it happens, and ask before any step that changes external state." },
        ],
      },
    ],
  },
];

const elements = {
  sessionList: document.querySelector("#sessionList"),
  sessionCount: document.querySelector("#sessionCount"),
  sessionSearch: document.querySelector("#sessionSearch"),
  sessionRail: document.querySelector("#sessionRail"),
  sessionScrim: document.querySelector("#sessionScrim"),
  topbar: document.querySelector(".topbar"),
  conversation: document.querySelector(".conversation"),
  sessionsToggle: document.querySelector("#sessionsToggle"),
  railClose: document.querySelector("#railClose"),
  newSessionButton: document.querySelector("#newSessionButton"),
  transcript: document.querySelector("#transcript"),
  conversationTitle: document.querySelector("#conversationTitle"),
  conversationDate: document.querySelector("#conversationDate"),
  contextUsage: document.querySelector("#contextUsage"),
  workStrip: document.querySelector("#workStrip"),
  workStages: document.querySelector("#workStages"),
  workStateCopy: document.querySelector("#workStateCopy"),
  composer: document.querySelector("#composer"),
  promptInput: document.querySelector("#promptInput"),
  composerStatus: document.querySelector("#composerStatus"),
  sendButton: document.querySelector("#sendButton"),
  stopButton: document.querySelector("#stopButton"),
  attachButton: document.querySelector("#attachButton"),
  fileInput: document.querySelector("#fileInput"),
  attachmentList: document.querySelector("#attachmentList"),
  voiceButton: document.querySelector("#voiceButton"),
  modelSelect: document.querySelector("#modelSelect"),
  copyTranscriptButton: document.querySelector("#copyTranscriptButton"),
  conversationMenuButton: document.querySelector("#conversationMenuButton"),
  commandButton: document.querySelector("#commandButton"),
  commandDialog: document.querySelector("#commandDialog"),
  commandSearch: document.querySelector("#commandSearch"),
  commandList: document.querySelector("#commandList"),
  toastRegion: document.querySelector("#toastRegion"),
};

let activeSessionId = sessions[0].id;
let pendingFiles = [];
let isGenerating = false;
let generationTimers = [];
let lastFocusedElement = null;
let recognition = null;

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const icon = (name) =>
  `<svg aria-hidden="true"><use href="#icon-${name}"></use></svg>`;

function currentSession() {
  return sessions.find((session) => session.id === activeSessionId) ?? sessions[0];
}

function renderSessionList(query = "") {
  const normalized = query.trim().toLowerCase();
  const filtered = sessions.filter((session) =>
    session.title.toLowerCase().includes(normalized),
  );

  elements.sessionCount.textContent = String(sessions.length);

  if (!filtered.length) {
    elements.sessionList.innerHTML =
      '<p class="session-empty">No recordings match that search. Try a task, file, or topic name.</p>';
    return;
  }

  const groupOrder = ["Today", "Yesterday", "Earlier"];
  elements.sessionList.innerHTML = groupOrder
    .map((group) => {
      const grouped = filtered.filter((session) => session.group === group);
      if (!grouped.length) return "";

      const buttons = grouped
        .map((session) => {
          const index = sessions.indexOf(session) + 1;
          const current = session.id === activeSessionId ? ' aria-current="page"' : "";
          return `
            <button class="session-button" type="button" data-session-id="${escapeHtml(session.id)}"${current}>
              <span class="session-index">${String(index).padStart(2, "0")}</span>
              <span class="session-label">
                <span class="session-title">${escapeHtml(session.title)}</span>
                <span class="session-meta"><span>${escapeHtml(group)}</span><span>${escapeHtml(session.updated)}</span></span>
              </span>
            </button>`;
        })
        .join("");

      return `<section class="session-group" aria-labelledby="group-${group.toLowerCase()}">
        <h3 class="session-group-label" id="group-${group.toLowerCase()}">${group}</h3>
        ${buttons}
      </section>`;
    })
    .join("");
}

function renderBlock(block) {
  if (block.type === "paragraph") {
    return `<p>${escapeHtml(block.text)}</p>`;
  }

  if (block.type === "list") {
    return `<ol>${block.items
      .map(
        (item) =>
          `<li><strong>${escapeHtml(item.title)}.</strong> ${escapeHtml(item.text)}</li>`,
      )
      .join("")}</ol>`;
  }

  if (block.type === "code") {
    return `<div class="message-code">
      <div class="code-header"><span>${escapeHtml(block.label)}</span><span>Sample</span></div>
      <pre><code>${escapeHtml(block.code)}</code></pre>
    </div>`;
  }

  if (block.type === "cue") {
    return `<details class="cue-block">
      <summary>
        <span class="cue-title">${escapeHtml(block.title)}</span>
        <span class="cue-time">${escapeHtml(block.time)}</span>
      </summary>
      <div class="cue-details">
        <span class="cue-kicker">${escapeHtml(block.kicker)}</span>
        <p>${escapeHtml(block.detail)}</p>
        <pre><code>${escapeHtml(block.output)}</code></pre>
      </div>
    </details>`;
  }

  return "";
}

function turnPlainText(turn) {
  return turn.blocks
    .map((block) => {
      if (block.type === "paragraph") return block.text;
      if (block.type === "list") {
        return block.items.map((item) => `${item.title}: ${item.text}`).join("\n");
      }
      if (block.type === "code") return `${block.label}\n${block.code}`;
      if (block.type === "cue") return `${block.title}\n${block.detail}\n${block.output}`;
      return "";
    })
    .join("\n\n");
}

function renderTurn(turn, index, animateId) {
  const assistant = turn.role === "assistant";
  const label = assistant ? "H" : "U";
  const takeNumber = Math.floor(index / 2) + 1;
  const name = assistant ? "Hermes" : "You";
  const animationClass = turn.id === animateId ? " is-new" : "";
  const actions = assistant
    ? `<div class="message-actions" aria-label="Response actions">
        <button class="message-action" type="button" data-message-action="copy" data-turn-id="${escapeHtml(turn.id)}" aria-label="Copy response" title="Copy response">${icon("copy")}</button>
        <button class="message-action" type="button" data-message-action="retry" data-turn-id="${escapeHtml(turn.id)}" aria-label="Retry response" title="Retry response">${icon("retry")}</button>
        <button class="message-action" type="button" data-message-action="good" data-turn-id="${escapeHtml(turn.id)}" aria-label="Mark response helpful" aria-pressed="false" title="Helpful">${icon("thumb-up")}</button>
        <button class="message-action" type="button" data-message-action="bad" data-turn-id="${escapeHtml(turn.id)}" aria-label="Mark response unhelpful" aria-pressed="false" title="Not helpful">${icon("thumb-down")}</button>
      </div>`
    : "";

  return `<article class="message ${escapeHtml(turn.role)}${animationClass}" data-turn-id="${escapeHtml(turn.id)}">
    <time class="timecode" datetime="PT${index}S">${escapeHtml(turn.time)}</time>
    <span class="track-rail" aria-hidden="true"></span>
    <div class="message-content">
      <header class="message-head">
        <span class="track-label">${label}${takeNumber}<span class="turn-name">${name}</span></span>
      </header>
      <div class="message-text">${turn.blocks.map(renderBlock).join("")}</div>
      ${actions}
    </div>
    <span class="message-tail" aria-hidden="true"></span>
  </article>`;
}

function renderEmptyState() {
  return `<div class="transcript-inner">
    <section class="empty-recording" aria-labelledby="emptyTitle">
      <h3 id="emptyTitle">The tape is clear.</h3>
      <p>Start with the outcome you need. Add a file, name the boundary, or tell Hermes what must stay untouched.</p>
      <div class="prompt-starters" aria-label="Prompt starters">
        <button type="button" data-prompt-starter="Inspect this repository and tell me where to begin.">
          <span class="prompt-starter-key">Inspect</span><span>Map this repository before changing anything</span><span class="prompt-starter-arrow" aria-hidden="true">${icon("chevron")}</span>
        </button>
        <button type="button" data-prompt-starter="Turn these rough notes into a clear implementation plan.">
          <span class="prompt-starter-key">Shape</span><span>Turn rough notes into an implementation plan</span><span class="prompt-starter-arrow" aria-hidden="true">${icon("chevron")}</span>
        </button>
        <button type="button" data-prompt-starter="Review the current changes for bugs, regressions, and missing tests.">
          <span class="prompt-starter-key">Review</span><span>Check the current changes for regressions</span><span class="prompt-starter-arrow" aria-hidden="true">${icon("chevron")}</span>
        </button>
      </div>
    </section>
  </div>`;
}

function renderTranscript({ animateId = null, preserveScroll = false } = {}) {
  const session = currentSession();
  const previousScroll = elements.transcript.scrollTop;

  elements.conversationTitle.textContent = session.title;
  elements.conversationDate.textContent = session.date;
  elements.contextUsage.textContent = session.context;
  document.title = `${session.title} — Hermes`;

  elements.transcript.innerHTML = session.turns.length
    ? `<div class="transcript-inner">${session.turns
        .map((turn, index) => renderTurn(turn, index, animateId))
        .join("")}</div>`
    : renderEmptyState();

  if (preserveScroll) {
    elements.transcript.scrollTop = previousScroll;
  } else if (animateId) {
    requestAnimationFrame(() => {
      elements.transcript.scrollTop = elements.transcript.scrollHeight;
    });
  } else {
    elements.transcript.scrollTop = 0;
  }
}

function selectSession(id) {
  if (!sessions.some((session) => session.id === id)) return;
  activeSessionId = id;
  setWorkState("idle");
  renderSessionList(elements.sessionSearch.value);
  renderTranscript();
  closeSessions();
}

function startNewSession() {
  if (isGenerating) stopGeneration();
  const id = `recording-${Date.now()}`;
  sessions.unshift({
    id,
    title: "Untitled recording",
    group: "Today",
    updated: "Now",
    date: "Today · now",
    context: "0.0k",
    turns: [],
  });
  activeSessionId = id;
  elements.sessionSearch.value = "";
  renderSessionList();
  renderTranscript();
  closeSessions();
  elements.promptInput.focus();
  showToast("New recording ready.", "success");
}

function openSessions() {
  lastFocusedElement = document.activeElement;
  document.body.classList.add("sessions-open");
  elements.sessionScrim.hidden = false;
  elements.sessionsToggle.setAttribute("aria-expanded", "true");
  elements.sessionRail.setAttribute("role", "dialog");
  elements.sessionRail.setAttribute("aria-modal", "true");
  elements.topbar.inert = true;
  elements.conversation.inert = true;
  requestAnimationFrame(() => elements.sessionSearch.focus());
}

function closeSessions() {
  if (!document.body.classList.contains("sessions-open")) return;
  document.body.classList.remove("sessions-open");
  elements.sessionScrim.hidden = true;
  elements.sessionsToggle.setAttribute("aria-expanded", "false");
  elements.sessionRail.removeAttribute("role");
  elements.sessionRail.removeAttribute("aria-modal");
  elements.topbar.inert = false;
  elements.conversation.inert = false;
  lastFocusedElement?.focus?.();
}

function setWorkState(state, message = "") {
  const title = elements.workStrip.querySelector(".work-strip-title");
  const stages = [...elements.workStages.children];
  stages.forEach((stage) => stage.classList.remove("is-complete", "is-current"));

  if (state === "idle") {
    title.textContent = "Work state";
    stages.forEach((stage) => stage.classList.add("is-complete"));
    elements.workStateCopy.textContent = "Ready for your next prompt";
    return;
  }

  title.textContent = "Now working";
  const activeIndex = state === "read" ? 0 : state === "plan" ? 1 : 2;
  stages.forEach((stage, index) => {
    if (index < activeIndex) stage.classList.add("is-complete");
    if (index === activeIndex) stage.classList.add("is-current");
  });
  elements.workStateCopy.textContent = message || "Working in the local preview";
}

function autoSizeComposer() {
  elements.promptInput.style.height = "auto";
  elements.promptInput.style.height = `${Math.min(elements.promptInput.scrollHeight, 156)}px`;
}

function makeTitle(text) {
  const words = text.replace(/[^a-zA-Z0-9\s'-]/g, "").trim().split(/\s+/).slice(0, 5);
  const title = words.join(" ");
  return title.length > 38 ? `${title.slice(0, 37)}…` : title || "Untitled recording";
}

function formatTimecode(turnIndex) {
  const seconds = Math.max(0, turnIndex * 7);
  return `00:00:${String(seconds).padStart(2, "0")}`;
}

function setGenerating(next) {
  isGenerating = next;
  elements.transcript.setAttribute("aria-busy", String(next));
  elements.sendButton.hidden = next;
  elements.stopButton.hidden = !next;
  elements.attachButton.disabled = next;
  elements.voiceButton.disabled = next;
  elements.composerStatus.textContent = next
    ? "Hermes is working · Stop to interrupt"
    : "Enter to send · Shift + Enter for a new line";
}

function clearGenerationTimers() {
  generationTimers.forEach(window.clearTimeout);
  generationTimers = [];
}

function finishLocalResponse(prompt) {
  if (!isGenerating) return;
  const session = currentSession();
  const response = {
    id: `assistant-${Date.now()}`,
    role: "assistant",
    time: formatTimecode(session.turns.length),
    blocks: [
      {
        type: "paragraph",
        text: "This interface preview captured your prompt and exercised the full conversation flow. No model request was sent from this local build.",
      },
      {
        type: "cue",
        title: "Local transport completed",
        time: formatTimecode(session.turns.length + 1),
        kicker: "Integration seam",
        detail: "Connect the submit handler to the Hermes gateway to stream real tokens and tool events into this same cue track.",
        output: `Prompt retained locally\n${prompt.slice(0, 96)}${prompt.length > 96 ? "…" : ""}`,
      },
      {
        type: "paragraph",
        text: "The session, stop state, attachments, command desk, responsive rail, and transcript actions are already wired on the client side.",
      },
    ],
  };

  session.turns.push(response);
  session.context = `${(Number.parseFloat(session.context) + 0.6).toFixed(1)}k`;
  setGenerating(false);
  setWorkState("idle");
  renderTranscript({ animateId: response.id });
  renderSessionList(elements.sessionSearch.value);
  showToast("Local response recorded.", "success");
}

function runGeneration(prompt) {
  clearGenerationTimers();
  setGenerating(true);
  setWorkState("read", "Reading the active recording");
  generationTimers.push(
    window.setTimeout(() => setWorkState("plan", "Planning the response track"), 520),
    window.setTimeout(() => setWorkState("verify", "Verifying the local transport"), 1050),
    window.setTimeout(() => finishLocalResponse(prompt), 1550),
  );
}

function stopGeneration() {
  if (!isGenerating) return;
  clearGenerationTimers();
  const session = currentSession();
  const response = {
    id: `stopped-${Date.now()}`,
    role: "assistant",
    time: formatTimecode(session.turns.length),
    blocks: [
      {
        type: "paragraph",
        text: "Stopped before completion. Your prompt is still in this recording, so you can revise it or continue from here.",
      },
    ],
  };
  session.turns.push(response);
  setGenerating(false);
  setWorkState("idle");
  renderTranscript({ animateId: response.id });
  showToast("Generation stopped.");
}

function submitPrompt() {
  const prompt = elements.promptInput.value.trim();
  if (!prompt && !pendingFiles.length) {
    showToast("Write a prompt or attach a file before sending.");
    elements.promptInput.focus();
    return;
  }

  if (isGenerating) {
    showToast("Stop the current take before sending another.");
    return;
  }

  const session = currentSession();
  const attachmentNote = pendingFiles.length
    ? `\n\nAttached: ${pendingFiles.map((file) => file.name).join(", ")}`
    : "";
  const turn = {
    id: `user-${Date.now()}`,
    role: "user",
    time: formatTimecode(session.turns.length),
    blocks: [
      {
        type: "paragraph",
        text: `${prompt || "Review the attached files."}${attachmentNote}`,
      },
    ],
  };

  session.turns.push(turn);
  if (session.title === "Untitled recording") {
    session.title = makeTitle(prompt || pendingFiles[0]?.name || "Attached files");
  }
  session.updated = "Now";
  session.date = "Today · now";
  elements.promptInput.value = "";
  pendingFiles = [];
  renderAttachments();
  autoSizeComposer();
  renderSessionList(elements.sessionSearch.value);
  renderTranscript({ animateId: turn.id });
  runGeneration(prompt || "Review the attached files.");
}

function renderAttachments() {
  elements.attachmentList.innerHTML = pendingFiles
    .map(
      (file, index) => `<span class="attachment-chip">
        ${icon("file")}
        <span>${escapeHtml(file.name)}</span>
        <button type="button" data-remove-file="${index}" aria-label="Remove ${escapeHtml(file.name)}">${icon("close")}</button>
      </span>`,
    )
    .join("");
}

function transcriptPlainText() {
  const session = currentSession();
  return session.turns
    .map((turn) => `${turn.role === "assistant" ? "Hermes" : "You"}\n${turnPlainText(turn)}`)
    .join("\n\n");
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const fallback = document.createElement("textarea");
    fallback.value = text;
    fallback.setAttribute("readonly", "");
    fallback.style.position = "fixed";
    fallback.style.opacity = "0";
    document.body.append(fallback);
    fallback.select();
    document.execCommand("copy");
    fallback.remove();
  }
}

function showToast(message, tone = "default") {
  const toast = document.createElement("div");
  toast.className = `toast${tone === "success" ? " is-success" : ""}`;
  toast.innerHTML = `<p>${escapeHtml(message)}</p>`;
  elements.toastRegion.append(toast);
  const leaveTimer = window.setTimeout(() => toast.classList.add("is-leaving"), 2700);
  const removeTimer = window.setTimeout(() => toast.remove(), 2940);
  toast.addEventListener(
    "click",
    () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
      toast.remove();
    },
    { once: true },
  );
}

function openCommandDesk() {
  if (elements.commandDialog.open) return;
  lastFocusedElement = document.activeElement;
  elements.commandSearch.value = "";
  filterCommands("");
  elements.commandDialog.showModal();
  requestAnimationFrame(() => elements.commandSearch.focus());
}

function closeCommandDesk() {
  if (!elements.commandDialog.open) return;
  elements.commandDialog.close();
  lastFocusedElement?.focus?.();
}

function filterCommands(query) {
  const normalized = query.trim().toLowerCase();
  elements.commandList.querySelectorAll("button").forEach((button) => {
    button.hidden = !button.textContent.toLowerCase().includes(normalized);
  });
}

function runCommand(command) {
  closeCommandDesk();
  if (command === "focus-composer") elements.promptInput.focus();
  if (command === "new-session") startNewSession();
  if (command === "open-sessions") openSessions();
  if (command === "copy-transcript") {
    copyText(transcriptPlainText());
    showToast("Transcript copied.", "success");
  }
}

function setupVoiceInput() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    showToast("Voice input isn’t available in this browser.");
    return;
  }

  if (recognition) {
    recognition.stop();
    return;
  }

  recognition = new Recognition();
  recognition.interimResults = true;
  recognition.continuous = false;
  const existing = elements.promptInput.value;
  elements.voiceButton.setAttribute("aria-pressed", "true");
  elements.voiceButton.setAttribute("aria-label", "Stop voice input");
  elements.composerStatus.textContent = "Listening · select the microphone to stop";

  recognition.addEventListener("result", (event) => {
    const spoken = [...event.results].map((result) => result[0].transcript).join("");
    elements.promptInput.value = `${existing}${existing ? " " : ""}${spoken}`;
    autoSizeComposer();
  });
  recognition.addEventListener("error", () => showToast("Voice input stopped before it captured speech."));
  recognition.addEventListener("end", () => {
    recognition = null;
    elements.voiceButton.setAttribute("aria-pressed", "false");
    elements.voiceButton.setAttribute("aria-label", "Start voice input");
    elements.composerStatus.textContent = "Enter to send · Shift + Enter for a new line";
    elements.promptInput.focus();
  });
  recognition.start();
}

elements.sessionList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-session-id]");
  if (button) selectSession(button.dataset.sessionId);
});

elements.sessionSearch.addEventListener("input", () =>
  renderSessionList(elements.sessionSearch.value),
);
elements.newSessionButton.addEventListener("click", startNewSession);
elements.sessionsToggle.addEventListener("click", openSessions);
elements.railClose.addEventListener("click", closeSessions);
elements.sessionScrim.addEventListener("click", closeSessions);

elements.transcript.addEventListener("click", async (event) => {
  const starter = event.target.closest("[data-prompt-starter]");
  if (starter) {
    elements.promptInput.value = starter.dataset.promptStarter;
    autoSizeComposer();
    elements.promptInput.focus();
    return;
  }

  const action = event.target.closest("[data-message-action]");
  if (!action) return;
  const turn = currentSession().turns.find((item) => item.id === action.dataset.turnId);
  if (!turn) return;

  if (action.dataset.messageAction === "copy") {
    await copyText(turnPlainText(turn));
    showToast("Response copied.", "success");
  }

  if (action.dataset.messageAction === "retry") {
    if (isGenerating) {
      showToast("Stop the current take before retrying.");
    } else {
      runGeneration("Retry the previous response.");
    }
  }

  if (["good", "bad"].includes(action.dataset.messageAction)) {
    const siblingActions = action.parentElement.querySelectorAll('[data-message-action="good"], [data-message-action="bad"]');
    siblingActions.forEach((button) => button.setAttribute("aria-pressed", String(button === action)));
    showToast(action.dataset.messageAction === "good" ? "Marked helpful." : "Feedback noted.", "success");
  }
});

elements.composer.addEventListener("submit", (event) => {
  event.preventDefault();
  submitPrompt();
});

elements.promptInput.addEventListener("input", autoSizeComposer);
elements.promptInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
    event.preventDefault();
    submitPrompt();
  }
});

elements.stopButton.addEventListener("click", stopGeneration);
elements.attachButton.addEventListener("click", () => elements.fileInput.click());
elements.fileInput.addEventListener("change", () => {
  pendingFiles = [...pendingFiles, ...elements.fileInput.files].slice(0, 6);
  elements.fileInput.value = "";
  renderAttachments();
  showToast(`${pendingFiles.length} ${pendingFiles.length === 1 ? "file" : "files"} ready to attach.`, "success");
});
elements.attachmentList.addEventListener("click", (event) => {
  const remove = event.target.closest("[data-remove-file]");
  if (!remove) return;
  pendingFiles.splice(Number(remove.dataset.removeFile), 1);
  renderAttachments();
});
elements.voiceButton.addEventListener("click", setupVoiceInput);

elements.modelSelect.addEventListener("change", () => {
  showToast(`Preview label set to ${elements.modelSelect.value}. No backend request will be sent.`, "success");
});

elements.copyTranscriptButton.addEventListener("click", async () => {
  await copyText(transcriptPlainText());
  showToast("Transcript copied.", "success");
});
elements.conversationMenuButton.addEventListener("click", openCommandDesk);
elements.commandButton.addEventListener("click", openCommandDesk);
elements.commandSearch.addEventListener("input", () => filterCommands(elements.commandSearch.value));
elements.commandList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-command]");
  if (button) runCommand(button.dataset.command);
});
elements.commandDialog.addEventListener("click", (event) => {
  if (event.target === elements.commandDialog) closeCommandDesk();
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openCommandDesk();
  }
  if (event.key === "Escape") {
    closeSessions();
    closeCommandDesk();
  }
  if (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey) {
    const target = event.target;
    const isTyping = target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement;
    if (!isTyping && !elements.commandDialog.open) {
      event.preventDefault();
      elements.promptInput.focus();
    }
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 900) closeSessions();
});

renderSessionList();
renderTranscript();
setWorkState("idle");
autoSizeComposer();
