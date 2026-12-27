/* ================================
   1. DANH SÁCH ĐỊA ĐIỂM
================================ */

const places = {
    "Cổng chính": [115, 40],
    "Cổng phụ": [340, 40],

    "B1": [45, 150],
    "B2": [45, 210],
    "B3": [45, 310],
    "Căn tin 1": [45, 360],
    "Nhà xe sinh viên": [45, 420],
    "B5": [45, 480],
    "B6": [45, 600],

    "B7": [117.5, 730],
    "B8": [235, 800],
    "B9": [25, 910],

    "A1": [215, 120],
    "C1": [425, 145],
    "Nhà xe": [255, 230],

    "Quảng trường": [235, 480],
    "Sân bóng": [235, 580],

    "C2": [385, 280],
    "C3": [445, 280],
    "C4": [525, 280],
    "C5": [525, 330],
    "C6": [525, 400],
    "C7": [425, 450],
    "C8": [385, 450],
    "C9": [525, 450],

    "D3": [410, 510],
    "D4": [470, 570],
    "D5": [410, 590],

    "D6": [340, 720],
    "D7": [355, 800],
    "D8": [465, 800],

    "Căn tin 2": [465, 730],
    "Ký túc xá": [655, 540],
    "Nhà xe dưới": [230, 730]
};

function getPlaceCategory(name) {
    if (name.startsWith("Cổng")) return "gate";
    if (name.startsWith("B") || name.includes("Nhà xe") || name === "Căn tin 1") return "zone-b";
    if (name.startsWith("A") || (name.startsWith("C") && name !== "Căn tin 2")) return "zone-c";
    if (name.startsWith("D") || name === "Ký túc xá" || name === "Căn tin 2") return "zone-d";
    return "zone-campus";
}


/* ================================
   2. CÁC NÚT GIAO THÔNG
================================ */

const junctions = {
    TOP_LEFT: [110, 5],
    TOP_MID: [340, 5],
    TOP_RIGHT: [580, 5],

    L1: [110, 55],
    L2: [110, 145],
    L3: [110, 205],
    L4: [110, 310],
    L5: [110, 360],
    L6: [110, 420],
    L7: [110, 480],
    L_QT_SB: [110, 540],
    L8: [110, 600],
    L9: [110, 650],

    L_B1: [70, 145],
    L_B2: [70, 205],
    L_B3: [70, 310],
    L_B4: [70, 360],
    L_B5: [70, 420],
    L_B6: [70, 480],
    L_B7: [70, 600],

    A1_TOP: [66.2, 119],
    A1_MID: [215, 120],
    LEFT_QT_SB: [125, 540],
    QT_SB_J: [235, 540],

    R_TOP: [117.5, 675],
    R_RIGHT: [132.5, 690],
    R_BOTTOM: [117.5, 705],
    R_LEFT: [102.5, 690],

    U1: [125, 60],
    U2: [125, 145],
    U3: [125, 205],
    U4: [125, 310],
    U4_NHAXE: [125, 315],
    U5: [125, 360],
    U6: [125, 420],
    U7: [125, 480],
    U8: [125, 600],
    U9: [125, 650],

    M1: [340, 65],
    M2: [340, 145],
    M3: [340, 315],
    M4: [340, 420],
    M5: [340, 540],
    M6: [340, 610],
    M7: [340, 690],
    M8: [340, 850],

    C1_GATE: [400, 145],
    C2_J: [385, 315],
    C2_TOP: [385, 300],
    C3_J: [445, 315],
    C3_TOP: [445, 300],
    C4_TOP: [490, 315],
    C5_J: [490, 330],
    C6_J: [490, 400],
    C7_J: [490, 420],
    C9_J: [490, 450],
    C_BOT_R: [490, 540],
    C8_J: [385, 420],
    C7_R: [435, 420],

    D1: [410, 540],
    D2: [470, 540],
    J_D3: [580, 540],
    J_D4: [580, 690],
    D5_BOT: [410, 690],
    D5_J: [385, 590],
    J_D6: [410, 730],
    J_D7: [410, 800],

    V1: [255, 315],

    BOTTOM1: [230, 690],
    BOTTOM2: [300, 690],
    BOTTOM3: [300, 800],
    BOTTOM4: [300, 850],
    BOTTOM5: [75, 850],
    BOTTOM6: [580, 840]
};


/* ================================
   3. MẠNG LƯỚI ĐƯỜNG ĐI BỘ (2 CHIỀU)
================================ */

const roads = [
    ["L1", "TOP_LEFT"],
    ["Cổng chính", "TOP_LEFT"],
    ["TOP_LEFT", "TOP_MID"],
    ["TOP_MID", "TOP_RIGHT"],
    ["TOP_MID", "M1"],
    ["Cổng phụ", "TOP_MID"],
    ["TOP_RIGHT", "J_D3"],
    ["J_D3", "J_D4"],
    ["J_D4", "BOTTOM6"],

    ["M1", "M2"],
    ["M2", "M3"],
    ["M3", "M4"],
    ["M4", "M5"],
    ["M5", "M6"],
    ["M6", "M7"],

    ["U4", "U4_NHAXE"],
    ["U4_NHAXE", "V1"],
    ["V1", "M3"],

    ["M2", "C1_GATE"],

    ["M3", "C2_J"],
    ["C2_J", "C2_TOP"],
    ["C2_J", "C3_J"],
    ["C3_J", "C3_TOP"],
    ["C3_J", "C4_TOP"],
    ["C4_TOP", "C5_J"],
    ["C5_J", "C6_J"],
    ["C6_J", "C7_J"],
    ["C7_J", "C9_J"],
    ["C9_J", "C_BOT_R"],

    ["M4", "C8_J"],
    ["C8_J", "C7_R"],
    ["C7_R", "C7_J"],

    ["M5", "D1"],
    ["D1", "D2"],
    ["D2", "C_BOT_R"],
    ["C_BOT_R", "J_D3"],
    ["D1", "D5_BOT"],
    ["M6", "D5_J"],
    ["D5", "D1"],
    ["D5", "D5_BOT"],

    ["L_QT_SB", "LEFT_QT_SB"],
    ["LEFT_QT_SB", "QT_SB_J"],
    ["QT_SB_J", "M5"],

    ["R_RIGHT", "BOTTOM1"],
    ["BOTTOM1", "BOTTOM2"],
    ["BOTTOM2", "M7"],
    ["M7", "D5_BOT"],
    ["D5_BOT", "J_D4"],

    ["D5_BOT", "J_D6"],
    ["J_D6", "J_D7"],
    ["BOTTOM2", "BOTTOM3"],
    ["BOTTOM3", "BOTTOM4"],
    ["BOTTOM4", "BOTTOM5"],
    ["BOTTOM4", "M8"],
    ["J_D7", "BOTTOM3"],

    ["L_B1", "L2"], ["L_B2", "L3"], ["L_B3", "L4"], ["L_B4", "L5"],
    ["L_B5", "L6"], ["L_B6", "L7"], ["L_B7", "L8"],

    ["L1", "U1"],
    ["L1", "A1_TOP"],
    ["A1_TOP", "B1"],
    ["U1", "A1_MID"],
    ["U2", "A1_MID"],
    ["A1_MID", "M2"]
];


/* ================================
   4. CÁC TUYẾN ĐƯỜNG 1 CHIỀU & BĂNG NGANG
================================ */

const oneWayDownEdges = [
    ["L1", "L2"], ["L2", "L3"], ["L3", "L4"], ["L4", "L5"],
    ["L5", "L6"], ["L6", "L7"], ["L7", "L_QT_SB"], ["L_QT_SB", "L8"],
    ["L8", "L9"], ["L9", "R_TOP"]
];

const roundaboutEdges = [
    ["R_TOP", "R_LEFT"],
    ["R_LEFT", "R_BOTTOM"],
    ["R_BOTTOM", "R_RIGHT"],
    ["R_RIGHT", "R_TOP"]
];

const oneWayUpEdges = [
    ["R_RIGHT", "U9"], ["U9", "U8"], ["U8", "LEFT_QT_SB"], ["LEFT_QT_SB", "U7"],
    ["U7", "U6"], ["U6", "U5"], ["U5", "U4"], ["U4", "U3"],
    ["U3", "U2"], ["U2", "U1"]
];

const medianCrossingEdges = [
    ["L2", "U2"], ["L3", "U3"], ["L4", "U4"], ["L5", "U5"],
    ["L6", "U6"], ["L7", "U7"], ["L8", "U8"], ["L9", "U9"]
];


/* ================================
   5. ĐIỂM KẾT NỐI CÔNG TRÌNH
================================ */

const access = {
    "Cổng chính": "L1",
    "Cổng phụ": "M1",

    "B1": "L_B1",
    "B2": "L_B2",
    "B3": "L_B3",
    "Căn tin 1": "L_B4",
    "Nhà xe sinh viên": "L_B5",
    "B5": "L_B6",
    "B6": "L_B7",

    "B7": "R_BOTTOM",
    "B8": "BOTTOM3",
    "B9": "BOTTOM5",

    "A1": "A1_MID",
    "C1": "C1_GATE",
    "Nhà xe": "V1",

    "C2": "C2_TOP",
    "C3": "C3_TOP",
    "C4": "C4_TOP",
    "C5": "C5_J",
    "C6": "C6_J",
    "C7": "C7_R",
    "C8": "C8_J",
    "C9": "C9_J",

    "Quảng trường": "QT_SB_J",
    "Sân bóng": "QT_SB_J",

    "D3": "D1",
    "D4": "D2",
    "D5": "D5_J",

    "D6": "M7",
    "D7": "J_D7",
    "D8": "J_D7",
    "Căn tin 2": "J_D6",

    "Ký túc xá": "J_D3",
    "Nhà xe dưới": "BOTTOM1"
};


/* ================================
   6. TỪ KHÓA TÌM KIẾM MỞ RỘNG
================================ */

const placeAliases = {
    "Cổng chính": ["cong truoc", "cong nguyen thien thanh", "vao truong", "gate 1"],
    "Cổng phụ": ["cong sau", "cong ben", "gate 2"],
    "Căn tin 1": ["cantin 1", "canteen 1", "an trua", "an uong", "do an", "khu b"],
    "Căn tin 2": ["cantin 2", "canteen 2", "an trua", "an uong", "do an", "khu d"],
    "Nhà xe": ["gui xe", "dau xe", "bai xe", "nha xe khu c", "giu xe"],
    "Nhà xe sinh viên": ["gui xe", "dau xe", "bai xe", "nha xe sv", "giu xe", "khu b"],
    "Nhà xe dưới": ["gui xe", "dau xe", "bai xe", "giu xe", "khu sau"],
    "Ký túc xá": ["ktx", "ky tuc", "dorm", "noi tru", "nha o sinh vien"],
    "Quảng trường": ["quang truong", "san trung tam", "su kien"],
    "Sân bóng": ["san banh", "bong da", "the duc", "the thao"]
};


/* ================================
   7. MÔ TẢ NGẮN & BỘ LỌC NHANH
================================ */

const placeDescriptions = {
    "Cổng chính": "Cổng ra vào chính mặt đường Nguyễn Thiện Thành.",
    "Cổng phụ": "Cổng phụ phía trục giữa khuôn viên.",
    "Căn tin 1": "Khu ăn uống gần dãy B và nhà xe sinh viên.",
    "Căn tin 2": "Khu ăn uống gần các tòa D7, D8.",
    "Nhà xe": "Bãi giữ xe gần trục giữa, thuận tiện qua khu A và khu C.",
    "Nhà xe sinh viên": "Bãi giữ xe sinh viên tại khu B.",
    "Nhà xe dưới": "Bãi giữ xe khu phía sau gần vòng xoay và B7.",
    "Ký túc xá": "Khu nội trú sinh viên nằm phía đông khuôn viên.",
    "Quảng trường": "Khu vực sân trung tâm tổ chức hoạt động và sự kiện.",
    "Sân bóng": "Khu vực sân thể thao nằm cạnh quảng trường."
};

const placeNamesEn = {
    "Cổng chính": "Main Gate",
    "Cổng phụ": "Side Gate",
    "Căn tin 1": "Canteen 1",
    "Căn tin 2": "Canteen 2",
    "Nhà xe sinh viên": "Student Parking",
    "Nhà xe": "Parking",
    "Nhà xe dưới": "South Parking",
    "Quảng trường": "Central Square",
    "Sân bóng": "Football Field",
    "Ký túc xá": "Dormitory"
};

const placeDescriptionsEn = {
    "Cổng chính": "Main entrance facing Nguyen Thien Thanh Street.",
    "Cổng phụ": "Side entrance along the central campus road.",
    "Căn tin 1": "Dining area near Zone B and Student Parking.",
    "Căn tin 2": "Dining area near buildings D7 and D8.",
    "Nhà xe": "Central parking lot with easy access to Zones A and C.",
    "Nhà xe sinh viên": "Student parking lot in Zone B.",
    "Nhà xe dưới": "Rear parking lot near the roundabout and B7.",
    "Ký túc xá": "Student residence on the east side of campus.",
    "Quảng trường": "Central plaza for campus activities and events.",
    "Sân bóng": "Sports field located next to the central square."
};

function getPlaceDisplayName(name, lang) {
    const activeLang = lang || (typeof currentLang !== "undefined" ? currentLang : "vi");
    return activeLang === "en" && placeNamesEn[name] ? placeNamesEn[name] : name;
}

function getPlaceDescription(name, lang) {
    const activeLang = lang || (typeof currentLang !== "undefined" ? currentLang : "vi");
    if (activeLang === "en") {
        if (placeDescriptionsEn[name]) return placeDescriptionsEn[name];
        if (name.startsWith("A")) return "Zone A building near the upper main road.";
        if (name.startsWith("B")) return "Zone B building along the west side of campus.";
        if (name.startsWith("C")) return "Zone C building surrounding the lake area.";
        if (name.startsWith("D")) return "Zone D building on the south and southeast side of campus.";
        return "Location inside Campus I, Tra Vinh University.";
    }
    if (placeDescriptions[name]) return placeDescriptions[name];
    if (name.startsWith("A")) return "Khu tòa nhà A nằm gần trục đường chính phía trên.";
    if (name.startsWith("B")) return "Khu tòa nhà B thuộc dãy phía tây khuôn viên.";
    if (name.startsWith("C")) return "Khu tòa nhà C nằm quanh khu vực hồ nước.";
    if (name.startsWith("D")) return "Khu tòa nhà D nằm ở phía nam và đông nam khuôn viên.";
    return "Địa điểm trong khuôn viên Khu I, Đại học Trà Vinh.";
}

function matchesPlaceFilter(name, filter) {
    if (!filter || filter === "all") return true;
    if (filter === "canteen") return name.startsWith("Căn tin");
    if (filter === "parking") return name.includes("Nhà xe");
    return getPlaceCategory(name) === filter;
}
