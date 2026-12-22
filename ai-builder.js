const aiBuilderCopy = {
    de: {
        title: "AI Server Builder",
        noServer: "Wähle zuerst einen Discord-Server aus.",
        noBot: "RuleMaster ist noch nicht auf diesem Server. Lade den Bot ein, bevor du einen Plan erstellst.",
        intro: "Beschreibe, was du brauchst. RuleMaster zeigt dir einen prüfbaren Plan; erstellt wird erst nach deiner Bestätigung.",
        transparency: "Ich zeige Fortschritt, Annahmen und Berechtigungsentscheidungen – keine verborgenen internen Gedankengänge.",
        ask: "Was für einen Discord-Server möchtest du erstellen?",
        answerClarification: "Beantworte die Rückfragen oder ergänze noch Wünsche.",
        change: "Was soll am aktuellen Plan geändert werden?",
        start: "Senden",
        continue: "Senden",
        revise: "Senden",
        language: "Sprache des Plans",
        languageHint: "Neue Entwürfe und Antworten werden in dieser Sprache erstellt.",
        german: "Deutsch",
        english: "Englisch",
        working: "RuleMaster arbeitet an deinem Plan …",
        connecting: "Verbinde mit dem KI-Dienst (beim kostenlosen Host kann der Kaltstart dauern)",
        generating: "Erstelle einen Serverentwurf",
        validating: "Prüfe Rollen, Kanäle und Berechtigungen",
        clarifying: "Prüfe, ob wichtige Angaben fehlen",
        ready: "Vorschau bereit",
        applying: "Prüfe Serverzugriff und Limits",
        creating: "Erstelle den bestätigten Serverplan",
        error: "Der Vorgang ist fehlgeschlagen: ",
        readyMessage: "Der Plan ist fertig. Prüfe Rollen, Kategorien, Kanäle und @everyone-Rechte rechts. Du kannst Änderungen anfordern oder den Plan bestätigen.",
        clarificationIntro: "Damit ich passend planen kann, brauche ich noch:",
        contextTooLong: "Die Angaben sind zu lang für eine einzelne KI-Anfrage. Bitte fasse deine Wünsche kürzer zusammen.",
        clarificationAnswerTooLong: "Bitte fasse diese Ergänzung auf höchstens 1.800 Zeichen zusammen.",
        role: "Rollen",
        category: "Kategorien",
        channel: "Kanäle",
        allows: "Erlaubt",
        denies: "Verweigert",
        noPermissions: "Keine zusätzlichen Rechte",
        assumptions: "Annahmen",
        designDecisions: "Warum dieser Aufbau?",
        warnings: "Warnungen",
        detailedPlan: "Vollständigen Plan anzeigen",
        confirm: "Plan bestätigen und erstellen",
        conflicts: "Vorhandene Elemente",
        conflictIntro: "Wähle für jeden Namenskonflikt ausdrücklich eine Aktion. Nicht aufgeführte Inhalte bleiben unverändert.",
        chooseAction: "Aktion auswählen",
        keepExisting: "Behalten (unverändert)",
        editExisting: "Bearbeiten (Inhalt bleibt erhalten)",
        deleteAndReplace: "Löschen und neu erstellen",
        incompatibleConflict: "Der vorhandene Elementtyp passt nicht zum Plan. Bearbeiten oder Behalten ist nicht verfügbar.",
        managedRoleConflict: "Diese Rolle wird von einer Discord-Integration verwaltet. Nur Behalten ist möglich; Rechte müssen in den Integrationseinstellungen geändert werden.",
        roleHierarchyConflict: "Die höchste RuleMaster-Rolle muss über dieser Rolle stehen, damit RuleMaster sie bearbeiten oder ersetzen kann.",
        chooseAllActions: "Bitte wähle für jeden aufgeführten Konflikt eine Aktion.",
        destructiveConfirm: "Du hast Löschen und neu erstellen gewählt. Kanäle können ihre Nachrichten verlieren, Rollen ihre Zuweisungen und Kategorien können ihre Zuordnungen verlieren. Fortfahren?",
        cancel: "Plan verwerfen",
        cancelConfirm: "Diesen Plan wirklich verwerfen?",
        created: (result) => {
            const count = (items) => Object.values(items || {}).reduce((total, names) => total + names.length, 0);
            const details = [];
            if (count(result.updated)) details.push(`${count(result.updated)} bearbeitet`);
            if (count(result.deleted)) details.push(`${count(result.deleted)} gelöscht`);
            if (count(result.kept)) details.push(`${count(result.kept)} beibehalten`);
            const created = result.created || {};
            return `Servererstellung abgeschlossen: ${created.roles?.length || 0} Rollen, ${created.categories?.length || 0} Kategorien und ${created.channels?.length || 0} Kanäle erstellt${details.length ? `; ${details.join("; ")}` : ""}.`;
        },
        cancelled: "Plan verworfen. Es wurde nichts erstellt.",
        selectServer: "Server auswählen",
        selected: "Server",
        pending: "Vorschau läuft in 10 Minuten ab.",
        analyze: "Server analysieren",
        analyzing: "Analysiere Serverstruktur …",
        analysisSummary: "Zusammenfassung",
        findings: "Befunde",
        recommendations: "Empfehlungen",
        severity: { high: "Hoch", medium: "Mittel", low: "Niedrig", info: "Info" },
        useSuggestion: "Vorschlag übernehmen",
        suggestionAdded: "Vorschlag hinzugefügt",
        clearSuggestions: "Vorschläge leeren",
        snapshotTitle: "Aktueller Server-Snapshot",
        snapshotHint: "Das hat der Bot gelesen (keine Nachrichten/Mitglieder).",
        snapshotRoles: "Rollen",
        snapshotCategories: "Kategorien",
        snapshotChannels: "Kanäle",
        createFixPlan: "Fix-Plan aus Vorschlägen erstellen",
        saveSetup: "Dieses Setup speichern",
        savedSetup: "Setup gespeichert. RuleMaster nutzt es als Referenz.",
        saveSetupError: "Setup konnte nicht gespeichert werden: ",
        styleLabel: "Server-Stil",
        styleHint: "Beeinflusst Analyse und Plan-Vorschläge.",
        styles: {
            clean: { name: "Clean", description: "Klar, minimal und übersichtlich." },
            studio: { name: "Studio", description: "Strukturiert für Teams, Projekte und Produktion." },
            community: { name: "Community", description: "Offen und einladend für Mitglieder und Diskussionen." },
            support: { name: "Support", description: "Fokussiert auf Hilfe, Tickets und klare Abläufe." }
        },
        noAnalysis: "Noch keine Analyse. Beschreibe deinen Server und starte die Analyse.",
        analysisError: "Analyse fehlgeschlagen: ",
        recommendedChanges: "Empfohlene Änderungen zum Übernehmen:"
    },
    en: {
        title: "AI Server Builder",
        noServer: "Select a Discord server first.",
        noBot: "RuleMaster is not in this server yet. Invite the bot before creating a plan.",
        intro: "Describe what you need. RuleMaster will show a reviewable plan; nothing is created until you confirm.",
        transparency: "I show progress, assumptions, and permission decisions—not hidden internal reasoning.",
        ask: "What kind of Discord server do you want to create?",
        answerClarification: "Answer the follow-up questions or add any other preferences.",
        change: "What should change in the current plan?",
        start: "Send",
        continue: "Send",
        revise: "Send",
        language: "Plan language",
        languageHint: "New drafts and replies will use this language.",
        german: "German",
        english: "English",
        working: "RuleMaster is working on your plan …",
        connecting: "Connecting to the AI service (a free host may need to wake up)",
        generating: "Drafting the server plan",
        validating: "Checking roles, channels, and permissions",
        clarifying: "Checking whether important details are missing",
        ready: "Preview ready",
        applying: "Checking server access and limits",
        creating: "Creating the confirmed server plan",
        error: "The request failed: ",
        readyMessage: "The plan is ready. Review roles, categories, channels, and @everyone permissions. Request changes or confirm it.",
        clarificationIntro: "To plan this well, I need a little more detail:",
        contextTooLong: "These details are too long for one AI request. Please summarize your requirements more briefly.",
        clarificationAnswerTooLong: "Please keep this follow-up under 1,800 characters.",
        role: "Roles",
        category: "Categories",
        channel: "Channels",
        allows: "Allows",
        denies: "Denies",
        noPermissions: "No additional permissions",
        assumptions: "Assumptions",
        designDecisions: "Why this layout?",
        warnings: "Warnings",
        detailedPlan: "Show full plan",
        confirm: "Confirm and create",
        conflicts: "Existing items",
        conflictIntro: "Choose an action for each name conflict. Items not listed here will remain unchanged.",
        chooseAction: "Choose an action",
        keepExisting: "Keep (unchanged)",
        editExisting: "Edit in place (preserve content)",
        deleteAndReplace: "Delete and recreate",
        incompatibleConflict: "The existing item type does not match the plan. Editing or keeping it is unavailable.",
        managedRoleConflict: "This role is managed by a Discord integration. Only Keep is available; change its permissions in the integration settings.",
        roleHierarchyConflict: "RuleMaster's highest role must be above this role to edit or replace it.",
        chooseAllActions: "Choose an action for every listed conflict.",
        destructiveConfirm: "You chose delete and recreate. Channels may lose their messages, roles lose their assignments, and categories may leave child channels uncategorized. Continue?",
        cancel: "Discard plan",
        cancelConfirm: "Discard this plan?",
        created: (result) => {
            const count = (items) => Object.values(items || {}).reduce((total, names) => total + names.length, 0);
            const details = [];
            if (count(result.updated)) details.push(`${count(result.updated)} updated`);
            if (count(result.deleted)) details.push(`${count(result.deleted)} deleted`);
            if (count(result.kept)) details.push(`${count(result.kept)} existing items kept`);
            const created = result.created || {};
            return `Server build complete: ${created.roles?.length || 0} roles, ${created.categories?.length || 0} categories, and ${created.channels?.length || 0} channels created${details.length ? `; ${details.join("; ")}` : ""}.`;
        },
        cancelled: "Plan discarded. Nothing was created.",
        selectServer: "Select a server",
        selected: "Server",
        pending: "Preview expires in 10 minutes.",
        analyze: "Analyze server",
        analyzing: "Analyzing server structure…",
        analysisSummary: "Summary",
        findings: "Findings",
        recommendations: "Recommendations",
        severity: { high: "High", medium: "Medium", low: "Low", info: "Info" },
        useSuggestion: "Use this suggestion",
        suggestionAdded: "Suggestion added",
        clearSuggestions: "Clear suggestions",
        snapshotTitle: "Current server snapshot",
        snapshotHint: "This is what the bot read (no messages/members).",
        snapshotRoles: "Roles",
        snapshotCategories: "Categories",
        snapshotChannels: "Channels",
        createFixPlan: "Create fix plan from selected suggestions",
        saveSetup: "Save this setup as a good example",
        savedSetup: "Setup saved. RuleMaster will use it as a reference.",
        saveSetupError: "Could not save setup: ",
        styleLabel: "Server style",
        styleHint: "Influences analysis and plan suggestions.",
        styles: {
            clean: { name: "Clean", description: "Clear, minimal, and easy to scan." },
            studio: { name: "Studio", description: "Structured for teams, projects, and production." },
            community: { name: "Community", description: "Open and welcoming for members and discussion." },
            support: { name: "Support", description: "Focused on help, tickets, and clear workflows." }
        },
        noAnalysis: "No analysis yet. Describe your server and run an analysis.",
        analysisError: "Analysis failed: ",
        recommendedChanges: "Recommended changes to include:"
    }
};

if (typeof aiPendingPlan === "undefined") globalThis.aiPendingPlan = null;
if (typeof aiPendingPlanId === "undefined") globalThis.aiPendingPlanId = "";
if (typeof aiConversation === "undefined") globalThis.aiConversation = [];
if (typeof aiUiLanguage === "undefined") globalThis.aiUiLanguage = localStorage.getItem("rulemaster_ai_language") || "en";
if (typeof aiSelectedStyle === "undefined") globalThis.aiSelectedStyle = localStorage.getItem("rulemaster_ai_style") || "clean";
if (typeof aiAcceptedRecommendations === "undefined") globalThis.aiAcceptedRecommendations = [];
if (typeof aiAnalysisResult === "undefined") globalThis.aiAnalysisResult = null;
if (typeof aiLastApplied === "undefined") globalThis.aiLastApplied = null;
if (typeof aiChatSessions === "undefined") globalThis.aiChatSessions = [];
if (typeof aiActiveChatId === "undefined") globalThis.aiActiveChatId = "";

function isChatMessage(text) {
    const raw = String(text || "").trim().toLowerCase();
    if (!raw) return false;
    if (raw.startsWith("{") && raw.includes("\"roles\"")) return false; // direct plan JSON
    const unsupportedIntent = /(ban|kick|timeout|mute everyone|nuke|raid|dm|direct message|send message|mass message|browse|search the internet|google|play music|join voice|generate image|draw|hack|token|password|selfbot)/i;
    const buildIntent = /(server|role|channel|category|permission|overwrite|ticket|discord|setup|build|create|make|fix|plan|add|remove|rename|moderator|admin|staff|welcome|rules|announcement|forum|stage|voice channel|text channel)/i;
    if (unsupportedIntent.test(raw)) return true;
    if (buildIntent.test(raw)) return false;
    const chatIntent = /^(hi|hello|hey|yo|sup|hallo|moin|servus|heyho|thanks|thank you|danke|ok|okay|cool|nice|yes|no|what can you do|what do you do|who are you|help|how does this work|was kannst du|wer bist du|hilfe|wie funktioniert|ja|nein)/i;
    if (chatIntent.test(raw)) return true;
    return raw.length <= 80;
}

function aiChatsKey(guildId) { return `rulemaster_ai_chats_${guildId || "none"}`; }
function loadAiChats(guildId) {
    try { return JSON.parse(localStorage.getItem(aiChatsKey(guildId)) || "[]"); } catch { return []; }
}
function saveAiChats(guildId, sessions) {
    localStorage.setItem(aiChatsKey(guildId), JSON.stringify((sessions || []).slice(0, 20)));
}
function newAiChatSession() {
    return { id: `chat_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`, name: (aiUiLanguage === "de" ? "Neuer Chat" : "New chat"), messages: [], createdAt: Date.now(), updatedAt: Date.now() };
}
function pruneEmptyAiChats() {
    aiChatSessions = (aiChatSessions || []).filter((s) => (s.messages && s.messages.length) || s.id === aiActiveChatId && (aiConversation || []).length);
}
function ensureAiChatSession() {
    if (!selectedServer?.id) return null;
    aiChatSessions = loadAiChats(selectedServer.id).filter((s) => Array.isArray(s.messages) && s.messages.length > 0);
    let session = aiChatSessions.find((s) => s.id === aiActiveChatId);
    if (!session) {
        session = newAiChatSession();
        aiActiveChatId = session.id;
        aiConversation = [];
        return session; // don't save until a message exists
    }
    aiActiveChatId = session.id;
    aiConversation = Array.isArray(session.messages) ? session.messages : [];
    return session;
}
function persistAiChat() {
    if (!selectedServer?.id) return;
    let session = aiChatSessions.find((s) => s.id === aiActiveChatId);
    if (!session) {
        session = { id: aiActiveChatId || `chat_${Date.now()}`, name: (aiUiLanguage === "de" ? "Neuer Chat" : "New chat"), messages: [], createdAt: Date.now(), updatedAt: Date.now() };
        aiActiveChatId = session.id;
        aiChatSessions.unshift(session);
    }
    session.messages = aiConversation.slice(-60);
    session.updatedAt = Date.now();
    if ((!session.name || session.name === "New chat" || session.name === "Neuer Chat") && aiConversation[0]?.text) {
        const first = aiConversation[0].text.replace(/\s+/g, " ").trim();
        session.name = first.slice(0, 42) + (first.length > 42 ? "?" : "");
    }
    aiChatSessions = aiChatSessions.filter((s) => Array.isArray(s.messages) && s.messages.length > 0);
    saveAiChats(selectedServer.id, aiChatSessions);
}
async function maybeNameAiChat() {
    if (!selectedServer?.id) return;
    const session = aiChatSessions.find((s) => s.id === aiActiveChatId);
    if (!session || session.namedByAi || aiConversation.length < 2) return;
    session.namedByAi = true;
    try {
        const firstUser = aiConversation.find((m) => m.role === "user")?.text || "";
        const result = await apiFetch(`/api/servers/${encodeURIComponent(selectedServer.id)}/ai/chat`, {
            method: "POST",
            body: JSON.stringify({ message: `Create a short chat title (3-6 words) that describes this exact request. Return ONLY the title, no quotes. Request: ${firstUser.slice(0, 160)}`, language: aiUiLanguage })
        });
        if (result?.reply) {
            let name = String(result.reply).replace(/["#\n\r`*]/g, " ").replace(/\s+/g, " ").trim();
            name = name.replace(/^(title|chat title|titel|chat-titel)\s*:\s*/i, "").trim();
            const bad = /^(ai discord server builder|discord server builder|rulemaster ai|new chat|neuer chat)$/i.test(name);
            if (name && !bad) session.name = name.slice(0, 48);
        }
        saveAiChats(selectedServer.id, aiChatSessions.filter((s) => Array.isArray(s.messages) && s.messages.length > 0));
        renderAiChatList();
    } catch { /* ignore */ }
}

function getAiBuilderCopy() {
    return aiBuilderCopy[aiUiLanguage] || aiBuilderCopy.en;
}

function renderAiChatList() {
    const select = document.getElementById("aiChatSelect");
    if (!select) return;
    select.innerHTML = "";
    const sessions = (aiChatSessions || []).filter((s) => Array.isArray(s.messages) && s.messages.length > 0);
    const active = sessions.find((s) => s.id === aiActiveChatId);
    if (!active) {
        const option = document.createElement("option");
        option.value = aiActiveChatId || "new";
        option.textContent = aiUiLanguage === "de" ? "Neuer Chat" : "New chat";
        option.selected = true;
        select.appendChild(option);
    }
    if (!sessions.length && !active) return;
    for (const session of sessions.slice(0, 20)) {
        const option = document.createElement("option");
        option.value = session.id;
        option.textContent = session.name || "Chat";
        option.selected = session.id === aiActiveChatId;
        select.appendChild(option);
    }
}

function switchAiChat(chatId) {
    const session = aiChatSessions.find((s) => s.id === chatId);
    if (!session) return;
    // drop current empty session from memory
    aiChatSessions = aiChatSessions.filter((s) => (Array.isArray(s.messages) && s.messages.length > 0) || s.id === session.id);
    aiActiveChatId = session.id;
    aiConversation = Array.isArray(session.messages) ? session.messages : [];
    if (selectedServer?.id) saveAiChats(selectedServer.id, aiChatSessions.filter((s) => Array.isArray(s.messages) && s.messages.length > 0));
    renderAiConversation();
    renderAiChatList();
}

function startNewAiChat() {
    if (!selectedServer?.id) return;
    aiChatSessions = aiChatSessions.filter((s) => Array.isArray(s.messages) && s.messages.length > 0);
    const session = newAiChatSession();
    aiActiveChatId = session.id;
    aiConversation = [];
    saveAiChats(selectedServer.id, aiChatSessions);
    renderAiConversation();
    renderAiChatList();
}

function renderAiConversation() {
    const messages = document.getElementById("aiMessages");
    if (!messages) return;
    messages.replaceChildren();

    for (const message of aiConversation) {
        const article = document.createElement("article");
        article.className = `ai-message ai-message-${message.role}`;
        const label = document.createElement("strong");
        label.textContent = message.role === "user"
            ? (currentUser?.global_name || currentUser?.username || "You")
            : "RuleMaster";
        const body = document.createElement("p");
        body.textContent = message.text;
        article.append(label, body);
        messages.appendChild(article);
    }
    messages.scrollTop = messages.scrollHeight;
}

function addAiMessage(role, text) {
    aiConversation.push({ role, text });
    renderAiConversation();
    persistAiChat();
    if (role === "assistant") maybeNameAiChat();
}

function renderStyleOptionActions(questionsText) {
    const messages = document.getElementById("aiMessages");
    if (!messages) return;
    const text = String(questionsText || "");
    if (!/style/i.test(text) || !/(1\)|2\)|3\)|Clean Minimal|Modern Premium|Tech\/Cyber)/i.test(text)) return;
    const wrap = document.createElement("div");
    wrap.className = "ai-plan-actions ai-style-options";
    const options = [
        { label: "1 Clean Minimal", value: "Use style 1) Clean Minimal. Apply it to my server structure I provided and keep permissions/order the same." },
        { label: "2 Modern Premium", value: "Use style 2) Modern Premium, toned down (emojis only on categories and important channels like welcome, rules, announcements, support/tickets). Apply it to my server structure I provided and keep permissions/order the same." },
        { label: "3 Tech/Cyber", value: "Use style 3) Tech/Cyber. Apply it to my server structure I provided and keep permissions/order the same." }
    ];
    for (const opt of options) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn-ghost";
        btn.textContent = opt.label;
        btn.addEventListener("click", () => { wrap.remove(); quickSubmitAiMessage(opt.value); });
        wrap.appendChild(btn);
    }
    const custom = document.createElement("button");
    custom.type = "button";
    custom.className = "btn btn-ghost";
    custom.textContent = aiUiLanguage === "de" ? "Eigener Stil / Ändern" : "Custom style / Edit";
    custom.addEventListener("click", () => {
        const input = document.getElementById("aiInput");
        if (input) { input.focus(); input.placeholder = aiUiLanguage === "de" ? "Beschreibe deinen Stil oder was geändert werden soll..." : "Describe your style or what should be changed..."; }
    });
    wrap.appendChild(custom);
    const cancel = document.createElement("button");
    cancel.type = "button";
    cancel.className = "btn btn-ghost";
    cancel.textContent = aiUiLanguage === "de" ? "Abbrechen" : "Cancel";
    cancel.addEventListener("click", () => { wrap.remove(); addAiMessage("assistant", aiUiLanguage === "de" ? "Abgebrochen. Du kannst eine neue Anfrage senden." : "Cancelled. You can send a new request."); aiDraftContext = []; aiClarificationRound = 0; });
    wrap.appendChild(cancel);
    messages.appendChild(wrap);
    messages.scrollTop = messages.scrollHeight;
}

async function quickSubmitAiMessage(text) {
    const input = document.getElementById("aiInput");
    if (input) input.value = text;
    const form = document.getElementById("aiForm");
    if (form) form.requestSubmit();
}

function renderAiActivity(stage) {
    const activity = document.getElementById("aiActivity");
    const steps = document.getElementById("aiSteps");
    if (!activity || !steps) return;
    const copy = getAiBuilderCopy();
    const isAnalyze = stage === "analyzing" || stage === "analysis_connecting";
    const stages = isAnalyze ? ["connecting", "analyzing"] : ["connecting", "generating", "clarifying", "validating"];
    const labels = {
        connecting: copy.connecting,
        generating: copy.generating,
        clarifying: copy.clarifying,
        validating: copy.validating,
        applying: copy.applying,
        creating: copy.creating,
        analyzing: copy.analyzing
    };
    const activeIndex = stages.indexOf(stage === "analysis_connecting" ? "connecting" : stage);
    const completeCount = ["ready", "applying", "creating", "completed", "analysis_ready"].includes(stage)
        ? stages.length
        : Math.max(activeIndex, 0);
    activity.textContent = labels[stage === "analysis_connecting" ? "connecting" : stage] || copy.working;
    activity.hidden = false;
    steps.hidden = false;
    steps.innerHTML = stages.map((name, index) => `
        <li class="${index < completeCount ? "done" : ""} ${name === (stage === "analysis_connecting" ? "connecting" : stage) ? "active" : ""}">
            ${escapeHtml(labels[name] || name)}
        </li>`).join("");
}

function renderAiPlan(result) {
    aiCurrentPlan = result;
    const panel = document.getElementById("aiPlanPanel");
    if (!panel) return;
    const copy = getAiBuilderCopy();
    const plan = result.plan;
    const preview = result.preview || {};
    const permissionLines = (item) => (item.overwrites || []).map((overwrite) => {
        const changes = [];
        if (overwrite.allow?.length) changes.push(`${copy.allows}: ${overwrite.allow.join(", ")}`);
        if (overwrite.deny?.length) changes.push(`${copy.denies}: ${overwrite.deny.join(", ")}`);
        return changes.length
            ? `<li><code>${escapeHtml(overwrite.targetRoleKey)}</code> — ${escapeHtml(changes.join("; "))}</li>`
            : "";
    }).filter(Boolean).join("");
    const rolesHtml = (plan.roles || []).map((role) => `
        <li><strong>${escapeHtml(role.name)}</strong>
            <span class="ai-muted">${escapeHtml((role.permissions || []).join(", ") || copy.noPermissions)}</span>
        </li>`).join("");
    const categoriesHtml = (plan.categories || []).map((category) => `
        <details class="ai-plan-item" open>
            <summary>${escapeHtml(category.name)}</summary>
            <ul class="ai-permission-list">${permissionLines(category) || `<li>${escapeHtml(copy.noPermissions)}</li>`}</ul>
        </details>`).join("");
    const channelsHtml = (plan.channels || []).map((channel) => {
        const category = (plan.categories || []).find((item) => item.key === channel.categoryKey);
        const categoryName = category ? category.name : (aiUiLanguage === "de" ? "Ohne Kategorie" : "Uncategorized");
        return `
            <details class="ai-plan-item">
                <summary>${escapeHtml(channel.name)} <span class="ai-muted">· ${escapeHtml(channel.type)} · ${escapeHtml(categoryName)}</span></summary>
                <p class="ai-muted">${escapeHtml(channel.topic || "")}</p>
                <ul class="ai-permission-list">${permissionLines(channel) || `<li>${escapeHtml(copy.noPermissions)}</li>`}</ul>
            </details>`;
    }).join("");
    const newcomer = preview.first_five_minutes;
    const designDecisions = preview.design_decisions || [];
    const warnings = [...(preview.warnings || []), ...(result.warnings || [])];
    const totalPlanItems = (plan.roles?.length || 0) + (plan.categories?.length || 0) + (plan.channels?.length || 0);
    const minimalFixPlan = totalPlanItems > 0 && totalPlanItems <= 8;
    const isRenameOnlyPlan = plan?.mode === "rename_only" || result?.source === "deterministic_restyle" || (Array.isArray(plan?.notes) && plan.notes.some(n => /restyle preview|rename preview/i.test(String(n))));
    const conflictsHtml = (result.conflicts || []).map((conflict) => {
        const typeLabel = conflict.kind === "role" ? copy.role :
            conflict.kind === "category" ? copy.category : copy.channel;
        const defaultAction = (isRenameOnlyPlan && conflict.canEdit) ? "edit"
            : conflict.canEdit && minimalFixPlan ? "edit"
            : conflict.canKeep ? "keep"
            : conflict.canEdit ? "edit"
            : (conflict.canDelete !== false ? "delete_replace" : "");
        const options = [
            `<option value="" ${defaultAction ? "" : "selected"}>${escapeHtml(copy.chooseAction)}</option>`,
            ...(conflict.canKeep ? [`<option value="keep" ${defaultAction === "keep" ? "selected" : ""}>${escapeHtml(copy.keepExisting)}</option>`] : []),
            ...(conflict.canEdit ? [`<option value="edit" ${defaultAction === "edit" ? "selected" : ""}>${escapeHtml(copy.editExisting)}</option>`] : []),
            ...(conflict.canDelete !== false ? [`<option value="delete_replace" ${defaultAction === "delete_replace" ? "selected" : ""}>${escapeHtml(copy.deleteAndReplace)}</option>`] : [])
        ].join("");
        const restrictionMessage = conflict.restrictionReason === "managed_role"
            ? copy.managedRoleConflict
            : conflict.restrictionReason === "role_hierarchy" ? copy.roleHierarchyConflict : null;
        return `
            <label class="ai-conflict-item">
                <span><strong>${escapeHtml(typeLabel)}: ${escapeHtml(conflict.name)}</strong>
                    <span class="ai-muted"> · ${escapeHtml(conflict.existingName)}</span></span>
                <select required data-conflict-id="${escapeHtml(conflict.id)}">${options}</select>
                ${restrictionMessage
                    ? `<span class="ai-muted">${escapeHtml(restrictionMessage)}</span>`
                    : !conflict.canKeep && !conflict.canEdit ? `<span class="ai-muted">${escapeHtml(copy.incompatibleConflict)}</span>` : ""}
            </label>`;
    }).join("");

    const conflictDefaults = (result.conflicts || []).map((conflict) => {
        const action = (isRenameOnlyPlan && conflict.canEdit) ? "edit"
            : conflict.canEdit && minimalFixPlan ? "edit"
            : conflict.canKeep ? "keep"
            : conflict.canEdit ? "edit"
            : (conflict.canDelete !== false ? "delete_replace" : "");
        return { ...conflict, action };
    });
    const willEdit = conflictDefaults.filter((c) => c.action === "edit");
    const willDelete = conflictDefaults.filter((c) => c.action === "delete_replace");
    const willKeep = conflictDefaults.filter((c) => c.action === "keep");
    const newItems = [];
    for (const role of (plan.roles || [])) if (!(result.conflicts || []).some((c) => c.kind === "role" && c.key === role.key)) newItems.push(`Role: ${role.name}`);
    for (const category of (plan.categories || [])) if (!(result.conflicts || []).some((c) => c.kind === "category" && c.key === category.key)) newItems.push(`Category: ${category.name}`);
    for (const channel of (plan.channels || [])) if (!(result.conflicts || []).some((c) => c.kind === "channel" && c.key === channel.key)) newItems.push(`Channel: #${channel.name}`);
    const isRestylePreview = result?.source === "deterministic_restyle" || (Array.isArray(plan?.notes) && plan.notes.some(n => /restyle preview/i.test(String(n))));
    const changeSummary = isRestylePreview ? `
        <div class="ai-rationale"><strong>${escapeHtml(aiUiLanguage === "de" ? "Umbenennungs-Vorschau (nur Stil)" : "Rename preview (style only)")}</strong>
            <ul>
                <li>${escapeHtml(aiUiLanguage === "de" ? "Alle bestehenden Kategorien/Kanäle werden umbenannt (gleiche Reihenfolge, gleiche Struktur)." : "All existing categories/channels will be renamed (same order, same structure).")}</li>
                <li>${escapeHtml(aiUiLanguage === "de" ? "Keine neuen Elemente, keine Löschungen, keine Duplikate." : "No new items, no deletions, no duplicates.")}</li>
                <li>${escapeHtml(aiUiLanguage === "de" ? "Berechtigungen/Overwrites bleiben gleich." : "Permissions/overwrites stay the same.")}</li>
            </ul>
            <p class="ai-muted">${escapeHtml(aiUiLanguage === "de" ? "Prüfe die Namen unten. Dann bestätigen, ändern oder abbrechen." : "Review the names below. Then confirm, change, or cancel.")}</p>
        </div>` : `
        <div class="ai-rationale"><strong>${escapeHtml(aiUiLanguage === "de" ? "Geplante Änderungen" : "Planned changes")}</strong>
            <ul>
                <li>${escapeHtml((aiUiLanguage === "de" ? "Bearbeiten: " : "Edit: ") + (willEdit.length ? willEdit.map((c) => c.name).join(", ") : (aiUiLanguage === "de" ? "keine" : "none")))}</li>
                <li>${escapeHtml((aiUiLanguage === "de" ? "Neu erstellen: " : "Create new: ") + (newItems.length ? newItems.join(", ") : (aiUiLanguage === "de" ? "keine" : "none")))}</li>
                <li>${escapeHtml((aiUiLanguage === "de" ? "Löschen/neu erstellen: " : "Delete/recreate: ") + (willDelete.length ? willDelete.map((c) => c.name).join(", ") : (aiUiLanguage === "de" ? "keine" : "none")))}</li>
                <li>${escapeHtml((aiUiLanguage === "de" ? "Unverändert lassen: " : "Keep unchanged: ") + (willKeep.length ? willKeep.map((c) => c.name).join(", ") : (aiUiLanguage === "de" ? "keine" : "none")))}</li>
            </ul>
            <p class="ai-muted">${escapeHtml(aiUiLanguage === "de" ? "Prüfe die Auswahl unten vor dem Bestätigen." : "Review the selections below before confirming.")}</p>
        </div>`;

    panel.innerHTML = `
        <div class="ai-plan-heading">
            <div>
                <p class="eyebrow">${escapeHtml(copy.selected)}: ${escapeHtml(selectedServer?.name || "")}</p>
                <h3>${escapeHtml(plan.summary || (aiUiLanguage === "de" ? "Serverplan" : "Server plan"))}</h3>
            </div>
            <span class="ai-plan-state">${escapeHtml(copy.pending)}</span>
        </div>
        <div class="ai-counts">
            <span>${(plan.roles || []).length} ${escapeHtml(copy.role)}</span>
            <span>${(plan.categories || []).length} ${escapeHtml(copy.category)}</span>
            <span>${(plan.channels || []).length} ${escapeHtml(copy.channel)}</span>
        </div>
        ${newcomer?.channel && newcomer?.action ? `<div class="ai-rationale"><strong>${escapeHtml(aiUiLanguage === "de" ? "Einstieg" : "Newcomer start")}</strong><p>#${escapeHtml(newcomer.channel)} — ${escapeHtml(newcomer.action)}</p></div>` : ""}
        ${preview.assumption ? `<div class="ai-rationale"><strong>${escapeHtml(copy.assumptions)}</strong><p>${escapeHtml(preview.assumption)}</p></div>` : ""}
        ${designDecisions.length ? `<div class="ai-rationale"><strong>${escapeHtml(copy.designDecisions)}</strong><ul>${designDecisions.map((decision) => `<li>${escapeHtml(decision)}</li>`).join("")}</ul></div>` : ""}
        ${warnings.length ? `<div class="ai-warning"><strong>${escapeHtml(copy.warnings)}</strong><ul>${warnings.map((warning) => `<li>${escapeHtml(warning)}</li>`).join("")}</ul></div>` : ""}
        ${changeSummary}
        ${((result.conflicts || []).length && !isRenameOnlyPlan) ? `<section class="ai-warning ai-conflict-list"><strong>${escapeHtml(copy.conflicts)}</strong><p>${escapeHtml(copy.conflictIntro)}</p>${conflictsHtml}</section>` : ""}
        <details class="ai-plan-section" open><summary>${escapeHtml(copy.role)}</summary><ul class="ai-role-list">${rolesHtml || `<li>${escapeHtml(copy.noPermissions)}</li>`}</ul></details>
        <details class="ai-plan-section" open><summary>${escapeHtml(copy.category)}</summary>${categoriesHtml || `<p class="ai-muted">—</p>`}</details>
        <details class="ai-plan-section" open><summary>${escapeHtml(copy.channel)}</summary>${channelsHtml || `<p class="ai-muted">—</p>`}</details>
        <details class="ai-plan-json"><summary>${escapeHtml(copy.detailedPlan)}</summary><pre>${escapeHtml(JSON.stringify(plan, null, 2))}</pre></details>
        <div class="ai-plan-actions">
            <button type="button" class="btn btn-discord-sm" id="aiConfirmPlan">${escapeHtml(copy.confirm)}</button>
            <button type="button" class="btn btn-ghost" id="aiExplainPlan">${escapeHtml(aiUiLanguage === "de" ? "Plan erkl?ren" : "Explain plan")}</button>
            <button type="button" class="btn btn-ghost" id="aiCancelPlan">${escapeHtml(copy.cancel)}</button>
        </div>`;
    const input = document.getElementById("aiInput");
    const submit = document.getElementById("aiSubmit");
    const language = document.getElementById("aiLanguage");
    if (input) {
        input.placeholder = copy.change;
        input.maxLength = 1000;
        input.minLength = 3;
    }
    if (submit) submit.textContent = copy.revise;
    if (language) language.value = aiUiLanguage;
    document.getElementById("aiConfirmPlan")?.addEventListener("click", confirmAiPlan);
    document.getElementById("aiExplainPlan")?.addEventListener("click", explainAiPlan);
    document.getElementById("aiCancelPlan")?.addEventListener("click", cancelAiPlan);
}

async function pollAiJob(jobId, guildId) {
    while (true) {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        const task = await apiFetch(`/api/servers/${encodeURIComponent(guildId)}/ai/jobs/${encodeURIComponent(jobId)}`);
        renderAiActivity(task.stage);
        if (task.status === "completed") return task.result;
        if (task.status === "failed") throw new Error(task.error || "The AI builder task failed.");
    }
}

async function startAiJob(endpoint, body, stage, guildId = selectedServer.id) {
    renderAiActivity(stage);
    const started = await apiFetch(endpoint, { method: "POST", body: JSON.stringify(body) });
    return pollAiJob(started.jobId, guildId);
}

async function submitAiMessage(event) {
    event.preventDefault();
    if (!selectedServer || !selectedServer.botInServer) return;
    const input = document.getElementById("aiInput");
    const submit = document.getElementById("aiSubmit");
    const language = document.getElementById("aiLanguage")?.value || "en";
    const style = document.getElementById("aiStyle")?.value || getSelectedStyle();
    const text = input?.value.trim();
    if (!text || !submit) return;

    aiUiLanguage = language;
    localStorage.setItem("rulemaster_ai_language", aiUiLanguage);
    aiSelectedStyle = style;
    localStorage.setItem("rulemaster_ai_style", getSelectedStyle());
    const copy = getAiBuilderCopy();
    const guildId = selectedServer.id;
    const revisingPlan = Boolean(aiCurrentPlan);
    const draftTurns = revisingPlan
        ? null
        : [
            ...aiDraftContext.filter((turn) => turn.role === "user"),
            { role: "user", text }
        ];
    let description = draftTurns
        ? draftTurns.map((turn, index) => {
            if (index === 0) return `Original server request:\n${turn.text}`;
            return `Additional user requirements:\n${turn.text}`;
        }).join("\n\n")
        : "";
    if (!revisingPlan && aiAcceptedRecommendations.length > 0) {
        const acceptedBlock = aiAcceptedRecommendations
            .map((item) => `- ${item.text}`)
            .join("\n");
        description = [description, `${copy.recommendedChanges}\n${acceptedBlock}`].filter(Boolean).join("\n\n");
    }
    if (description.length > 8000) {
        addAiMessage("assistant", copy.contextTooLong);
        return;
    }
    if (!revisingPlan && aiClarificationRound > 0 && text.length > 1800) {
        addAiMessage("assistant", copy.clarificationAnswerTooLong);
        return;
    }
    addAiMessage("user", text);
    input.value = "";
    input.disabled = true;
    submit.disabled = true;
    try {
        const guildPath = `/api/servers/${encodeURIComponent(guildId)}/ai`;
        const confirmIntent = /^(yes|y|yeah|yep|sure|ok|okay|confirm|apply|do it|go ahead|ja|jep|klar|mach|anwenden|bestätigen)$/i.test(text.trim());
        if (confirmIntent && aiCurrentPlan) {
            addAiMessage("assistant", aiUiLanguage === "de" ? "Alles klar — ich bestätige den aktuellen Plan." : "Okay — confirming the current plan.");
            input.disabled = false;
            submit.disabled = false;
            await confirmAiPlan();
            return;
        }
        if (confirmIntent && !aiCurrentPlan) {
            addAiMessage("assistant", aiUiLanguage === "de" ? "Es gibt gerade keinen Plan zum Bestätigen. Bitte erstelle zuerst einen Plan oder nutze den Bestätigen-Button." : "There is no plan to confirm right now. Please create a plan first, or use the Confirm button when a plan preview is shown.");
            input.disabled = false;
            submit.disabled = false;
            return;
        }
        if (!revisingPlan && aiClarificationRound === 0 && isChatMessage(text)) {
            renderAiActivity("connecting");
            const chat = await apiFetch(`${guildPath}/chat`, {
                method: "POST",
                body: JSON.stringify({ message: text, language })
            });
            if (selectedServer?.id !== guildId) return;
            renderAiActivity("ready");
            addAiMessage("assistant", chat.reply || copy.error);
            input.placeholder = copy.ask;
            return;
        }
        const result = revisingPlan
            ? await startAiJob(
                `${guildPath}/plans/${encodeURIComponent(aiCurrentPlan.planId)}/changes`,
                { changes: text, language, style: getSelectedStyle() },
                "generating",
                guildId
            )
            : await startAiJob(
                `${guildPath}/jobs`,
                {
                    description,
                    language,
                    style: getSelectedStyle(),
                    clarification_round: aiClarificationRound
                },
                "connecting",
                guildId
            );
        if (selectedServer?.id !== guildId) return;
        if (result?.clarification?.questions?.length) {
            renderAiActivity("clarifying");
            const questions = result.clarification.questions
                .map((question, index) => `${index + 1}. ${question}`)
                .join("\n");
            aiDraftContext = draftTurns;
            aiClarificationRound = Math.min(aiClarificationRound + 1, 2);
            addAiMessage("assistant", `${copy.clarificationIntro}\n${questions}`);
            renderStyleOptionActions(result.clarification.questions.join("\n"));
            const nextInput = document.getElementById("aiInput");
            const nextSubmit = document.getElementById("aiSubmit");
            if (nextInput) {
                nextInput.placeholder = copy.answerClarification;
                nextInput.minLength = 1;
                nextInput.maxLength = 1800;
            }
            if (nextSubmit) nextSubmit.textContent = copy.continue;
            return;
        }
        if (!result?.plan) throw new Error("The AI did not return a plan or follow-up questions.");
        if (!revisingPlan) {
            aiDraftContext = [];
            aiClarificationRound = 0;
        }
        aiUiLanguage = result.language || aiUiLanguage;
        localStorage.setItem("rulemaster_ai_language", aiUiLanguage);
        renderAiPlan(result);
        addAiMessage("assistant", copy.readyMessage);
    } catch (error) {
        if (selectedServer?.id === guildId) {
            renderAiActivity("failed");
            addAiMessage("assistant", `${copy.error}${error.message || error}`);
        }
    } finally {
        if (input.isConnected) input.disabled = false;
        if (submit.isConnected) submit.disabled = false;
    }
}

function explainAiPlan() {
    if (!aiCurrentPlan?.plan) return;
    const plan = aiCurrentPlan.plan;
    const conflicts = aiCurrentPlan.conflicts || [];
    const lines = [];
    const roles = plan.roles || [];
    const categories = plan.categories || [];
    const channels = plan.channels || [];
    if (roles.length) lines.push((aiUiLanguage === "de" ? "Rollen: " : "Roles: ") + roles.map((r) => `${r.name} (${(r.permissions||[]).length} perms)`).join(", "));
    if (categories.length) lines.push((aiUiLanguage === "de" ? "Kategorien: " : "Categories: ") + categories.map((c) => c.name).join(", "));
    if (channels.length) lines.push((aiUiLanguage === "de" ? "Kan?le: " : "Channels: ") + channels.map((c) => `#${c.name}`).join(", "));
    if (conflicts.length) lines.push((aiUiLanguage === "de" ? "Konflikte: " : "Conflicts: ") + conflicts.map((c) => `${c.name} (${c.kind})`).join(", "));
    lines.push(aiUiLanguage === "de" ? "Tipp: W?hle bei Fixes nur die Ziel-Items auf 'Bearbeiten' und lass den Rest auf 'Behalten'." : "Tip: for fixes, set only target items to Edit and keep everything else as Keep.");
    addAiMessage("assistant", lines.join("\n"));
}

async function confirmAiPlan() {
    if (!aiCurrentPlan || !selectedServer) return;
    const copy = getAiBuilderCopy();
    const guildId = selectedServer.id;
    const planId = aiCurrentPlan.planId;
    const confirmButton = document.getElementById("aiConfirmPlan");
    const cancelButton = document.getElementById("aiCancelPlan");
    const conflictActions = {};
    const planMode = aiCurrentPlan?.plan?.mode;
    const isRenameOnlyConfirm =
        planMode === "rename_only" ||
        aiCurrentPlan?.source === "deterministic_restyle" ||
        (Array.isArray(aiCurrentPlan?.plan?.notes) && aiCurrentPlan.plan.notes.some((n) => /restyle preview|rename preview/i.test(String(n))));
    if (isRenameOnlyConfirm) {
        for (const conflict of (aiCurrentPlan?.conflicts || [])) {
            conflictActions[conflict.id] = (conflict.canEdit ? "edit" : "keep");
        }
    } else {
        for (const select of document.querySelectorAll("[data-conflict-id]")) {
            if (!select.value) {
                addAiMessage("assistant", copy.chooseAllActions);
                return;
            }
            conflictActions[select.dataset.conflictId] = select.value;
        }
    }
    if (Object.values(conflictActions).includes("delete_replace") &&
        !window.confirm(copy.destructiveConfirm)) return;
    if (confirmButton) confirmButton.disabled = true;
    if (cancelButton) cancelButton.disabled = true;
    try {
        const result = await startAiJob(
            `/api/servers/${encodeURIComponent(guildId)}/ai/plans/${encodeURIComponent(planId)}/confirm`,
            { conflictActions },
            "applying",
            guildId
        );
        if (selectedServer?.id === guildId && aiCurrentPlan?.planId === planId) {
            const appliedPlan = aiCurrentPlan?.plan || null;
            const appliedDescription = (aiDraftContext || []).map((item) => String(item || "").trim()).filter(Boolean).join("\n\n").slice(0, 8000)
                || "Applied server setup";
            aiLastApplied = {
                guildId,
                description: appliedDescription,
                plan: appliedPlan,
                language: aiUiLanguage,
                style: getSelectedStyle(),
                acceptedRecommendations: aiAcceptedRecommendations.map((item) => item.text)
            };
            aiCurrentPlan = null;
            aiDraftContext = [];
            aiClarificationRound = 0;
            const panel = document.getElementById("aiPlanPanel");
            panel?.replaceChildren();
            addAiMessage("assistant", copy.created(result.created));
            if (panel && appliedPlan) {
                const wrap = document.createElement("div");
                wrap.className = "ai-plan-actions";
                const saveBtn = document.createElement("button");
                saveBtn.type = "button";
                saveBtn.className = "btn btn-ghost";
                saveBtn.id = "aiSaveSetup";
                saveBtn.textContent = copy.saveSetup;
                saveBtn.addEventListener("click", saveAppliedSetup);
                wrap.appendChild(saveBtn);
                panel.appendChild(wrap);
            }
        }
    } catch (error) {
        if (selectedServer?.id === guildId && aiCurrentPlan?.planId === planId) {
            if (Array.isArray(error.data?.conflicts)) {
                aiCurrentPlan.conflicts = error.data.conflicts;
                renderAiPlan(aiCurrentPlan);
            }
            addAiMessage("assistant", `${copy.error}${error.message || error}`);
        }
        if (confirmButton) confirmButton.disabled = false;
        if (cancelButton) cancelButton.disabled = false;
    }
}

async function resetAiMemory() {
    if (!selectedServer?.id) return;
    const copy = getAiBuilderCopy();
    try {
        await apiFetch(`/api/servers/${encodeURIComponent(selectedServer.id)}/ai/memory/clear`, { method: "POST", body: JSON.stringify({}) });
        addAiMessage("assistant", aiUiLanguage === "de" ? "AI-Speicher f?r diesen Server wurde gel?scht." : "AI memory for this server was cleared.");
    } catch (error) {
        addAiMessage("assistant", `${copy.error}${error.message || error}`);
    }
}

async function saveAppliedSetup() {
    const copy = getAiBuilderCopy();
    if (!selectedServer?.id || !aiLastApplied?.plan) return;
    const button = document.getElementById("aiSaveSetup");
    if (button) button.disabled = true;
    try {
        await apiFetch(`/api/servers/${encodeURIComponent(selectedServer.id)}/ai/learn`, {
            method: "POST",
            body: JSON.stringify({
                description: aiLastApplied.description,
                plan: aiLastApplied.plan,
                language: aiLastApplied.language || aiUiLanguage,
                style: aiLastApplied.style || getSelectedStyle(),
                rating: 5,
                acceptedRecommendations: aiLastApplied.acceptedRecommendations || [],
                preferences: {
                    language: aiLastApplied.language || aiUiLanguage,
                    style: aiLastApplied.style || getSelectedStyle()
                }
            })
        });
        addAiMessage("assistant", copy.savedSetup);
        if (button) button.textContent = "✓";
    } catch (error) {
        addAiMessage("assistant", `${copy.saveSetupError}${error.message || error}`);
        if (button) button.disabled = false;
    }
}

async function cancelAiPlan() {
    if (!aiCurrentPlan || !selectedServer) return;
    const copy = getAiBuilderCopy();
    const guildId = selectedServer.id;
    const planId = aiCurrentPlan.planId;
    if (!window.confirm(copy.cancelConfirm)) return;
    try {
        await apiFetch(
            `/api/servers/${encodeURIComponent(guildId)}/ai/plans/${encodeURIComponent(planId)}/cancel`,
            { method: "POST", body: JSON.stringify({}) }
        );
        if (selectedServer?.id === guildId && aiCurrentPlan?.planId === planId) {
            aiCurrentPlan = null;
            aiDraftContext = [];
            aiClarificationRound = 0;
            document.getElementById("aiPlanPanel")?.replaceChildren();
            addAiMessage("assistant", copy.cancelled);
            const input = document.getElementById("aiInput");
            const submit = document.getElementById("aiSubmit");
            if (input) {
                input.placeholder = copy.ask;
                input.maxLength = 4000;
                input.minLength = 1;
            }
            if (submit) submit.textContent = copy.start;
        }
    } catch (error) {
        if (selectedServer?.id === guildId && aiCurrentPlan?.planId === planId) {
            addAiMessage("assistant", `${copy.error}${error.message || error}`);
        }
    }
}

function getSelectedStyle() {
    const allowed = ["clean", "studio", "community", "support"];
    return allowed.includes(aiSelectedStyle) ? aiSelectedStyle : "clean";
}

function setStyle(style) {
    const allowed = ["clean", "studio", "community", "support"];
    aiSelectedStyle = allowed.includes(style) ? style : "clean";
    localStorage.setItem("rulemaster_ai_style", aiSelectedStyle);
    const input = document.getElementById("aiInput");
    const previousText = input?.value || "";
    renderAiBuilder();
    const nextInput = document.getElementById("aiInput");
    if (nextInput && previousText) {
        nextInput.value = previousText;
        nextInput.focus();
    }
}

function toggleRecommendation(id) {
    const index = aiAcceptedRecommendations.findIndex((item) => item.id === id);
    if (index >= 0) {
        aiAcceptedRecommendations.splice(index, 1);
    } else {
        const recommendation = (aiAnalysisResult?.recommendations || [])
            .map((item, itemIndex) => normalizeRecommendation(item, itemIndex))
            .find((item) => item.id === id);
        if (recommendation) {
            aiAcceptedRecommendations.push({ id: recommendation.id, text: recommendation.text, target: recommendation.target, reason: recommendation.reason });
        }
    }
    renderAiAnalysis(aiAnalysisResult);
}

function clearRecommendations() {
    aiAcceptedRecommendations = [];
    renderAiAnalysis(aiAnalysisResult);
}

function normalizeRecommendation(item, index) {
    const text = String(item?.text || item?.title || item?.recommendation || "").trim();
    const id = String(item?.id || `rec-${index}-${text.toLowerCase().slice(0, 24).replace(/[^a-z0-9]+/g, "-")}`);
    return {
        id,
        text,
        reason: String(item?.reason || ""),
        risk: String(item?.risk || ""),
        target: String(item?.target || "")
    };
}

function renderAiSnapshot(snapshot) {
    if (!snapshot || typeof snapshot !== "object") return "";
    const copy = getAiBuilderCopy();
    const roles = Array.isArray(snapshot.roles) ? snapshot.roles : [];
    const categories = Array.isArray(snapshot.categories) ? snapshot.categories : [];
    const channels = Array.isArray(snapshot.channels) ? snapshot.channels : [];
    const categoryNames = new Map(categories.map((category) => [category.id, category.name]).filter(([id, name]) => id && name));
    const list = (items, formatter) => items.length
        ? `<ul class="ai-analysis-list">${items.map((item) => `<li class="ai-analysis-item"><strong>${escapeHtml(formatter(item))}</strong></li>`).join("")}</ul>`
        : `<p class="ai-muted">-</p>`;
    const roleLabel = (role) => {
        const perms = Array.isArray(role?.permissions) ? role.permissions : [];
        const risky = perms.filter((p) => ["Administrator","ManageGuild","ManageRoles","ManageChannels","ManageWebhooks","BanMembers","KickMembers","MentionEveryone"].includes(p));
        const riskNote = risky.length ? ` ⚠ ${risky.slice(0,4).join(", ")}${risky.length > 4 ? "…" : ""}` : "";
        return `${role?.name || "Unnamed role"}${perms.length ? ` (${perms.length} perms)` : ""}${riskNote}`;
    };
    const categoryLabel = (category) => category?.name || "Unnamed category";
    const channelLabel = (channel) => {
        const type = channel?.type ? ` [${channel.type}]` : "";
        const categoryName = channel?.categoryId ? categoryNames.get(channel.categoryId) : "";
        const cat = categoryName ? ` — ${categoryName}` : "";
        const overwrites = Array.isArray(channel?.overwrites) ? channel.overwrites.length : 0;
        const ow = overwrites ? ` (${overwrites} overwrite${overwrites === 1 ? "" : "s"})` : "";
        return `#${channel?.name || "unnamed"}${type}${cat}${ow}`;
    };
    return `
        <details class="ai-analysis-block ai-snapshot-block">
            <summary><h4 style="display:inline">${escapeHtml(copy.snapshotTitle)}</h4></summary>
            <p class="ai-muted">${escapeHtml(copy.snapshotHint)}</p>
            <div class="ai-analysis-block">
                <h4>${escapeHtml(copy.snapshotRoles)} (${roles.length})</h4>
                ${list(roles, roleLabel)}
            </div>
            <div class="ai-analysis-block">
                <h4>${escapeHtml(copy.snapshotCategories)} (${categories.length})</h4>
                ${list(categories, categoryLabel)}
            </div>
            <div class="ai-analysis-block">
                <h4>${escapeHtml(copy.snapshotChannels)} (${channels.length})</h4>
                ${list(channels, channelLabel)}
            </div>
        </details>`;
}

function renderAiAnalysis(result) {
    const panel = document.getElementById("aiAnalysisPanel");
    if (!panel) return;
    const copy = getAiBuilderCopy();
    aiAnalysisResult = result || null;
    if (!result) {
        panel.innerHTML = `<p class="ai-muted">${escapeHtml(copy.noAnalysis)}</p>`;
        return;
    }

    const findings = Array.isArray(result.findings) ? result.findings : [];
    const recommendations = Array.isArray(result.recommendations) ? result.recommendations.map(normalizeRecommendation) : [];
    const styleOptions = Array.isArray(result.styleOptions) ? result.styleOptions : [];
    const acceptedIds = new Set(aiAcceptedRecommendations.map((item) => item.id));

    const findingsHtml = findings.length
        ? `<ul class="ai-analysis-list">${findings.map((finding) => {
            const severity = String(finding?.severity || "info").toLowerCase();
            const severityLabel = copy.severity?.[severity] || copy.severity?.info || severity;
            const severityClass = ["high", "medium", "low", "info"].includes(severity) ? severity : "info";
            return `
                <li class="ai-analysis-item">
                    <div class="ai-analysis-item-head">
                        <strong>${escapeHtml(finding?.title || "")}</strong>
                        <span class="ai-severity ai-severity-${severityClass}">${escapeHtml(severityLabel)}</span>
                    </div>
                    ${finding?.evidence ? `<p class="ai-muted">${escapeHtml(finding.evidence)}</p>` : ""}
                </li>`;
        }).join("")}</ul>`
        : `<p class="ai-muted">—</p>`;

    const recommendationsHtml = recommendations.length
        ? `<ul class="ai-analysis-list">${recommendations.map((recommendation) => {
            const accepted = acceptedIds.has(recommendation.id);
            const meta = [recommendation.target ? `Target: ${recommendation.target}` : "", recommendation.risk ? `Risk: ${recommendation.risk}` : ""]
                .filter(Boolean).join(" • ");
            return `
                <li class="ai-analysis-item ai-recommendation ${accepted ? "is-accepted" : ""}">
                    <div class="ai-analysis-item-head">
                        <strong>${escapeHtml(recommendation.text || "")}</strong>
                    </div>
                    ${recommendation.reason ? `<p class="ai-muted">${escapeHtml(recommendation.reason)}</p>` : ""}
                    ${meta ? `<p class="ai-muted">${escapeHtml(meta)}</p>` : ""}
                    <div class="ai-recommendation-actions">
                        <button type="button" class="btn btn-ghost ai-rec-toggle" data-rec-id="${escapeHtml(recommendation.id)}">${escapeHtml(accepted ? copy.suggestionAdded : copy.useSuggestion)}</button>
                        <button type="button" class="btn btn-ghost ai-rec-fix" data-fix-rec-id="${escapeHtml(recommendation.id)}">${escapeHtml(aiUiLanguage === "de" ? "Nur dies fixen" : "Fix this only")}</button>
                    </div>
                </li>`;
        }).join("")}</ul>`
        : `<p class="ai-muted">—</p>`;

    const styleOptionsHtml = styleOptions.length
        ? `<div class="ai-style-options">${styleOptions.map((option) => {
            const key = String(option?.style || option?.key || option?.id || "").toLowerCase();
            const selected = key && key === getSelectedStyle();
            const title = option?.title || copy.styles?.[key]?.name || key || "";
            const description = option?.description || copy.styles?.[key]?.description || "";
            return `
                <div class="ai-analysis-item ai-style-option ${selected ? "is-selected" : ""}">
                    <div class="ai-analysis-item-head">
                        <strong>${escapeHtml(title)}</strong>
                        ${selected ? `<span class="ai-muted">${escapeHtml("✓")}</span>` : ""}
                    </div>
                    ${description ? `<p class="ai-muted">${escapeHtml(description)}</p>` : ""}
                    ${key ? `<div class="ai-recommendation-actions"><button type="button" class="btn btn-ghost ai-style-pick" data-style-pick="${escapeHtml(key)}">${escapeHtml(copy.styleLabel)}</button></div>` : ""}
                </div>`;
        }).join("")}</div>`
        : "";

    panel.innerHTML = `
        <div class="ai-analysis-header">
            <h3>${escapeHtml(copy.analysisSummary)}</h3>
            <div class="ai-recommendation-actions">
                ${aiAcceptedRecommendations.length ? `<button type="button" class="btn btn-ghost" id="aiCreateFixPlan">${escapeHtml(copy.createFixPlan)}</button>` : ""}
                ${aiAcceptedRecommendations.length ? `<button type="button" class="btn btn-ghost" id="aiClearRecommendations">${escapeHtml(copy.clearSuggestions)}</button>` : ""}
                <button type="button" class="btn btn-ghost" id="aiResetMemory">${escapeHtml(aiUiLanguage === "de" ? "AI-Speicher l?schen" : "Reset AI memory")}</button>
            </div>
        </div>
        <div class="ai-analysis-summary">
            <p>${escapeHtml(result.summary || copy.noAnalysis)}</p>
        </div>
        <div class="ai-analysis-block">
            <h4>${escapeHtml(copy.findings)}</h4>
            ${findingsHtml}
        </div>
        <div class="ai-analysis-block">
            <h4>${escapeHtml(copy.recommendations)}</h4>
            ${recommendationsHtml}
        </div>
        ${styleOptionsHtml ? `<div class="ai-analysis-block"><h4>${escapeHtml(copy.styleLabel)}</h4>${styleOptionsHtml}</div>` : ""}
        ${renderAiSnapshot(result.snapshot)}`;

    panel.querySelectorAll("[data-rec-id]").forEach((button) => {
        button.addEventListener("click", () => toggleRecommendation(button.dataset.recId));
    });
    panel.querySelectorAll("[data-fix-rec-id]").forEach((button) => {
        button.addEventListener("click", () => {
            const id = button.dataset.fixRecId;
            const recommendation = (aiAnalysisResult?.recommendations || []).map(normalizeRecommendation).find((item) => item.id === id);
            if (recommendation) {
                aiAcceptedRecommendations = [{ id: recommendation.id, text: recommendation.text, target: recommendation.target, reason: recommendation.reason }];
                renderAiAnalysis(aiAnalysisResult);
                createFixPlanFromSuggestions();
            }
        });
    });
    panel.querySelectorAll("[data-style-pick]").forEach((button) => {
        button.addEventListener("click", () => setStyle(button.dataset.stylePick));
    });
    panel.querySelector("#aiClearRecommendations")?.addEventListener("click", clearRecommendations);
    panel.querySelector("#aiCreateFixPlan")?.addEventListener("click", createFixPlanFromSuggestions);
    panel.querySelector("#aiResetMemory")?.addEventListener("click", resetAiMemory);
}

async function pollAiAnalyzeJob(jobId, guildId) {
    while (true) {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        const task = await apiFetch(`/api/servers/${encodeURIComponent(guildId)}/ai/analyze/jobs/${encodeURIComponent(jobId)}`);
        const stage = task.stage === "connecting" ? "analysis_connecting" : (task.stage || "analyzing");
        renderAiActivity(stage);
        if (task.status === "completed") return task.result;
        if (task.status === "failed") throw new Error(task.error || "The AI analysis task failed.");
    }
}

async function createFixPlanFromSuggestions() {
    const copy = getAiBuilderCopy();
    if (!selectedServer?.id || !selectedServer?.botInServer) return;
    if (!aiAcceptedRecommendations.length) return;
    const input = document.getElementById("aiInput");
    const snapshot = aiAnalysisResult?.snapshot || null;
    const roleNames = Array.isArray(snapshot?.roles) ? snapshot.roles.map((r) => r?.name).filter(Boolean).slice(0, 20) : [];
    const categoryNames = Array.isArray(snapshot?.categories) ? snapshot.categories.map((c) => c?.name).filter(Boolean).slice(0, 20) : [];
    const channelNames = Array.isArray(snapshot?.channels) ? snapshot.channels.map((c) => c?.name).filter(Boolean).slice(0, 30) : [];
    const contextLines = [];
    if (roleNames.length) contextLines.push(`Existing roles: ${roleNames.join(", ")}`);
    if (categoryNames.length) contextLines.push(`Existing categories: ${categoryNames.join(", ")}`);
    if (channelNames.length) contextLines.push(`Existing channels: ${channelNames.join(", ")}`);
    const selectedDetails = (aiAnalysisResult?.recommendations || [])
        .map(normalizeRecommendation)
        .filter((rec) => aiAcceptedRecommendations.some((item) => item.id === rec.id));
    const recLines = (selectedDetails.length ? selectedDetails : aiAcceptedRecommendations).map((item) => {
        const target = item.target ? ` Target: ${item.target}.` : "";
        const reason = item.reason ? ` Reason: ${item.reason}` : (item.text ? ` ${item.text}` : "");
        return `- ${item.text || item.reason || "Recommendation"}${target}${reason}`;
    });
    const targets = [...new Set(selectedDetails.map((r) => r.target).filter(Boolean))];
    const prompt = [
        "This is an existing Discord server. Create a safe MINIMAL fix plan (not a new server).",
        "Only include the specific roles/channels/categories that must change for the accepted recommendations.",
        "Do NOT add unrelated roles/categories/channels. Do NOT rebuild the whole server.",
        "Do not delete or recreate existing items unless absolutely necessary. Prefer permission/overwrite edits by matching existing names.",
        "Use least privilege. Keep existing names/structure.",
        targets.length ? `Only change these targets if possible: ${targets.join(", ")}.` : "",
        ...contextLines,
        "",
        "Accepted recommendations:",
        ...recLines
    ].filter(Boolean).join("\n");
    if (input) {
        input.value = prompt;
        input.focus();
    }
    // Submit as a normal new plan request.
    const fakeEvent = { preventDefault() {}, currentTarget: document.getElementById("aiComposer") };
    await submitAiMessage(fakeEvent);
}

async function analyzeAiServer() {
    if (!selectedServer || !selectedServer.botInServer) return;
    const copy = getAiBuilderCopy();
    const guildId = selectedServer.id;
    const input = document.getElementById("aiInput");
    const analyzeButton = document.getElementById("aiAnalyze");
    const submit = document.getElementById("aiSubmit");
    const language = document.getElementById("aiLanguage")?.value || aiUiLanguage;
    const style = document.getElementById("aiStyle")?.value || getSelectedStyle();
    const text = input?.value.trim() || "";
    const accepted = aiAcceptedRecommendations.map((item) => `- ${item.text}`).filter(Boolean);
    const description = accepted.length
        ? [text, `${copy.recommendedChanges}\n${accepted.join("\n")}`].filter(Boolean).join("\n\n")
        : text;

    if (!description) {
        renderAiAnalysis({ summary: copy.noAnalysis, findings: [], recommendations: [], styleOptions: [] });
        return;
    }

    aiUiLanguage = language;
    localStorage.setItem("rulemaster_ai_language", aiUiLanguage);
    aiSelectedStyle = style;
    localStorage.setItem("rulemaster_ai_style", aiSelectedStyle);
    if (analyzeButton) analyzeButton.disabled = true;
    if (submit) submit.disabled = true;
    if (input) input.disabled = true;
    renderAiActivity("analysis_connecting");
    try {
        const started = await apiFetch(`/api/servers/${encodeURIComponent(guildId)}/ai/analyze/jobs`, {
            method: "POST",
            body: JSON.stringify({ description, language: aiUiLanguage, style: getSelectedStyle() })
        });
        const result = await pollAiAnalyzeJob(started.jobId, guildId);
        if (selectedServer?.id !== guildId) return;
        renderAiActivity("analysis_ready");
        renderAiAnalysis(result || { summary: "", findings: [], recommendations: [], styleOptions: [] });
    } catch (error) {
        if (selectedServer?.id === guildId) {
            renderAiActivity("failed");
            const panel = document.getElementById("aiAnalysisPanel");
            if (panel) {
                panel.innerHTML = `<p class="ai-warning">${escapeHtml(copy.analysisError)}${escapeHtml(error.message || String(error))}</p>`;
            }
        }
    } finally {
        if (analyzeButton?.isConnected) analyzeButton.disabled = false;
        if (submit?.isConnected) submit.disabled = false;
        if (input?.isConnected) input.disabled = false;
    }
}

function renderAiBuilder() {
    const copy = getAiBuilderCopy();
    pageTitle.textContent = copy.title;
    if (!selectedServer) {
        content.innerHTML = `
            <section class="card ai-empty">
                <h2>${escapeHtml(copy.noServer)}</h2>
                <button class="btn btn-discord-sm" id="aiSelectServer" type="button">${escapeHtml(copy.selectServer)}</button>
            </section>`;
        document.getElementById("aiSelectServer")?.addEventListener("click", () => navigateTo("servers"));
        return;
    }
    if (!selectedServer.botInServer) {
        content.innerHTML = `
            <section class="card ai-empty">
                <h2>${escapeHtml(copy.noBot)}</h2>
                <a class="btn btn-discord-sm" href="https://discord.com/oauth2/authorize?client_id=1554166316628320306&amp;permissions=8&amp;scope=bot%20applications.commands" target="_blank" rel="noopener">Invite RuleMaster</a>
            </section>`;
        return;
    }

    const selectedStyle = getSelectedStyle();
    const styleOptions = ["clean", "studio", "community", "support"].map((key) => {
        const style = copy.styles?.[key] || { name: key, description: "" };
        const label = style.description ? `${style.name} — ${style.description}` : style.name;
        return `<option value="${escapeHtml(key)}" ${selectedStyle === key ? "selected" : ""}>${escapeHtml(label)}</option>`;
    }).join("");

    ensureAiChatSession();

    content.innerHTML = `
        <section class="ai-builder" id="aiBuilderRoot">
            <header class="ai-builder-header">
                <div>
                    <p class="eyebrow">${escapeHtml(copy.selected)}: ${escapeHtml(selectedServer.name)}</p>
                    <h2>${escapeHtml(copy.title)}</h2>
                    <p class="muted">${escapeHtml(copy.intro)}</p>
                    <p class="ai-transparency">${escapeHtml(copy.transparency)}</p>
                </div>
            </header>
            <div class="ai-builder-grid">
                <section class="card ai-chat-panel" aria-label="AI chat">
                    <div class="ai-chat-controls">
                        <select id="aiChatSelect" aria-label="Chat history"></select>
                        <button type="button" class="btn btn-ghost" id="aiNewChat">${escapeHtml(aiUiLanguage === "de" ? "Neuer Chat" : "New chat")}</button>
                    </div>
                    <div class="ai-chat-messages" id="aiMessages" role="log" aria-live="polite"></div>
                    <section class="ai-analysis" id="aiAnalysisPanel" aria-live="polite"></section>
                    <div class="ai-activity" id="aiActivity" aria-live="polite" hidden></div>
                    <ol class="ai-stage-list" id="aiSteps" hidden></ol>
                    <form id="aiComposer" class="ai-composer" data-skip-dirty>
                        <div class="ai-language-row">
                            <label for="aiLanguage">${escapeHtml(copy.language)}</label>
                            <select id="aiLanguage">
                                <option value="de" ${aiUiLanguage === "de" ? "selected" : ""}>${escapeHtml(copy.german)}</option>
                                <option value="en" ${aiUiLanguage === "en" ? "selected" : ""}>${escapeHtml(copy.english)}</option>
                            </select>
                        </div>
                        <div class="ai-style-row">
                            <label for="aiStyle">${escapeHtml(copy.styleLabel)}</label>
                            <select id="aiStyle">${styleOptions}</select>
                        </div>
                        <p class="ai-language-hint">${escapeHtml(copy.styleHint)}</p>
                        <textarea id="aiInput" minlength="1" maxlength="${aiCurrentPlan ? 1000 : 4000}" required placeholder="${escapeHtml(aiCurrentPlan ? copy.change : aiClarificationRound ? copy.answerClarification : copy.ask)}"></textarea>
                        <div class="ai-composer-actions">
                            <button class="btn btn-ghost" id="aiAnalyze" type="button">${escapeHtml(copy.analyze)}</button>
                            <button class="btn btn-discord-sm" id="aiSubmit" type="submit">${escapeHtml(aiCurrentPlan ? copy.revise : aiClarificationRound ? copy.continue : copy.start)}</button>
                        </div>
                    </form>
                </section>
                <aside class="card ai-plan-panel" id="aiPlanPanel" aria-label="Plan preview"></aside>
            </div>
        </section>`;

    renderAiConversation();
    renderAiAnalysis(aiAnalysisResult);
    if (aiCurrentPlan) renderAiPlan(aiCurrentPlan);
    document.getElementById("aiLanguage")?.addEventListener("change", (event) => {
        const input = document.getElementById("aiInput");
        const previousText = input?.value || "";
        aiUiLanguage = event.currentTarget.value;
        localStorage.setItem("rulemaster_ai_language", aiUiLanguage);
        renderAiBuilder();
        const nextInput = document.getElementById("aiInput");
        if (nextInput) {
            nextInput.value = previousText;
            nextInput.focus();
        }
    });
    document.getElementById("aiStyle")?.addEventListener("change", (event) => {
        setStyle(event.currentTarget.value);
    });
    document.getElementById("aiAnalyze")?.addEventListener("click", analyzeAiServer);
    renderAiChatList();
    document.getElementById("aiChatSelect")?.addEventListener("change", (event) => switchAiChat(event.currentTarget.value));
    document.getElementById("aiNewChat")?.addEventListener("click", startNewAiChat);
    document.getElementById("aiComposer")?.addEventListener("submit", submitAiMessage);
    document.getElementById("aiInput")?.addEventListener("keydown", (event) => {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            document.getElementById("aiComposer")?.requestSubmit();
        }
    });
}
