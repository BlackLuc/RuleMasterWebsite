const aiBuilderCopy = {
    de: {
        title: "AI Server Builder",
        noServer: "Wähle zuerst einen Discord-Server aus.",
        noBot: "RuleMaster ist noch nicht auf diesem Server. Lade den Bot ein, bevor du einen Plan erstellst.",
        intro: "Beschreibe, was du brauchst. RuleMaster zeigt dir einen prüfbaren Plan; erstellt wird erst nach deiner Bestätigung.",
        transparency: "Sichtbarer Fortschritt und Plan-Zusammenfassungen statt verborgenem internem Gedankenprotokoll.",
        ask: "Was für einen Discord-Server möchtest du erstellen?",
        change: "Was soll am aktuellen Plan geändert werden?",
        start: "Plan erstellen",
        revise: "Änderung einarbeiten",
        language: "Sprache des Plans",
        german: "Deutsch",
        english: "Englisch",
        working: "RuleMaster arbeitet an deinem Plan …",
        connecting: "Verbinde mit dem KI-Dienst (beim kostenlosen Host kann der Kaltstart dauern)",
        generating: "Erstelle einen Serverentwurf",
        validating: "Prüfe Rollen, Kanäle und Berechtigungen",
        ready: "Vorschau bereit",
        applying: "Prüfe Serverzugriff und Limits",
        creating: "Erstelle den bestätigten Serverplan",
        error: "Der Vorgang ist fehlgeschlagen: ",
        readyMessage: "Der Plan ist fertig. Prüfe Rollen, Kategorien, Kanäle und @everyone-Rechte rechts. Du kannst Änderungen anfordern oder den Plan bestätigen.",
        role: "Rollen",
        category: "Kategorien",
        channel: "Kanäle",
        allows: "Erlaubt",
        denies: "Verweigert",
        noPermissions: "Keine zusätzlichen Rechte",
        assumptions: "Annahmen",
        warnings: "Warnungen",
        detailedPlan: "Vollständigen Plan anzeigen",
        confirm: "Plan bestätigen und erstellen",
        cancel: "Plan verwerfen",
        cancelConfirm: "Diesen Plan wirklich verwerfen?",
        created: (counts) => `Server erstellt: ${counts.roles.length} Rollen, ${counts.categories.length} Kategorien und ${counts.channels.length} Kanäle.`,
        cancelled: "Plan verworfen. Es wurde nichts erstellt.",
        selectServer: "Server auswählen",
        selected: "Server",
        pending: "Vorschau läuft in 10 Minuten ab."
    },
    en: {
        title: "AI Server Builder",
        noServer: "Select a Discord server first.",
        noBot: "RuleMaster is not in this server yet. Invite the bot before creating a plan.",
        intro: "Describe what you need. RuleMaster will show a reviewable plan; nothing is created until you confirm.",
        transparency: "Visible progress and plan summaries instead of hidden internal reasoning.",
        ask: "What kind of Discord server do you want to create?",
        change: "What should change in the current plan?",
        start: "Create plan",
        revise: "Apply requested changes",
        language: "Plan language",
        german: "German",
        english: "English",
        working: "RuleMaster is working on your plan …",
        connecting: "Connecting to the AI service (a free host may need to wake up)",
        generating: "Drafting the server plan",
        validating: "Checking roles, channels, and permissions",
        ready: "Preview ready",
        applying: "Checking server access and limits",
        creating: "Creating the confirmed server plan",
        error: "The request failed: ",
        readyMessage: "The plan is ready. Review roles, categories, channels, and @everyone permissions. Request changes or confirm it.",
        role: "Roles",
        category: "Categories",
        channel: "Channels",
        allows: "Allows",
        denies: "Denies",
        noPermissions: "No additional permissions",
        assumptions: "Assumptions",
        warnings: "Warnings",
        detailedPlan: "Show full plan",
        confirm: "Confirm and create",
        cancel: "Discard plan",
        cancelConfirm: "Discard this plan?",
        created: (counts) => `Server created: ${counts.roles.length} roles, ${counts.categories.length} categories, and ${counts.channels.length} channels.`,
        cancelled: "Plan discarded. Nothing was created.",
        selectServer: "Select a server",
        selected: "Server",
        pending: "Preview expires in 10 minutes."
    }
};

function getAiBuilderCopy() {
    return aiBuilderCopy[aiUiLanguage] || aiBuilderCopy.en;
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
}

function renderAiActivity(stage) {
    const activity = document.getElementById("aiActivity");
    const steps = document.getElementById("aiSteps");
    if (!activity || !steps) return;
    const copy = getAiBuilderCopy();
    const stages = ["connecting", "generating", "validating"];
    const labels = {
        connecting: copy.connecting,
        generating: copy.generating,
        validating: copy.validating,
        applying: copy.applying,
        creating: copy.creating
    };
    const activeIndex = stages.indexOf(stage);
    const completeCount = ["ready", "applying", "creating", "completed"].includes(stage)
        ? stages.length
        : Math.max(activeIndex, 0);
    activity.textContent = labels[stage] || copy.working;
    activity.hidden = false;
    steps.hidden = false;
    steps.innerHTML = stages.map((name, index) => `
        <li class="${index < completeCount ? "done" : ""} ${name === stage ? "active" : ""}">
            ${escapeHtml(labels[name])}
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
    const warnings = [...(preview.warnings || []), ...(result.warnings || [])];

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
        ${warnings.length ? `<div class="ai-warning"><strong>${escapeHtml(copy.warnings)}</strong><ul>${warnings.map((warning) => `<li>${escapeHtml(warning)}</li>`).join("")}</ul></div>` : ""}
        <details class="ai-plan-section" open><summary>${escapeHtml(copy.role)}</summary><ul class="ai-role-list">${rolesHtml || `<li>${escapeHtml(copy.noPermissions)}</li>`}</ul></details>
        <details class="ai-plan-section" open><summary>${escapeHtml(copy.category)}</summary>${categoriesHtml || `<p class="ai-muted">—</p>`}</details>
        <details class="ai-plan-section" open><summary>${escapeHtml(copy.channel)}</summary>${channelsHtml || `<p class="ai-muted">—</p>`}</details>
        <details class="ai-plan-json"><summary>${escapeHtml(copy.detailedPlan)}</summary><pre>${escapeHtml(JSON.stringify(plan, null, 2))}</pre></details>
        <div class="ai-plan-actions">
            <button type="button" class="btn btn-discord-sm" id="aiConfirmPlan">${escapeHtml(copy.confirm)}</button>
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
    if (language) language.value = result.language || language.value;
    document.getElementById("aiConfirmPlan")?.addEventListener("click", confirmAiPlan);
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
    const text = input?.value.trim();
    if (!text || !submit) return;

    const copy = getAiBuilderCopy();
    const guildId = selectedServer.id;
    addAiMessage("user", text);
    input.value = "";
    input.disabled = true;
    submit.disabled = true;
    try {
        const guildPath = `/api/servers/${encodeURIComponent(guildId)}/ai`;
        const result = aiCurrentPlan
            ? await startAiJob(
                `${guildPath}/plans/${encodeURIComponent(aiCurrentPlan.planId)}/changes`,
                { changes: text, language },
                "generating",
                guildId
            )
            : await startAiJob(
                `${guildPath}/jobs`,
                { description: text, language },
                "connecting",
                guildId
            );
        if (selectedServer?.id !== guildId) return;
        if (!result?.plan) return;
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

async function confirmAiPlan() {
    if (!aiCurrentPlan || !selectedServer) return;
    const copy = getAiBuilderCopy();
    const guildId = selectedServer.id;
    const planId = aiCurrentPlan.planId;
    const confirmButton = document.getElementById("aiConfirmPlan");
    const cancelButton = document.getElementById("aiCancelPlan");
    if (confirmButton) confirmButton.disabled = true;
    if (cancelButton) cancelButton.disabled = true;
    try {
        const result = await startAiJob(
            `/api/servers/${encodeURIComponent(guildId)}/ai/plans/${encodeURIComponent(planId)}/confirm`,
            {},
            "applying",
            guildId
        );
        if (selectedServer?.id === guildId && aiCurrentPlan?.planId === planId) {
            aiCurrentPlan = null;
            document.getElementById("aiPlanPanel")?.replaceChildren();
            addAiMessage("assistant", copy.created(result.created));
        }
    } catch (error) {
        if (selectedServer?.id === guildId && aiCurrentPlan?.planId === planId) {
            addAiMessage("assistant", `${copy.error}${error.message || error}`);
        }
        if (confirmButton) confirmButton.disabled = false;
        if (cancelButton) cancelButton.disabled = false;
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
            document.getElementById("aiPlanPanel")?.replaceChildren();
            addAiMessage("assistant", copy.cancelled);
            const input = document.getElementById("aiInput");
            const submit = document.getElementById("aiSubmit");
            if (input) {
                input.placeholder = copy.ask;
                input.maxLength = 4000;
                input.minLength = 10;
            }
            if (submit) submit.textContent = copy.start;
        }
    } catch (error) {
        if (selectedServer?.id === guildId && aiCurrentPlan?.planId === planId) {
            addAiMessage("assistant", `${copy.error}${error.message || error}`);
        }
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
                    <div class="ai-chat-messages" id="aiMessages" role="log" aria-live="polite"></div>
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
                        <textarea id="aiInput" minlength="${aiCurrentPlan ? 3 : 10}" maxlength="${aiCurrentPlan ? 1000 : 4000}" required placeholder="${escapeHtml(aiCurrentPlan ? copy.change : copy.ask)}"></textarea>
                        <button class="btn btn-discord-sm" id="aiSubmit" type="submit">${escapeHtml(aiCurrentPlan ? copy.revise : copy.start)}</button>
                    </form>
                </section>
                <aside class="card ai-plan-panel" id="aiPlanPanel" aria-label="Plan preview"></aside>
            </div>
        </section>`;

    renderAiConversation();
    if (aiCurrentPlan) renderAiPlan(aiCurrentPlan);
    document.getElementById("aiComposer")?.addEventListener("submit", submitAiMessage);
}
