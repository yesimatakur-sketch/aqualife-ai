
require("dotenv").config();

const express = require("express");
const rateLimit = require("express-rate-limit");
const crypto = require("crypto");
const path = require("path");
const { Pool } = require("pg");

const QUESTIONS = require("./questions.js");

const app = express();

app.disable("x-powered-by");

app.use(express.json({ limit: "20kb" }));

app.use((req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");

    if (req.path.startsWith("/api/")) {
        res.setHeader("Cache-Control", "no-store");
    }

    next();
});

// ====================================
// POSTGRESQL VERITABANI (NEON)
// ====================================

if (!process.env.DATABASE_URL) {
    console.error("DATABASE_URL is not configured.");
    process.exit(1);
}

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 5,
    connectionTimeoutMillis: 15000,
    idleTimeoutMillis: 30000
});

pool.on("error", () => {
    console.error("AquaLife: PostgreSQL bağlantı hatası.");
});

async function initializeDatabase() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS surveys (
            id SERIAL PRIMARY KEY,
            answers TEXT NOT NULL,
            version INTEGER NOT NULL DEFAULT 1,
            created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
        );
    `);
}

async function selectSurveys() {
    const result = await pool.query(`
        SELECT id, answers, created_at
        FROM surveys
        WHERE version = 1
        ORDER BY id
    `);
    return result.rows;
}

// ====================================
// ON YUZ DOSYALARI VE ZIYARETCI TAKIBI
// ====================================

app.get("/", (req, res) => {
    const ip = req.get("CF-Connecting-IP") ||
        req.get("X-Forwarded-For")?.split(",").pop()?.trim() ||
        req.socket.remoteAddress;

    console.log(JSON.stringify({
        event: "ZIYARETCI",
        ip: require("node:net").isIP(ip || "") ? ip : "Bilinmiyor",
        tarih: new Date().toLocaleString("tr-TR", {
            timeZone: "Europe/Istanbul"
        })
    }));

    res.sendFile(path.join(__dirname, "index.html"));
});

const publicFiles = [
    "index.html",
    "style.css",
    "questions.js",
    "script.js",
    "turkey.geojson",
    "turkey-provinces.geojson"
];

publicFiles.forEach(file => {
    app.get("/" + file, (req, res) => {
        res.sendFile(path.join(__dirname, file));
    });
});

// .env ve veritabani dosyalari yayinlanmaz.

// ====================================
// ANKET KAYDETME
// ====================================

app.post(
    "/api/survey",

    rateLimit({
        windowMs: 60 * 1000,
        limit: 10
    }),

    async (req, res) => {

        const { answers, consent } = req.body || {};

        if (
            consent !== true ||
            !Array.isArray(answers) ||
            answers.length !== QUESTIONS.length
        ) {
            return res.status(400).json({
                error: "Invalid survey."
            });
        }

        for (let i = 0; i < QUESTIONS.length; i++) {

            const question = QUESTIONS[i];
            const selected = answers[i];

            if (!Array.isArray(selected) || !selected.length) {
                return res.status(400).json({
                    error: "Incomplete survey."
                });
            }

            if (!question.multi && selected.length !== 1) {
                return res.status(400).json({
                    error: "Invalid selection."
                });
            }

            if (new Set(selected).size !== selected.length) {
                return res.status(400).json({
                    error: "Duplicate selection."
                });
            }

            if (selected.some(value =>
                !Number.isInteger(value) ||
                value < 0 ||
                value >= question.options.length
            )) {
                return res.status(400).json({
                    error: "Invalid option."
                });
            }

            if (
                question.exclusive !== undefined &&
                selected.includes(question.exclusive) &&
                selected.length > 1
            ) {
                return res.status(400).json({
                    error: "Exclusive option conflict."
                });
            }
        }

        try {
            await pool.query(
                "INSERT INTO surveys (answers, version) VALUES ($1, 1)",
                [JSON.stringify(answers)]
            );
        } catch {
            console.error("AquaLife: Anket kaydedilemedi.");
            return res.status(503).json({
                error: "Survey database unavailable."
            });
        }

        res.status(201).json({
            success: true
        });
    }
);

// ====================================
// YONETICI GUVENLIGI
// ====================================

const sessions = new Map();

function passwordMatches(input, expected) {

    if (typeof input !== "string") return false;

    const a = crypto.createHash("sha256").update(input).digest();
    const b = crypto.createHash("sha256").update(expected).digest();

    return crypto.timingSafeEqual(a, b);
}

app.post(
    "/api/admin/login",

    rateLimit({
        windowMs: 15 * 60 * 1000,
        limit: 5
    }),

    (req, res) => {

        const expected = process.env.ADMIN_PASSWORD;

        if (!expected || expected.length < 12) {
            return res.status(503).json({
                error: "Administrator password is not configured."
            });
        }

        if (!passwordMatches(req.body?.password, expected)) {
            return res.status(401).json({
                error: "Incorrect password."
            });
        }

        for (const [key, expiry] of sessions) {
            if (expiry < Date.now()) sessions.delete(key);
        }

        const token = crypto.randomBytes(32).toString("hex");

        sessions.set(
            token,
            Date.now() + 60 * 60 * 1000
        );

        res.json({ token });
    }
);

function requireAdmin(req, res, next) {

    const header = req.headers.authorization || "";

    const token = header.startsWith("Bearer ")
        ? header.slice(7)
        : "";

    const expiry = sessions.get(token);

    if (!expiry || expiry < Date.now()) {

        sessions.delete(token);

        return res.status(401).json({
            error: "Unauthorized."
        });
    }

    req.adminToken = token;

    next();
}

app.post("/api/admin/logout", requireAdmin, (req, res) => {

    sessions.delete(req.adminToken);

    res.json({ success: true });
});

// ====================================
// ANKET ISTATISTIKLERI
// ====================================

app.get("/api/admin/results", requireAdmin, async (req, res) => {

    let surveys;

    try {
        surveys = await selectSurveys();
    } catch {
        console.error("AquaLife: Anket verileri alınamadı.");

        return res.status(503).json({
            error: "Survey database unavailable."
        });
    }

    const counts = QUESTIONS.map(question =>
        question.options.map(() => 0)
    );

    surveys.forEach(survey => {

        const answers = JSON.parse(survey.answers);

        answers.forEach((selected, questionIndex) => {

            selected.forEach(optionIndex => {
                counts[questionIndex][optionIndex]++;
            });
        });
    });

    res.json({
        total: surveys.length,
        counts
    });
});

// ====================================
// CSV RAPORU
// ====================================

function csvCell(value) {

    let text = String(value);

    if (/^[=+\-@\t\r]/.test(text)) {
        text = "'" + text;
    }

    return '"' + text.replaceAll('"', '""') + '"';
}

app.get("/api/admin/export", requireAdmin, async (req, res) => {

    let surveys;

    try {
        surveys = await selectSurveys();
    } catch {
        console.error("AquaLife: Anket verileri alınamadı.");

        return res.status(503).json({
            error: "Survey database unavailable."
        });
    }

    const english = req.query.lang === "en";

    const headers = [
        "ID",
        ...QUESTIONS.map((q, index) =>
            `${index + 1}. ${english ? q.en : q.tr}`
        )
    ];

    const rows = [headers];

    surveys.forEach(survey => {

        const answers = JSON.parse(survey.answers);

        rows.push([
            survey.id,

            ...answers.map((selected, questionIndex) => {

                return selected.map(optionIndex => {

                    return QUESTIONS[questionIndex]
                        .options[optionIndex][english ? 1 : 0];

                }).join(" | ");
            })
        ]);
    });

    const csv = "\uFEFF" + rows
        .map(row => row.map(csvCell).join(";"))
        .join("\r\n");

    res.setHeader(
        "Content-Type",
        "text/csv; charset=utf-8"
    );

    res.setHeader(
        "Content-Disposition",
        'attachment; filename="AquaLife-Survey.csv"'
    );

    res.send(csv);
});

// ====================================
// AQUALIFE OLLAMA YAPAY ZEKA BAGLANTISI
// ====================================

app.post(
    "/api/chat",

    rateLimit({
        windowMs: 60 * 1000,
        limit: 10
    }),

    async (req, res) => {

        const {
            question,
            language,
            dailyUsage,
            target,
            categories
        } = req.body || {};

        if (
            typeof question !== "string" ||
            !question.trim() ||
            question.length > 1000
        ) {
            return res.status(400).json({
                error: "Invalid question."
            });
        }

        const safeCategories = Array.isArray(categories)

            ? categories.slice(0, 6).map(category => ({

                name: String(category?.name || "").slice(0, 40),

                litres: Number(category?.litres) || 0

            }))

            : [];

        try {

            console.log("AquaAI: Analiz baslatildi.");

            const response = await fetch(
                "http://127.0.0.1:11434/api/chat",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    signal: AbortSignal.timeout(180000),

                    body: JSON.stringify({

                        model: process.env.OLLAMA_MODEL || "qwen2.5:3b",

                        stream: false,

                        keep_alive: "10m",

                        messages: [

                            {
                                role: "system",

                                content: `
You are AquaAI, a professional water conservation assistant.

LANGUAGE:
Always respond in ${language === "en" ? "English" : "Turkish"}.
Use natural, clear and grammatically correct language.

RULES:
- Give a maximum of 5 practical recommendations.
- Never repeat recommendations.
- Never invent scientific statistics.
- Never invent reservoir water levels.
- Never invent regional water resource information.
- Never reduce necessary drinking water for humans or animals.
- Never recommend reducing essential hygiene.
- Zero recorded consumption does not mean zero actual consumption.
- If regional data is unavailable, clearly state this.
- Do not request personal information.
- Only answer safe water conservation questions.

FORMAT:
- Use short sentences.
- Use plain text.
- Do not use Markdown or asterisks.
- Use numbered recommendations.
- Keep the answer under 150 words.
- Finish with one short conservation tip.
`
                            },

                            {
                                role: "user",

                                content: JSON.stringify({

                                    question,

                                    dailyUsage: Number(dailyUsage) || 0,

                                    target: Number(target) || 0,

                                    categories: safeCategories
                                })
                            }
                        ],

                        options: {
                            temperature: 0.2,
                            num_predict: 300,
                            num_ctx: 4096,
                            repeat_penalty: 1.2,
                            repeat_last_n: 128,
                            top_p: 0.85
                        }
                    })
                }
            );

            if (!response.ok) {

                throw new Error(
                    "Ollama HTTP error: " + response.status
                );
            }

            const data = await response.json();

            const answer = data.message?.content?.trim();

            if (!answer) {
                throw new Error("Empty AI response");
            }

            console.log("AquaAI: Analiz tamamlandi.");

            res.json({
                answer,
                provider: "Ollama",
                model: process.env.OLLAMA_MODEL || "qwen2.5:3b"
            });

        } catch (error) {

            console.error(
                "AquaAI Ollama Error:",
                error.message
            );

            res.status(502).json({
                error: "Ollama AI service unavailable."
            });
        }
    }
);

// ====================================
// BARAJ DOLULUK VERILERI API
// ====================================

let damCache = null;
let damCacheTime = 0;

const DAM_CACHE_DURATION = 30 * 60 * 1000;

app.get("/api/dams", async (req, res) => {

    try {

        if (
            damCache &&
            Date.now() - damCacheTime < DAM_CACHE_DURATION
        ) {
            return res.json(damCache);
        }

        const response = await fetch(
            "https://www.dolulukorani.com/api/v1/provinces",

            {
                signal: AbortSignal.timeout(15000),

                headers: {
                    "Accept": "application/json"
                }
            }
        );

        if (!response.ok) {
            throw new Error("Baraj API hatasi");
        }

        const result = await response.json();

        if (!Array.isArray(result.data)) {
            throw new Error("Gecersiz veri formati");
        }

        damCache = result;
        damCacheTime = Date.now();

        res.json(result);

    } catch (error) {

        console.error(
            "Baraj API hatasi:",
            error.message
        );

        res.status(502).json({
            error: "Baraj verileri alinamadi."
        });
    }
});

// ====================================
// SUNUCUYU BASLAT
// ====================================

const PORT = Number(process.env.PORT) || 3000;

initializeDatabase()

    .then(() => {

        console.log("AquaLife: PostgreSQL bağlantısı başarılı.");

        app.listen(PORT, "0.0.0.0", () => {

            console.log(`AquaLife server running on port ${PORT}`);

        });
    })

    .catch(() => {

        console.error(
            "AquaLife: PostgreSQL başlatılamadı. DATABASE_URL ayarını kontrol edin."
        );

        process.exit(1);
    });
