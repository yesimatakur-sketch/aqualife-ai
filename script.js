let forestAngle = Math.PI / 4;
let forestZoom = 1;
let forestDragging = false;
let forestLastX = 0;

const $ = id => document.getElementById(id);

const translations = {
    slogan: ["Her damla, bir gelecek.", "Every drop, a future."],
    welcome: ["Hoş geldiniz", "Welcome"],
    welcomeText: ["Su tüketim alışkanlıklarınızı keşfedin ve geleceği koruyun.", "Discover your water habits and protect the future."],
    firstName: ["Adınız", "First name"],
    lastName: ["Soyadınız", "Last name"],
    privacy: ["İsim bilgileri yalnızca bu cihazda saklanır. Anket gönüllüdür ve cevaplar isim olmadan araştırma veritabanına gönderilir.", "Names remain on this device. Participation is voluntary and survey responses are sent without names."],
    consent: ["Anket cevaplarımın araştırma amacıyla kaydedilmesini kabul ediyorum.", "I agree to the collection of my survey responses for research."],
    startSurvey: ["Ankete başla", "Start survey"],
    skipSurvey: ["Ankete katılmadan devam et", "Continue without survey"],
    survey: ["Su tüketim alışkanlıkları anketi", "Water consumption survey"],
    back: ["Geri", "Back"],
    cancel: ["Anketten ayrıl", "Leave survey"],
    dashboard: ["Ana panel", "Dashboard"],
    consumption: ["Su tüketimi", "Water consumption"],
    garden: ["Akıllı bahçe", "Smart garden"],
    turkey: ["Türkiye su kaynakları", "Türkiye water resources"],
    family: ["Aile yönetimi", "Family management"],
    tasks: ["Günlük görevler", "Daily tasks"],
    settings: ["Ayarlar", "Settings"],
    admin: ["Araştırmacı paneli", "Research dashboard"],
    heroTitle: ["Geleceği her damlayla koru.", "Protect the future with every drop."],
    heroText: ["Su tüketimini takip et, tasarruf et ve doğayı koru.", "Track consumption, save water and protect nature."],
    addUsage: ["Tüketim ekle", "Add consumption"],
    dailyUsage: ["Bugünkü tüketim", "Today's consumption"],
    savedWater: ["Hedef altı tüketim", "Usage below target"],
    money: ["Tahmini ekonomik kazanç", "Estimated financial savings"],
    analytics: ["Tüketim analizi", "Consumption analytics"],
    weekly: ["Haftalık", "Weekly"],
    monthly: ["Aylık", "Monthly"],
    distribution: ["Tüketim dağılımı", "Consumption breakdown"],
    openAI: ["Asistanı aç", "Open assistant"],
    dailyTarget: ["Günlük hedef", "Daily target"],
    date: ["Tarih", "Date"],
    member: ["Aile üyesi", "Household member"],
    category: ["Kategori", "Category"],
    litres: ["Su miktarı (litre)", "Water amount (litres)"],
    save: ["Kaydet", "Save"],
    completeDay: ["Günü tamamla", "Complete day"],
    history: ["Tüketim geçmişi", "Consumption history"],
    gardenHelp: ["Tasarruf yaptıkça bahçen büyüsün.", "Grow your garden as you save water."],
    dayNight: ["Gece / Gündüz", "Day / Night"],
    turkeyIntro: ["Türkiye'nin su kaynaklarını, havzalarını ve sürdürülebilirlik sorunlarını keşfet.", "Explore Türkiye's water resources, basins and sustainability challenges."],
    surfaceWater: ["Yerüstü suları", "Surface water"],
    surfaceDesc: ["Akarsular, göller ve barajlar", "Rivers, lakes and reservoirs"],
    groundWater: ["Yeraltı suları", "Groundwater"],
    groundDesc: ["Akiferler ve yeraltı rezervleri", "Aquifers and underground reserves"],
    drought: ["Kuraklık", "Drought"],
    droughtDesc: ["Yağış ve iklim koşulları", "Rainfall and climate conditions"],
    waterStress: ["Su stresi", "Water stress"],
    stressDesc: ["Su talebi ve mevcut kaynaklar", "Water demand and available resources"],
    waterMap: ["Türkiye dijital su haritası", "Digital water map of Türkiye"],
    mapHelp: ["Örnek havza ve su kaynağı noktalarına tıklayarak bilgi al.", "Select example basin and water resource locations."],
    damStatus: ["Baraj doluluk oranları", "Reservoir water levels"],
    officialNote: ["Güncel veriler için resmi su idarelerini inceleyin.", "Consult official water authorities for current data."],
    waterSituation: ["Su kaynaklarının genel durumu", "General water resource conditions"],
    nationalReport: ["Resmi veri hesaplayıcısı", "Official data calculator"],
    annual: ["Yıllık su miktarı (milyar m³)", "Annual water amount (billion m³)"],
    source: ["Veri kaynağı, gösterge ve yıl", "Source, indicator and year"],
    calculate: ["Hesapla", "Calculate"],
    simulation: ["Toplumsal su tasarrufu simülasyonu", "Community water conservation simulation"],
    people: ["Kişi sayısı", "Number of people"],
    savingPerPerson: ["Kişi başına günlük tasarruf (L)", "Daily savings per person (L)"],
    sources: ["Resmi veri kaynakları", "Official data sources"],
    memberName: ["Üye adı", "Member name"],
    addMember: ["Üye ekle", "Add member"],
    prompt1: ["Tüketimimi analiz et", "Analyze my consumption"],
    prompt2: ["Tasarruf önerileri ver", "Give me conservation tips"],
    aiPrivacy: ["Mesaj gönderdiğinizde sorunuz ve toplam tüketim değerleriniz AI sağlayıcısına iletilebilir. Kişisel bilgilerinizi yazmayın.", "Your question and aggregate usage may be sent to the AI provider. Do not enter personal information."],
    targetSetting: ["Günlük aile hedefi (L)", "Daily household target (L)"],
    priceSetting: ["Su fiyatı (TL/m³)", "Water price (TRY/m³)"],
    reset: ["Yeni katılımcı / Yerel verileri temizle", "New participant / Clear local data"],
    password: ["Yönetici şifresi", "Administrator password"],
    login: ["Giriş yap", "Log in"],
    logout: ["Çıkış", "Log out"],
    surveyResults: ["Anket sonuçları", "Survey results"],
    download: ["CSV indir", "Download CSV"],
    participants: ["Toplam katılımcı", "Total participants"]
};

function defaultState() {
    return {
        lang: "tr",
        light: false,
        name: "",
        onboarded: false,
        surveyAnswers: [],
        records: [],
        members: ["Ben"],
        target: 150,
        price: 0,
        completed: {},
        tasks: {}
    };
}

let state;

try {
    state = {
        ...defaultState(),
        ...JSON.parse(localStorage.getItem("aqualife-v3"))
    };
} catch {
    state = defaultState();
}

let currentPage = "dashboard";
let surveyStep = 0;
let surveyAnswers = Array.from({ length: 18 }, () => []);
let submitting = false;
let adminToken = "";
let adminData = null;

const L = (tr, en) => state.lang === "tr" ? tr : en;
translations.forest = ["Ormanım", "My Forest"];
const T = key => L(...translations[key]);

const today = () => new Date().toLocaleDateString("sv-SE");

const fmt = value => Number(value).toLocaleString(
    state.lang === "tr" ? "tr-TR" : "en-GB",
    { maximumFractionDigits: 2 }
);

const categories = [
    ["Banyo", "Bathroom"],
    ["Mutfak", "Kitchen"],
    ["Çamaşır", "Laundry"],
    ["Bulaşık", "Dishes"],
    ["Bahçe", "Garden"],
    ["Diğer", "Other"]
];

const tasks = [
    ["Diş fırçalarken musluğu kapat", "Turn off the tap while brushing"],
    ["Musluklarda sızıntı kontrolü yap", "Check taps for leaks"],
    ["Makineleri tam dolu çalıştır", "Run full appliance loads"],
    ["Gereksiz su akışını önle", "Avoid unnecessary running water"]
];

function persist() {
    localStorage.setItem("aqualife-v3", JSON.stringify(state));
}

function icons() {
    if (window.lucide) lucide.createIcons();
}

let toastTimer;

function notify(text) {
    $("toast").textContent = text;
    $("toast").classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        $("toast").classList.remove("show");
    }, 3500);
}

function element(tag, text, className) {
    const node = document.createElement(tag);
    node.textContent = text;

    if (className) node.className = className;

    return node;
}

function applyLanguage() {
    document.documentElement.lang = state.lang;

    document.querySelectorAll("[data-t]").forEach(node => {
        node.textContent = T(node.dataset.t);
    });

    $("language").textContent = L("EN", "TR");

    $("chatInput").placeholder = L(
        "AquaAI'a bir soru sor...",
        "Ask AquaAI a question..."
    );

    $("pageTitle").textContent =
        currentPage === "assistant" ? "AquaAI" : T(currentPage);

    $("aiStatus").textContent = L(
        "Akıllı su asistanı",
        "Smart water assistant"
    );
}

$("language").onclick = () => {
    state.lang = L("en", "tr");
    persist();
    render();
    renderQuestion();

    if (adminData) renderAdmin(adminData);
};

$("theme").onclick = () => {
    state.light = !state.light;
    persist();
    render();
};

// ====================================
// GİRİŞ VE ANKET
// ====================================

function screen(id) {
    ["welcomeScreen", "surveyScreen", "application"].forEach(name => {
        $(name).classList.toggle("hidden", name !== id);
    });
}

function readName() {
    state.name = [
        $("firstName").value.trim(),
        $("lastName").value.trim()
    ].filter(Boolean).join(" ");
}

$("welcomeForm").onsubmit = event => {
    event.preventDefault();

    readName();

    surveyStep = 0;

    surveyAnswers = Array.from(
        { length: QUESTIONS.length },
        () => []
    );

    screen("surveyScreen");
    renderQuestion();
};

$("skipSurvey").onclick = () => {
    readName();
    enterApplication();
};

$("cancelSurvey").onclick = () => {
    if (submitting) return;

    screen("welcomeScreen");
};

function renderQuestion() {
    const q = QUESTIONS[surveyStep];

    $("questionNumber").textContent =
        `${surveyStep + 1} / ${QUESTIONS.length}`;

    $("surveyProgress").style.width =
        `${(surveyStep + 1) / QUESTIONS.length * 100}%`;

    $("questionTitle").textContent = L(q.tr, q.en);

    $("questionHint").textContent = q.multi
        ? L(
            "Birden fazla seçenek işaretlenebilir.",
            "You may select multiple options."
        )
        : L(
            "Bir seçenek işaretleyiniz.",
            "Select one option."
        );

    $("questionOptions").replaceChildren();

    q.options.forEach((option, index) => {

        const label = element("label", "", "option");

        const input = document.createElement("input");

        input.type = q.multi ? "checkbox" : "radio";
        input.name = "survey-option";

        input.checked = surveyAnswers[surveyStep].includes(index);

        input.onchange = () => {

            if (q.multi) {

                let selected = surveyAnswers[surveyStep];

                if (input.checked) {

                    if (index === q.exclusive) {
                        selected = [index];
                    } else {
                        selected = [
                            ...selected.filter(i => i !== q.exclusive),
                            index
                        ];
                    }

                } else {
                    selected = selected.filter(i => i !== index);
                }

                surveyAnswers[surveyStep] = selected;

            } else {

                surveyAnswers[surveyStep] = [index];
            }

            renderQuestion();
        };

        label.append(input, element("span", L(...option)));

        $("questionOptions").append(label);
    });

    $("previousQuestion").disabled =
        surveyStep === 0 || submitting;

    $("nextQuestion").disabled =
        !surveyAnswers[surveyStep].length || submitting;

    $("nextQuestion").textContent =
        surveyStep === QUESTIONS.length - 1
            ? L("Anketi tamamla", "Complete survey")
            : L("Sonraki soru →", "Next question →");
}

$("previousQuestion").onclick = () => {
    if (surveyStep > 0 && !submitting) {
        surveyStep--;
        renderQuestion();
    }
};

$("nextQuestion").onclick = async () => {

    if (!surveyAnswers[surveyStep].length || submitting) return;

    if (surveyStep < QUESTIONS.length - 1) {
        surveyStep++;
        renderQuestion();
        return;
    }

    submitting = true;
    renderQuestion();

    try {

        const response = await fetch("/api/survey", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                consent: true,
                answers: surveyAnswers
            })
        });

        if (!response.ok) {
            throw new Error("Survey save failed");
        }

        state.surveyAnswers = surveyAnswers;

        enterApplication();

        notify(L(
            "Anketiniz başarıyla kaydedildi.",
            "Your survey was saved successfully."
        ));

    } catch {

        notify(L(
            "Anket kaydedilemedi. Sunucu bağlantısını kontrol edin.",
            "Could not save survey. Check the server connection."
        ));

    } finally {
        submitting = false;
        renderQuestion();
    }
};

function enterApplication() {
    state.onboarded = true;
    persist();

    screen("application");
    showPage("dashboard");
    render();
}

// ====================================
// SAYFA GEÇİŞLERİ
// ====================================

function showPage(page) {

    currentPage = page;

    document.querySelectorAll(".page").forEach(node => {
        node.classList.toggle("active", node.id === page);
    });

    document.querySelectorAll(".nav-btn").forEach(node => {
        node.classList.toggle("active", node.dataset.page === page);
    });

    $("pageTitle").textContent =
        page === "assistant" ? "AquaAI" : T(page);

    window.scrollTo(0, 0);

    if (page === "dashboard") updateCharts();
if (page === "forest") {
    setTimeout(() => {
        renderForest();
        drawForest();
    }, 150);
}
    if (page === "garden") {
        if (!garden) createGarden();
        resizeGarden();
    }

    if (page === "turkey") {
        createMap();

        setTimeout(() => {
            if (waterMap) waterMap.invalidateSize();
        }, 100);
    }

    if (page === "admin" && adminToken) loadAdmin();
}

document.querySelectorAll("[data-page]").forEach(button => {
    button.onclick = () => showPage(button.dataset.page);
});

document.querySelectorAll("[data-go]").forEach(button => {
    button.onclick = () => showPage(button.dataset.go);
});

// ====================================
// TÜKETİM
// ====================================

function dailyTotal(date = today()) {
    return state.records
        .filter(r => r.date === date)
        .reduce((sum, r) => sum + r.amount, 0);
}

function categoryTotal(index) {
    return state.records
        .filter(r => r.date === today() && r.category === index)
        .reduce((sum, r) => sum + r.amount, 0);
}

function savedTotal() {
    return Object.values(state.completed)
        .reduce((sum, value) => sum + value, 0);
}

function localAnalysis() {

    const used = dailyTotal();

    let message = used
        ? L(
            `Bugün ${fmt(used)} litre su kaydettin.`,
            `You logged ${fmt(used)} litres today.`
        )
        : L(
            "Henüz bugünkü tüketimini kaydetmedin.",
            "You have not logged today's usage."
        );

    if (used > state.target) {

        message += L(
            ` Günlük hedef ${fmt(used - state.target)} litre aşıldı.`,
            ` Your daily target was exceeded by ${fmt(used - state.target)} litres.`
        );
    }

    const answers = state.surveyAnswers;

    if (answers[4]?.[0] >= 3) {
        message += L(
            " Anket cevaplarına göre gereksiz duş süresini azaltmayı deneyebilirsin.",
            " Based on your survey, consider reducing unnecessary shower time."
        );
    }

    if (answers[3]?.[0] >= 3) {
        message += L(
            " Tüketimini düzenli kaydetmen faydalı olabilir.",
            " Recording your consumption regularly may help."
        );
    }

    if (answers[5]?.[0] >= 2) {
        message += L(
            " Diş fırçalarken musluğu kapatmayı unutma.",
            " Remember to turn off the tap while brushing."
        );
    }

    return message;
}

function updateDashboard() {

    const used = dailyTotal();
    const saved = savedTotal();

    $("greeting").textContent =
        L("Merhaba", "Hello") +
        (state.name ? ", " + state.name : "!");

    $("dailyValue").textContent = fmt(used) + " L";
    $("savedValue").textContent = fmt(saved) + " L";
    $("moneyValue").textContent = "₺" + fmt(saved / 1000 * state.price);

    $("scoreValue").textContent = used
        ? Math.min(100, Math.round(state.target / used * 100)) + "/100"
        : "—";

    const percent = Math.round(used / state.target * 100);

    $("goalPercent").textContent = percent + "%";

    $("goalRing").style.background =
        `conic-gradient(${percent > 100 ? "#ffad65" : "#23d7e9"}
        ${Math.min(percent, 100)}%, #8da3b920 0%)`;

    $("goalInfo").textContent =
        `${fmt(used)} / ${fmt(state.target)} L`;

    $("insight").textContent = localAnalysis();
}

$("usageDate").value = today();
$("usageDate").max = today();

$("usageForm").onsubmit = event => {

    event.preventDefault();

    const date = $("usageDate").value;
    const amount = Number($("usageAmount").value);

    if (!date || date > today() || !Number.isFinite(amount) || amount <= 0) {
        return;
    }

    state.records.push({
        id: Date.now() + "-" + Math.random(),
        date,
        amount,
        member: $("memberSelect").value,
        category: Number($("categorySelect").value)
    });

    delete state.completed[date];

    $("usageAmount").value = "";

    persist();
    render();

    notify(
        dailyTotal(date) > state.target
            ? L("Tüketim kaydedildi. Hedef aşıldı.", "Saved. Target exceeded.")
            : L("Tüketim kaydedildi.", "Consumption saved.")
    );
};

$("completeDay").onclick = () => {

    const date = $("usageDate").value;

    if (!state.records.some(r => r.date === date)) {

        notify(L(
            "Önce tüketim kaydı ekle.",
            "Add a consumption record first."
        ));

        return;
    }

    state.completed[date] = Math.max(
        0,
        state.target - dailyTotal(date)
    );

    persist();
    render();

    notify(L("Gün tamamlandı.", "Day completed."));
};

function row(text, value) {

    const node = element("div", "", "list-row");

    node.append(
        element("span", text),
        element("strong", value)
    );

    return node;
}

function renderRecords() {

    $("historyList").replaceChildren();

    if (!state.records.length) {
        $("historyList").textContent = L("Henüz kayıt yok.", "No records yet.");
    }

    state.records.slice().reverse().forEach(record => {

        const node = row(
            `${record.date} · ${record.member} · ${L(...categories[record.category])}`,
            fmt(record.amount) + " L"
        );

        const remove = element("button", L("Sil", "Delete"), "delete-btn");

        remove.onclick = () => {

            state.records = state.records.filter(r => r.id !== record.id);

            delete state.completed[record.date];

            persist();
            render();
        };

        node.append(remove);

        $("historyList").append(node);
    });
}

// ====================================
// GRAFİKLER
// ====================================

let usageChart;
let categoryChart;

function updateCharts() {

    if (!window.Chart || $("application").classList.contains("hidden")) return;

    const count = Number($("chartPeriod").value);

    const days = Array.from({ length: count }, (_, index) => {

        const date = new Date();

        date.setDate(date.getDate() - count + 1 + index);

        return date.toLocaleDateString("sv-SE");
    });

    Chart.defaults.color = state.light ? "#567183" : "#8da3b9";
    Chart.defaults.font.family = "Manrope";

    if (usageChart) usageChart.destroy();
    if (categoryChart) categoryChart.destroy();

    const ctx = $("usageChart").getContext("2d");

    const gradient = ctx.createLinearGradient(0, 0, 0, 260);

    gradient.addColorStop(0, "#23d7e955");
    gradient.addColorStop(1, "#23d7e900");

    usageChart = new Chart(ctx, {
        type: "line",
        data: {
            labels: days.map(d => d.slice(5)),
            datasets: [{
                label: L("Tüketim (L)", "Consumption (L)"),
                data: days.map(d => dailyTotal(d)),
                borderColor: "#23d7e9",
                backgroundColor: gradient,
                fill: true,
                tension: .4,
                pointRadius: 3
            }, {
                label: L("Hedef", "Target"),
                data: days.map(() => state.target),
                borderColor: "#ffb76b",
                borderDash: [5, 5],
                pointRadius: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: "#8da3b915" }
                },
                x: { grid: { display: false } }
            }
        }
    });
if (!$("categoryChart")) return;
    const values = categories.map((_, i) => categoryTotal(i));

    const empty = values.every(v => v === 0);

    categoryChart = new Chart($("categoryChart"), {
        type: "doughnut",
        data: {
            labels: empty
                ? [L("Henüz veri yok", "No data yet")]
                : categories.map(c => L(...c)),
            datasets: [{
                data: empty ? [1] : values,
                backgroundColor: empty
                    ? ["#8da3b930"]
                    : ["#23d7e9", "#42e6ac", "#a78bfa",
                       "#ffb76b", "#f472b6", "#60a5fa"],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: "72%",
            plugins: {
                tooltip: { enabled: !empty },
                legend: { position: "bottom" }
            }
        }
    });
}

$("chartPeriod").onchange = updateCharts;

// ====================================
// AİLE VE GÖREVLER
// ====================================

function renderFamily() {

    const previous = $("memberSelect").value;

    $("memberSelect").replaceChildren(
        ...state.members.map(m => new Option(m, m))
    );

    if (state.members.includes(previous)) {
        $("memberSelect").value = previous;
    }

    $("familyList").replaceChildren();

    state.members.forEach(member => {

        const used = state.records
            .filter(r => r.member === member && r.date === today())
            .reduce((sum, r) => sum + r.amount, 0);

        $("familyList").append(row(member, fmt(used) + " L"));
    });
}

$("familyForm").onsubmit = event => {

    event.preventDefault();

    const name = $("memberName").value.trim();

    if (name && !state.members.includes(name)) {
        state.members.push(name);
    }

    $("memberName").value = "";

    persist();
    render();
};

function renderTasks() {

    const date = today();
    const checked = state.tasks[date] || [];

    $("taskList").replaceChildren();

    tasks.forEach((task, index) => {

        const label = element("label", "", "list-row");

        const input = document.createElement("input");

        input.type = "checkbox";
        input.checked = checked.includes(index);

        input.onchange = () => {

            state.tasks[date] = input.checked
                ? [...checked, index]
                : checked.filter(i => i !== index);

            persist();
            renderTasks();
            renderAquaImpact();
            renderForest();
        };

        label.append(element("span", L(...task)), input);

        $("taskList").append(label);
    });
}

// ====================================
// 3D AKILLI BAHÇE
// ====================================

let garden = null;
let gardenTrees = [];
let night = false;

function mesh(parent, geometry, color, x, y, z) {

    const object = new THREE.Mesh(
        geometry,
        new THREE.MeshStandardMaterial({
            color,
            roughness: .75
        })
    );

    object.position.set(x, y, z);
    object.castShadow = true;
    object.receiveShadow = true;

    parent.add(object);

    return object;
}

function createTree(parent, x, z) {

    const tree = new THREE.Group();

    mesh(
        tree,
        new THREE.CylinderGeometry(.12, .2, 1.5, 10),
        0x805033, 0, .75, 0
    );

    const leaves = [
        [0, 1.65, 0, .85],
        [.5, 1.6, 0, .6],
        [-.5, 1.6, .1, .65],
        [0, 2.2, 0, .65]
    ];

    leaves.forEach(([x, y, z, radius], i) => {

        mesh(
            tree,
            new THREE.IcosahedronGeometry(radius, 2),
            [0x278b4c, 0x49ac5b, 0x267d4b, 0x6bbf68][i],
            x, y, z
        );
    });

    tree.position.set(x, .3, z);
    parent.add(tree);

    return tree;
}

function createGarden() {

    if (!window.THREE || !THREE.OrbitControls) {
        $("garden3D").textContent = L("3D kütüphanesi yüklenemedi.", "3D library unavailable.");
        return;
    }

    const container = $("garden3D");

    try {

        const scene = new THREE.Scene();

        scene.background = new THREE.Color("#102d43");

        const camera = new THREE.PerspectiveCamera(
            45,
            container.clientWidth / container.clientHeight,
            .1,
            100
        );

        camera.position.set(11, 10, 13);

        const renderer = new THREE.WebGLRenderer({ antialias: true });

        renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.outputEncoding = THREE.sRGBEncoding;

        container.replaceChildren(renderer.domElement);

        const controls = new THREE.OrbitControls(camera, renderer.domElement);

        controls.enableDamping = true;
        controls.autoRotate = true;
        controls.autoRotateSpeed = .6;
        controls.minDistance = 6;
        controls.maxDistance = 35;
        controls.maxPolarAngle = Math.PI / 2.05;

        const ambient = new THREE.HemisphereLight(
            0xd3f5ff, 0x526b51, 1.3
        );

        const sun = new THREE.DirectionalLight(0xfff2d6, 1.7);

        sun.position.set(5, 12, 7);
        sun.castShadow = true;
        sun.shadow.mapSize.set(1024, 1024);

        sun.shadow.camera.left = -12;
        sun.shadow.camera.right = 12;
        sun.shadow.camera.top = 12;
        sun.shadow.camera.bottom = -12;

        scene.add(ambient, sun);

        mesh(
            scene,
            new THREE.CylinderGeometry(5.3, 3.5, 1.8, 48),
            0x795c43, 0, -.9, 0
        );

        mesh(
            scene,
            new THREE.CylinderGeometry(5.35, 5.3, .35, 48),
            0x63a85b, 0, .1, 0
        );

        const pond = mesh(
            scene,
            new THREE.CylinderGeometry(1.5, 1.5, .08, 48),
            0x20a9d6, 1.8, .32, 1.4
        );

        pond.material.roughness = .18;
        pond.material.metalness = .3;

        for (let i = 0; i < 18; i++) {

            const angle = i / 18 * Math.PI * 2;

            mesh(
                scene,
                new THREE.DodecahedronGeometry(.22, 0),
                0x84979d,
                1.8 + Math.cos(angle) * 1.5,
                .38,
                1.4 + Math.sin(angle) * 1.5
            );
        }

        gardenTrees = [
            createTree(scene, -2.8, -1.7),
            createTree(scene, -1, -3.5),
            createTree(scene, 2, -3.1),
            createTree(scene, -3.5, 1),
            createTree(scene, -.7, 3.7),
            createTree(scene, 3.6, -1.3)
        ];

        for (let i = 0; i < 45; i++) {

            const angle = i * 2.399;
            const radius = 3.4 + (i % 5) * .28;

            const x = Math.cos(angle) * radius;
            const z = Math.sin(angle) * radius;

            mesh(
                scene,
                new THREE.CylinderGeometry(.025, .025, .25, 5),
                0x2c813e, x, .4, z
            );

            mesh(
                scene,
                new THREE.SphereGeometry(.09, 7, 7),
                [0xffd85c, 0xff9ab8, 0xd4b1ff][i % 3],
                x, .56, z
            );
        }

        for (let i = 0; i < 12; i++) {

            mesh(
                scene,
                new THREE.CylinderGeometry(.25, .25, .07, 7),
                0xd8c7a1,
                Math.sin(i * .5) * 2.5 - .8,
                .32,
                Math.cos(i * .5) * 2.5
            );
        }

        garden = {
            scene, camera, renderer, controls,
            ambient, sun, pond, container
        };

        updateGarden();

    } catch {

        $("garden3D").textContent = L(
            "Bu cihazda 3D görüntü oluşturulamadı.",
            "3D rendering is unavailable on this device."
        );
    }
}

function updateGarden() {

    const saved = savedTotal();

    $("gardenProgress").value = Math.min(saved, 5000);

    $("gardenInfo").textContent =
        `${fmt(saved)} / 5,000 L`;

    $("gardenLevel").textContent =
        saved >= 1000 ? L("Küçük orman", "Small forest") :
        saved >= 250 ? L("Yeşil bahçe", "Green garden") :
        saved >= 100 ? L("Genç ağaç", "Young tree") :
        L("Fidan", "Seedling");

    gardenTrees.forEach((tree, index) => {

        tree.visible = index === 0 || saved >= index * 100;

        tree.scale.setScalar(
            index === 0
                ? .35 + Math.min(saved / 500, .9)
                : .9
        );
    });
}

function resizeGarden() {

    if (!garden) return;

    const width = garden.container.clientWidth;
    const height = garden.container.clientHeight;

    if (!width || !height) return;

    garden.camera.aspect = width / height;
    garden.camera.updateProjectionMatrix();
    garden.renderer.setSize(width, height);
}

window.addEventListener("resize", resizeGarden);

$("gardenLight").onclick = () => {

    if (!garden) return;

    night = !night;

    garden.scene.background.set(
        night ? "#03091b" : "#102d43"
    );

    garden.sun.intensity = night ? .2 : 1.7;
    garden.ambient.intensity = night ? .5 : 1.3;
};

function animate(time) {

    requestAnimationFrame(animate);

    if (!garden || currentPage !== "garden") return;

    garden.pond.position.y =
        .32 + Math.sin(time * .002) * .012;

    garden.controls.update();
    garden.renderer.render(garden.scene, garden.camera);
}

requestAnimationFrame(animate);

// ====================================
// TÜRKİYE SU HARİTASI
// ====================================

let waterMap = null;
let waterMarkers = [];

const waterLocations = [

    {
        lat: 38.4, lng: 38.3,
        name: ["Fırat Havzası", "Euphrates Basin"],
        info: [
            "Tarım, hidroelektrik üretimi ve su yönetimi açısından önemlidir.",
            "Important for agriculture, hydropower and water management."
        ]
    },

    {
        lat: 37.9, lng: 40.2,
        name: ["Dicle Havzası", "Tigris Basin"],
        info: [
            "Sulama, ekosistemler ve sınır aşan su yönetimi açısından önemlidir.",
            "Important for irrigation, ecosystems and transboundary water management."
        ]
    },

    {
        lat: 39.7, lng: 34.8,
        name: ["Kızılırmak Havzası", "Kızılırmak Basin"],
        info: [
            "Türkiye'nin önemli akarsu havzalarından biridir.",
            "One of Türkiye's major river basins."
        ]
    },

    {
        lat: 39.8, lng: 31.0,
        name: ["Sakarya Havzası", "Sakarya Basin"],
        info: [
            "Tarım, sanayi ve yerleşim alanlarının su yönetimiyle ilişkilidir.",
            "Associated with agricultural, industrial and municipal water management."
        ]
    },

    {
        lat: 37.9, lng: 32.5,
        name: ["Konya Kapalı Havzası", "Konya Closed Basin"],
        info: [
            "Yeraltı suyu kullanımı ve kuraklık açısından incelenmesi gereken bir havzadır.",
            "A basin where groundwater use and drought require attention."
        ]
    },

    {
        lat: 37.8, lng: 27.8,
        name: ["Büyük Menderes Havzası", "Büyük Menderes Basin"],
        info: [
            "Tarımsal su kullanımı ve su kalitesi açısından önemlidir.",
            "Important for agricultural water use and water quality."
        ]
    },

    {
        lat: 37.3, lng: 35.2,
        name: ["Seyhan Havzası", "Seyhan Basin"],
        info: [
            "Sulama ve baraj yönetimi açısından önemli bir havzadır.",
            "An important basin for irrigation and reservoir management."
        ]
    },

    {
        lat: 38.6, lng: 42.9,
        name: ["Van Gölü", "Lake Van"],
        info: [
            "Kapalı havza içerisindeki sodalı bir göldür. Doğrudan içme suyu kaynağı olarak değerlendirilmemelidir.",
            "An alkaline lake in a closed basin, not a direct drinking water source."
        ]
    }

];

/* AQUALIFE DİJİTAL SU ATLASI */
let atlasLevelMode = true;
let atlasLevelRows = new Map();

let atlasBoundary = null;
const atlasProvinceIndex = new Map();
let atlasLoading = false;
let atlasSelected = null;


const atlasTypes = {
    all: ["Tümü", "All"],
    basin: ["Havzalar", "Basins"],
    lake: ["Göller", "Lakes"],
    dam: ["Barajlar", "Reservoirs"],
    river: ["Nehirler", "Rivers"]
};

const atlasColors = {
    basin: "#23d7e9",
    lake: "#60a5fa",
    dam: "#fbbf24",
    river: "#42e6ac"
};

waterLocations.forEach(resource => {
    resource.type = resource.name[0].includes("Göl")
        ? "lake"
        : "basin";
});

const extraResources = [

    [40.98, 29.40, "Ömerli Barajı", "Ömerli Reservoir", "dam"],

    [41.04, 28.57, "Büyükçekmece Gölü", "Büyükçekmece Lake", "lake"],

    [38.81, 38.75, "Keban Barajı", "Keban Reservoir", "dam"],

    [37.48, 38.32, "Atatürk Barajı", "Atatürk Reservoir", "dam"],

    [38.02, 31.53, "Beyşehir Gölü", "Lake Beyşehir", "lake"],

    [38.75, 33.35, "Tuz Gölü", "Lake Tuz", "lake"],

    [40.70, 30.27, "Sapanca Gölü", "Lake Sapanca", "lake"],

    [40.43, 29.52, "İznik Gölü", "Lake İznik", "lake"],

    [41.65, 26.56, "Meriç Nehri", "Maritsa River", "river"],

    [41.00, 41.82, "Çoruh Nehri", "Çoruh River", "river"]

];

extraResources.forEach(([lat, lng, tr, en, type]) => {

    waterLocations.push({

        lat,
        lng,
        type,

        name: [tr, en],

        info: [
            "Türkiye'nin su kaynaklarından biridir. Konumu yaklaşık olarak gösterilmektedir.",
            "One of Türkiye's water resources. Its location is approximate."
        ]

    });

});

/* ARAMA */

function atlasNormalize(value) {

    return value
        .toLocaleLowerCase("tr")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/ı/g, "i")
        .trim();

}

/* KAYNAK BİLGİLERİ */

function atlasDetails(resource) {

    atlasSelected = resource;

    $("mapInfo").textContent =

        "💧 " + L(...resource.name) + "\n\n" +

        L("Kaynak türü: ", "Resource type: ") +

        L(...atlasTypes[resource.type]) + "\n\n" +

        L(...resource.info) + "\n\n" +

        L(
            "Güncel ölçüm: Mevcut değil.",
            "Current measurement: Unavailable."
        ) + "\n\n" +

        L(
            "Güncel bilgiler için resmi veri kaynaklarını inceleyin.",
            "Consult official sources for current information."
        );

}

/* FİLTRELEME */
function atlasGoToCity(province) {

    if (!waterMap || !province) return;

    atlasSelected = null;

    atlasSelectCity(
        province.name,
        province.layer
    );

    waterMap.flyToBounds(
        province.layer.getBounds(),
        {
            padding: [40, 40],
            maxZoom: 8,
            duration: 1.2
        }
    );

    $("mapInfo").textContent =
        "📍 " + province.name;

}

function atlasSearchCities(query, list) {

    if (!query) return 0;

    let count = 0;

    const results = [...atlasProvinceIndex.entries()]
        .filter(([key]) => key.includes(query))
        .sort((a, b) =>
            a[1].name.localeCompare(
                b[1].name,
                "tr"
            )
        );

    results.forEach(([key, province]) => {

        const button = document.createElement("button");

        button.type = "button";

        button.className = "atlas-city-search-result";

        button.textContent = "📍 " + province.name;

        button.onclick = () => {

            $("atlasSearch").value = "";

            $("atlasFilter").value = "all";

            atlasSelected = null;

            atlasRefresh();

            atlasGoToCity(province);

        };

        list.appendChild(button);

        count++;

    });

    return count;

}
function atlasRefresh() {

    const filter = $("atlasFilter");
    const search = $("atlasSearch");
    const list = $("atlasList");

    if (!filter || !search || !list) return;

    const selected = filter.value || "all";

    filter.replaceChildren();

    Object.entries(atlasTypes).forEach(([key, names]) => {

        const option = document.createElement("option");

        option.value = key;
        option.textContent = L(...names);

        filter.appendChild(option);

    });

    filter.value = selected;

    search.placeholder = L(
    "Şehir veya su kaynağı ara...",
    "Search cities or water resources..."
);
    $("atlasReset").textContent = L(
        "Haritayı sıfırla",
        "Reset map"
    );

    const legend = document.querySelector(".atlas-legend");

    if (legend) {

        const types = ["basin", "lake", "dam", "river"];

        legend.querySelectorAll("span").forEach((span, index) => {

            const type = types[index];

            if (!type) return;

            const dot = document.createElement("b");

            dot.style.color = atlasColors[type];
            dot.textContent = "●";

            span.replaceChildren(
                dot,
                document.createTextNode(L(...atlasTypes[type]))
            );

        });

    }

    const query = atlasNormalize(search.value);

   list.replaceChildren();

const cityCount = atlasSearchCities(
    query,
    list
);

let count = 0;

    waterLocations.forEach((resource, index) => {

        const marker = waterMarkers[index];

        const matchesType =
            selected === "all" ||
            resource.type === selected;

        const matchesSearch = atlasNormalize(
            resource.name.join(" ")
        ).includes(query);

        const visible = matchesType && matchesSearch;

        if (marker && waterMap) {

            marker.setTooltipContent(
                L(...resource.name)
            );

            if (visible) {

                marker.addTo(waterMap);

            } else {

                marker.remove();

            }

        }

        if (!visible) return;

        count++;

        const button = document.createElement("button");

        button.type = "button";
        button.className = "secondary";

        button.textContent = L(...resource.name);

        button.style.borderColor =
            atlasColors[resource.type];

        button.onclick = () => {

            atlasDetails(resource);

            if (waterMap) {

                waterMap.flyTo(
                    [resource.lat, resource.lng],
                    7,
                    { duration: 1 }
                );

            }

        };

        list.appendChild(button);

    });

   $("atlasCount").textContent =

    cityCount + L(" şehir · ", " cities · ") +

    count + L(
        " su kaynağı",
        " water resources"
    );

if (count === 0 && cityCount === 0) {

        list.textContent = L(
            "Şehir veya su kaynağı bulunamadı.",
            "No water resources found."
        );

    }

    if (atlasSelected) {

        atlasDetails(atlasSelected);

    }

}

/* HARİTAYI OLUŞTUR */

async function createMap() {

    if (waterMap) {

        waterMap.invalidateSize();

        atlasRefresh();

        return;

    }

    if (atlasLoading) return;

    atlasLoading = true;

    try {

        const leaflet = window.L;

        if (!leaflet || !leaflet.map) {

            throw new Error("Leaflet yüklenemedi.");

        }

        const response = await fetch("/turkey.geojson");

        if (!response.ok) {

            throw new Error("turkey.geojson bulunamadı.");

        }

        const turkeyData = await response.json();

        $("waterMap").replaceChildren();

        waterMap = leaflet.map("waterMap", {

            minZoom: 4,

            maxZoom: 10,

            zoomControl: true,

            scrollWheelZoom: true

        }).setView([39, 35], 6);

        atlasBoundary = leaflet.geoJSON(turkeyData, {

            style: {

                color: "#23d7e9",

                weight: 2,

                fillColor: "#164c60",

                fillOpacity: 0.85

            },

            attribution: "Natural Earth"

        }).addTo(waterMap);

        waterMap.fitBounds(
            atlasBoundary.getBounds(),
            { padding: [25, 25] }
        );

/* 81 İL SINIRLARI VE ŞEHİR İSİMLERİ */

try {

    const provinceResponse = await fetch(
        "/turkey-provinces.geojson"
    );

    if (!provinceResponse.ok) {
        throw new Error("İl sınırları yüklenemedi.");
    }

    const provinceData = await provinceResponse.json();

    const provinceLayer = leaflet.geoJSON(provinceData, {

        style: {

            color: "#23d7e9",

            weight: 1,

            opacity: 0.8,

            fillColor: "#164c60",

            fillOpacity: 0.65

        },

        onEachFeature: function (feature, layer) {

            const p = feature.properties || {};

            const city =
                p.name_tr ||
                p.name ||
                p.NAME_1 ||
                p.NAME ||
                p.shapeName ||
                p.province ||
                "—";
atlasProvinceIndex.set(
    atlasNormalize(city),
    {
        name: city,
        layer: layer
    }
);
            layer.bindTooltip(city, {

                permanent: true,

                direction: "center",

                className: "province-label"

            });

            layer.on({

                mouseover: function () {

                    layer.setStyle({

                        fillColor: atlasFill(city),

                        fillOpacity: 0.9,

                        weight: 2

                    });

                },

                mouseout: function () {

                   if (layer !== atlasCurrentLayer) {
    atlasPaintProvince(city, layer);
}

                },

         click: function (event) {

    console.log("Seçilen şehir:", city);

    atlasSelectCity(city, layer);

    waterMap.fitBounds(
        layer.getBounds(),
        {
            padding: [40, 40],
            maxZoom: 8
        }
    );

}
            });

        }

    }).addTo(waterMap);

    waterMap.fitBounds(

        provinceLayer.getBounds(),

        { padding: [20, 20] }

    );

} catch (error) {

    console.error("İl sınırları hatası:", error);

}

        waterMarkers = [];

        waterLocations.forEach(resource => {

            const color = atlasColors[resource.type];

            const marker = leaflet.circleMarker(

                [resource.lat, resource.lng],

                {

                    radius: 8,

                    color: color,

                    fillColor: color,

                    fillOpacity: 0.9,

                    weight: 2,

                    className: "water-marker"

                }

            ).addTo(waterMap);

            marker.bindTooltip(

                L(...resource.name),

                {

                    direction: "top",

                    offset: [0, -10],

                    className: "water-tooltip"

                }

            );

            marker.on("mouseover", () => {

                marker.setRadius(12);

            });

            marker.on("mouseout", () => {

                marker.setRadius(8);

            });

            marker.on("click", () => {

                atlasDetails(resource);

                waterMap.flyTo(

                    [resource.lat, resource.lng],

                    Math.max(waterMap.getZoom(), 7),

                    { duration: 1 }

                );

            });

            waterMarkers.push(marker);

        });

        $("atlasSearch").oninput = atlasRefresh;

        $("atlasFilter").onchange = atlasRefresh;

        $("atlasReset").onclick = () => {

            $("atlasSearch").value = "";

            $("atlasFilter").value = "all";

            atlasSelected = null;

            $("mapInfo").textContent = L(

                "Bir su kaynağı seçin.",

                "Select a water resource."

            );

            atlasRefresh();

            waterMap.fitBounds(

                atlasBoundary.getBounds(),

                { padding: [25, 25] }

            );

        };

      atlasRefresh();

atlasRefreshLevels();

if (!atlasSelected) {

            $("mapInfo").textContent = L(

                "Detayları görmek için haritadan bir kaynak seçin.",

                "Select a resource to view its details."

            );

        }

        setTimeout(() => {

            if (!waterMap) return;

            waterMap.invalidateSize();

            waterMap.fitBounds(

                atlasBoundary.getBounds(),

                { padding: [25, 25] }

            );

        }, 300);

    } catch (error) {

        console.error("Harita hatası:", error);

        if (waterMap) {

            waterMap.remove();

            waterMap = null;

        }

        waterMarkers = [];

        $("waterMap").textContent = L(

            "Harita yüklenemedi. Konsolu kontrol edin.",

            "Map unavailable. Check the console."

        );

    } finally {

        atlasLoading = false;

    }

}

function renderWaterInfo() {

    const facts = [
        [
            "Türkiye'de su kaynakları bölgelere ve mevsimlere göre farklılık gösterir.",
            "Water availability in Türkiye varies by region and season."
        ],
        [
            "Kuraklık, yağış değişimleri ve artan su talebi kaynaklar üzerinde baskı oluşturabilir.",
            "Drought, changing rainfall and growing demand can place pressure on resources."
        ],
        [
            "Yeraltı sularının yenilenme hızından fazla kullanılması uzun vadeli sorunlara yol açabilir.",
            "Groundwater extraction beyond recharge rates can cause long-term problems."
        ],
        [
            "Su kaynaklarının güncel durumu resmi ölçümler ve tarihli raporlarla değerlendirilmelidir.",
            "Current conditions should be evaluated using official measurements and dated reports."
        ]
    ];

    $("waterFacts").replaceChildren(
        ...facts.map(fact => element("p", L(...fact), "fact"))
    );

    const authorities = [
        ["İstanbul — İSKİ", "https://www.iski.istanbul/"],
        ["Ankara — ASKİ", "https://www.aski.gov.tr/"],
        ["İzmir — İZSU", "https://www.izsu.gov.tr/"],
        ["Bursa — BUSKİ", "https://www.buski.gov.tr/"]
    ];

    $("damLinks").replaceChildren();

    authorities.forEach(([name, url]) => {

        const a = element("a", name + " ↗", "source-link");

        a.href = url;
        a.target = "_blank";
        a.rel = "noopener";

        $("damLinks").append(a);
    });

  atlasRefresh();
}

$("nationalForm").onsubmit = event => {

    event.preventDefault();

    const annual = Number($("annualWater").value);

    const daily = annual * 1000 / 365;

    $("nationalResult").textContent =
        fmt(daily) + " " +
        L("milyar litre/gün", "billion litres/day") +
        "\n" + $("dataSource").value +
        "\n" + L(
            "365 günlük yıl varsayılmıştır. Canlı ölçüm değildir.",
            "Assumes a 365-day year. Not a live measurement."
        );
};

$("simulationForm").onsubmit = event => {

    event.preventDefault();

    const people = Number($("peopleCount").value);
    const saving = Number($("savingPerPerson").value);

    const daily = people * saving;
    const annual = daily * 365;

    $("simulationResult").textContent =
        L("Günlük potansiyel tasarruf: ", "Potential daily savings: ") +
        fmt(daily) + " L\n" +
        L("Yıllık potansiyel tasarruf: ", "Potential annual savings: ") +
        fmt(annual / 1000) + " m³\n" +
        L(
            "Bu sonuç varsayımsal bir simülasyondur.",
            "This is a hypothetical simulation."
        );
};

// ====================================
// AQUAAI
// ====================================

function addMessage(text, type) {

    const message = element("div", text, "message " + type);

    $("chatMessages").append(message);

    $("chatMessages").scrollTop =
        $("chatMessages").scrollHeight;

    return message;
}

addMessage(
    L(
        "Merhaba! Ben AquaAI. Su tüketimin hakkında bana soru sorabilirsin.",
        "Hello! I'm AquaAI. Ask me about water consumption."
    ),
    "ai"
);

let chatting = false;

async function sendMessage(question) {

    if (!question.trim() || chatting) return;

    chatting = true;

    addMessage(question, "user");

    const waiting = addMessage(
        L("Analiz ediliyor...", "Analyzing..."),
        "ai"
    );

    try {

        const response = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                question,
                language: state.lang,
                dailyUsage: dailyTotal(),
                target: state.target,
                categories: categories.map((c, i) => ({
                    name: L(...c),
                    litres: categoryTotal(i)
                }))
            })
        });

        if (!response.ok) throw new Error("AI unavailable");

        const data = await response.json();

        waiting.textContent = data.answer;

        $("aiStatus").textContent = L(
            "AI bağlantısı aktif",
            "AI connection active"
        );

    } catch {

        waiting.textContent =
            L(
                "AI bağlantısı kullanılamıyor. Yerel analiz:\n",
                "AI unavailable. Local analysis:\n"
            ) + localAnalysis();

    } finally {

        chatting = false;

        $("chatMessages").scrollTop =
            $("chatMessages").scrollHeight;
    }
}

$("chatForm").onsubmit = event => {

    event.preventDefault();

    const question = $("chatInput").value;

    $("chatInput").value = "";

    sendMessage(question);
};

document.querySelectorAll(".prompt").forEach(button => {
    button.onclick = () => sendMessage(button.textContent);
});

// ====================================
// ARAŞTIRMACI PANELİ
// ====================================

$("adminEntry").onclick = () => {

    screen("application");

    showPage("admin");
};

$("adminForm").onsubmit = async event => {

    event.preventDefault();

    try {

        const response = await fetch("/api/admin/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                password: $("adminPassword").value
            })
        });

        if (!response.ok) throw new Error("Login failed");

        const data = await response.json();

        adminToken = data.token;

        $("adminPassword").value = "";

        await loadAdmin();

    } catch {

        notify(L(
            "Giriş başarısız. Şifreyi veya sunucuyu kontrol edin.",
            "Login failed. Check password or server."
        ));
    }
};

async function loadAdmin() {

    try {

        const response = await fetch("/api/admin/results", {
            headers: {
                Authorization: "Bearer " + adminToken
            }
        });

        if (!response.ok) throw new Error("Access denied");

        adminData = await response.json();

        $("adminLogin").classList.add("hidden");
        $("adminContent").classList.remove("hidden");

        renderAdmin(adminData);

    } catch {

        adminToken = "";
        adminData = null;

        $("adminLogin").classList.remove("hidden");
        $("adminContent").classList.add("hidden");

        notify(L("Yeniden giriş yapın.", "Please log in again."));
    }
}

function renderAdmin(data) {

    $("participantCount").textContent = fmt(data.total);

    $("surveyResults").replaceChildren();

    QUESTIONS.forEach((question, index) => {

        const panel = element("article", "", "panel");

        panel.append(
            element("h3", `${index + 1}. ${L(question.tr, question.en)}`)
        );

        if (question.multi) {

            panel.append(
                element("small", L(
                    "Çoklu seçim: yüzdelerin toplamı %100'ü aşabilir.",
                    "Multiple choice: percentages may exceed 100%."
                ))
            );
        }

        question.options.forEach((option, optionIndex) => {

            const count = data.counts[index][optionIndex] || 0;

            const percent = data.total
                ? count / data.total * 100
                : 0;

            const item = element("div", "", "result-option");
            const label = element("div", "", "result-label");

            label.append(
                element("span", L(...option)),
                element("strong", `${count} · %${fmt(percent)}`)
            );

            const track = element("div", "", "result-track");
            const bar = element("div", "", "result-bar");

            bar.style.width = percent + "%";

            track.append(bar);
            item.append(label, track);
            panel.append(item);
        });

        $("surveyResults").append(panel);
    });
}

$("downloadSurvey").onclick = async () => {

    try {

        const response = await fetch(
            "/api/admin/export?lang=" + state.lang,
            {
                headers: {
                    Authorization: "Bearer " + adminToken
                }
            }
        );

        if (!response.ok) throw new Error("Export failed");

        const blob = await response.blob();

        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");

        a.href = url;
        a.download = "AquaLife-Anket-Sonuclari.csv";

        a.click();

        setTimeout(() => URL.revokeObjectURL(url), 1000);

    } catch {

        notify(L("Rapor indirilemedi.", "Export failed."));
    }
};

$("adminLogout").onclick = async () => {

    try {
        await fetch("/api/admin/logout", {
            method: "POST",
            headers: {
                Authorization: "Bearer " + adminToken
            }
        });
    } finally {

        adminToken = "";
        adminData = null;

        $("surveyResults").replaceChildren();

        $("adminContent").classList.add("hidden");
        $("adminLogin").classList.remove("hidden");
    }
};

// ====================================
// AYARLAR
// ====================================

$("settingsForm").onsubmit = event => {

    event.preventDefault();

    state.target = Number($("targetSetting").value);
    state.price = Number($("priceSetting").value);

    persist();
    render();

    notify(L("Ayarlar kaydedildi.", "Settings saved."));
};

$("resetProfile").onclick = () => {

    if (!confirm(L(
        "Bu cihazdaki isim ve tüketim kayıtları temizlensin mi? Gönderilmiş anonim anket cevapları silinmez.",
        "Clear local profile and usage data? Submitted anonymous survey responses will remain."
    ))) return;

    localStorage.removeItem("aqualife-v3");

    location.reload();
};

$("notifications").onclick = () => notify(localAnalysis());

function render() {

    document.body.classList.toggle("light", state.light);

    applyLanguage();

    const previous = $("categorySelect").value;

    $("categorySelect").replaceChildren(
        ...categories.map((c, i) => new Option(L(...c), i))
    );

    if (previous) $("categorySelect").value = previous;

    $("targetSetting").value = state.target;
    $("priceSetting").value = state.price;

    updateDashboard();
renderAquaImpact();
renderForest();
renderRecords();
    renderFamily();
    renderTasks();
    updateGarden();
    renderWaterInfo();

    if (currentPage === "dashboard") updateCharts();

    icons();
}

function updateClock() {

    $("clock").textContent = new Date().toLocaleTimeString(
        state.lang === "tr" ? "tr-TR" : "en-GB",
        { hour: "2-digit", minute: "2-digit" }
    );
}

setInterval(updateClock, 1000);


/* =====================================
   AQUALIFE ŞEHİR ANALİZ SİSTEMİ
===================================== */

let atlasCurrentCity = null;
let atlasCurrentLayer = null;

const atlasCityData = {

    istanbul: [
        "Ömerli Barajı",
        "Büyükçekmece Gölü",
        "Terkos Gölü",
        "Alibey Barajı"
    ],

    ankara: [
        "Çamlıdere Barajı",
        "Kurtboğazı Barajı",
        "Kesikköprü Barajı"
    ],

    izmir: [
        "Tahtalı Barajı",
        "Balçova Barajı",
        "Güzelhisar Barajı"
    ],

    bursa: [
        "Doğancı Barajı",
        "Nilüfer Barajı",
        "İznik Gölü",
        "Uluabat Gölü"
    ],

    konya: [
        "Konya Kapalı Havzası",
        "Beyşehir Gölü"
    ],

    elazig: [
        "Keban Barajı",
        "Hazar Gölü"
    ],

    sanliurfa: [
        "Atatürk Barajı",
        "Fırat Nehri"
    ],

    van: [
        "Van Gölü",
        "Erçek Gölü"
    ],

    sakarya: [
        "Sapanca Gölü",
        "Sakarya Nehri"
    ],

    adana: [
        "Seyhan Barajı",
        "Çatalan Barajı",
        "Seyhan Nehri"
    ],

    artvin: [
        "Çoruh Nehri",
        "Deriner Barajı",
        "Yusufeli Barajı"
    ],

    edirne: [
        "Meriç Nehri",
        "Tunca Nehri"
    ],

    diyarbakir: [
        "Dicle Nehri",
        "Kralkızı Barajı",
        "Dicle Barajı"
    ],

    antalya: [
        "Manavgat Nehri",
        "Oymapınar Barajı"
    ],

    samsun: [
        "Kızılırmak",
        "Yeşilırmak",
        "Altınkaya Barajı"
    ]

};



/* =====================================
   GÜNCEL BARAJ DOLULUK SİSTEMİ
===================================== */

let atlasDamData = null;
let atlasDamCacheTime = 0;
let atlasDamRequest = null;
let atlasDamVersion = 0;
let atlasCurrentDam = null;

async function atlasGetDamData() {

    if (
        atlasDamData &&
        Date.now() - atlasDamCacheTime < 30 * 60 * 1000
    ) {
        return atlasDamData;
    }

    if (!atlasDamRequest) {

        atlasDamRequest = (async () => {

            const response = await fetch("/api/dams");

            if (!response.ok) {
                throw new Error("Baraj verileri alınamadı.");
            }

            const result = await response.json();

            if (!Array.isArray(result.data)) {
                throw new Error("Geçersiz veri");
            }

            atlasDamData = result.data;
            atlasDamCacheTime = Date.now();

            return atlasDamData;

        })().finally(() => {
            atlasDamRequest = null;
        });

    }

    return atlasDamRequest;
}/* ŞEHİR SEÇİMİ */

function atlasSelectCity(city, layer) {

    if (atlasCurrentLayer) {

        atlasPaintProvince(
            atlasCurrentCity,
            atlasCurrentLayer,
            false
        );

    }

    atlasCurrentCity = city;
    atlasCurrentLayer = layer;

    atlasPaintProvince(city, layer);

    atlasRenderCity();

    console.log("Seçilen şehir:", atlasCurrentCity);

}

async function atlasLoadDam(city) {

    const version = ++atlasDamVersion;

    const rate = $("atlasDamRate");
    const progress = $("atlasDamProgress");
    const date = $("atlasUpdateDate");

    atlasCurrentDam = null;

    rate.textContent = "— %";
    rate.style.color = "#23d7e9";
    progress.style.width = "0%";

    date.replaceChildren();

    if (!city) {

        date.textContent = L(
            "Henüz şehir seçilmedi.",
            "No city selected."
        );

        return;
    }

    date.textContent = L(
        "Veriler yükleniyor...",
        "Loading data..."
    );

    try {

        const data = await atlasGetDamData();

        if (version !== atlasDamVersion) return;

      
const province = data.find(item =>
    [
        item.slug,
        item.name,
        item.isim,
        item.ad
    ].filter(Boolean).some(name =>
        atlasLevelKey(name) === atlasLevelKey(city)
    )
);


        const rawRate =
            province?.fill_rate ??
            province?.doldurma_orani;

        const percentage = Number(rawRate);

        if (
            !province ||
            rawRate == null ||
            rawRate === "" ||
            !Number.isFinite(percentage) ||
            percentage < 0 ||
            percentage > 100
        ) {

            date.textContent = L(
                "Bu il için ölçüm bulunamadı.",
                "No measurement available."
            );

            return;
        }

        const measuredAt =
            province.measured_at ||
            province.olculen_zaman ||
            province.olcum_tarihi ||
            province["ölçülen_saat"] ||
            province["ölçülen_zaman"] ||
            province["ölçüm_tarihi"];

        const measurement = measuredAt
            ? new Date(measuredAt)
            : null;

        const validDate =
            measurement &&
            !Number.isNaN(measurement.getTime());

        const age = validDate
            ? Date.now() - measurement.getTime()
            : null;

        const recent =
            age !== null &&
            age >= 0 &&
            age <= 48 * 60 * 60 * 1000;

        let color = "#23d7e9";

        if (percentage < 25) {
            color = "#ef4444";
        } else if (percentage < 50) {
            color = "#f59e0b";
        } else if (percentage >= 75) {
            color = "#42e6ac";
        }

        rate.textContent = fmt(percentage) + "%";
        rate.style.color = color;

        progress.style.width = percentage + "%";
        progress.style.background = color;
        progress.style.transition = "width 0.8s ease";

        const formattedDate = validDate
            ? measurement.toLocaleString(
                state.lang === "tr" ? "tr-TR" : "en-GB",
                { timeZone: "Europe/Istanbul" }
            )
            : L("Bilinmiyor", "Unknown");

        const freshness = !validDate
            ? L("Ölçüm tarihi bilinmiyor", "Unknown date")
            : recent
                ? L("Son 48 saat içinde", "Within 48 hours")
                : L("Eski ölçüm", "Older measurement");

        const delta = province.delta_7d;

        const reservoirCount =
            province.reservoir_count ??
            province.rezervuar_sayisi ??
            province["rezervuar_sayısı"];

        const authority =
            province.authority ||
            province.yetki ||
            L("Belirtilmemiş", "Not specified");

        date.style.whiteSpace = "pre-line";

        date.textContent =

            L("Ölçüm: ", "Measured: ") +
            formattedDate + "\n\n" +

            L("Veri durumu: ", "Data status: ") +
            freshness + "\n\n" +

            L("Son 7 günlük değişim: ", "7-day change: ") +
            (
                delta != null &&
                Number.isFinite(Number(delta))
                    ? (Number(delta) > 0 ? "+" : "") +
                      fmt(delta) + L(" yüzde puan", " pp")
                    : "—"
            ) + "\n\n" +

            L("Rezervuar sayısı: ", "Reservoir count: ") +
            (reservoirCount ?? "—") + "\n\n" +

            L("Kaynak kurum: ", "Authority: ") +
            authority + "\n\n";

        const source = document.createElement("a");

        source.href = "https://www.dolulukorani.com/";
        source.target = "_blank";
        source.rel = "noopener noreferrer";
        source.style.color = "#23d7e9";

        source.textContent =
            "dolulukorani.com · CC BY 4.0 ↗";

        date.appendChild(source);

        atlasCurrentDam = {
            city,
            percentage,
            date: formattedDate,
            recent,
            authority
        };

    } catch (error) {

        if (version !== atlasDamVersion) return;

        console.error(error);

        date.textContent = L(
            "Baraj verilerine ulaşılamadı.",
            "Reservoir data unavailable."
        );

    }
}
/* ŞEHİR BİLGİLERİNİ GÖSTER */

function atlasRenderCity() {

    if (!$("atlasCityName")) return;

    const city = atlasCurrentCity;

    $("atlasCityName").textContent =
        city || L("Türkiye", "Türkiye");

    $("atlasCityDescription").textContent =
        city
        ? L(
            city + " için bölgesel su kaynakları analizi.",
            "Regional water resource analysis for " + city
        )
        : L(
            "Haritadan bir şehir seçin.",
            "Select a city from the map."
        );
atlasLoadDam(city);

    const resourceList = $("atlasCityResources");

    resourceList.replaceChildren();

    const resources = city
        ? atlasCityData[atlasNormalize(city)] || []
        : [];

    if (!resources.length) {

        resourceList.textContent = city
            ? L(
                "Bu il için henüz kaynak verisi eklenmedi.",
                "Resource data has not been added for this city."
            )
            : L(
                "Henüz şehir seçilmedi.",
                "No city selected."
            );

    } else {

        resources.forEach(resource => {

            const item = document.createElement("div");

            item.className = "atlas-resource-item";

            item.textContent = "💧 " + resource;

            resourceList.appendChild(item);

        });

    }

    $("atlasAiAdvice").textContent = L(
        "Bölgeye özel su tasarrufu önerileri almak için analiz butonuna basın.",
        "Press the analysis button for regional water conservation advice."
    );

    $("atlasAiButton").textContent = L(
        "Yapay zekâ ile analiz et",
        "Analyze with AI"
    );

    $("atlasAiButton").disabled = !city;

}

/* AQUAAI BÖLGESEL ANALİZ */

let atlasAnalyzing = false;

$("atlasAiButton").onclick = async () => {

    if (!atlasCurrentCity || atlasAnalyzing) return;

    atlasAnalyzing = true;

    const city = atlasCurrentCity;
    const language = state.lang;

    const button = $("atlasAiButton");
    const advice = $("atlasAiAdvice");

    button.disabled = true;

    button.textContent = L(
        "Analiz ediliyor...",
        "Analyzing..."
    );

    advice.textContent = L(
        "AquaAI önerileri hazırlıyor...",
        "AquaAI is preparing recommendations..."
    );

    try {

        const response = await fetch("/api/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                question: city + L(

    " için su tasarrufu önerileri hazırla. " +

    (
        atlasCurrentDam
            ? "Ölçülen baraj doluluk oranı: %" +
              atlasCurrentDam.percentage +
              ". Ölçüm tarihi: " +
              atlasCurrentDam.date +
              ". Veri durumu: " +
              (atlasCurrentDam.recent
                  ? "Son 48 saat içinde."
                  : "Eski veya tarihi belirsiz ölçüm.")
            : "Baraj doluluk verisi mevcut değil."
    ) +

    " Verinin tarihini dikkate al. " +
    "Başka istatistik uydurma. " +
    "Sadece baraj oranına bakarak kuraklık ilan etme. " +
    "İnsanların ve hayvanların gerekli içme suyunu kısıtlamayı önerme. " +
    "Türkçe cevap ver. " +
    "Birbirinden farklı 4 kısa ve uygulanabilir öneri yaz. " +
    "Markdown yıldızları kullanma. " +
    "Kişisel tüketim analizi yapma.",

    ": provide water conservation recommendations. " +

    (
        atlasCurrentDam
            ? "Measured reservoir level: " +
              atlasCurrentDam.percentage +
              "%. Measurement date: " +
              atlasCurrentDam.date +
              ". Recent measurement: " +
              atlasCurrentDam.recent
            : "Reservoir data is unavailable."
    ) +

    " Consider the measurement date. " +
    "Do not invent statistics or infer drought from reservoir levels alone. " +
    "Never recommend restricting necessary drinking water for people or animals. " +
    "Provide four distinct, short, practical tips in English. " +
    "Do not use Markdown formatting or analyze personal consumption."

),

                language,

                dailyUsage: 0,

                target: state.target,

                categories: []

            })

        });

        if (!response.ok) {
            throw new Error("AI unavailable");
        }

        const data = await response.json();

        if (
            atlasCurrentCity === city &&
            state.lang === language
        ) {

            advice.textContent =
                L("AI önerisi: ", "AI advice: ") +
                data.answer;

        }

    } catch (error) {

        if (atlasCurrentCity === city) {

            advice.textContent = L(

                "AI bağlantısı kullanılamıyor. Genel tasarruf önerileri:\n\n" +
                "• Musluk sızıntılarını kontrol edin.\n" +
                "• Gereksiz su akışını önleyin.\n" +
                "• Makineleri tam dolu çalıştırın.\n" +
                "• Güncel bölgesel verileri resmi kaynaklardan inceleyin.",

                "AI unavailable. General conservation advice:\n\n" +
                "• Check taps for leaks.\n" +
                "• Avoid unnecessary running water.\n" +
                "• Run full appliance loads.\n" +
                "• Consult official regional water data."

            );

        }

    } finally {

        atlasAnalyzing = false;

        button.disabled = !atlasCurrentCity;

        button.textContent = L(
            "Yapay zekâ ile analiz et",
            "Analyze with AI"
        );

    }

};

/* TAM EKRAN HARİTA */

$("atlasFullscreen").onclick = async () => {

    const mapArea =
        document.querySelector(".atlas-map-area");

    if (!mapArea) return;

    try {

        if (!document.fullscreenElement) {

            await mapArea.requestFullscreen();

        } else {

            await document.exitFullscreen();

        }

    } catch {

        notify(L(
            "Tam ekran açılamadı.",
            "Fullscreen unavailable."
        ));

    }

};

document.addEventListener("fullscreenchange", () => {

    setTimeout(() => {

        if (waterMap) {
            waterMap.invalidateSize();
        }

    }, 200);

});

/* DİL DEĞİŞİKLİĞİ */

$("language").addEventListener("click", () => {

    atlasRenderCity();

});

/* BAŞLANGIÇ */

atlasRenderCity();



/* =========================================
   AQUALIFE RENKLİ BARAJ DOLULUK HARİTASI
========================================= */


/* ŞEHİR İSİMLERİNİ EŞLEŞTİR */

function atlasLevelKey(name) {

    const key = atlasNormalize(
        String(name || "")
    );

    const aliases = {

        "k. maras": "kahramanmaras",
        "k.maras": "kahramanmaras",
        "afyon": "afyonkarahisar",
        "icel": "mersin"

    };

    return aliases[key] || key;

}

/* DOLULUK VERİSİNİ KONTROL ET */

function atlasLevel(row) {

    const raw =
        row?.fill_rate ??
        row?.doldurma_orani;

    const rate = Number(raw);

    const date =
        row?.measured_at ||
        row?.olculen_zaman ||
        row?.olcum_tarihi ||
        row?.["ölçülen_saat"] ||
        row?.["ölçülen_zaman"] ||
        row?.["ölçüm_tarihi"];

    const age =
        Date.now() -
        new Date(date || "invalid").getTime();

    if (
        raw == null ||
        raw === "" ||
        !Number.isFinite(rate) ||
        rate < 0 ||
        rate > 100 ||
        !Number.isFinite(age) ||
        age < 0 ||
        age > 48 * 60 * 60 * 1000
    ) {

        return null;

    }

    return rate;

}

/* DOLULUK ORANINA GÖRE RENK */

function atlasFill(city) {

    if (!atlasLevelMode) {
        return "#164c60";
    }

    const row = atlasLevelRows.get(
        atlasLevelKey(city)
    );

    const rate = atlasLevel(row);

    if (rate === null) {
        return "#64748b";
    }

    if (rate < 25) {
        return "#ef4444";
    }

    if (rate < 50) {
        return "#f59e0b";
    }

    if (rate < 75) {
        return "#23d7e9";
    }

    return "#42e6ac";

}

/* ŞEHİRLERİ RENKLENDİR */

function atlasPaintProvince(
    city,
    layer,
    selected = layer === atlasCurrentLayer
) {

    layer.setStyle({

        color: selected
            ? "#ffffff"
            : "#23d7e9",

        weight: selected ? 3 : 1,

        fillColor: atlasFill(city),

        fillOpacity: selected ? 0.9 : 0.65

    });

    const rate = atlasLevel(
        atlasLevelRows.get(
            atlasLevelKey(city)
        )
    );

    const label =
        document.createElement("span");

    label.textContent = city;

    if (atlasLevelMode) {

        label.textContent +=
            " · " +
            (
                rate === null
                    ? "—"
                    : fmt(rate) + "%"
            );

    }

    layer.setTooltipContent(label);

}

/* TÜM HARİTAYI GÜNCELLE */

function atlasPaintAll() {

    atlasProvinceIndex.forEach(province => {

        atlasPaintProvince(
            province.name,
            province.layer
        );

    });

    atlasLevelButton.textContent =
        atlasLevelMode
            ? L("Normal harita", "Normal map")
            : L("Doluluk haritası", "Reservoir map");

    atlasLevelLegend.hidden = !atlasLevelMode;

    atlasLowList.hidden = !atlasLevelMode;

    atlasLevelLegend.replaceChildren();

    const legendItems = [

        [
            "#ef4444",
            L("Çok düşük: %0–25 altı",
              "Very low: 0–<25%")
        ],

        [
            "#f59e0b",
            L("Düşük: %25–50 altı",
              "Low: 25–<50%")
        ],

        [
            "#23d7e9",
            L("Orta: %50–75 altı",
              "Medium: 50–<75%")
        ],

        [
            "#42e6ac",
            L("Yüksek: %75–100",
              "High: 75–100%")
        ],

        [
            "#64748b",
            L("Eski veya eksik veri",
              "Old or missing data")
        ]

    ];

    legendItems.forEach(([color, label]) => {

        const item =
            document.createElement("span");

        item.style.marginRight = "16px";

        const dot =
            document.createElement("b");

        dot.style.color = color;

        dot.textContent = "● ";

        item.append(

            dot,

            document.createTextNode(label)

        );

        atlasLevelLegend.append(item);

    });

    atlasLowList.replaceChildren();

    const heading = element(

        "strong",

        L(
            "Düşük baraj doluluk oranına sahip iller",
            "Provinces with low reservoir levels"
        )

    );

    heading.style.color = "#f87171";

    heading.style.display = "block";

    heading.style.marginBottom = "15px";

    atlasLowList.append(heading);

    const low = [

        ...atlasProvinceIndex.values()

    ].map(province => ({

        province,

        rate: atlasLevel(

            atlasLevelRows.get(

                atlasLevelKey(province.name)

            )

        )

    })).filter(item =>

        item.rate !== null &&
        item.rate < 25

    ).sort((a, b) => a.rate - b.rate);

    if (!low.length) {

        atlasLowList.append(

            element(

                "p",

                L(
                    "%25 altında güncel ölçüm bulunamadı.",
                    "No recent measurements below 25%."
                )

            )

        );

    }

    low.forEach(({ province, rate }) => {

        const button = element(

            "button",

            province.name +
            " · " +
            fmt(rate) +
            "%",

            "secondary"

        );

        button.type = "button";

        button.style.margin = "6px";

        button.style.color = "#f87171";

        button.style.borderColor = "#ef4444";

        button.onclick = () => {

            atlasGoToCity(province);

        };

        atlasLowList.append(button);

    });

}

/* API VERİLERİNİ AL */

async function atlasRefreshLevels() {

    try {

        const rows = await atlasGetDamData();

        atlasLevelRows = new Map();

        rows.forEach(row => {

            [

                row.slug,
                row.name,
                row.isim,
                row.ad

            ].filter(Boolean).forEach(name => {

                atlasLevelRows.set(

                    atlasLevelKey(name),

                    row

                );

            });

        });

    } catch (error) {

        console.error(
            "Doluluk haritası hatası:",
            error
        );

    }

    atlasPaintAll();

}

/* HARİTA MODU BUTONU */

const atlasLevelButton = element(

    "button",

    "",

    "secondary"

);

atlasLevelButton.type = "button";

atlasLevelButton.style.marginLeft = "auto";

atlasLevelButton.onclick = () => {

    atlasLevelMode = !atlasLevelMode;

    atlasPaintAll();

};

/* RENK AÇIKLAMALARI */

const atlasLevelLegend = element(

    "div",

    "",

    "atlas-level-legend"

);

atlasLevelLegend.style.cssText = `

    padding: 18px;
    line-height: 2.5;
    font-size: 12px;
    border-top: 1px solid rgba(35,215,233,0.15);

`;

/* DÜŞÜK DOLULUK LİSTESİ */

const atlasLowList = element(

    "div",

    "",

    "atlas-low-list"

);

atlasLowList.style.cssText = `

    padding: 20px;
    line-height: 2;
    background: rgba(239,68,68,0.04);
    border-top: 1px solid rgba(239,68,68,0.2);

`;

/* HARİTAYA EKLE */

const atlasMapArea =
    document.querySelector(".atlas-map-area");

atlasMapArea
    ?.querySelector(".atlas-map-header")
    ?.append(atlasLevelButton);

$("waterMap").after(

    atlasLevelLegend,

    atlasLowList

);

/* İLK GÜNCELLEME */

atlasPaintAll();

/* DİL DEĞİŞİKLİĞİ */

$("language").addEventListener(

    "click",

    atlasPaintAll

);

/* OTOMATİK GÜNCELLEME KONTROLÜ */

setInterval(() => {

    if (
        waterMap &&
        currentPage === "turkey"
    ) {

        atlasRefreshLevels();

    }

}, 60000);
updateClock();

if (state.onboarded) {

    screen("application");
    showPage("dashboard");

} else {

    screen("welcomeScreen");
}

render();

/* =========================================
   AQUALIFE AI - ULUSAL SU GÖZLEMEVİ
========================================= */

const observatoryData = {

    population: 86092168,
    populationYear: 2025,

    waterYear: 2024,

    annualWater: 7467880000,

    personWater: 255,

    distributedWater: 5033015000,

    treatedWater: 4417173000,

    history: [

        { year: 2016, water: 5.839 },
        { year: 2018, water: 6.193 },
        { year: 2020, water: 6.492402 },
        { year: 2022, water: 6.676197 },
        { year: 2024, water: 7.467880 }

    ]

};

let observatorySectorChart = null;
let observatoryHistoryChart = null;

/* SAYI BİÇİMLENDİRME */

function observatoryFormat(value, digits = 2) {

    return Number(value).toLocaleString(

        state.lang === "tr" ? "tr-TR" : "en-GB",

        {
            maximumFractionDigits: digits
        }

    );

}

/* LİTRE BİÇİMLENDİRME */

function observatoryLitres(value) {

    if (value >= 1000000000) {

        return observatoryFormat(
            value / 1000000000
        ) + L(" milyar L", " billion L");

    }

    if (value >= 1000000) {

        return observatoryFormat(
            value / 1000000
        ) + L(" milyon L", " million L");

    }

    return observatoryFormat(value) + " L";

}

/* İSTATİSTİK KARTLARI */

function renderObservatoryStats() {

    $("observatoryTitle").textContent = L(
        "Türkiye Su Gözlemevi",
        "Türkiye Water Observatory"
    );

    $("observatoryDescription").textContent = L(
        "Türkiye'nin belediye su istatistiklerini bilimsel verilerle keşfet.",
        "Explore municipal water statistics in Türkiye."
    );

    $("nationalPopulationLabel").textContent = L(
        "Türkiye nüfusu",
        "Population of Türkiye"
    );

    $("nationalPopulation").textContent =
        observatoryFormat(
            observatoryData.population,
            0
        );

    $("nationalPopulation")
        .nextElementSibling.textContent =
        "TÜİK · 2025";

    $("nationalDailyLabel").textContent = L(
        "Belediyelerin günlük ortalama su çekimi",
        "Average daily municipal water abstraction"
    );

    const dailyWater =
        observatoryData.annualWater * 1000 / 366;

    $("nationalDailyWater").textContent =
        observatoryLitres(dailyWater);

    $("nationalDailySource").textContent = L(
        "2024 yıllık verisinden hesaplandı",
        "Calculated from 2024 annual data"
    );

    $("nationalPersonLabel").textContent = L(
        "Belediyelerde kişi başına günlük su çekimi",
        "Daily municipal water abstraction per capita"
    );

    $("nationalPersonWater").textContent =
        observatoryData.personWater + " L";

    $("nationalPersonSource").textContent =
        "TÜİK · 2024";

    $("nationalAnnualLabel").textContent = L(
        "Belediyelerin yıllık su çekimi",
        "Annual municipal water abstraction"
    );

    $("nationalAnnualWater").textContent =
        observatoryFormat(
            observatoryData.annualWater / 1000000000
        ) + L(" milyar m³", " billion m³");

    $("nationalAnnualSource").textContent =
        "TÜİK · 2024";

    $("observatoryDataDate").textContent = L(

        "Kaynak: TÜİK, İstatistiklerle Türkiye 2025, Tablo 13.4. Su verileri 2024 yılına aittir. Günlük değer yıllık toplamdan hesaplanmıştır. Canlı tüketim ölçümü değildir.",

        "Source: TurkStat, Türkiye in Statistics 2025, Table 13.4. Water data refer to 2024. Daily figures are calculated annual averages, not live measurements."

    );

}

/* TASARRUF SİMÜLASYONU */

function renderObservatoryImpact() {

    const saving = Number(
        $("impactSlider").value
    );

    const participation = Number(
        $("impactParticipation").value
    );

    const people =
        observatoryData.population *
        participation / 100;

    const daily = people * saving;

    const monthly = daily * 30;

    const annual = daily * 365;

    $("impactSliderValue").textContent =
        saving + " L";

    $("impactParticipationValue").textContent =
        participation + "%";

    $("impactDaily").textContent =
        observatoryLitres(daily);

    $("impactMonthly").textContent =
        observatoryLitres(monthly);

    $("impactAnnual").textContent =
        observatoryLitres(annual);

    $("impactTitle").textContent = L(
        "Birlikte ne kadar su kurtarabiliriz?",
        "How much water can we save together?"
    );

    $("impactDescription").textContent = L(
        "Gereksiz su kullanımını azaltmanın toplumsal etkisini hesapla.",
        "Calculate the impact of reducing unnecessary water use."
    );

    $("impactSavingLabel").textContent = L(
        "Kişi başına günlük tasarruf",
        "Daily savings per person"
    );

    $("impactParticipationLabel").textContent = L(
        "Toplumsal katılım oranı",
        "Community participation rate"
    );

    const labels = document.querySelectorAll(
        ".observatory-simulation .observatory-card p"
    );

    const texts = [

        L("Günlük tasarruf", "Daily savings"),

        L("30 günlük tasarruf", "30-day savings"),

        L("Yıllık tasarruf", "Annual savings")

    ];

    labels.forEach((label, index) => {

        label.textContent = texts[index];

    });

    document.querySelector(
        ".observatory-note"
    ).textContent = L(

        "2025 nüfusuna dayanan teorik simülasyondur. Gerçekleşmiş tasarruf değildir. İçme suyu ve gerekli hijyen ihtiyaçları azaltılmamalıdır.",

        "Theoretical simulation based on the 2025 population. Not actual savings. Essential drinking water and hygiene needs should not be reduced."

    );

}

/* GRAFİKLER */

function renderObservatoryCharts() {

    if (!window.Chart) return;

    if (observatorySectorChart) {

        observatorySectorChart.destroy();

    }

    if (observatoryHistoryChart) {

        observatoryHistoryChart.destroy();

    }

    /* BELEDİYE SU GÖSTERGELERİ */

    $("waterSectorTitle").textContent = L(
        "Belediye su göstergeleri · 2024",
        "Municipal water indicators · 2024"
    );

    observatorySectorChart = new Chart(

        $("waterSectorChart"),

        {

            type: "bar",

            data: {

                labels: [

                    L("Çekilen", "Abstracted"),

                    L("Dağıtılan", "Distributed"),

                    L("Arıtılan", "Treated")

                ],

                datasets: [{

                    label: L(
                        "Milyar m³",
                        "Billion m³"
                    ),

                    data: [

                        observatoryData.annualWater
                            / 1000000000,

                        observatoryData.distributedWater
                            / 1000000000,

                        observatoryData.treatedWater
                            / 1000000000

                    ],

                    backgroundColor: [

                        "#23d7e9",

                        "#42e6ac",

                        "#60a5fa"

                    ],

                    borderRadius: 10

                }]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                plugins: {

                    legend: {
                        display: false
                    }

                },

                scales: {

                    y: {

                        beginAtZero: true,

                        ticks: {
                            color: "#94aebf"
                        },

                        title: {

                            display: true,

                            text: L(
                                "Milyar m³",
                                "Billion m³"
                            ),

                            color: "#94aebf"

                        },

                        grid: {
                            color: "#ffffff10"
                        }

                    },

                    x: {

                        ticks: {
                            color: "#94aebf"
                        },

                        grid: {
                            display: false
                        }

                    }

                }

            }

        }

    );

    /* YILLARA GÖRE SU ÇEKİMİ */

    $("waterHistoryTitle").textContent = L(
        "Yıllara göre belediye su çekimi",
        "Municipal water abstraction by year"
    );

    observatoryHistoryChart = new Chart(

        $("waterHistoryChart"),

        {

            type: "line",

            data: {

                labels: observatoryData.history.map(
                    item => item.year
                ),

                datasets: [{

                    label: L(
                        "Milyar m³",
                        "Billion m³"
                    ),

                    data: observatoryData.history.map(
                        item => item.water
                    ),

                    borderColor: "#23d7e9",

                    backgroundColor: "#23d7e925",

                    pointBackgroundColor: "#23d7e9",

                    pointRadius: 5,

                    borderWidth: 3,

                    tension: 0.3,

                    fill: true

                }]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                plugins: {

                    legend: {

                        labels: {
                            color: "#94aebf"
                        }

                    }

                },

                scales: {

                    y: {

                        beginAtZero: true,

                        ticks: {
                            color: "#94aebf"
                        },

                        grid: {
                            color: "#ffffff10"
                        }

                    },

                    x: {

                        ticks: {
                            color: "#94aebf"
                        },

                        grid: {
                            display: false
                        }

                    }

                }

            }

        }

    );

}

/* GÖZLEMEVİNİ GÜNCELLE */

function renderNationalObservatory() {

    if (!$("observatoryTitle")) return;

    renderObservatoryStats();

    renderObservatoryImpact();

    if (currentPage === "turkey") {

        renderObservatoryCharts();

    }

}

/* KAYDIRMA ÇUBUKLARI */

$("impactSlider")?.addEventListener(

    "input",

    renderObservatoryImpact

);

$("impactParticipation")?.addEventListener(

    "input",

    renderObservatoryImpact

);

/* TÜRKİYE SAYFASI AÇILDIĞINDA */

document.querySelectorAll(
    '[data-page="turkey"], [data-go="turkey"]'
).forEach(button => {

    button.addEventListener("click", () => {

        setTimeout(

            renderNationalObservatory,

            150

        );

    });

});

/* DİL DEĞİŞİKLİĞİ */

$("language").addEventListener(

    "click",

    renderNationalObservatory

);

/* İLK BAŞLATMA */

renderNationalObservatory();

/* =========================================
   AQUAIMPACT - HER DAMLA BİR FİDAN
========================================= */

function aquaImpactCalculate() {

    const completedDates = Object.keys(
        state.completed || {}
    );

    const successfulDates = completedDates.filter(date => {

        const hasRecords = state.records.some(record =>
            record.date === date &&
            Number(record.amount) > 0
        );

        const completedTasks = new Set(
            state.tasks[date] || []
        );

        return (
            date <= today() &&
            hasRecords &&
            completedTasks.size >= 2
        );

    });

    const successfulDays = successfulDates.length;

    const goal = 30;

    const progress = Math.min(
        100,
        Math.round(successfulDays / goal * 100)
    );

    const saved = successfulDates.reduce(
        (total, date) => {

            return total + Math.max(
                0,
                Number(state.completed[date]) || 0
            );

        },
        0
    );

    return {

        successfulDays,

        goal,

        progress,

        saved,

        eligible: successfulDays >= goal,

        verifiedTrees: 0

    };

}

/* AQUAIMPACT KARTINI GÜNCELLE */

function renderAquaImpact() {

    if (!$("aquaImpactCard")) return;

    const impact = aquaImpactCalculate();

    $("aquaImpactSaved").textContent =
        fmt(impact.saved) + " L";

    $("aquaImpactTrees").textContent =
        impact.verifiedTrees;

    $("aquaImpactPercent").textContent =
        impact.progress + "%";

    $("aquaImpactProgressBar").style.width =
        impact.progress + "%";

    $("aquaImpactRemaining").textContent =

        impact.successfulDays + " / " +
        impact.goal +

        L(
            " başarılı gün",
            " successful days"
        );

    let status;

    if (impact.successfulDays >= 30) {

        status = L(
            "Fidan bağışı adaylığı kazanıldı. Sponsor onayı bekleniyor.",
            "Eligible for a seedling donation. Awaiting sponsor approval."
        );

    } else if (impact.successfulDays >= 15) {

        status = L(
            "Su Koruyucusu rozeti kazanıldı!",
            "Water Guardian badge earned!"
        );

    } else if (impact.successfulDays >= 7) {

        status = L(
            "Çevre Dostu rozeti kazanıldı!",
            "Eco Friend badge earned!"
        );

    } else {

        status = L(
            "Henüz hedef tamamlanmadı.",
            "Goal not completed yet."
        );

    }

    $("aquaImpactCertificateStatus").textContent =
        status;

    const card = $("aquaImpactCard");

    card.querySelector(
        ".aqua-impact-header h2"
    ).textContent = L(
        "Her Damla Bir Fidan",
        "Every Drop, a Seedling"
    );

    card.querySelector(
        ".aqua-impact-header p"
    ).textContent = L(
        "Bugünün tasarrufu, yarının ormanı.",
        "Today's conservation, tomorrow's forest."
    );

    const labels = card.querySelectorAll(
        ".aqua-impact-stats span"
    );

    labels[0].textContent = L(
        "Tamamlanan günlerde hedef farkı",
        "Difference below target on completed days"
    );

    labels[1].textContent = L(
        "Doğrulanmış fidan bağışı",
        "Verified seedling donations"
    );

    card.querySelector(
        ".aqua-impact-progress-header span"
    ).textContent = L(
        "Fidan ödülü hedefi",
        "Seedling reward goal"
    );

    card.querySelector(
        ".aqua-impact-certificate strong"
    ).textContent = L(
        "Fidan bağış sertifikası",
        "Seedling donation certificate"
    );

    card.querySelector(
        ".aqua-impact-note"
    ).textContent = L(

        "Prototip sistemidir. Gerçek bağış yapılmamaktadır. Hedef farkı gerçek tasarruf ölçümü değildir.",

        "Prototype only. No actual donations are made. The difference below target is not measured water savings."

    );

}

/* ORMANIM BUTONU - GEÇİCİ BİLGİ */

if ($("aquaImpactDetails")) {

    $("aquaImpactDetails").onclick = () => {

        const impact = aquaImpactCalculate();

        notify(

            L(
                "Fidan yolculuğun: ",
                "Your seedling journey: "
            ) +

            impact.successfulDays +

            " / 30 " +

            L("başarılı gün", "successful days")

        );

    };

}

/* İLK BAŞLATMA */

renderAquaImpact();

/* =========================================
   AQUAIMPACT - SANAL ORMAN SİSTEMİ
========================================= */


/* ORMAN VERİLERİ */

function renderForest() {

    if (!$("forestCanvas")) return;

    const impact = aquaImpactCalculate();

    const days = impact.successfulDays;

    const trees = Math.min(days, 30);

    const badges = [7, 15, 30].filter(
        goal => days >= goal
    ).length;

    $("forestDays").textContent =
        Math.min(days, 30) + "/30";

    $("forestVirtualTrees").textContent = trees;

    $("forestRealTrees").textContent =
        impact.verifiedTrees;

    $("forestBadgeCount").textContent =
        badges + "/3";

    $("forestProgressPercent").textContent =
        impact.progress + "%";

    $("forestProgressBar").style.width =
        impact.progress + "%";

    $("forestRemaining").textContent =
        days >= 30

        ? L(
            "Fidan bağışı adaylığı hedefi tamamlandı!",
            "Seedling donation eligibility goal completed!"
        )

        : Math.max(0, 30 - days) + L(
            " başarılı gün kaldı.",
            " successful days remaining."
        );

    /* ROZETLER */

    [7, 15, 30].forEach(goal => {

        const badge = $("forestBadge" + goal);

        const unlocked = days >= goal;

        badge.classList.toggle("locked", !unlocked);

        badge.classList.toggle("unlocked", unlocked);

        badge.querySelector("span").textContent =
            unlocked
            ? L("Kazanıldı", "Unlocked")
            : L("Kilitli", "Locked");

    });

    $("forestCertificateStatus").textContent =
        days >= 30

        ? L(
            "Adaylık kazanıldı. Gerçek bağış henüz doğrulanmadı.",
            "Eligibility earned. No verified donation yet."
        )

        : L(
            "Henüz doğrulanmış bağış bulunmuyor.",
            "No verified donation yet."
        );

    $("forestCertificateButton").disabled = true;

    renderForestLanguage();

    if (currentPage === "forest") {

        drawForest();

    }

}

/* =========================================
   PERSPEKTİFLİ ORMAN ÇİZİMİ
========================================= */

function drawForest() {

    const canvas = $("forestCanvas");

    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();

    if (!rect.width || !rect.height) return;

    const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    const ctx = canvas.getContext("2d");

    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;

    const impact = aquaImpactCalculate();

    const treeCount = Math.min(
        impact.successfulDays,
        30
    );

    ctx.clearRect(0, 0, width, height);

    const scale =
        Math.min(width / 900, height / 650)
        * forestZoom;

    const centerX = width / 2;
    const centerY = height * 0.64;

    /* 3 BOYUTLU KOORDİNAT DÖNÜŞÜMÜ */

    function project(x, y, z) {

        const rx =
            x * Math.cos(forestAngle) -
            z * Math.sin(forestAngle);

        const rz =
            x * Math.sin(forestAngle) +
            z * Math.cos(forestAngle);

        return {

            x: centerX + rx * scale,

            y: centerY +
                rz * scale * 0.48 -
                y * scale,

            depth: rz

        };

    }

    /* POLİGON ÇİZİMİ */

    function polygon(points, color) {

        ctx.beginPath();

        points.forEach((point, index) => {

            if (index === 0) {

                ctx.moveTo(point.x, point.y);

            } else {

                ctx.lineTo(point.x, point.y);

            }

        });

        ctx.closePath();

        ctx.fillStyle = color;

        ctx.fill();

    }
/* GECE YILDIZLARI */

if (!forestDayMode) {

    for (let i = 0; i < 65; i++) {

        const x = (Math.sin(i * 78.3) + 1)
            * width / 2;

        const y = (Math.cos(i * 45.7) + 1)
            * height / 4;

        ctx.beginPath();

        ctx.arc(x, y, 1 + i % 2 * .5,
            0, Math.PI * 2);

        ctx.fillStyle = "rgba(255,255,255,.65)";
        ctx.fill();
    }
}
    /* ZEMİN GÖLGESİ */

    ctx.beginPath();

    ctx.ellipse(
        centerX,
        centerY + 75 * scale,
        340 * scale,
        100 * scale,
        0,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = "rgba(0,0,0,.22)";
    ctx.fill();

    /* ORMAN ADASI */

    const size = 245;

    const corners = [

        [-size, -size],

        [size, -size],

        [size, size],

        [-size, size]

    ];

    const top = corners.map(
        p => project(p[0], 0, p[1])
    );

    const bottom = corners.map(
        p => project(p[0], -35, p[1])
    );

    /* ADANIN KENARLARI */

    const faces = corners.map((_, i) => {

        const j = (i + 1) % 4;

        return {

            points: [
                top[i],
                top[j],
                bottom[j],
                bottom[i]
            ],

            depth:
                (top[i].depth + top[j].depth) / 2,

            color:
                i % 2 === 0
                ? "#174b34"
                : "#103b2b"

        };

    });

    faces.sort((a, b) => a.depth - b.depth);

    faces.forEach(face => {

        polygon(face.points, face.color);

    });

    /* ÇİMENLİ ZEMİN */

    polygon(top, "#327b4c");

    /* ÇİMEN DETAYLARI */

    for (let i = 0; i < 100; i++) {

        const x = Math.sin(i * 78.23) * 225;

        const z = Math.cos(i * 37.12) * 225;

        const p = project(x, 1, z);

        ctx.beginPath();

        ctx.ellipse(
            p.x,
            p.y,
            5 * scale,
            2 * scale,
            0,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            i % 2 === 0
            ? "#438c53"
            : "#286d43";

        ctx.fill();

    }
/* TAŞLI YÜRÜYÜŞ YOLU */

for (let i = 0; i < 35; i++) {

    const angle = i / 35 * Math.PI * 2;

    const x = Math.cos(angle) * 105;
    const z = Math.sin(angle) * 105;

    const p = project(x, 2, z);

    ctx.beginPath();

    ctx.ellipse(
        p.x,
        p.y,
        10 * scale,
        5 * scale,
        0,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = i % 2 === 0
        ? "#c5b99b"
        : "#9c927c";

    ctx.fill();

}/* RENKLİ ÇİÇEKLER */

const flowerColors = [
    "#ff8db3",
    "#ffd166",
    "#b69cff",
    "#ffffff",
    "#ff7070"
];

for (let i = 0; i < 65; i++) {

    const x = Math.sin(i * 45.72) * 210;
    const z = Math.cos(i * 32.18) * 210;

    const distance = Math.hypot(x, z);

    if (distance < 125) continue;

    const p = project(x, 2, z);

    ctx.fillStyle = "#205c32";

    ctx.fillRect(
        p.x - scale,
        p.y - 9 * scale,
        2 * scale,
        9 * scale
    );

    for (let j = 0; j < 5; j++) {

        const angle = j * Math.PI * 2 / 5;

        ctx.beginPath();

        ctx.arc(
            p.x + Math.cos(angle) * 3 * scale,
            p.y - 9 * scale +
            Math.sin(angle) * 3 * scale,
            2.5 * scale,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            flowerColors[i % flowerColors.length];

        ctx.fill();

    }

    ctx.beginPath();

    ctx.arc(
        p.x,
        p.y - 9 * scale,
        2 * scale,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = "#ffe066";
    ctx.fill();

}
    /* GÖLET */

    function pond(radius, color, y) {

        const points = [];

        for (let i = 0; i < 48; i++) {

            const angle = i / 48 * Math.PI * 2;

            points.push(

                project(

                    Math.cos(angle) * radius,

                    y,

                    Math.sin(angle) * radius * .8

                )

            );

        }

        polygon(points, color);

    }

    pond(83, "#205d50", 1);
    pond(74, "#167e91", 2);
    pond(61, "#269eae", 3);
/* HAREKETLİ SU DALGALARI */

const waterTime = performance.now() / 1000;

for (let i = 0; i < 3; i++) {

    const phase = (waterTime * .5 + i / 3) % 1;
    const radius = 8 + phase * 48;

    ctx.beginPath();

    for (let j = 0; j <= 40; j++) {

        const angle = j / 40 * Math.PI * 2;

        const p = project(
            Math.cos(angle) * radius,
            5,
            Math.sin(angle) * radius * .8
        );

        if (j === 0) {
            ctx.moveTo(p.x, p.y);
        } else {
            ctx.lineTo(p.x, p.y);
        }
    }

    ctx.strokeStyle =
        `rgba(190,255,255,${(1 - phase) * .5})`;

    ctx.lineWidth = 1.5;
    ctx.stroke();
}
    /* SU YANSIMALARI */

    for (let i = 0; i < 5; i++) {

        const p = project(
            -35 + i * 14,
            4,
            -10 + i * 5
        );

        ctx.beginPath();

        ctx.moveTo(p.x - 8 * scale, p.y);

        ctx.lineTo(p.x + 8 * scale, p.y);

        ctx.strokeStyle =
            "rgba(180,255,255,.4)";

        ctx.lineWidth = 1.5;

        ctx.stroke();

    }

    /* AĞAÇ ÇİZİMİ */

    function drawTree(tree) {

        const p = project(tree.x, 0, tree.z);

        const s = scale * tree.size;
        /* YUVARLAK YAPRAKLI AĞAÇ */

if (tree.type === 1 || tree.type === 2) {

    ctx.fillStyle = "#79573b";

    ctx.fillRect(
        p.x - 5 * s,
        p.y - 55 * s,
        10 * s,
        55 * s
    );

    const colors = tree.type === 1
        ? ["#195d3c", "#31975a", "#65c77b"]
        : ["#806044", "#d99b36", "#efc568"];

    const leaves = [
        [-17, -60, 23],
        [17, -60, 23],
        [0, -82, 28],
        [0, -58, 27]
    ];

    leaves.forEach(([x, y, radius], i) => {

        ctx.beginPath();

        ctx.arc(
            p.x + x * s,
            p.y + y * s,
            radius * s,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = colors[i % 3];
        ctx.fill();

    });

    return;
}

        /* Gölge */

        ctx.beginPath();

        ctx.ellipse(
            p.x + 10 * s,
            p.y + 3 * s,
            25 * s,
            10 * s,
            0,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = "rgba(0,0,0,.18)";
        ctx.fill();

        /* Gövde */

        ctx.fillStyle = "#79573b";

        ctx.fillRect(
            p.x - 4 * s,
            p.y - 40 * s,
            8 * s,
            40 * s
        );

        ctx.fillStyle = "#a17b50";

        ctx.fillRect(
            p.x - 4 * s,
            p.y - 40 * s,
            3 * s,
            40 * s
        );

        /* Çam ağacı katmanları */

        const layers = [

            {
                y: 28,
                w: 32,
                h: 49,
                color: "#195d3c"
            },

            {
                y: 47,
                w: 26,
                h: 46,
                color: "#258653"
            },

            {
                y: 65,
                w: 19,
                h: 40,
                color: "#42b978"
            }

        ];

        layers.forEach(layer => {

            const left = {

                x: p.x - layer.w * s,

                y: p.y - layer.y * s

            };

            const right = {

                x: p.x + layer.w * s,

                y: p.y - layer.y * s

            };

            const peak = {

                x: p.x,

                y: p.y -
                    (layer.y + layer.h) * s

            };

            polygon(
                [left, right, peak],
                layer.color
            );

            polygon(
                [
                    peak,
                    right,
                    {
                        x: p.x,
                        y: p.y - layer.y * s
                    }
                ],
                "rgba(0,0,0,.13)"
            );

        });

    }

    /* HER BAŞARILI GÜN İÇİN BİR AĞAÇ */

    const trees = [];

    for (let i = 0; i < treeCount; i++) {

        const angle = i * 2.399963;

        const radius = 110 + (i % 4) * 30;

        const x = Math.cos(angle) * radius;

        const z = Math.sin(angle) * radius;

        trees.push({

            x,

            z,

            size: .75 + (i % 5) * .09,
            type: i % 3,

            depth: project(x, 0, z).depth

        });

    }

    /* ARKADAN ÖNE DOĞRU ÇİZ */

    trees.sort((a, b) => a.depth - b.depth);

    trees.forEach(drawTree);
/* UÇAN KELEBEKLER */

const butterflyTime = performance.now() / 1000;

const butterflyColors = [
    "#ffbf69",
    "#b69cff",
    "#ff8db3",
    "#7ddfff"
];

for (let i = 0; i < 4; i++) {

    const angle = butterflyTime * .4 + i * 1.57;

    const x = Math.cos(angle) * (130 + i * 15);
    const z = Math.sin(angle) * (130 + i * 15);

    const y = 35 + Math.sin(
        butterflyTime * 2 + i
    ) * 12;

    const p = project(x, y, z);

    const wing = Math.max(
        1,
        Math.abs(Math.sin(butterflyTime * 9 + i)) * 7
    ) * scale;

    ctx.fillStyle = butterflyColors[i];

    ctx.beginPath();

    ctx.ellipse(
        p.x - wing,
        p.y,
        wing,
        5 * scale,
        -.4,
        0,
        Math.PI * 2
    );

    ctx.ellipse(
        p.x + wing,
        p.y,
        wing,
        5 * scale,
        .4,
        0,
        Math.PI * 2
    );

    ctx.fill();

    ctx.fillStyle = "#27372c";

    ctx.fillRect(
        p.x - scale,
        p.y - 4 * scale,
        2 * scale,
        8 * scale
    );
}
    /* ORMAN BİLGİSİ */

    ctx.textAlign = "center";

    ctx.fillStyle = "#a9d8c7";

    ctx.font = "12px Arial";

    ctx.fillText(

        treeCount === 0

        ? L(
            "İlk başarılı gününde sanal ağacın oluşacak.",
            "Your first successful day will add a virtual tree."
        )

        : treeCount + L(
            " sanal ağaç",
            " virtual trees"
        ),

        width / 2,

        height - 85

    );

}

/* =========================================
   ORMAN KONTROLLERİ
========================================= */

function initForestControls() {

    const canvas = $("forestCanvas");

    if (!canvas) return;

    $("forestRotateLeft").onclick = () => {

        forestAngle -= Math.PI / 8;

        drawForest();

    };

    $("forestRotateRight").onclick = () => {

        forestAngle += Math.PI / 8;

        drawForest();

    };

    $("forestZoomIn").onclick = () => {

        forestZoom = Math.min(
            1.65,
            forestZoom + .15
        );

        drawForest();

    };

    $("forestZoomOut").onclick = () => {

        forestZoom = Math.max(
            .65,
            forestZoom - .15
        );

        drawForest();

    };

    canvas.addEventListener(
        "pointerdown",
        event => {

            forestDragging = true;

            forestLastX = event.clientX;

            canvas.setPointerCapture(
                event.pointerId
            );

        }
    );

    canvas.addEventListener(
        "pointermove",
        event => {

            if (!forestDragging) return;

            const delta =
                event.clientX - forestLastX;

            forestAngle += delta * .008;

            forestLastX = event.clientX;

            drawForest();

        }
    );

    ["pointerup", "pointercancel",
     "lostpointercapture"].forEach(type => {

        canvas.addEventListener(type, () => {

            forestDragging = false;

        });

    });

    window.addEventListener("resize", () => {

        if (currentPage === "forest") {

            drawForest();

        }

    });

}

/* =========================================
   TÜRKÇE / İNGİLİZCE
========================================= */

function renderForestLanguage() {

    $("forestNavLabel").textContent =
        L("Ormanım", "My Forest");

    $("forestTitle").textContent =
        L("Benim Ormanım", "My Forest");

    $("forestDescription").textContent = L(

        "Her sürdürülebilir adım, daha yeşil bir gelecek.",

        "Every sustainable step, a greener future."

    );

    const labels = [

        L("Başarılı gün", "Successful days"),

        L("Sanal ağaçlar", "Virtual trees"),

        L(
            "Doğrulanmış fidan bağışı",
            "Verified seedling donations"
        ),

        L("Kazanılan rozetler", "Badges earned")

    ];

    document.querySelectorAll(
        "#forest .forest-stat p"
    ).forEach((node, index) => {

        node.textContent = labels[index];

    });

    const badgeNames = [

        L("Çevre Dostu", "Eco Friend"),

        L("Su Koruyucusu", "Water Guardian"),

        L("Orman Elçisi", "Forest Ambassador")

    ];

    document.querySelectorAll(
        "#forest .forest-badge h3"
    ).forEach((node, index) => {

        node.textContent = badgeNames[index];

    });

    document.querySelectorAll(
        "#forest .forest-badge p"
    ).forEach((node, index) => {

        node.textContent =
            [7, 15, 30][index] +
            L(" başarılı gün", " successful days");

    });

    document.querySelector(
        ".forest-demo-label"
    ).textContent = L(
        "Sanal orman · Prototip",
        "Virtual forest · Prototype"
    );

    const headings = [

        L("Fidan yolculuğun", "Your seedling journey"),

        L("Başarı rozetlerim", "My achievement badges"),

        L("Bağış geçmişim", "My donation history"),

        L("Dijital sertifikalarım", "My digital certificates"),

        L("Sürdürülebilir gelecek ortakları",
          "Sustainable future partners")

    ];

    document.querySelectorAll(
        "#forest .forest-panel > h2"
    ).forEach((node, index) => {

        node.textContent = headings[index];

    });

    const panels = document.querySelectorAll(
        "#forest .forest-panel"
    );

    panels[0].querySelector("p").textContent = L(
        "Sürdürülebilir alışkanlıklarla çevresel katkı hedefini tamamla.",
        "Reach your environmental contribution goal through sustainable habits."
    );

    document.querySelector(
        ".forest-progress-header span"
    ).textContent = L(
        "30 günlük hedef",
        "30-day goal"
    );

    document.querySelector(
        ".forest-empty h3"
    ).textContent = L(
        "Henüz doğrulanmış bağış yok",
        "No verified donations yet"
    );

    document.querySelector(
        ".forest-empty p"
    ).textContent = L(
        "Gerçek bağışlar doğrulandıktan sonra burada görüntülenecek.",
        "Verified donations will appear here."
    );

    document.querySelector(
        ".forest-certificate h3"
    ).textContent = L(
        "Fidan Bağış Sertifikası",
        "Seedling Donation Certificate"
    );

    $("forestCertificateButton").textContent = L(
        "Sertifikayı görüntüle",
        "View certificate"
    );

    panels[4].querySelector("p").textContent = L(
        "Belediyeler, çevre kuruluşları, üniversiteler ve şirketlerle iş birliği yapılması hedeflenmektedir.",
        "Future partnerships with municipalities, environmental organizations, universities and companies are planned."
    );

    const partners = [

        ["building-2", L("Belediyeler", "Municipalities")],

        ["trees", L("Çevre kuruluşları", "Environmental organizations")],

        ["graduation-cap", L("Üniversiteler", "Universities")],

        ["handshake", L("Kurumsal sponsorlar", "Corporate sponsors")]

    ];

    document.querySelectorAll(
        ".forest-partners > div"
    ).forEach((node, index) => {

        node.replaceChildren();

        const icon = document.createElement("i");

        icon.dataset.lucide = partners[index][0];

        node.append(
            icon,
            document.createTextNode(partners[index][1])
        );

    });

    document.querySelector(
        ".forest-disclaimer"
    ).textContent = L(
        "Araştırma projesi prototipidir. Henüz sponsorluk anlaşması veya gerçek fidan bağışı bulunmamaktadır.",
        "Research prototype. No sponsorship agreement or actual seedling donation exists yet."
    );

    const controls = [

        ["forestRotateLeft", L("Sola döndür", "Rotate left")],

        ["forestRotateRight", L("Sağa döndür", "Rotate right")],

        ["forestZoomIn", L("Yakınlaştır", "Zoom in")],

        ["forestZoomOut", L("Uzaklaştır", "Zoom out")]

    ];

    controls.forEach(([id, label]) => {

        $(id).title = label;

        $(id).setAttribute("aria-label", label);

    });

    icons();

}

/* =========================================
   ANA PANEL VE MENÜ BAĞLANTISI
========================================= */

if ($("forestCanvas")) {

    initForestControls();

    $("aquaImpactDetails").onclick = () => {

        showPage("forest");

        requestAnimationFrame(renderForest);

    };

    document.querySelectorAll(
        '[data-page="forest"]'
    ).forEach(button => {

        button.addEventListener("click", () => {

            requestAnimationFrame(renderForest);

        });

    });

    $("language").addEventListener("click", () => {

        renderForest();

        const button = $("aquaImpactDetails");

        button.textContent = L(
            "Ormanımı görüntüle",
            "View my forest"
        );

    });

    renderForest();

}

/* SANAL ORMAN SİSTEMİ SONU */
/* ORMAN ANİMASYON MOTORU */

let forestLastFrame = 0;

function animateForest(time) {

    requestAnimationFrame(animateForest);

    if (currentPage !== "forest") return;

    if (document.hidden) return;

    if (time - forestLastFrame < 50) return;

    forestLastFrame = time;

    drawForest();
}

requestAnimationFrame(animateForest);
/* GECE GÜNDÜZ SİSTEMİ */

let forestDayMode = false;

$("forestDayNight")?.addEventListener("click", () => {

    forestDayMode = !forestDayMode;

    document.querySelector("#forest .forest-hero")
        .classList.toggle("day-mode", forestDayMode);

    $("forestDayNight").innerHTML = forestDayMode
        ? '<i data-lucide="sun"></i>'
        : '<i data-lucide="moon"></i>';

    icons();
    drawForest();

});