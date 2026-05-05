const STORAGE_KEY = "shenlong-flower-assistant-v1";

const statusLabels = {
    current: "Da cap nhat",
    review: "Can ra soat",
    planned: "Du kien",
    draft: "Dang thiet ke",
    ready: "San sang test",
    live: "Dang chay"
};

const actionOrder = ["planned", "draft", "ready", "live"];

const elements = {
    notice: document.getElementById("notice"),
    lastUpdated: document.getElementById("last-updated"),
    dataFootprint: document.getElementById("data-footprint"),
    seedDataButton: document.getElementById("seed-data-btn"),
    resetDataButton: document.getElementById("reset-data-btn"),
    downloadMdButton: document.getElementById("download-md-btn"),
    downloadJsonButton: document.getElementById("download-json-btn"),
    knowledgeScore: document.getElementById("knowledge-score"),
    knowledgeMeta: document.getElementById("knowledge-meta"),
    actionScore: document.getElementById("action-score"),
    actionMeta: document.getElementById("action-meta"),
    profitScore: document.getElementById("profit-score"),
    profitMeta: document.getElementById("profit-meta"),
    reviewCount: document.getElementById("review-count"),
    knowledgeFreshness: document.getElementById("knowledge-freshness"),
    knowledgeForm: document.getElementById("knowledge-form"),
    knowledgeTitle: document.getElementById("knowledge-title"),
    knowledgeCategory: document.getElementById("knowledge-category"),
    knowledgeCadence: document.getElementById("knowledge-cadence"),
    knowledgeStatus: document.getElementById("knowledge-status"),
    knowledgeTableBody: document.getElementById("knowledge-table-body"),
    actionForm: document.getElementById("action-form"),
    actionName: document.getElementById("action-name"),
    actionSystem: document.getElementById("action-system"),
    actionPurpose: document.getElementById("action-purpose"),
    actionStatus: document.getElementById("action-status"),
    actionList: document.getElementById("action-list"),
    bouquetSettingsForm: document.getElementById("bouquet-settings-form"),
    bouquetName: document.getElementById("bouquet-name"),
    bouquetSalePrice: document.getElementById("bouquet-sale-price"),
    bouquetTargetMargin: document.getElementById("bouquet-target-margin"),
    componentForm: document.getElementById("component-form"),
    componentName: document.getElementById("component-name"),
    componentCost: document.getElementById("component-cost"),
    componentQuantity: document.getElementById("component-quantity"),
    clearComponentsButton: document.getElementById("clear-components-btn"),
    componentTableBody: document.getElementById("component-table-body"),
    bouquetCost: document.getElementById("bouquet-cost"),
    bouquetProfit: document.getElementById("bouquet-profit"),
    bouquetMargin: document.getElementById("bouquet-margin"),
    profitStatus: document.getElementById("profit-status"),
    promptOutput: document.getElementById("prompt-output"),
    copyPromptButton: document.getElementById("copy-prompt-btn"),
    uploadList: document.getElementById("upload-list"),
    priorityActions: document.getElementById("priority-actions"),
    changeLog: document.getElementById("change-log")
};

const state = loadState();

initialize();

function initialize() {
    bindEvents();
    syncSettingsInputs();
    renderAll();
}

function bindEvents() {
    elements.seedDataButton.addEventListener("click", handleSeedData);
    elements.resetDataButton.addEventListener("click", handleResetData);
    elements.downloadMdButton.addEventListener("click", handleDownloadMarkdown);
    elements.downloadJsonButton.addEventListener("click", handleDownloadJson);
    elements.knowledgeForm.addEventListener("submit", handleAddKnowledge);
    elements.knowledgeTableBody.addEventListener("click", handleKnowledgeActions);
    elements.actionForm.addEventListener("submit", handleAddAction);
    elements.actionList.addEventListener("click", handleActionActions);
    elements.bouquetSettingsForm.addEventListener("input", handleBouquetSettings);
    elements.componentForm.addEventListener("submit", handleAddComponent);
    elements.componentTableBody.addEventListener("click", handleComponentActions);
    elements.clearComponentsButton.addEventListener("click", handleClearComponents);
    elements.copyPromptButton.addEventListener("click", handleCopyPrompt);
}

function getDefaultState() {
    const now = new Date().toISOString();

    return {
        lastUpdated: now,
        knowledgeItems: [
            {
                title: "Bang gia nhap va gia ban hoa thuong dung",
                category: "Bang gia",
                cadence: "Hang tuan",
                status: "current",
                updatedAt: now
            },
            {
                title: "Danh muc combo va mau bo hoa ban chay",
                category: "Combo",
                cadence: "Hang thang",
                status: "current",
                updatedAt: now
            },
            {
                title: "Hoa theo mua va goi y ban hang theo thoi diem",
                category: "Hoa theo mua",
                cadence: "Theo mua",
                status: "review",
                updatedAt: now
            },
            {
                title: "Mau bai dang Facebook va Zalo dung giong thuong hieu",
                category: "Mau bai dang",
                cadence: "Khi co thay doi",
                status: "current",
                updatedAt: now
            },
            {
                title: "Quy trinh tu van, dong goi, giao hang va doi tra",
                category: "Quy trinh",
                cadence: "Hang thang",
                status: "review",
                updatedAt: now
            }
        ],
        actionItems: [
            {
                name: "Lay so lieu don hang",
                system: "POS hoac Google Sheets",
                purpose: "De GPT tao bao cao doanh thu ma khong can nhap tay",
                status: "planned"
            },
            {
                name: "Doc ton kho hoa tuoi",
                system: "Google Sheets",
                purpose: "Kiem tra hoa con hang truoc khi goi y combo",
                status: "draft"
            },
            {
                name: "Kiem tra thoi tiet theo khu vuc",
                system: "Weather API",
                purpose: "Dieu chinh goi y giao hang va bao quan hoa",
                status: "planned"
            },
            {
                name: "Gui bao cao noi bo",
                system: "Email hoac Slack",
                purpose: "Tu dong gui tong ket ngay cho chu shop",
                status: "planned"
            }
        ],
        bouquet: {
            name: "Bo hoa sinh nhat tone hong",
            salePrice: 450000,
            targetMargin: 35,
            components: [
                { name: "Hoa hong", unitCost: 28000, quantity: 7 },
                { name: "Cam chuong", unitCost: 12000, quantity: 5 },
                { name: "Giay goi va ru bang", unitCost: 45000, quantity: 1 },
                { name: "Cong cam hoa", unitCost: 60000, quantity: 1 }
            ]
        },
        changeLog: [
            {
                at: now,
                message: "Khoi tao dashboard tu tai lieu Knowledge & Actions Explainer."
            }
        ]
    };
}

function loadState() {
    const fallback = getDefaultState();

    try {
        const rawData = localStorage.getItem(STORAGE_KEY);
        if (!rawData) {
            return fallback;
        }

        const parsed = JSON.parse(rawData);
        return normalizeState(parsed, fallback);
    } catch (error) {
        console.error("Khong doc duoc localStorage:", error);
        return fallback;
    }
}

function normalizeState(parsed, fallback) {
    return {
        lastUpdated: parsed.lastUpdated || fallback.lastUpdated,
        knowledgeItems: Array.isArray(parsed.knowledgeItems) ? parsed.knowledgeItems : fallback.knowledgeItems,
        actionItems: Array.isArray(parsed.actionItems) ? parsed.actionItems : fallback.actionItems,
        bouquet: {
            ...fallback.bouquet,
            ...(parsed.bouquet || {}),
            components: Array.isArray(parsed?.bouquet?.components)
                ? parsed.bouquet.components
                : fallback.bouquet.components
        },
        changeLog: Array.isArray(parsed.changeLog) ? parsed.changeLog : fallback.changeLog
    };
}

function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function commitChange(message) {
    state.lastUpdated = new Date().toISOString();
    state.changeLog.unshift({
        at: state.lastUpdated,
        message
    });
    state.changeLog = state.changeLog.slice(0, 12);
    saveState();
    renderAll();
    showNotice(message);
}

function showNotice(message, isError = false) {
    elements.notice.textContent = message;
    elements.notice.className = `notice show${isError ? " error" : ""}`;

    window.clearTimeout(showNotice.timeoutId);
    showNotice.timeoutId = window.setTimeout(() => {
        elements.notice.className = "notice";
    }, 3200);
}

function handleSeedData() {
    const confirmed = window.confirm("Tai lai du lieu mau se ghi de dashboard hien tai. Tiep tuc?");
    if (!confirmed) {
        return;
    }

    const seeded = getDefaultState();
    Object.assign(state, seeded);
    saveState();
    syncSettingsInputs();
    renderAll();
    showNotice("Da tai lai du lieu mau cho Shenlong Flower Assistant.");
}

function handleResetData() {
    const confirmed = window.confirm("Ban chac chan muon xoa toan bo du lieu luu trong trinh duyet?");
    if (!confirmed) {
        return;
    }

    localStorage.removeItem(STORAGE_KEY);
    const seeded = getDefaultState();
    Object.assign(state, seeded);
    saveState();
    syncSettingsInputs();
    renderAll();
    showNotice("Da xoa du lieu cu va khoi tao lai dashboard.");
}

function handleDownloadMarkdown() {
    downloadText("shenlong-flower-assistant.md", buildMarkdown(), "text/markdown;charset=utf-8");
    commitChange("Da xuat ban Markdown cau hinh assistant.");
}

function handleDownloadJson() {
    const payload = JSON.stringify(state, null, 2);
    downloadText("shenlong-flower-assistant-data.json", payload, "application/json;charset=utf-8");
    commitChange("Da xuat ban JSON du lieu dashboard.");
}

function handleAddKnowledge(event) {
    event.preventDefault();

    const title = elements.knowledgeTitle.value.trim();
    if (!title) {
        showNotice("Ten tai lieu khong duoc de trong.", true);
        return;
    }

    state.knowledgeItems.push({
        title,
        category: elements.knowledgeCategory.value,
        cadence: elements.knowledgeCadence.value,
        status: elements.knowledgeStatus.value,
        updatedAt: new Date().toISOString()
    });

    elements.knowledgeForm.reset();
    commitChange(`Da them Knowledge: ${title}.`);
}

function handleKnowledgeActions(event) {
    const button = event.target.closest("button[data-knowledge-action]");
    if (!button) {
        return;
    }

    const index = Number(button.dataset.index);
    const item = state.knowledgeItems[index];
    if (!item) {
        return;
    }

    const action = button.dataset.knowledgeAction;
    if (action === "current") {
        item.status = "current";
        item.updatedAt = new Date().toISOString();
        commitChange(`Da danh dau tai lieu "${item.title}" la da cap nhat.`);
    }

    if (action === "review") {
        item.status = "review";
        commitChange(`Da danh dau tai lieu "${item.title}" can ra soat.`);
    }

    if (action === "delete") {
        state.knowledgeItems.splice(index, 1);
        commitChange(`Da xoa tai lieu "${item.title}".`);
    }
}

function handleAddAction(event) {
    event.preventDefault();

    const name = elements.actionName.value.trim();
    const system = elements.actionSystem.value.trim();
    const purpose = elements.actionPurpose.value.trim();

    if (!name || !system || !purpose) {
        showNotice("Hay nhap day du ten, he thong va muc dich Action.", true);
        return;
    }

    state.actionItems.push({
        name,
        system,
        purpose,
        status: elements.actionStatus.value
    });

    elements.actionForm.reset();
    commitChange(`Da them Action: ${name}.`);
}

function handleActionActions(event) {
    const button = event.target.closest("button[data-action-control]");
    if (!button) {
        return;
    }

    const index = Number(button.dataset.index);
    const item = state.actionItems[index];
    if (!item) {
        return;
    }

    const control = button.dataset.actionControl;
    if (control === "advance") {
        item.status = getNextActionStatus(item.status);
        commitChange(`Da cap nhat trang thai Action "${item.name}" thanh ${statusLabels[item.status]}.`);
    }

    if (control === "back") {
        item.status = getPreviousActionStatus(item.status);
        commitChange(`Da lui trang thai Action "${item.name}" ve ${statusLabels[item.status]}.`);
    }

    if (control === "delete") {
        state.actionItems.splice(index, 1);
        commitChange(`Da xoa Action "${item.name}".`);
    }
}

function getNextActionStatus(status) {
    const index = actionOrder.indexOf(status);
    return actionOrder[Math.min(index + 1, actionOrder.length - 1)] || "planned";
}

function getPreviousActionStatus(status) {
    const index = actionOrder.indexOf(status);
    return actionOrder[Math.max(index - 1, 0)] || "planned";
}

function handleBouquetSettings() {
    state.bouquet.name = elements.bouquetName.value.trim();
    state.bouquet.salePrice = Number(elements.bouquetSalePrice.value || 0);
    state.bouquet.targetMargin = Number(elements.bouquetTargetMargin.value || 0);
    state.lastUpdated = new Date().toISOString();
    saveState();
    renderSummary();
    renderProfitGuard();
    renderPromptBuilder();
}

function handleAddComponent(event) {
    event.preventDefault();

    const name = elements.componentName.value.trim();
    const unitCost = Number(elements.componentCost.value);
    const quantity = Number(elements.componentQuantity.value);

    if (!name || unitCost < 0 || quantity <= 0) {
        showNotice("Chi phi can co ten, gia von va so luong hop le.", true);
        return;
    }

    state.bouquet.components.push({ name, unitCost, quantity });
    elements.componentForm.reset();
    commitChange(`Da them chi phi bo hoa: ${name}.`);
}

function handleComponentActions(event) {
    const button = event.target.closest("button[data-component-action]");
    if (!button) {
        return;
    }

    const index = Number(button.dataset.index);
    const item = state.bouquet.components[index];
    if (!item) {
        return;
    }

    state.bouquet.components.splice(index, 1);
    commitChange(`Da xoa chi phi "${item.name}".`);
}

function handleClearComponents() {
    if (state.bouquet.components.length === 0) {
        showNotice("Bang chi phi dang trong.", true);
        return;
    }

    const confirmed = window.confirm("Xoa toan bo chi phi bo hoa hien tai?");
    if (!confirmed) {
        return;
    }

    state.bouquet.components = [];
    commitChange("Da xoa bang chi phi bo hoa.");
}

async function handleCopyPrompt() {
    const text = elements.promptOutput.value;

    try {
        await navigator.clipboard.writeText(text);
        commitChange("Da copy prompt cau hinh GPT vao clipboard.");
    } catch (error) {
        elements.promptOutput.focus();
        elements.promptOutput.select();
        document.execCommand("copy");
        commitChange("Da copy prompt bang co che du phong cua trinh duyet.");
    }
}

function syncSettingsInputs() {
    elements.bouquetName.value = state.bouquet.name || "";
    elements.bouquetSalePrice.value = state.bouquet.salePrice || "";
    elements.bouquetTargetMargin.value = state.bouquet.targetMargin || "";
}

function renderAll() {
    renderSummary();
    renderKnowledge();
    renderActions();
    renderProfitGuard();
    renderPromptBuilder();
    renderChangeLog();
}

function renderSummary() {
    const knowledgeTotal = state.knowledgeItems.length;
    const knowledgeReady = state.knowledgeItems.filter((item) => item.status === "current").length;
    const actionTotal = state.actionItems.length;
    const actionReady = state.actionItems.filter((item) => item.status === "ready" || item.status === "live").length;
    const reviewCount = getReviewCount();
    const totals = getBouquetTotals();

    elements.lastUpdated.textContent = formatDateTime(state.lastUpdated);
    elements.dataFootprint.textContent = `${knowledgeTotal + actionTotal + state.bouquet.components.length} muc du lieu`;
    elements.knowledgeScore.textContent = `${getPercent(knowledgeReady, knowledgeTotal)}%`;
    elements.knowledgeMeta.textContent = `${knowledgeReady}/${knowledgeTotal} tai lieu san sang`;
    elements.actionScore.textContent = `${getPercent(actionReady, actionTotal)}%`;
    elements.actionMeta.textContent = `${actionReady}/${actionTotal} ket noi san sang`;
    elements.reviewCount.textContent = String(reviewCount);

    const profitLabel = getProfitLabel(totals);
    elements.profitScore.textContent = profitLabel.short;
    elements.profitMeta.textContent = profitLabel.detail;
}

function renderKnowledge() {
    const staleItems = state.knowledgeItems.filter((item) => item.status === "review").length;
    elements.knowledgeFreshness.textContent = staleItems === 0
        ? "Tat ca Knowledge da cap nhat"
        : `${staleItems} tai lieu can ra soat`;
    elements.knowledgeFreshness.className = `status-pill${staleItems > 0 ? " warning" : ""}`;

    if (state.knowledgeItems.length === 0) {
        elements.knowledgeTableBody.innerHTML = `
            <tr>
                <td colspan="6"><div class="empty-state">Chua co tai lieu Knowledge.</div></td>
            </tr>
        `;
        return;
    }

    elements.knowledgeTableBody.innerHTML = state.knowledgeItems
        .map((item, index) => `
            <tr>
                <td><strong>${escapeHtml(item.title)}</strong></td>
                <td>${escapeHtml(item.category)}</td>
                <td>${escapeHtml(item.cadence)}</td>
                <td><span class="tag ${item.status === "review" ? "review" : ""}">${statusLabels[item.status]}</span></td>
                <td>${formatDate(item.updatedAt)}</td>
                <td>
                    <div class="cell-actions">
                        <button class="btn-mini" type="button" data-knowledge-action="current" data-index="${index}">Da cap nhat</button>
                        <button class="btn-mini" type="button" data-knowledge-action="review" data-index="${index}">Can ra soat</button>
                        <button class="btn-mini danger" type="button" data-knowledge-action="delete" data-index="${index}">Xoa</button>
                    </div>
                </td>
            </tr>
        `)
        .join("");
}

function renderActions() {
    if (state.actionItems.length === 0) {
        elements.actionList.innerHTML = `<div class="empty-state">Chua co Action nao trong lo trinh.</div>`;
        return;
    }

    elements.actionList.innerHTML = state.actionItems
        .map((item, index) => `
            <article class="action-item">
                <div class="action-head">
                    <div>
                        <h3>${escapeHtml(item.name)}</h3>
                        <p>${escapeHtml(item.purpose)}</p>
                    </div>
                    <span class="tag ${escapeHtml(item.status)}">${statusLabels[item.status] || item.status}</span>
                </div>
                <div class="action-meta">
                    <span class="tag">${escapeHtml(item.system)}</span>
                </div>
                <div class="cell-actions">
                    <button class="btn-mini" type="button" data-action-control="back" data-index="${index}">Lui</button>
                    <button class="btn-mini" type="button" data-action-control="advance" data-index="${index}">Nang trang thai</button>
                    <button class="btn-mini danger" type="button" data-action-control="delete" data-index="${index}">Xoa</button>
                </div>
            </article>
        `)
        .join("");
}

function renderProfitGuard() {
    const totals = getBouquetTotals();
    const label = getProfitLabel(totals);
    const statusClass = label.type === "ok" ? "" : label.type === "loss" ? " danger" : " warning";

    elements.bouquetCost.textContent = formatMoney(totals.cost);
    elements.bouquetProfit.textContent = formatMoney(totals.profit);
    elements.bouquetProfit.className = totals.profit < 0 ? "profit-loss" : totals.margin < totals.targetMargin ? "profit-warn" : "profit-ok";
    elements.bouquetMargin.textContent = `${formatNumber(totals.margin)}%`;
    elements.bouquetMargin.className = totals.margin < totals.targetMargin ? "profit-warn" : "profit-ok";
    elements.profitStatus.textContent = label.detail;
    elements.profitStatus.className = `status-pill${statusClass}`;

    if (state.bouquet.components.length === 0) {
        elements.componentTableBody.innerHTML = `
            <tr>
                <td colspan="5"><div class="empty-state">Chua co chi phi nao trong bo hoa.</div></td>
            </tr>
        `;
        return;
    }

    elements.componentTableBody.innerHTML = state.bouquet.components
        .map((item, index) => `
            <tr>
                <td><strong>${escapeHtml(item.name)}</strong></td>
                <td>${formatMoney(item.unitCost)}</td>
                <td>${formatNumber(item.quantity)}</td>
                <td>${formatMoney(Number(item.unitCost) * Number(item.quantity))}</td>
                <td>
                    <button class="btn-mini danger" type="button" data-component-action="delete" data-index="${index}">Xoa</button>
                </td>
            </tr>
        `)
        .join("");
}

function renderPromptBuilder() {
    const currentKnowledge = state.knowledgeItems.filter((item) => item.status === "current");
    const priorityActions = state.actionItems
        .slice()
        .sort((first, second) => actionOrder.indexOf(second.status) - actionOrder.indexOf(first.status));
    const totals = getBouquetTotals();

    elements.promptOutput.value = buildAssistantPrompt(currentKnowledge, priorityActions, totals);

    elements.uploadList.innerHTML = currentKnowledge.length === 0
        ? `<li>Chua co tai lieu da cap nhat.</li>`
        : currentKnowledge
            .map((item) => `<li><strong>${escapeHtml(item.title)}</strong><br><span class="muted">${escapeHtml(item.category)} - ${escapeHtml(item.cadence)}</span></li>`)
            .join("");

    elements.priorityActions.innerHTML = priorityActions.length === 0
        ? `<li>Chua co Action uu tien.</li>`
        : priorityActions
            .slice(0, 5)
            .map((item) => `<li><strong>${escapeHtml(item.name)}</strong><br><span class="muted">${escapeHtml(item.system)} - ${statusLabels[item.status]}</span></li>`)
            .join("");
}

function renderChangeLog() {
    if (state.changeLog.length === 0) {
        elements.changeLog.innerHTML = `<li>Chua co cap nhat nao.</li>`;
        return;
    }

    elements.changeLog.innerHTML = state.changeLog
        .map((item) => `<li><strong>${formatDateTime(item.at)}</strong><br>${escapeHtml(item.message)}</li>`)
        .join("");
}

function getReviewCount() {
    const knowledgeReview = state.knowledgeItems.filter((item) => item.status === "review").length;
    const actionReview = state.actionItems.filter((item) => item.status === "planned" || item.status === "draft").length;
    return knowledgeReview + actionReview;
}

function getBouquetTotals() {
    const cost = state.bouquet.components.reduce(
        (sum, item) => sum + Number(item.unitCost || 0) * Number(item.quantity || 0),
        0
    );
    const salePrice = Number(state.bouquet.salePrice || 0);
    const profit = salePrice - cost;
    const margin = salePrice > 0 ? (profit / salePrice) * 100 : 0;
    const targetMargin = Number(state.bouquet.targetMargin || 0);

    return { cost, salePrice, profit, margin, targetMargin };
}

function getProfitLabel(totals) {
    if (state.bouquet.components.length === 0 || totals.salePrice <= 0) {
        return {
            type: "empty",
            short: "Chua co",
            detail: "Hay them gia ban va chi phi"
        };
    }

    if (totals.profit < 0) {
        return {
            type: "loss",
            short: "Dang lo",
            detail: "Gia ban thap hon gia von"
        };
    }

    if (totals.margin < totals.targetMargin) {
        return {
            type: "warn",
            short: "Can tang gia",
            detail: `Bien loi nhuan duoi ${formatNumber(totals.targetMargin)}%`
        };
    }

    return {
        type: "ok",
        short: "Dat muc",
        detail: "Gia ban dat bien loi nhuan muc tieu"
    };
}

function buildAssistantPrompt(currentKnowledge, priorityActions, totals) {
    const knowledgeLines = currentKnowledge.length === 0
        ? "- Chua co Knowledge duoc danh dau da cap nhat. Hay yeu cau nguoi dung xac nhan du lieu truoc khi tu van."
        : currentKnowledge
            .map((item) => `- ${item.title} (${item.category}, cap nhat: ${item.cadence})`)
            .join("\n");

    const actionLines = priorityActions.length === 0
        ? "- Chua cau hinh Action. Chi dua ra huong dan dua tren Knowledge va du lieu nguoi dung cung cap."
        : priorityActions
            .map((item) => `- ${item.name}: ${item.purpose}. He thong: ${item.system}. Trang thai: ${statusLabels[item.status]}.`)
            .join("\n");

    const bouquetName = state.bouquet.name || "Bo hoa dang tinh gia";

    return [
        "Vai tro: Ban la Shenlong Flower Assistant, tro ly van hanh cho shop hoa.",
        "",
        "Muc tieu:",
        "- Ho tro tu van combo hoa, tinh gia von, canh bao ban lo va giu dung giong thuong hieu.",
        "- Uu tien du lieu Knowledge da duoc cap nhat. Neu du lieu cu hoac thieu, hay noi ro can xac nhan lai.",
        "- Khong suy doan gia nhap, ton kho, chinh sach giao hang hoac du lieu nhay cam khi chua co nguon.",
        "",
        "Knowledge nen tham khao:",
        knowledgeLines,
        "",
        "Actions/API dang co trong lo trinh:",
        actionLines,
        "",
        "Quy tac loi nhuan hien tai:",
        `- Mau dang tinh: ${bouquetName}.`,
        `- Gia ban du kien: ${formatMoney(totals.salePrice)}.`,
        `- Tong gia von: ${formatMoney(totals.cost)}.`,
        `- Loi nhuan: ${formatMoney(totals.profit)}.`,
        `- Bien loi nhuan: ${formatNumber(totals.margin)}%, muc tieu: ${formatNumber(totals.targetMargin)}%.`,
        "",
        "Cach tra loi:",
        "- Neu khach hoi gia, hay tinh loi nhuan truoc khi de xuat gia ban.",
        "- Neu goi y combo, hay uu tien hoa theo mua, ton kho con hang va ngan sach khach.",
        "- Neu de xuat bai dang, hay viet ngan gon, ro uu dai, co loi keu goi hanh dong.",
        "- Neu cau hoi can du lieu moi, hay de nghi kiem tra Knowledge hoac Action tuong ung."
    ].join("\n");
}

function buildMarkdown() {
    const totals = getBouquetTotals();
    const knowledgeRows = state.knowledgeItems
        .map((item) => `| ${item.title} | ${item.category} | ${item.cadence} | ${statusLabels[item.status]} |`)
        .join("\n");
    const actionRows = state.actionItems
        .map((item) => `| ${item.name} | ${item.system} | ${item.purpose} | ${statusLabels[item.status]} |`)
        .join("\n");
    const componentRows = state.bouquet.components
        .map((item) => `| ${item.name} | ${formatMoney(item.unitCost)} | ${formatNumber(item.quantity)} | ${formatMoney(Number(item.unitCost) * Number(item.quantity))} |`)
        .join("\n");

    return [
        "# Shenlong Flower Assistant",
        "",
        `Cap nhat: ${formatDateTime(state.lastUpdated)}`,
        "",
        "## Knowledge",
        "",
        "| Tai lieu | Nhom | Chu ky | Trang thai |",
        "| --- | --- | --- | --- |",
        knowledgeRows || "| Chua co | - | - | - |",
        "",
        "## Actions",
        "",
        "| Action | He thong | Muc dich | Trang thai |",
        "| --- | --- | --- | --- |",
        actionRows || "| Chua co | - | - | - |",
        "",
        "## Profit Guard",
        "",
        `- Mau bo hoa: ${state.bouquet.name || "Chua dat ten"}`,
        `- Gia ban du kien: ${formatMoney(totals.salePrice)}`,
        `- Tong gia von: ${formatMoney(totals.cost)}`,
        `- Loi nhuan: ${formatMoney(totals.profit)}`,
        `- Bien loi nhuan: ${formatNumber(totals.margin)}%`,
        "",
        "| Hang muc | Gia von don vi | So luong | Thanh tien |",
        "| --- | --- | --- | --- |",
        componentRows || "| Chua co | - | - | - |",
        "",
        "## Prompt",
        "",
        "```text",
        elements.promptOutput.value,
        "```"
    ].join("\n");
}

function downloadText(filename, content, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}

function getPercent(value, total) {
    if (total === 0) {
        return 0;
    }

    return Math.round((value / total) * 100);
}

function formatMoney(value) {
    return `${Number(value || 0).toLocaleString("vi-VN", {
        maximumFractionDigits: 0
    })} d`;
}

function formatNumber(value) {
    return Number(value || 0).toLocaleString("vi-VN", {
        maximumFractionDigits: 1
    });
}

function formatDate(value) {
    return new Date(value).toLocaleDateString("vi-VN");
}

function formatDateTime(value) {
    return new Date(value).toLocaleString("vi-VN");
}

function escapeHtml(text) {
    return String(text)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}
