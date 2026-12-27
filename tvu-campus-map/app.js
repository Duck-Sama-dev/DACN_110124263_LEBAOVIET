/* ================================
   1. KHỞI TẠO ĐỒ THỊ
================================ */

const graph = {};

function addNode(id, position) {
    graph[id] = { x: position[0], y: position[1], edges: [] };
}

function addEdge(a, b) {
    if (!graph[a] || !graph[b]) return;
    if (graph[a].edges.some(edge => edge.node === b)) return;
    const distance = Math.hypot(graph[a].x - graph[b].x, graph[a].y - graph[b].y);
    graph[a].edges.push({ node: b, distance });
    graph[b].edges.push({ node: a, distance });
}

function addDirectedEdge(a, b) {
    if (!graph[a] || !graph[b]) return;
    if (graph[a].edges.some(edge => edge.node === b)) return;
    const distance = Math.hypot(graph[a].x - graph[b].x, graph[a].y - graph[b].y);
    graph[a].edges.push({ node: b, distance });
}

Object.entries(junctions).forEach(([id, position]) => addNode(id, position));
Object.entries(places).forEach(([name, position]) => addNode(name, position));

roads.forEach(([a, b]) => addEdge(a, b));
oneWayDownEdges.forEach(([a, b]) => addDirectedEdge(a, b));
roundaboutEdges.forEach(([a, b]) => addDirectedEdge(a, b));
oneWayUpEdges.forEach(([a, b]) => addDirectedEdge(a, b));
medianCrossingEdges.forEach(([a, b]) => addEdge(a, b));
Object.entries(access).forEach(([place, junction]) => addEdge(place, junction));

let activeFilter = "all";
const RECENT_ROUTES_KEY = "tvu-campus-recent-routes";
const MAX_RECENT_ROUTES = 5;
const LANG_KEY = "tvu-campus-lang";
let currentLang = (() => {
    try { return localStorage.getItem(LANG_KEY) === "en" ? "en" : "vi"; } catch (e) { return "vi"; }
})();

const I18N = {
    vi: {
        pageTitle: "Bản đồ chỉ đường TVU",
        metaDesc: "Bản đồ chỉ đường đi bộ trong khuôn viên Khu I, Trường Đại học Trà Vinh. Tìm lộ trình ngắn nhất giữa 34 địa điểm, phòng học, căn tin, nhà xe và ký túc xá.",
        logoAlt: "Logo Đại học Trà Vinh",
        headerOrg: "Đại học Trà Vinh",
        headerTitle: "Bản đồ chỉ đường khuôn viên Khu I",
        headerBadge: "34 địa điểm",
        langToggleAria: "Switch to English",
        panelTitle: "Bản đồ TVU",
        panelSubtitle: "Chỉ đường đi bộ trong khuôn viên",
        startPlaceholder: "Tìm điểm xuất phát…",
        startAria: "Tìm điểm xuất phát",
        startClearAria: "Xóa điểm xuất phát",
        startClearTitle: "Xóa",
        startMenuAria: "Mở danh sách điểm xuất phát",
        startSuggestionsAria: "Gợi ý điểm xuất phát",
        startSelectAria: "Điểm xuất phát",
        startDefaultOpt: "Chọn điểm xuất phát",
        endPlaceholder: "Tìm điểm đến…",
        endAria: "Tìm điểm đến",
        endClearAria: "Xóa điểm đến",
        endClearTitle: "Xóa",
        endMenuAria: "Mở danh sách điểm đến",
        endSuggestionsAria: "Gợi ý điểm đến",
        endSelectAria: "Điểm đến",
        endDefaultOpt: "Chọn điểm đến",
        swapTitle: "Đổi chiều đi / đến",
        findBtn: "Tìm đường",
        resetBtn: "Đặt lại",
        filterAria: "Lọc nhóm địa điểm",
        filterAll: "Tất cả",
        filterCanteen: "Căn tin",
        filterParking: "Nhà xe",
        filterB: "Khu B",
        filterC: "Khu A/C",
        filterD: "Khu D",
        hintClickMap: "Bấm trực tiếp lên bản đồ để chọn điểm",
        showJunctions: "Hiện mã chốt",
        hideJunctions: "Ẩn mã chốt",
        promptInitial: "Chọn điểm xuất phát và điểm đến để xem lộ trình ngắn nhất.",
        promptReset: "Chọn điểm xuất phát và điểm đến để tìm đường.",
        promptMissing: "Vui lòng chọn điểm xuất phát và điểm đến!",
        promptSame: "Điểm xuất phát và điểm đến không được trùng nhau!",
        promptNotFound: "Không tìm thấy tuyến đường phù hợp.",
        selectedStart: "Đã chọn điểm xuất phát:",
        selectedStartHintMap: "Tiếp tục chọn điểm đến trên bản đồ hoặc danh sách.",
        selectedStartHint: "Chọn thêm điểm đến để xem lộ trình.",
        selectedEnd: "Đã chọn điểm đến:",
        selectedEndHint: "Chọn thêm điểm xuất phát để xem lộ trình.",
        legendSummary: "Chú thích bản đồ",
        legendRoad: "Đường đi bộ",
        legendRoute: "Lộ trình chỉ đường",
        legendGreen: "Con lươn phân cách",
        legendLake: "Hồ nước",
        legendGate: "Cổng ra vào",
        legendB: "Khu B & Nhà xe",
        legendC: "Khu A & Khu C",
        legendD: "Khu D & Ký túc xá",
        legendCampus: "Quảng trường & Sân bóng",
        legendScale: "Tỷ lệ ước tính: dọc trục B1–B2 là ~20 m (tốc độ đi bộ ~80 m/phút).",
        resizeTitle: "Kéo để đổi kích thước",
        lakeLabel: "HỒ NƯỚC",
        zoomInTitle: "Phóng to",
        zoomInAria: "Phóng to bản đồ",
        zoomOutTitle: "Thu nhỏ",
        zoomOutAria: "Thu nhỏ bản đồ",
        zoomResetTitle: "Mặc định",
        zoomResetAria: "Đặt lại mức thu phóng",
        footerTitle: "BẢN ĐỒ CHỈ ĐƯỜNG - ĐẠI HỌC TRÀ VINH",
        footerAddress: "Đ/c: Số 126, đường Nguyễn Thiện Thành, phường Hòa Thuận, tỉnh Vĩnh Long.",
        catGate: "Cổng ra vào",
        catB: "Khu B & Nhà xe",
        catC: "Khu A & Khu C",
        catD: "Khu D & Ký túc xá",
        catCampus: "Khuôn viên chung",
        badgeStart: "Đi",
        badgeEnd: "Đến",
        stepStart: "Xuất phát từ {place}.",
        stepCrossing: "Băng qua con lươn phân cách.",
        stepRoundabout: "Đi vào vòng xoay theo chiều ngược kim đồng hồ.",
        stepArrive: "Đi tiếp {dist}và đến {place}.",
        stepDistApprox: "khoảng {m} m ",
        stepTurnRight: "rẽ phải",
        stepTurnLeft: "rẽ trái",
        stepStraightTurn: "Đi thẳng ~{m} m rồi {turn}.",
        resultFound: "Đã tìm thấy lộ trình ngắn nhất",
        shareBtn: "Chia sẻ",
        copyBtn: "Sao chép",
        copiedBtn: "Đã sao chép!",
        copyFailedBtn: "Không thể sao chép",
        copyLinkBtn: "Sao chép link",
        metricDist: "Khoảng cách",
        metricTime: "Thời gian",
        metricTimeVal: "~{min} phút",
        metricJunctions: "Qua chốt",
        metricJunctionsVal: "{n} chốt",
        routeLabel: "Hành trình:",
        stepsSummary: "Chỉ dẫn từng bước ({n} bước)",
        junctionsSummary: "Xem chi tiết từng chốt ({n} điểm)",
        shareText: "Lộ trình: {from} → {to} (~{m} m, ~{min} phút)",
        recentTitle: "Gần đây",
        recentClear: "Xóa"
    },
    en: {
        pageTitle: "TVU Campus Map",
        metaDesc: "Walking navigation map for Campus I, Tra Vinh University. Find the shortest route between 34 places, classrooms, canteens, parking lots, and the dormitory.",
        logoAlt: "Tra Vinh University Logo",
        headerOrg: "Tra Vinh University",
        headerTitle: "Campus I Navigation Map",
        headerBadge: "34 places",
        langToggleAria: "Chuyển sang tiếng Việt",
        panelTitle: "TVU Map",
        panelSubtitle: "Campus walking directions",
        startPlaceholder: "Search starting point…",
        startAria: "Search starting point",
        startClearAria: "Clear starting point",
        startClearTitle: "Clear",
        startMenuAria: "Open starting points list",
        startSuggestionsAria: "Starting point suggestions",
        startSelectAria: "Starting point",
        startDefaultOpt: "Select starting point",
        endPlaceholder: "Search destination…",
        endAria: "Search destination",
        endClearAria: "Clear destination",
        endClearTitle: "Clear",
        endMenuAria: "Open destinations list",
        endSuggestionsAria: "Destination suggestions",
        endSelectAria: "Destination",
        endDefaultOpt: "Select destination",
        swapTitle: "Swap start / destination",
        findBtn: "Find route",
        resetBtn: "Reset",
        filterAria: "Filter places by group",
        filterAll: "All",
        filterCanteen: "Canteens",
        filterParking: "Parking",
        filterB: "Zone B",
        filterC: "Zone A/C",
        filterD: "Zone D",
        hintClickMap: "Click directly on the map to pick a point",
        showJunctions: "Show nodes",
        hideJunctions: "Hide nodes",
        promptInitial: "Select a starting point and destination to view the shortest route.",
        promptReset: "Select a starting point and destination to find a route.",
        promptMissing: "Please select both a starting point and a destination!",
        promptSame: "Starting point and destination cannot be the same!",
        promptNotFound: "No suitable route found.",
        selectedStart: "Starting point selected:",
        selectedStartHintMap: "Select a destination on the map or from the list.",
        selectedStartHint: "Select a destination to view the route.",
        selectedEnd: "Destination selected:",
        selectedEndHint: "Select a starting point to view the route.",
        legendSummary: "Map legend",
        legendRoad: "Walking path",
        legendRoute: "Shortest route",
        legendGreen: "Median divider",
        legendLake: "Lake",
        legendGate: "Entrance gate",
        legendB: "Zone B & Parking",
        legendC: "Zone A & Zone C",
        legendD: "Zone D & Dormitory",
        legendCampus: "Central Square & Field",
        legendScale: "Estimated scale: B1–B2 axis is ~20 m (walking speed ~80 m/min).",
        resizeTitle: "Drag to resize",
        lakeLabel: "LAKE",
        zoomInTitle: "Zoom in",
        zoomInAria: "Zoom in map",
        zoomOutTitle: "Zoom out",
        zoomOutAria: "Zoom out map",
        zoomResetTitle: "Default",
        zoomResetAria: "Reset zoom level",
        footerTitle: "CAMPUS NAVIGATION MAP - TRA VINH UNIVERSITY",
        footerAddress: "Address: 126 Nguyen Thien Thanh St., Hoa Thuan Ward, Vinh Long Province.",
        catGate: "Gates",
        catB: "Zone B & Parking",
        catC: "Zone A & Zone C",
        catD: "Zone D & Dormitory",
        catCampus: "Common areas",
        badgeStart: "Start",
        badgeEnd: "End",
        stepStart: "Start at {place}.",
        stepCrossing: "Cross the median divider.",
        stepRoundabout: "Enter the roundabout counterclockwise.",
        stepArrive: "Continue {dist}and arrive at {place}.",
        stepDistApprox: "about {m} m ",
        stepTurnRight: "turn right",
        stepTurnLeft: "turn left",
        stepStraightTurn: "Go straight ~{m} m then {turn}.",
        resultFound: "Shortest route found",
        shareBtn: "Share",
        copyBtn: "Copy",
        copiedBtn: "Copied!",
        copyFailedBtn: "Copy failed",
        copyLinkBtn: "Copy link",
        metricDist: "Distance",
        metricTime: "Time",
        metricTimeVal: "~{min} min",
        metricJunctions: "Nodes",
        metricJunctionsVal: "{n} nodes",
        routeLabel: "Route:",
        stepsSummary: "Step-by-step directions ({n} steps)",
        junctionsSummary: "View node details ({n} points)",
        shareText: "Route: {from} → {to} (~{m} m, ~{min} min)",
        recentTitle: "Recent",
        recentClear: "Clear"
    }
};

function t(key, vars) {
    let text = (I18N[currentLang] && I18N[currentLang][key]) || I18N.vi[key] || key;
    if (vars) {
        Object.entries(vars).forEach(([k, v]) => {
            text = text.replace(`{${k}}`, v);
        });
    }
    return text;
}

function setNodeText(selector, value) {
    const el = document.querySelector(selector);
    if (el) el.textContent = value;
}

function setAttr(selector, attr, value) {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
}

function setTrailingText(selector, value) {
    const el = document.querySelector(selector);
    if (!el) return;
    const textNode = [...el.childNodes].find(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim());
    if (textNode) textNode.textContent = ` ${value}`;
}

function displayPlace(name) {
    return typeof getPlaceDisplayName === "function" ? getPlaceDisplayName(name) : name;
}

const placesLayer = document.getElementById("places");
const startSelect = document.getElementById("start");
const endSelect = document.getElementById("end");
const METERS_PER_UNIT = 1 / 3;

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function renderPlaceLabel(label, name, x, y, radius) {
    const text = displayPlace(name);
    const lines = splitPlaceLabel(text, radius);
    const maxLineLen = Math.max(...lines.map(l => l.length));
    const maxFontByWidth = (radius * 1.65) / Math.max(maxLineLen * 0.58, 1);
    const maxFontByLines = lines.length > 2 ? 7 : lines.length === 2 ? 8 : 9.5;
    const fontSize = Math.max(6, Math.min(maxFontByLines, maxFontByWidth));
    const lineHeight = fontSize * 1.15;
    const startY = y - ((lines.length - 1) * lineHeight) / 2;

    label.textContent = "";
    label.style.fontSize = `${fontSize.toFixed(1)}px`;

    lines.forEach((line, idx) => {
        const tspan = document.createElementNS("http://www.w3.org/2000/svg", "tspan");
        tspan.setAttribute("x", x);
        tspan.setAttribute("y", (startY + idx * lineHeight).toFixed(1));
        tspan.setAttribute("dominant-baseline", "central");
        tspan.textContent = line;
        label.appendChild(tspan);
    });
}

Object.entries(places).forEach(([name, position]) => {
    const [x, y] = position;
    const category = getPlaceCategory(name);
    const radius = name === "Ký túc xá" ? 40 : 23;

    const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
    group.setAttribute("class", `place place-${category}`);
    group.setAttribute("data-name", name);
    group.setAttribute("filter", "url(#nodeShadow)");

    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", x);
    circle.setAttribute("cy", y);
    circle.setAttribute("r", radius);
    circle.setAttribute("class", "place-circle");

    const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
    label.setAttribute("x", x);
    label.setAttribute("y", y);
    label.setAttribute("class", "place-label");

    renderPlaceLabel(label, name, x, y, radius);

    group.addEventListener("click", () => handlePlaceClick(name));

    group.appendChild(circle);
    group.appendChild(label);
    placesLayer.appendChild(group);
});

function updatePlaceLabels() {
    document.querySelectorAll(".place").forEach(group => {
        const name = group.getAttribute("data-name");
        const pos = places[name];
        const label = group.querySelector(".place-label");
        if (!pos || !label) return;
        const radius = name === "Ký túc xá" ? 40 : 23;
        renderPlaceLabel(label, name, pos[0], pos[1], radius);
        group.setAttribute("aria-label", displayPlace(name));
    });
}

function splitPlaceLabel(name, radius) {
    const maxChars = radius >= 35 ? 12 : 8;
    if (name.length <= maxChars || !name.includes(" ")) {
        return [name];
    }

    const words = name.split(" ");
    const lines = [];
    let current = "";

    for (const word of words) {
        const candidate = current ? `${current} ${word}` : word;
        if (current && candidate.length > maxChars) {
            lines.push(current);
            current = word;
        } else {
            current = candidate;
        }
    }
    if (current) lines.push(current);
    return lines;
}

function handlePlaceClick(name) {
    if (!startSelect.value || (startSelect.value && endSelect.value)) {
        startSelect.value = name;
        endSelect.value = "";
        document.getElementById("routeLayer").innerHTML = "";
        syncSearchFields();
        syncRouteUrl();
        highlightSelectedMarkers();
        document.getElementById("result").innerHTML = `
            <strong>${escapeHtml(t("selectedStart"))}</strong> ${escapeHtml(displayPlace(name))}<br>
            <span class="hint-text">${escapeHtml(t("selectedStartHintMap"))}</span>
        `;
    } else if (startSelect.value !== name) {
        endSelect.value = name;
        syncSearchFields();
        syncRouteUrl();
        findPath();
    }
}


/* ================================
   3. HIỂN THỊ NÚT GIAO THÔNG
================================ */

let showJunctions = false;

function renderJunctions() {
    const junctionsLayer = document.getElementById("junctions");
    if (!junctionsLayer) return;

    junctionsLayer.innerHTML = "";

    Object.entries(junctions).forEach(([id, position]) => {
        const [x, y] = position;

        const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
        group.setAttribute("class", "junction-node");

        const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("cx", x);
        circle.setAttribute("cy", y);
        circle.setAttribute("r", 4);

        const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
        label.setAttribute("x", x + 6);
        label.setAttribute("y", y + 3);
        label.textContent = id;

        group.appendChild(circle);
        group.appendChild(label);
        junctionsLayer.appendChild(group);
    });

    junctionsLayer.style.display = showJunctions ? "inline" : "none";
}

function toggleJunctions() {
    const junctionsLayer = document.getElementById("junctions");
    const btn = document.getElementById("toggleJunctionsBtn");
    showJunctions = !showJunctions;
    junctionsLayer.style.display = showJunctions ? "inline" : "none";
    btn.textContent = t(showJunctions ? "hideJunctions" : "showJunctions");
    btn.classList.toggle("active", showJunctions);
}

window.addEventListener("DOMContentLoaded", () => {
    renderJunctions();
});


/* ================================
   4. DANH SÁCH ĐIỂM XUẤT PHÁT / ĐẾN & ZOOM
================================ */

function populatePlaceSelects() {
    const prevStart = startSelect.value;
    const prevEnd = endSelect.value;
    const categoryOrder = [
        { key: "gate", label: t("catGate") },
        { key: "zone-b", label: t("catB") },
        { key: "zone-c", label: t("catC") },
        { key: "zone-d", label: t("catD") },
        { key: "zone-campus", label: t("catCampus") }
    ];

    const grouped = {};
    categoryOrder.forEach(({ key }) => { grouped[key] = []; });
    Object.keys(places).forEach(name => {
        const cat = getPlaceCategory(name);
        (grouped[cat] || grouped["zone-campus"]).push(name);
    });

    const defaults = [
        { select: startSelect, text: t("startDefaultOpt"), val: prevStart },
        { select: endSelect, text: t("endDefaultOpt"), val: prevEnd }
    ];

    defaults.forEach(({ select, text, val }) => {
        select.innerHTML = "";
        select.appendChild(new Option(text, ""));
        categoryOrder.forEach(({ key, label }) => {
            if (!grouped[key].length) return;
            const optgroup = document.createElement("optgroup");
            optgroup.label = label;
            grouped[key].forEach(name => optgroup.appendChild(new Option(displayPlace(name), name)));
            select.appendChild(optgroup);
        });
        select.value = val;
    });
}

populatePlaceSelects();

function handleSelectChange() {
    syncSearchFields();
    syncRouteUrl();
    if (startSelect.value && endSelect.value && startSelect.value !== endSelect.value) {
        findPath();
    } else {
        document.getElementById("routeLayer").innerHTML = "";
        highlightSelectedMarkers();
        if (startSelect.value && endSelect.value && startSelect.value === endSelect.value) {
            document.getElementById("result").textContent = t("promptSame");
        } else if (startSelect.value) {
            document.getElementById("result").innerHTML = `
                <strong>${escapeHtml(t("selectedStart"))}</strong> ${escapeHtml(displayPlace(startSelect.value))}<br>
                <span class="hint-text">${escapeHtml(t("selectedStartHint"))}</span>
            `;
        } else if (endSelect.value) {
            document.getElementById("result").innerHTML = `
                <strong>${escapeHtml(t("selectedEnd"))}</strong> ${escapeHtml(displayPlace(endSelect.value))}<br>
                <span class="hint-text">${escapeHtml(t("selectedEndHint"))}</span>
            `;
        } else {
            document.getElementById("result").textContent = t("promptInitial");
        }
    }
}

startSelect.addEventListener("change", handleSelectChange);
endSelect.addEventListener("change", handleSelectChange);

function swapPoints() {
    const temp = startSelect.value;
    startSelect.value = endSelect.value;
    endSelect.value = temp;
    syncSearchFields();
    syncRouteUrl();
    if (startSelect.value && endSelect.value) {
        findPath();
    } else {
        highlightSelectedMarkers();
    }
}

let currentZoom = 1;

function zoomMap(delta) {
    currentZoom = Math.min(1.8, Math.max(0.7, +(currentZoom + delta).toFixed(2)));
    applyZoom();
}

function resetZoom() {
    currentZoom = 1;
    applyZoom();
}

function applyZoom() {
    const svg = document.getElementById("campusMap");
    svg.style.width = `${695 * currentZoom}px`;
    svg.style.maxWidth = "none";
    document.getElementById("zoomLevel").textContent = `${Math.round(currentZoom * 100)}%`;
}


/* ================================
   5. THUẬT TOÁN DIJKSTRA
================================ */

function dijkstra(start, end) {
    if (!graph[start] || !graph[end]) return null;

    const nodes = Object.keys(graph);
    const distances = {};
    const hops = {};
    const previous = {};
    const visited = new Set();

    for (const node of nodes) {
        distances[node] = Infinity;
        hops[node] = Infinity;
        previous[node] = null;
    }
    distances[start] = 0;
    hops[start] = 0;

    while (visited.size < nodes.length) {
        let current = null;
        let minDist = Infinity;
        let minHops = Infinity;

        for (const node of nodes) {
            if (visited.has(node)) continue;
            const d = distances[node];
            const h = hops[node];
            if (d < minDist || (Math.abs(d - minDist) < 1e-6 && h < minHops)) {
                minDist = d;
                minHops = h;
                current = node;
            }
        }

        if (current === null || minDist === Infinity) break;
        if (current === end) break;

        visited.add(current);

        for (const edge of graph[current].edges) {
            if (visited.has(edge.node)) continue;

            const isPlace = Object.prototype.hasOwnProperty.call(places, edge.node);
            if (isPlace && edge.node !== end) continue;

            const newDistance = distances[current] + edge.distance;
            const newHops = hops[current] + 1;
            const isBetter =
                newDistance < distances[edge.node] - 1e-6 ||
                (Math.abs(newDistance - distances[edge.node]) <= 1e-6 && newHops < hops[edge.node]);

            if (isBetter) {
                distances[edge.node] = newDistance;
                hops[edge.node] = newHops;
                previous[edge.node] = current;
            }
        }
    }

    if (distances[end] === Infinity) return null;

    const path = [];
    let curr = end;
    while (curr !== null) {
        path.unshift(curr);
        curr = previous[curr];
    }

    return {
        path,
        distance: distances[end]
    };
}


/* ================================
   6. HIỂN THỊ ĐƯỜNG ĐI & HUY HIỆU
================================ */

function renderStatusBadges(start, end) {
    const badgesLayer = document.getElementById("statusBadges");
    if (!badgesLayer) return;
    badgesLayer.innerHTML = "";

    const items = [];
    if (start && places[start]) items.push({ name: start, text: t("badgeStart"), cls: "start" });
    if (end && places[end] && end !== start) items.push({ name: end, text: t("badgeEnd"), cls: "end" });

    items.forEach(({ name, text, cls }) => {
        const [x, y] = places[name];
        const radius = name === "Ký túc xá" ? 40 : 23;
        const w = Math.max(22, text.length * 5.8 + 10);
        const h = 14;
        const bx = x - w / 2;
        const by = y - radius - h / 2 - 2;

        const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
        g.setAttribute("class", `status-badge ${cls}`);

        const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        rect.setAttribute("x", bx);
        rect.setAttribute("y", by);
        rect.setAttribute("width", w);
        rect.setAttribute("height", h);
        rect.setAttribute("rx", 7);

        const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
        label.setAttribute("x", x);
        label.setAttribute("y", by + h / 2);
        label.textContent = text;

        g.appendChild(rect);
        g.appendChild(label);
        badgesLayer.appendChild(g);
    });
}

function highlightSelectedMarkers() {
    const start = startSelect.value;
    const end = endSelect.value;
    document.querySelectorAll(".place-circle").forEach(circle => {
        circle.classList.remove("start-point", "end-point");
    });

    document.querySelectorAll(".place").forEach(group => {
        const name = group.getAttribute("data-name");
        const circle = group.querySelector(".place-circle");

        if (name === start) {
            circle.classList.add("start-point");
        }
        if (name === end) {
            circle.classList.add("end-point");
        }
    });

    renderStatusBadges(start, end);
}

function buildRoutePathData(nodes) {
    if (!nodes.length) return "";
    const roundaboutSet = new Set(["R_TOP", "R_LEFT", "R_BOTTOM", "R_RIGHT"]);
    const R = 15;
    const cmds = [`M ${graph[nodes[0]].x} ${graph[nodes[0]].y}`];

    for (let i = 1; i < nodes.length; i++) {
        const prev = nodes[i - 1];
        const curr = nodes[i];
        const next = nodes[i + 1];
        const currPos = graph[curr];

        // Bỏ đoạn gấp khúc nhỏ (~1,7 m) ở đầu đường vào Nhà xe.
        if (prev === "U5" && curr === "U4" && next === "U4_NHAXE" && nodes[i + 2] === "V1") {
            cmds.push(`L ${graph["U4_NHAXE"].x} ${graph["U4_NHAXE"].y}`);
            continue;
        }

        // Đi thẳng làn trái (x=110) vào vòng xoay rồi ôm cung tròn sang R_LEFT
        if (prev === "L9" && curr === "R_TOP" && next === "R_LEFT") {
            cmds.push(`L 110 677`);
            cmds.push(`A ${R} ${R} 0 0 0 ${graph[next].x} ${graph[next].y}`);
            i++;
            continue;
        }

        // Ôm cung tròn từ R_RIGHT về làn phải (x=125) rồi đi thẳng lên U9
        if (prev === "R_RIGHT" && curr === "U9") {
            cmds.push(`A ${R} ${R} 0 0 0 125 677`);
            cmds.push(`L ${currPos.x} ${currPos.y}`);
            continue;
        }

        // Ôm cung tròn ngược chiều kim đồng hồ giữa các điểm trên vòng xoay
        if (roundaboutSet.has(prev) && roundaboutSet.has(curr)) {
            cmds.push(`A ${R} ${R} 0 0 0 ${currPos.x} ${currPos.y}`);
            continue;
        }

        cmds.push(`L ${currPos.x} ${currPos.y}`);
    }

    return cmds.join(" ");
}

function buildStepInstructions(nodes) {
    if (nodes.length < 2) return [];
    const roundaboutSet = new Set(["R_TOP", "R_LEFT", "R_BOTTOM", "R_RIGHT"]);
    const isCrossing = (a, b) =>
        (a.startsWith("L") && b.startsWith("U")) || (a.startsWith("U") && b.startsWith("L"));

    const steps = [t("stepStart", { place: displayPlace(nodes[0]) })];
    let pendingDist = 0;
    let roundaboutNoted = false;

    for (let i = 1; i < nodes.length; i++) {
        const prev = nodes[i - 1];
        const curr = nodes[i];
        const segDist = Math.hypot(graph[curr].x - graph[prev].x, graph[curr].y - graph[prev].y) * METERS_PER_UNIT;
        pendingDist += segDist;

        if (isCrossing(prev, curr) && Math.abs(graph[curr].y - graph[prev].y) < 12) {
            steps.push(t("stepCrossing"));
            pendingDist = 0;
            continue;
        }

        if (roundaboutSet.has(curr)) {
            if (!roundaboutNoted) {
                steps.push(t("stepRoundabout"));
                roundaboutNoted = true;
                pendingDist = 0;
            }
            continue;
        } else {
            roundaboutNoted = false;
        }

        if (i === nodes.length - 1) {
            const distText = Math.round(pendingDist) >= 10 ? t("stepDistApprox", { m: Math.round(pendingDist) }) : "";
            steps.push(t("stepArrive", { dist: distText, place: displayPlace(curr) }));
            break;
        }

        const next = nodes[i + 1];
        const v1x = graph[curr].x - graph[prev].x;
        const v1y = graph[curr].y - graph[prev].y;
        const v2x = graph[next].x - graph[curr].x;
        const v2y = graph[next].y - graph[curr].y;
        const len1 = Math.hypot(v1x, v1y);
        const len2 = Math.hypot(v2x, v2y);

        if (len1 < 1e-3 || len2 < 1e-3) continue;

        const dot = (v1x * v2x + v1y * v2y) / (len1 * len2);
        const angle = Math.acos(Math.max(-1, Math.min(1, dot))) * (180 / Math.PI);
        if (angle >= 40) {
            const cross = v1x * v2y - v1y * v2x;
            const turn = t(cross > 0 ? "stepTurnRight" : "stepTurnLeft");
            if (Math.round(pendingDist) >= 10) {
                steps.push(t("stepStraightTurn", { m: Math.round(pendingDist), turn }));
            } else {
                steps.push(`${turn.charAt(0).toUpperCase() + turn.slice(1)}.`);
            }
            pendingDist = 0;
        }
    }

    return steps;
}

function findPath(options = {}) {
    const start = startSelect.value;
    const end = endSelect.value;

    if (!start || !end) {
        document.getElementById("result").textContent = t("promptMissing");
        return;
    }

    if (start === end) {
        document.getElementById("result").textContent = t("promptSame");
        return;
    }

    const result = dijkstra(start, end);
    const routeLayer = document.getElementById("routeLayer");
    routeLayer.innerHTML = "";

    highlightSelectedMarkers();

    if (!result) {
        document.getElementById("result").textContent = t("promptNotFound");
        return;
    }

    const validPathNodes = result.path.filter(node => graph[node]);
    const pathData = buildRoutePathData(validPathNodes);

    const routeBackdrop = document.createElementNS("http://www.w3.org/2000/svg", "path");
    routeBackdrop.setAttribute("d", pathData);
    routeBackdrop.setAttribute("class", "route-backdrop");
    routeLayer.appendChild(routeBackdrop);

    const route = document.createElementNS("http://www.w3.org/2000/svg", "path");
    route.setAttribute("d", pathData);
    route.setAttribute("class", "route-line");
    route.setAttribute("filter", "url(#routeGlow)");
    routeLayer.appendChild(route);

    const routeFlow = document.createElementNS("http://www.w3.org/2000/svg", "path");
    routeFlow.setAttribute("d", pathData);
    routeFlow.setAttribute("class", "route-flow");
    routeLayer.appendChild(routeFlow);

    const placeNames = result.path.filter(node =>
        Object.prototype.hasOwnProperty.call(places, node)
    );

    const junctionNames = result.path.filter(node =>
        Object.prototype.hasOwnProperty.call(junctions, node)
    );

    const distanceMeters = Math.max(1, Math.round(result.distance * METERS_PER_UNIT));
    const estimatedMinutes = Math.max(1, Math.round(distanceMeters / 80));
    const steps = buildStepInstructions(validPathNodes);
    const stepsHtml = steps.map(step => `<li>${escapeHtml(step)}</li>`).join("");
    const destInfo = typeof getPlaceDescription === "function" ? getPlaceDescription(end) : "";
    const canNativeShare = Boolean(navigator.share);

    if (!options.silent) saveRecentRoute(start, end);

    document.getElementById("result").innerHTML = `
        <div class="result-header-row">
            <div class="result-header">&#10004; ${escapeHtml(t("resultFound"))}</div>
            <div class="result-actions">
                ${canNativeShare ? `<button type="button" class="copy-route-btn" id="shareRouteBtn">${escapeHtml(t("shareBtn"))}</button>` : ''}
                <button type="button" class="copy-route-btn" id="copyRouteBtn">${escapeHtml(t("copyBtn"))}</button>
            </div>
        </div>
        <div class="result-metrics">
            <div class="metric-box">
                <span>${escapeHtml(t("metricDist"))}</span>
                <b>~${distanceMeters} m</b>
            </div>
            <div class="metric-box">
                <span>${escapeHtml(t("metricTime"))}</span>
                <b>${escapeHtml(t("metricTimeVal", { min: estimatedMinutes }))}</b>
            </div>
            <div class="metric-box">
                <span>${escapeHtml(t("metricJunctions"))}</span>
                <b>${escapeHtml(t("metricJunctionsVal", { n: junctionNames.length }))}</b>
            </div>
        </div>
        <p class="route-summary"><b>${escapeHtml(t("routeLabel"))}</b> ${placeNames.map(n => escapeHtml(displayPlace(n))).join(" &rarr; ")}</p>
        ${destInfo ? `<div class="place-info-box"><b>${escapeHtml(displayPlace(end))}:</b> ${escapeHtml(destInfo)}</div>` : ''}
        <details class="route-details" open style="margin-top:8px">
            <summary>${escapeHtml(t("stepsSummary", { n: steps.length }))}</summary>
            <ol class="step-list">${stepsHtml}</ol>
        </details>
        <details class="route-details" style="margin-top:6px">
            <summary>${escapeHtml(t("junctionsSummary", { n: result.path.length }))}</summary>
            <p>${result.path.map(n => escapeHtml(places[n] ? displayPlace(n) : n)).join(" &rarr; ")}</p>
        </details>
    `;

    const copyBtn = document.getElementById("copyRouteBtn");
    if (copyBtn) {
        copyBtn.addEventListener("click", () => copyRouteLink(copyBtn));
    }
    const shareBtn = document.getElementById("shareRouteBtn");
    if (shareBtn) {
        shareBtn.addEventListener("click", () => {
            navigator.share({
                title: t("pageTitle"),
                text: t("shareText", { from: displayPlace(start), to: displayPlace(end), m: distanceMeters, min: estimatedMinutes }),
                url: window.location.href
            }).catch(() => {});
        });
    }

    if (!options.silent) {
        scrollToRoute(route);
        if (window.innerWidth <= 860) {
            const viewport = document.getElementById("mapScroll");
            if (viewport) viewport.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }
}

function copyRouteLink(button) {
    const url = window.location.href;
    const onDone = (ok) => {
        button.textContent = t(ok ? "copiedBtn" : "copyFailedBtn");
        window.setTimeout(() => { button.textContent = t("copyLinkBtn"); }, 1800);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => onDone(true)).catch(() => fallbackCopy(url, onDone));
    } else {
        fallbackCopy(url, onDone);
    }
}

function fallbackCopy(text, onDone) {
    try {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.setAttribute("readonly", "");
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(temp);
        onDone(ok);
    } catch (error) {
        onDone(false);
    }
}

function scrollToRoute(routeEl) {
    const container = document.getElementById("mapScroll");
    if (!container || !routeEl) return;

    const containerRect = container.getBoundingClientRect();
    const routeRect = routeEl.getBoundingClientRect();
    const targetLeft = container.scrollLeft + (routeRect.left + routeRect.width / 2) - (containerRect.left + containerRect.width / 2);
    const targetTop = container.scrollTop + (routeRect.top + routeRect.height / 2) - (containerRect.top + containerRect.height / 2);

    container.scrollTo({
        left: Math.max(0, targetLeft),
        top: Math.max(0, targetTop),
        behavior: "smooth"
    });
}


/* ================================
   7. ĐẶT LẠI BẢN ĐỒ
================================ */

function resetMap() {
    startSelect.value = "";
    endSelect.value = "";
    syncSearchFields();
    syncRouteUrl();

    document.getElementById("routeLayer").innerHTML = "";
    document.getElementById("statusBadges").innerHTML = "";

    document.querySelectorAll(".place-circle").forEach(circle => {
        circle.classList.remove("start-point", "end-point");
    });

    document.getElementById("result").textContent = t("promptReset");
}
/* ================================
   8. PHÓNG TO / THU NHỎ BẰNG CTRL + CUỘN
================================ */

const mapScroll = document.getElementById("mapScroll");

if (mapScroll) {
    // Phóng to / thu nhỏ bằng Ctrl + con lăn chuột
    mapScroll.addEventListener("wheel", (e) => {
        if (!e.ctrlKey) return;
        e.preventDefault();
        zoomMap(e.deltaY < 0 ? 0.1 : -0.1);
    }, { passive: false });
}
/* ================================
   9. KÉO THẢ HỘP ĐIỀU KHIỂN
================================ */

const panel = document.querySelector(".floating-panel");
const panelHeader = document.querySelector(".panel-header");

if (panel && panelHeader) {
    let isDraggingPanel = false;
    let offsetX = 0;
    let offsetY = 0;

    panelHeader.addEventListener("mousedown", (e) => {
        isDraggingPanel = true;
        panelHeader.classList.add("dragging");

        const rect = panel.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;

        panel.style.left = `${rect.left}px`;
        panel.style.top = `${rect.top}px`;
        panel.style.right = "auto";
        panel.style.bottom = "auto";
    });

    document.addEventListener("mousemove", (e) => {
        if (!isDraggingPanel) return;

        let newLeft = e.clientX - offsetX;
        let newTop = e.clientY - offsetY;

        const maxLeft = window.innerWidth - panel.offsetWidth;
        const maxTop = window.innerHeight - panel.offsetHeight;

        newLeft = Math.max(0, Math.min(newLeft, maxLeft));
        newTop = Math.max(56, Math.min(newTop, maxTop)); 

        panel.style.left = `${newLeft}px`;
        panel.style.top = `${newTop}px`;
    });

    document.addEventListener("mouseup", () => {
        if (!isDraggingPanel) return;
        isDraggingPanel = false;
        panelHeader.classList.remove("dragging");
    });
}
/* ================================
   10. KÉO ĐỔI KÍCH THƯỚC BOX
================================ */

const resizeHandle = document.getElementById("resizeHandle");

if (panel && resizeHandle) {
    let isResizing = false;
    let startWidth = 0;
    let startHeight = 0;
    let startMouseX = 0;
    let startMouseY = 0;

    resizeHandle.addEventListener("mousedown", (e) => {
        e.preventDefault();
        e.stopPropagation();
        isResizing = true;
        startWidth = panel.offsetWidth;
        startHeight = panel.offsetHeight;
        startMouseX = e.clientX;
        startMouseY = e.clientY;
    });

    document.addEventListener("mousemove", (e) => {
        if (!isResizing) return;
        const newWidth = Math.max(300, Math.min(startWidth + (e.clientX - startMouseX), window.innerWidth - panel.offsetLeft - 10));
        const newHeight = Math.max(220, Math.min(startHeight + (e.clientY - startMouseY), window.innerHeight - panel.offsetTop - 10));
        panel.style.width = `${newWidth}px`;
        panel.style.height = `${newHeight}px`;
    });

    document.addEventListener("mouseup", () => {
        isResizing = false;
    });

    // Xóa kích thước/vị trí inline khi thu nhỏ màn hình sang mobile
    window.addEventListener("resize", () => {
        if (window.innerWidth <= 860) {
            panel.style.left = "";
            panel.style.top = "";
            panel.style.right = "";
            panel.style.bottom = "";
            panel.style.width = "";
            panel.style.height = "";
        }
    });
}

bindPlaceSearch("startSearch", startSelect);
bindPlaceSearch("endSearch", endSelect);
function syncSearchFields() {
    document.getElementById("startSearch").value = startSelect.value ? displayPlace(startSelect.value) : "";
    document.getElementById("endSearch").value = endSelect.value ? displayPlace(endSelect.value) : "";
    if (typeof updateSearchClearButtons === "function") updateSearchClearButtons();
}

document.querySelectorAll(".place").forEach(group => {
    group.setAttribute("tabindex", "0");
    group.setAttribute("role", "button");
    group.setAttribute("aria-label", displayPlace(group.getAttribute("data-name")));
    group.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") { event.preventDefault(); handlePlaceClick(group.getAttribute("data-name")); syncSearchFields(); }
    });
});

function resolvePlaceParameter(value) {
    const norm = normalizePlaceText(value);
    return Object.keys(places).find(name => {
        const enName = typeof placeNamesEn !== "undefined" && placeNamesEn[name] ? placeNamesEn[name] : "";
        return name === value || normalizePlaceText(name) === norm || (enName && normalizePlaceText(enName) === norm);
    });
}
function setPlaceFilter(filter) {
    activeFilter = filter || "all";
    document.querySelectorAll(".filter-chip").forEach(chip => {
        chip.classList.toggle("active", chip.dataset.filter === activeFilter);
    });
    document.querySelectorAll(".place").forEach(group => {
        const name = group.getAttribute("data-name");
        const isSelected = name === startSelect.value || name === endSelect.value;
        const matches = typeof matchesPlaceFilter === "function" ? matchesPlaceFilter(name, activeFilter) : true;
        group.classList.toggle("dimmed", !matches && !isSelected);
    });
}

function loadRecentRoutes() {
    try {
        const raw = localStorage.getItem(RECENT_ROUTES_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        return [];
    }
}

function saveRecentRoute(from, to) {
    if (!from || !to || from === to) return;
    const list = loadRecentRoutes().filter(item => !(item.from === from && item.to === to));
    list.unshift({ from, to });
    try {
        localStorage.setItem(RECENT_ROUTES_KEY, JSON.stringify(list.slice(0, MAX_RECENT_ROUTES)));
    } catch (error) {}
    renderRecentRoutes();
}

function clearRecentRoutes() {
    try {
        localStorage.removeItem(RECENT_ROUTES_KEY);
    } catch (error) {}
    renderRecentRoutes();
}

function renderRecentRoutes() {
    const box = document.getElementById("recentRoutes");
    if (!box) return;
    const list = loadRecentRoutes().filter(item => places[item.from] && places[item.to]);
    if (!list.length) {
        box.hidden = true;
        box.innerHTML = "";
        return;
    }
    box.hidden = false;
    box.innerHTML = `
        <div class="recent-routes-title">
            <span>${escapeHtml(t("recentTitle"))}</span>
            <button type="button" class="clear-recent-btn" onclick="clearRecentRoutes()">${escapeHtml(t("recentClear"))}</button>
        </div>
        <div class="recent-list">
            ${list.map((item, idx) => `
                <button type="button" class="recent-chip" data-idx="${idx}">
                    ${escapeHtml(displayPlace(item.from))} → ${escapeHtml(displayPlace(item.to))}
                </button>
            `).join("")}
        </div>
    `;
    box.querySelectorAll(".recent-chip").forEach(btn => {
        btn.addEventListener("click", () => {
            const item = list[Number(btn.dataset.idx)];
            if (!item) return;
            startSelect.value = item.from;
            endSelect.value = item.to;
            syncSearchFields();
            syncRouteUrl();
            findPath();
        });
    });
}

function applyStaticTranslations() {
    document.documentElement.lang = currentLang;
    document.title = t("pageTitle");
    setAttr('meta[name="description"]', "content", t("metaDesc"));
    setAttr(".header-logo img", "alt", t("logoAlt"));
    setNodeText(".header-org", t("headerOrg"));
    setNodeText(".header-info h1", t("headerTitle"));
    setTrailingText(".header-badge", t("headerBadge"));

    const langBtn = document.getElementById("langToggle");
    if (langBtn) {
        langBtn.textContent = currentLang === "vi" ? "EN" : "VI";
        langBtn.setAttribute("aria-label", t("langToggleAria"));
    }

    setNodeText(".panel-header h2", t("panelTitle"));
    setNodeText(".panel-header p", t("panelSubtitle"));

    const startWrap = document.getElementById("startSearch")?.parentElement;
    const endWrap = document.getElementById("endSearch")?.parentElement;
    setAttr("#startSearch", "placeholder", t("startPlaceholder"));
    setAttr("#startSearch", "aria-label", t("startAria"));
    setAttr("#start", "aria-label", t("startSelectAria"));
    if (startWrap) {
        const c = startWrap.querySelector(".place-clear");
        const m = startWrap.querySelector(".place-menu-toggle");
        const s = startWrap.querySelector(".place-suggestions");
        if (c) { c.setAttribute("aria-label", t("startClearAria")); c.setAttribute("title", t("startClearTitle")); }
        if (m) m.setAttribute("aria-label", t("startMenuAria"));
        if (s) s.setAttribute("aria-label", t("startSuggestionsAria"));
    }
    setAttr("#endSearch", "placeholder", t("endPlaceholder"));
    setAttr("#endSearch", "aria-label", t("endAria"));
    setAttr("#end", "aria-label", t("endSelectAria"));
    if (endWrap) {
        const c = endWrap.querySelector(".place-clear");
        const m = endWrap.querySelector(".place-menu-toggle");
        const s = endWrap.querySelector(".place-suggestions");
        if (c) { c.setAttribute("aria-label", t("endClearAria")); c.setAttribute("title", t("endClearTitle")); }
        if (m) m.setAttribute("aria-label", t("endMenuAria"));
        if (s) s.setAttribute("aria-label", t("endSuggestionsAria"));
    }

    setAttr(".swap-btn", "title", t("swapTitle"));
    setNodeText(".primary-btn", t("findBtn"));
    setNodeText(".secondary-btn", t("resetBtn"));
    setAttr(".filter-bar", "aria-label", t("filterAria"));
    setNodeText('.filter-chip[data-filter="all"]', t("filterAll"));
    setNodeText('.filter-chip[data-filter="canteen"]', t("filterCanteen"));
    setNodeText('.filter-chip[data-filter="parking"]', t("filterParking"));
    setNodeText('.filter-chip[data-filter="zone-b"]', t("filterB"));
    setNodeText('.filter-chip[data-filter="zone-c"]', t("filterC"));
    setNodeText('.filter-chip[data-filter="zone-d"]', t("filterD"));
    setNodeText(".panel-tools .hint-text", t("hintClickMap"));
    setNodeText("#toggleJunctionsBtn", t(showJunctions ? "hideJunctions" : "showJunctions"));

    setNodeText(".legend-collapse summary", t("legendSummary"));
    const legendItems = document.querySelectorAll(".legend-grid p");
    const legendKeys = ["legendRoad", "legendRoute", "legendGreen", "legendLake", "legendGate", "legendB", "legendC", "legendD", "legendCampus"];
    legendItems.forEach((p, idx) => {
        const key = legendKeys[idx];
        const textNode = [...p.childNodes].find(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim());
        if (key && textNode) textNode.textContent = ` ${t(key)}`;
    });
    setNodeText(".legend-collapse .hint-text", t("legendScale"));
    setAttr("#resizeHandle", "title", t("resizeTitle"));
    setNodeText("#lakeGroup text", t("lakeLabel"));

    const zoomBtns = document.querySelectorAll(".zoom-controls button");
    if (zoomBtns[0]) { zoomBtns[0].title = t("zoomInTitle"); zoomBtns[0].setAttribute("aria-label", t("zoomInAria")); }
    if (zoomBtns[1]) { zoomBtns[1].title = t("zoomOutTitle"); zoomBtns[1].setAttribute("aria-label", t("zoomOutAria")); }
    if (zoomBtns[2]) { zoomBtns[2].title = t("zoomResetTitle"); zoomBtns[2].setAttribute("aria-label", t("zoomResetAria")); }

    setNodeText(".footer-title", t("footerTitle"));
    setNodeText(".footer-address", t("footerAddress"));
}

function applyLanguage(lang, options = {}) {
    currentLang = lang === "en" ? "en" : "vi";
    try { localStorage.setItem(LANG_KEY, currentLang); } catch (e) {}
    applyStaticTranslations();
    updatePlaceLabels();
    populatePlaceSelects();
    syncSearchFields();
    renderRecentRoutes();
    if (!options.init) {
        if (startSelect.value && endSelect.value && startSelect.value !== endSelect.value) {
            findPath({ silent: true });
        } else {
            handleSelectChange();
        }
    }
}

function toggleLanguage() {
    applyLanguage(currentLang === "vi" ? "en" : "vi");
}

function syncRouteUrl() {
    try {
        const url = new URL(window.location.href);
        if (startSelect.value) url.searchParams.set("from", startSelect.value); else url.searchParams.delete("from");
        if (endSelect.value) url.searchParams.set("to", endSelect.value); else url.searchParams.delete("to");
        history.replaceState(null, "", url);
    } catch (error) {}
}

const sharedUrl = new URL(window.location.href);
applyLanguage(currentLang, { init: true });
const sharedFrom = resolvePlaceParameter(sharedUrl.searchParams.get("from") || "");
const sharedTo = resolvePlaceParameter(sharedUrl.searchParams.get("to") || "");
if (sharedFrom) startSelect.value = sharedFrom;
if (sharedTo) endSelect.value = sharedTo;
syncSearchFields();
if (sharedFrom && sharedTo && sharedFrom !== sharedTo) findPath(); else if (sharedFrom || sharedTo) handleSelectChange();

// Pointer events for desktop/pen panning; touch uses native scroll and pinch-zoom.
let pointerPan = null;
if (mapScroll) {
    mapScroll.addEventListener("pointerdown", event => {
        if (event.pointerType === "touch") return;
        if (event.target.closest(".place") || event.target.closest("button, input, select")) return;
        pointerPan = { id: event.pointerId, x: event.clientX, y: event.clientY, left: mapScroll.scrollLeft, top: mapScroll.scrollTop };
        mapScroll.setPointerCapture(event.pointerId);
        mapScroll.classList.add("dragging");
    });
    mapScroll.addEventListener("pointermove", event => {
        if (!pointerPan || pointerPan.id !== event.pointerId) return;
        mapScroll.scrollLeft = pointerPan.left - (event.clientX - pointerPan.x);
        mapScroll.scrollTop = pointerPan.top - (event.clientY - pointerPan.y);
    });
    const stopPointerPan = event => {
        if (!pointerPan || pointerPan.id !== event.pointerId) return;
        pointerPan = null;
        mapScroll.classList.remove("dragging");
    };
    mapScroll.addEventListener("pointerup", stopPointerPan);
    mapScroll.addEventListener("pointercancel", stopPointerPan);
}

// Đăng ký Service Worker cho PWA khi chạy qua HTTP/HTTPS.
if ("serviceWorker" in navigator && (location.protocol === "http:" || location.protocol === "https:")) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
}
