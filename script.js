const API_URL = "https://c86egpiaav.apps.bot-hosting.cloud";

const loginView = document.getElementById("loginView");
const appView = document.getElementById("appView");

const logoutBtn = document.getElementById("logoutBtn");

const userAvatar = document.getElementById("userAvatar");
const userName = document.getElementById("userName");
const userId = document.getElementById("userId");

const pageTitle = document.getElementById("pageTitle");
const content = document.getElementById("content");

const toast = document.getElementById("toast");
const menuBtn = document.getElementById("menuBtn");

let currentUser = null;
let currentServers = [];
let selectedServer = null;
let isDirty = false;
let suppressDirty = false;
let aiCurrentPlan = null;
let aiConversation = [];
let aiDraftContext = [];
let aiClarificationRound = 0;
let aiUiLanguage = localStorage.getItem("rulemaster_ai_language") === "de" ? "de" : "en";
let aiSelectedStyle = localStorage.getItem("rulemaster_ai_style") || "clean";
let aiAcceptedRecommendations = [];
let aiAnalysisResult = null;

function setDirty(val) {
    isDirty = !!val;
    const btn = document.getElementById("saveSettingsBtn");
    if (btn) btn.classList.toggle("unsaved", isDirty);
    const indicator = document.getElementById("unsavedIndicator");
    if (indicator) indicator.style.display = isDirty ? "inline-flex" : "none";
}

function markDirty() {
    if (suppressDirty) return;
    if (!isDirty) setDirty(true);
}

function clearDirty() { setDirty(false); }

function ensureUnsavedModal() {
    let modal = document.getElementById("unsavedModal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "unsavedModal";
    modal.className = "unsaved-modal hidden";
    modal.innerHTML = `
        <div class="unsaved-modal-backdrop"></div>
        <div class="unsaved-modal-card" role="dialog" aria-modal="true" aria-labelledby="unsavedModalTitle">
            <h3 id="unsavedModalTitle">Unsaved changes</h3>
            <p>Do you really want to close it without saving?</p>
            <div class="unsaved-modal-actions">
                <button class="btn btn-ghost" id="unsavedContinueBtn" type="button">Continue</button>
                <button class="btn btn-discord-sm" id="unsavedCloseBtn" type="button">Close</button>
            </div>
        </div>`;
    document.body.appendChild(modal);
    return modal;
}

function confirmDiscardChanges() {
    if (!isDirty) return Promise.resolve(true);
    const modal = ensureUnsavedModal();
    modal.classList.remove("hidden");
    return new Promise((resolve) => {
        const continueBtn = document.getElementById("unsavedContinueBtn");
        const closeBtn = document.getElementById("unsavedCloseBtn");
        const backdrop = modal.querySelector(".unsaved-modal-backdrop");
        const cleanup = (result) => {
            modal.classList.add("hidden");
            continueBtn.removeEventListener("click", onContinue);
            closeBtn.removeEventListener("click", onClose);
            backdrop.removeEventListener("click", onContinue);
            resolve(result);
        };
        const onContinue = () => cleanup(true); // continue = discard changes / proceed
        const onClose = () => cleanup(false);    // close = stay on page
        continueBtn.addEventListener("click", onContinue);
        closeBtn.addEventListener("click", onClose);
        backdrop.addEventListener("click", onContinue);
    });
}

window.addEventListener("beforeunload", (e) => {
    if (!isDirty) return;
    e.preventDefault();
    e.returnValue = "";
});

document.addEventListener("input", (e) => {
    if (e.target && e.target.closest && e.target.closest("#content") && !e.target.closest("#aiBuilderRoot")) markDirty();
});
document.addEventListener("change", (e) => {
    if (e.target && e.target.closest && e.target.closest("#content") && !e.target.closest("#aiBuilderRoot")) markDirty();
});

function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3000);
}

async function apiFetch(endpoint, options = {}) {
    const token = localStorage.getItem("rulemaster_token");
    const headers = { ...(options.headers || {}) };

    if (token) headers["Authorization"] = `Bearer ${token}`;
    if (options.body) headers["Content-Type"] = "application/json";

    const response = await fetch(`${API_URL}${endpoint}`, {
        credentials: "include",
        ...options,
        headers
    });

    if (!response.ok) {
        let message = "Request failed.";
        let data = null;
        try {
            data = await response.json();
            if (data.message) message = data.message;
        } catch {}
        const err = new Error(message);
        err.status = response.status;
        err.data = data;
        throw err;
    }

    return response.json();
}

function showLogin() {
    if (loginView) {
        loginView.classList.remove("hidden");
        loginView.style.display = "flex";
    }
    if (appView) {
        appView.classList.add("hidden");
        appView.style.display = "none";
    }
}

function showApp() {
    if (loginView) {
        loginView.classList.add("hidden");
        loginView.style.display = "none";
    }
    if (appView) {
        appView.classList.remove("hidden");
        appView.style.display = "flex";
    }
}

function getAvatarUrl(user) {
    if (!user || !user.avatar) return "https://cdn.discordapp.com/embed/avatars/0.png";
    return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=128`;
}

function updateUserUI() {
    if (!currentUser) return;
    if (userName) userName.textContent = currentUser.global_name || currentUser.username;
    if (userId) userId.textContent = currentUser.id;
    if (userAvatar) userAvatar.src = getAvatarUrl(currentUser);
}

async function checkSession() {
    const urlParams = new URLSearchParams(window.location.search);
    const tokenFromUrl = urlParams.get("token");

    if (tokenFromUrl) {
        localStorage.setItem("rulemaster_token", tokenFromUrl);
        window.history.replaceState({}, document.title, window.location.pathname);
    }

    try {
        const data = await apiFetch("/auth/me");
        if (!data.authenticated) {
            showLogin();
            return false;
        }

        currentUser = data.user;
        updateUserUI();
        showApp();
        await loadServers();
        return true;
    } catch (error) {
        showLogin();
        return false;
    }
}

function login() {
    window.location.href = `${API_URL}/auth/discord`;
}

async function logout() {
    if (isDirty) {
        const ok = await confirmDiscardChanges();
        if (!ok) return;
        clearDirty();
    }
    try {
        await apiFetch("/auth/logout", { method: "POST" });
    } catch {}
    localStorage.removeItem("rulemaster_token");
    currentUser = null;
    currentServers = [];
    selectedServer = null;
    aiCurrentPlan = null;
    aiConversation = [];
    aiDraftContext = [];
    aiClarificationRound = 0;
    showLogin();
    showToast("Logged out.");
}

async function loadServers() {
    try {
        const data = await apiFetch("/api/servers");
        currentServers = data.servers || [];
        renderServers();

        if (currentServers.length > 0 && !selectedServer) {
            selectServer(currentServers[0]);
        }
    } catch (error) {
        showToast("Could not load your Discord servers.");
    }
}

function renderServers() {
    const serverContainer = document.getElementById("serverList");
    if (!serverContainer) return;

    serverContainer.innerHTML = "";

    if (currentServers.length === 0) {
        serverContainer.innerHTML = `<div class="empty"><h3>No manageable servers found</h3></div>`;
        return;
    }

    currentServers.forEach((server) => {
        const card = document.createElement("button");
        card.className = "card server-card";
        if (selectedServer && selectedServer.id === server.id) {
            card.classList.add("active");
        }

        const icon = server.icon
            ? `https://cdn.discordapp.com/icons/${server.id}/${server.icon}.png?size=128`
            : "https://cdn.discordapp.com/embed/avatars/0.png";

        card.innerHTML = `
            <div class="server-head">
                <img src="${icon}" alt="" class="server-icon">
                <div>
                    <h3>${escapeHtml(server.name)}</h3>
                    <code>${server.owner ? "Owner" : "Manage Server"}${server.botInServer ? "" : " · Bot not in server"}</code>
                </div>
            </div>
        `;

        card.addEventListener("click", () => selectServer(server));
        serverContainer.appendChild(card);
    });
}

async function selectServer(server) {
    if (isDirty) {
        const ok = await confirmDiscardChanges();
        if (!ok) return;
        clearDirty();
    }
    if (selectedServer && selectedServer.id !== server.id) {
        aiCurrentPlan = null;
        aiConversation = [];
        aiDraftContext = [];
        aiClarificationRound = 0;
        aiAcceptedRecommendations = [];
        aiAnalysisResult = null;
    }
    selectedServer = server;
    renderServers();
    if (!server.botInServer) {
        pageTitle.textContent = "Settings";
        content.innerHTML = `
            <div class="card">
                <h2>Bot not in this server</h2>
                <p class="muted">The bot is not in <strong>${escapeHtml(server.name)}</strong>. Invite it first, then you can manage settings.</p>
                <br>
                <a class="btn btn-discord-lg" href="https://discord.com/oauth2/authorize?client_id=1554166316628320306&permissions=8&scope=bot%20applications.commands" target="_blank" rel="noopener">Invite Bot to ${escapeHtml(server.name)}</a>
            </div>
        `;
        return;
    }
    loadServerSettings(server.id);
}

async function loadServerSettings(guildId) {
    try {
        const settingsData = await apiFetch(`/api/settings/${guildId}`);
        let detailsData = { channels: [], roles: [], categories: [] };
        try {
            detailsData = await apiFetch(`/api/servers/${guildId}/details`);
        } catch (err) {
            const extra = err.data ? ` (channels=${err.data.channelsStatus || "?"}, roles=${err.data.rolesStatus || "?"})` : (err.message ? ` (${err.message})` : "");
            showToast("Bot is not in this server or missing permissions" + extra + ". Invite the bot to this server first.");
        }
        renderSettings(settingsData.settings || {}, detailsData.channels || [], detailsData.roles || [], detailsData.categories || []);
    } catch (error) {
        showToast("Could not load server settings: " + (error.message || error));
    }
}

async function saveServerSettings(settings) {
    if (!selectedServer) {
        showToast("Select a server first.");
        return;
    }

    try {
        await apiFetch(`/api/settings/${selectedServer.id}`, {
            method: "PUT",
            body: JSON.stringify(settings)
        });
        clearDirty();
        showToast("Settings saved successfully!");
    } catch (error) {
        showToast("Could not save settings: " + (error.message || "Unknown error"));
    }
}

function renderSettings(settings, channels, roles, categories) {
    suppressDirty = true;
    const moderation = settings.moderation || {};
    const logging = settings.logging || {};
    const welcome = settings.welcome || {};
    const permissions = settings.permissions || {};
    const automod = settings.automod || {};
    let ccList = [...(settings.customCommands || [])];
    let rrList = [...(settings.reactionRoles || [])];
    const ticket = settings.ticket || {};
    let pbList = [...(ticket.buttons || [])];
    let snippetList = [...((ticket.snippets) || [])];

    if (!content) return;
    pageTitle.textContent = "Settings";

    const buildChannelOptions = (selectedId) => {
        let opts = `<option value="">-- Select Channel --</option>`;
        channels.forEach((c) => {
            opts += `<option value="${c.id}" ${c.id === selectedId ? "selected" : ""}>#${escapeHtml(c.name)}</option>`;
        });
        return opts;
    };

    const buildRoleOptions = (selectedId) => {
        let opts = `<option value="">-- Select Role --</option>`;
        (roles || []).forEach((r) => {
            opts += `<option value="${r.id}" ${r.id === selectedId ? "selected" : ""}>@${escapeHtml(r.name)}</option>`;
        });
        return opts;
    };

    const buildCategoryOptions = (selectedId) => {
        let opts = `<option value="">-- Select Category --</option>`;
        (categories || []).forEach((c) => {
            opts += `<option value="${c.id}" ${c.id === selectedId ? "selected" : ""}>${escapeHtml(c.name)}</option>`;
        });
        return opts;
    };

    content.innerHTML = `
        <div class="form">
            <div class="card">
                <h3>Moderation</h3>
                <p class="muted">Configure RuleMaster auto-moderation settings.</p>
                <br>
                <div class="switch-row">
                    <span>Moderation enabled</span>
                    <label class="switch">
                        <input type="checkbox" id="moderationEnabled" ${moderation.enabled ? "checked" : ""}>
                        <span></span>
                    </label>
                </div>
                <br>
                <div class="switch-row">
                    <span>Delete invites</span>
                    <label class="switch">
                        <input type="checkbox" id="deleteInvites" ${moderation.deleteInvites ? "checked" : ""}>
                        <span></span>
                    </label>
                </div>
                <br>
                <div class="switch-row">
                    <span>Delete links</span>
                    <label class="switch">
                        <input type="checkbox" id="deleteLinks" ${moderation.deleteLinks ? "checked" : ""}>
                        <span></span>
                    </label>
                </div>
            </div>

            <div class="card">
                <h3>AutoMod (Advanced)</h3>
                <p class="muted">Spam, caps, banned words and mention protection.</p>
                <br>
                <div class="switch-row">
                    <span>AutoMod enabled</span>
                    <label class="switch">
                        <input type="checkbox" id="automodEnabled" ${automod.enabled ? "checked" : ""}>
                        <span></span>
                    </label>
                </div>
                <br>
                <div class="switch-row">
                    <span>Caps filter</span>
                    <label class="switch">
                        <input type="checkbox" id="automodCaps" ${automod.caps ? "checked" : ""}>
                        <span></span>
                    </label>
                </div>
                <br>
                <div class="switch-row">
                    <span>Spam filter</span>
                    <label class="switch">
                        <input type="checkbox" id="automodSpam" ${automod.spam ? "checked" : ""}>
                        <span></span>
                    </label>
                </div>
                <br>
                <div class="field">
                    <label for="automodBadWords">Banned words (comma separated)</label>
                    <input id="automodBadWords" value="${escapeHtml((automod.badWords || []).join(", "))}" placeholder="badword1, badword2">
                </div>
                <br>
                <div class="field">
                    <label for="automodMentions">Max mentions per message</label>
                    <input id="automodMentions" type="number" value="${automod.maxMentions || 5}">
                </div>
                <br>
                <div class="field">
                    <label for="automodTimeout">Timeout on violation (seconds, 0=none)</label>
                    <input id="automodTimeout" type="number" value="${automod.timeoutSeconds || 0}">
                </div>
            </div>

            <div class="card">
                <h3>Logging Channels</h3>
                <p class="muted">Route different events to different channels. Leave empty to disable that category.</p>
                <br>
                <div class="switch-row">
                    <span>Logging enabled</span>
                    <label class="switch">
                        <input type="checkbox" id="loggingEnabled" ${logging.enabled ? "checked" : ""}>
                        <span></span>
                    </label>
                </div>
                <br>
                <div class="field"><label>General / fallback channel</label><select id="logGeneral">${buildChannelOptions((logging.channels && logging.channels.general) || logging.channelId)}</select></div>
                <br>
                <div class="field"><label>Server logs (messages, channels)</label><select id="logServer">${buildChannelOptions(logging.channels && logging.channels.server)}</select></div>
                <br>
                <div class="field"><label>Mod logs (bans, kicks, timeouts, warns)</label><select id="logMod">${buildChannelOptions(logging.channels && logging.channels.mod)}</select></div>
                <br>
                <div class="field"><label>Member logs (join, leave, roles)</label><select id="logMember">${buildChannelOptions(logging.channels && logging.channels.member)}</select></div>
                <br>
                <div class="field"><label>Role logs (role create/delete)</label><select id="logRole">${buildChannelOptions(logging.channels && logging.channels.role)}</select></div>
                <br>
                <div class="field"><label>Voice logs</label><select id="logVoice">${buildChannelOptions(logging.channels && logging.channels.voice)}</select></div>
                <br>
                <div class="field"><label>System logs</label><select id="logSystem">${buildChannelOptions(logging.channels && logging.channels.system)}</select></div>
                <br>
                <div class="field"><label>Ticket logs</label><select id="logTicket">${buildChannelOptions(logging.channels && logging.channels.ticket)}</select></div>
            </div>

            <div class="card">
                <h3>Welcome Channel</h3>
                <p class="muted">Configure welcome messages for new server members.</p>
                <br>
                <div class="switch-row">
                    <span>Welcome enabled</span>
                    <label class="switch">
                        <input type="checkbox" id="welcomeEnabled" ${welcome.enabled ? "checked" : ""}>
                        <span></span>
                    </label>
                </div>
                <br>
                <div class="field">
                    <label for="welcomeChannel">Welcome Channel</label>
                    <select id="welcomeChannel">
                        ${buildChannelOptions(welcome.channelId)}
                    </select>
                </div>
                <br>
                <div class="field">
                    <label for="welcomeMessage">Welcome Message</label>
                    <input id="welcomeMessage" value="${escapeHtml(welcome.message || "")}" placeholder="Welcome {user} to {server}!">
                </div>
            </div>

            <div class="card">
                <h3>Role Permissions</h3>
                <p class="muted">Restrict command usage to specific roles in your server.</p>
                <br>
                <div class="field">
                    <label for="adminRole">Admin Role</label>
                    <select id="adminRole">
                        ${buildRoleOptions(permissions.adminRoleId)}
                    </select>
                </div>
                <br>
                <div class="field">
                    <label for="modRole">Moderator Role</label>
                    <select id="modRole">
                        ${buildRoleOptions(permissions.modRoleId)}
                    </select>
                </div>
            </div>

            <div class="card">
                <h3>Custom Commands</h3>
                <p class="muted">Create trigger words that make the bot reply. Manage here or via <code>/customcommand</code>.</p>
                <br>
                <div id="customCommandsList"></div>
                <br>
                <div class="field"><label>Trigger</label><input id="ccTrigger" placeholder="hello"></div>
                <div class="field"><label>Response (use {user}, {server})</label><input id="ccResponse" placeholder="Hi {user}!"></div>
                <button class="btn btn-discord-sm" id="ccAddBtn" type="button">Add Custom Command</button>
            </div>

            <div class="card">
                <h3>Reaction Roles</h3>
                <p class="muted">Bind an emoji on a message to a role. Manage here or via <code>/reactionrole</code>.</p>
                <br>
                <div id="reactionRolesList"></div>
                <br>
                <div class="field"><label>Message ID</label><input id="rrMessageId" placeholder="123456789"></div>
                <div class="field"><label>Emoji</label><input id="rrEmoji" placeholder="✅"></div>
                <div class="field"><label>Role</label><select id="rrRole"></select></div>
                <button class="btn btn-discord-sm" id="rrAddBtn" type="button">Add Reaction Role</button>
            </div>

            <div class="card">
                <h3>Ticket System</h3>
                <p class="muted">Configure the ticket system. Users run <code>/ticket create</code> or click a panel button to open a ticket. Button clicks send a DM confirmation first.</p>
                <br>
                <div class="field"><label>Ticket Category</label><select id="ticketCategory">${buildCategoryOptions(ticket.categoryId)}</select></div>
                <br>
                <div class="field"><label>Staff Role (pinged on new ticket)</label><select id="ticketStaffRole">${buildRoleOptions(ticket.staffRoleId)}</select></div>
                <br>
                <div class="field"><label>Ticket Log Channel</label><select id="ticketLogChannel">${buildChannelOptions(ticket.logChannelId)}</select></div>
                <br>
                <div class="field"><label>Welcome Message ({user}, {reason})</label><input id="ticketWelcome" value="${escapeHtml(ticket.welcomeMessage || "Hello {user}, support will be with you shortly. Reason: {reason}")}"></div>
                <br>
                <p class="muted">Tickets created: ${ticket.counter || 0}</p>
            </div>

            <div class="card">
                <h3>Ticket Panel (Button Message)</h3>
                <p class="muted">Compose a panel message with buttons. Click "Send Panel" to post it to a channel. Each button creates a ticket.</p>
                <br>
                <div class="field"><label>Panel Channel</label><select id="panelChannel">${buildChannelOptions(ticket.panelChannelId)}</select></div>
                <br>
                <div class="field"><label>Panel Message</label><textarea id="panelMessage" rows="3" placeholder="Click a button below to create a ticket.">${escapeHtml(ticket.panelMessage || "")}</textarea></div>
                <br>
                <div id="panelButtonsList"></div>
                <br>
                <div class="field"><label>Button Label</label><input id="pbLabel" placeholder="Support"></div>
                <div class="field"><label>Emoji (optional)</label><input id="pbEmoji" placeholder="🎫"></div>
                <div class="field"><label>Style</label><select id="pbStyle"><option value="primary">Primary (blue)</option><option value="secondary">Secondary (grey)</option><option value="success">Success (green)</option><option value="danger">Danger (red)</option></select></div>
                <div class="field"><label>Category (where ticket is created)</label><select id="pbCategory">${buildCategoryOptions("")}</select></div>
                <div class="field"><label>Staff Roles (pinged)</label><select id="pbRoles" multiple size="4">${roles.map((r) => `<option value="${r.id}">@${escapeHtml(r.name)}</option>`).join("")}</select></div>
                <div class="field"><label>Ticket Welcome Message ({user})</label><input id="pbWelcome" placeholder="Hello {user}, support will be with you shortly."></div>
                <div class="field"><label>Ticket Channel Name ({number})</label><input id="pbName" placeholder="ticket-{number}"></div>
                <br>
                <button class="btn btn-discord-sm" id="pbAddBtn" type="button">Add Button</button>
                <button class="btn btn-discord-lg" id="sendPanelBtn" type="button">Send Panel</button>
                <p id="panelStatus" class="muted"></p>
            </div>

            <div class="card">
                <h3>Ticket Snippets</h3>
                <p class="muted">Predefined messages staff can send to ticket creators via DM using <code>/ticket snippet &lt;name&gt;</code>.</p>
                <br>
                <div id="snippetsList"></div>
                <br>
                <div class="field"><label>Name</label><input id="snipName" placeholder="greeting"></div>
                <div class="field"><label>Content</label><input id="snipContent" placeholder="Hello! How can we help?"></div>
                <button class="btn btn-discord-sm" id="snipAddBtn" type="button">Add Snippet</button>
            </div>

            <div class="save-bar">
                <button class="btn btn-discord-lg" id="saveSettingsBtn">Save Settings</button>
                <span id="unsavedIndicator" class="unsaved-indicator" style="display:none;">Unsaved changes</span>
            </div>
        </div>
    `;

    // Populate role dropdown for reaction roles
    const rrRoleSel = document.getElementById("rrRole");
    if (rrRoleSel) {
        rrRoleSel.innerHTML = `<option value="">-- Select Role --</option>` + roles.map((r) => `<option value="${r.id}">@${escapeHtml(r.name)}</option>`).join("");
    }

    function renderCcList() {
        const el = document.getElementById("customCommandsList");
        if (!el) return;
        if (ccList.length === 0) { el.innerHTML = `<p class="muted">None</p>`; return; }
        el.innerHTML = ccList.map((c, i) => `<div class="collection-row"><div><code>${escapeHtml(c.trigger)}</code> → ${escapeHtml(c.response)}</div><button class="btn btn-ghost" data-cc-remove="${i}" type="button">Remove</button></div>`).join("");
        el.querySelectorAll("[data-cc-remove]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const idx = parseInt(btn.getAttribute("data-cc-remove"), 10);
                ccList.splice(idx, 1);
                renderCcList();
            });
        });
        markDirty();
    }

    function renderRrList() {
        const el = document.getElementById("reactionRolesList");
        if (!el) return;
        if (rrList.length === 0) { el.innerHTML = `<p class="muted">None</p>`; return; }
        el.innerHTML = rrList.map((r, i) => `<div class="collection-row"><div>${escapeHtml(r.emoji)} on ${r.messageId} → role ${r.roleId}</div><button class="btn btn-ghost" data-rr-remove="${i}" type="button">Remove</button></div>`).join("");
        el.querySelectorAll("[data-rr-remove]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const idx = parseInt(btn.getAttribute("data-rr-remove"), 10);
                rrList.splice(idx, 1);
                renderRrList();
            });
        });
        markDirty();
    }

    renderCcList();
    renderRrList();

    const ccAddBtn = document.getElementById("ccAddBtn");
    if (ccAddBtn) {
        ccAddBtn.addEventListener("click", () => {
            const trigger = document.getElementById("ccTrigger").value.trim();
            const response = document.getElementById("ccResponse").value.trim();
            if (!trigger || !response) { showToast("Trigger and response required."); return; }
            ccList = ccList.filter((c) => c.trigger.toLowerCase() !== trigger.toLowerCase());
            ccList.push({ trigger, response });
            document.getElementById("ccTrigger").value = "";
            document.getElementById("ccResponse").value = "";
            renderCcList();
        });
    }

    const rrAddBtn = document.getElementById("rrAddBtn");
    if (rrAddBtn) {
        rrAddBtn.addEventListener("click", () => {
            const messageId = document.getElementById("rrMessageId").value.trim();
            const emoji = document.getElementById("rrEmoji").value.trim();
            const roleId = document.getElementById("rrRole").value;
            if (!messageId || !emoji || !roleId) { showToast("All fields required."); return; }
            rrList = rrList.filter((r) => !(r.messageId === messageId && r.emoji === emoji));
            rrList.push({ messageId, emoji, roleId });
            document.getElementById("rrMessageId").value = "";
            document.getElementById("rrEmoji").value = "";
            renderRrList();
        });
    }

    function renderPbList() {
        const el = document.getElementById("panelButtonsList");
        if (!el) return;
        if (pbList.length === 0) { el.innerHTML = `<p class="muted">No buttons yet.</p>`; return; }
        el.innerHTML = pbList.map((b, i) => `<div class="collection-row"><div><strong>${escapeHtml(b.label)}</strong> ${b.emoji ? escapeHtml(b.emoji) : ""} <span class="muted">(${b.style})</span></div><button class="btn btn-ghost" data-pb-remove="${i}" type="button">Remove</button></div>`).join("");
        el.querySelectorAll("[data-pb-remove]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const idx = parseInt(btn.getAttribute("data-pb-remove"), 10);
                pbList.splice(idx, 1);
                renderPbList();
            });
        });
        markDirty();
    }
    renderPbList();

    const pbAddBtn = document.getElementById("pbAddBtn");
    if (pbAddBtn) {
        pbAddBtn.addEventListener("click", () => {
            const label = document.getElementById("pbLabel").value.trim();
            const emoji = document.getElementById("pbEmoji").value.trim();
            const style = document.getElementById("pbStyle").value;
            const categoryId = document.getElementById("pbCategory").value;
            const welcome = document.getElementById("pbWelcome").value.trim();
            const name = document.getElementById("pbName").value.trim() || "ticket-{number}";
            const roleSel = document.getElementById("pbRoles");
            const staffRoleIds = Array.from(roleSel.selectedOptions).map((o) => o.value).filter(Boolean);
            if (!label) { showToast("Button label required."); return; }
            if (!categoryId) { showToast("Select a category."); return; }
            const id = "btn_" + Date.now();
            pbList.push({ id, label, emoji, style, categoryId, staffRoleIds, welcomeMessage: welcome, ticketName: name });
            document.getElementById("pbLabel").value = "";
            document.getElementById("pbEmoji").value = "";
            document.getElementById("pbWelcome").value = "";
            document.getElementById("pbName").value = "";
            renderPbList();
        });
    }

    const sendPanelBtn = document.getElementById("sendPanelBtn");
    if (sendPanelBtn) {
        sendPanelBtn.addEventListener("click", async () => {
            const channelId = document.getElementById("panelChannel").value;
            const message = document.getElementById("panelMessage").value.trim();
            if (!channelId) { showToast("Select a panel channel."); return; }
            if (pbList.length === 0) { showToast("Add at least one button."); return; }
            const statusEl = document.getElementById("panelStatus");
            if (statusEl) statusEl.textContent = "Sending...";
            try {
                const result = await apiFetch(`/api/tickets/panel`, {
                    method: "POST",
                    body: JSON.stringify({
                        guildId: selectedServer.id,
                        channelId,
                        message,
                        buttons: pbList
                    })
                });
                if (statusEl) statusEl.textContent = "Panel sent! Message ID: " + result.messageId;
                showToast("Panel sent successfully.");
            } catch (err) {
                if (statusEl) statusEl.textContent = "Failed: " + (err.message || err);
                showToast("Failed to send panel: " + (err.message || err));
            }
        });
    }

    // Update ticket config in save handler: include buttons
    const _origSave = document.getElementById("saveSettingsBtn");
    // (buttons are saved via ticket.buttons in newSettings below)

    function renderSnipList() {
        const el = document.getElementById("snippetsList");
        if (!el) return;
        if (snippetList.length === 0) { el.innerHTML = `<p class="muted">None</p>`; return; }
        el.innerHTML = snippetList.map((s, i) => `<div class="collection-row"><div><code>${escapeHtml(s.name)}</code> → ${escapeHtml(s.content)}</div><button class="btn btn-ghost" data-snip-remove="${i}" type="button">Remove</button></div>`).join("");
        el.querySelectorAll("[data-snip-remove]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const idx = parseInt(btn.getAttribute("data-snip-remove"), 10);
                snippetList.splice(idx, 1);
                renderSnipList();
            });
        });
        markDirty();
    }
    renderSnipList();

    const snipAddBtn = document.getElementById("snipAddBtn");
    if (snipAddBtn) {
        snipAddBtn.addEventListener("click", () => {
            const name = document.getElementById("snipName").value.trim();
            const content = document.getElementById("snipContent").value.trim();
            if (!name || !content) { showToast("Name and content required."); return; }
            snippetList = snippetList.filter((s) => s.name.toLowerCase() !== name.toLowerCase());
            snippetList.push({ name, content });
            document.getElementById("snipName").value = "";
            document.getElementById("snipContent").value = "";
            renderSnipList();
        });
    }

    document.getElementById("saveSettingsBtn").addEventListener("click", async () => {
        const newSettings = {
            moderation: {
                enabled: document.getElementById("moderationEnabled").checked,
                deleteInvites: document.getElementById("deleteInvites").checked,
                deleteLinks: document.getElementById("deleteLinks").checked,
                warnOnBadWords: moderation.warnOnBadWords || false
            },
            logging: {
                enabled: document.getElementById("loggingEnabled").checked,
                channelId: document.getElementById("logGeneral").value,
                channels: {
                    general: document.getElementById("logGeneral").value,
                    server: document.getElementById("logServer").value,
                    mod: document.getElementById("logMod").value,
                    member: document.getElementById("logMember").value,
                    role: document.getElementById("logRole").value,
                    voice: document.getElementById("logVoice").value,
                    system: document.getElementById("logSystem").value,
                    ticket: document.getElementById("logTicket").value
                }
            },
            ticket: {
                categoryId: document.getElementById("ticketCategory").value,
                staffRoleId: document.getElementById("ticketStaffRole").value,
                logChannelId: document.getElementById("ticketLogChannel").value,
                welcomeMessage: document.getElementById("ticketWelcome").value,
                counter: ticket.counter || 0,
                panelChannelId: document.getElementById("panelChannel").value,
                panelMessage: document.getElementById("panelMessage").value.trim(),
                buttons: pbList,
                snippets: snippetList
            },
            welcome: {
                enabled: document.getElementById("welcomeEnabled").checked,
                channelId: document.getElementById("welcomeChannel").value,
                message: document.getElementById("welcomeMessage").value,
                autoRoleId: welcome.autoRoleId || null
            },
            permissions: {
                adminRoleId: document.getElementById("adminRole").value,
                modRoleId: document.getElementById("modRole").value
            },
            automod: {
                enabled: document.getElementById("automodEnabled").checked,
                caps: document.getElementById("automodCaps").checked,
                spam: document.getElementById("automodSpam").checked,
                badWords: document.getElementById("automodBadWords").value.split(",").map((w) => w.trim()).filter(Boolean),
                maxMentions: parseInt(document.getElementById("automodMentions").value, 10) || 5,
                timeoutSeconds: parseInt(document.getElementById("automodTimeout").value, 10) || 0
            },
            reactionRoles: rrList,
            customCommands: ccList
        };

        await saveServerSettings(newSettings);
    });

    suppressDirty = false;
    clearDirty();
}

function escapeHtml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

const commandDescriptions = {"afk": "Set your away status", "announce": "Send community announcements", "automod": "Configure automated protection", "avatar": "View a member\u2019s avatar", "customcommand": "Create custom responses", "help": "Browse every bot command", "moderation": "Manage bans, timeouts and warnings", "poll": "Let your community vote", "reactionrole": "Assign roles with emoji", "remind": "Set a personal reminder", "roblox": "Look up Roblox users and games", "rules": "Create and manage server rules", "serverinfo": "Inspect server information", "settings": "Manage command permissions", "staff": "Manage your staff team", "stats": "See server statistics", "suggest": "Collect community suggestions", "ticket": "Manage support conversations", "userinfo": "View member details", "welcome": "Configure welcomes and auto-roles"};

function setupNavigation() {
    const navItems = document.querySelectorAll("[data-page]");
    navItems.forEach((item) => {
        item.addEventListener("click", async () => {
            await navigateTo(item.dataset.page);
            document.getElementById("sidebar")?.classList.remove("open");
        });
    });
}

async function navigateTo(page) {
    if (!content) return;
    if (isDirty) {
        const ok = await confirmDiscardChanges();
        if (!ok) return;
        clearDirty();
    }

    document.querySelectorAll("[data-page]").forEach((item) => {
        item.classList.toggle("active", item.dataset.page === page);
    });

    if (page === "servers") {
        pageTitle.textContent = "Servers";
        content.innerHTML = `
            <h2>Your Servers</h2>
            <p class="muted">Select a server you have permission to manage.</p>
            <br>
            <div id="serverList" class="grid"></div>
        `;
        renderServers();
        return;
    }

    if (page === "ai-builder") {
        renderAiBuilder();
        return;
    }

    if (page === "settings") {
        if (!selectedServer) {
            pageTitle.textContent = "Settings";
            content.innerHTML = `
                <div class="card">
                    <h2>Select a server</h2>
                    <p class="muted">Choose a server from the Servers page first.</p>
                </div>
            `;
            return;
        }
        await loadServerSettings(selectedServer.id);
        return;
    }

    if (page === "dashboard") {
        pageTitle.textContent = "Dashboard";
        content.innerHTML = `
            <p class="eyebrow">COMMAND CENTER</p><h2>Welcome back.</h2>
            <p class="muted">Manage your Discord servers from one place.</p>
            <br>
            <div class="stats">
                <div class="card stat">
                    <small>Servers</small>
                    <strong>${currentServers.length}</strong>
                </div>
                <div class="card stat">
                    <small>Commands</small>
                    <strong>21</strong>
                </div>
                <div class="card stat">
                    <small>Status</small>
                    <strong class="status-online"><span class="status-dot"></span> Online</strong>
                </div>
            </div>
        `;
        return;
    }

    if (page === "commands") {
        pageTitle.textContent = "Commands";
        content.innerHTML = `
            <h2>Commands</h2>
            <p class="muted">RuleMaster slash commands.</p>
            <br>
            <div class="grid">
                ${["afk", "announce", "automod", "avatar", "customcommand", "help", "moderation", "poll", "reactionrole", "remind", "roblox", "rules", "serverinfo", "settings", "staff", "stats", "suggest", "ticket", "userinfo", "welcome"]
                    .map((cmd) => `<div class="card command-card"><span class="command-mark" aria-hidden="true">⌘</span><code>/${cmd}</code><p class="muted">${commandDescriptions[cmd] || "RuleMaster command"}</p></div>`)
                    .join("")}
            </div>
        `;
        return;
    }

    if (page === "docs") {
        pageTitle.textContent = "Documentation";
        content.innerHTML = `
            <h2>Documentation</h2>
            <p class="muted">Learn how to configure and use RuleMaster.</p>
            <br>
            <div class="grid">
                <div class="card">
                    <h3>Getting Started</h3>
                    <p class="muted">Invite RuleMaster to your Discord server, then use the dashboard to configure it.</p>
                </div>
            </div>
        `;
        return;
    }

    pageTitle.textContent = "Dashboard";
    await navigateTo("dashboard");
}

function setupEvents() {
    document.querySelectorAll(".login-trigger").forEach((btn) => {
        btn.addEventListener("click", login);
    });

    if (logoutBtn) logoutBtn.addEventListener("click", logout);
    if (menuBtn && document.getElementById("sidebar")) {
        menuBtn.addEventListener("click", () => {
            document.getElementById("sidebar").classList.toggle("open");
        });
    }
    setupNavigation();
}

async function init() {
    setupEvents();
    const loggedIn = await checkSession();
    if (loggedIn) {
        await navigateTo("dashboard");
    }
}

init();