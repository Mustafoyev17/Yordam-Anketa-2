require("dotenv").config();

const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 4000;
// Admin paroli — FAQAT .env faylidan o'zgartiriladi
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "";
const DATA_FILE = path.join(__dirname, "data.json");

// Default (boshlang'ich) qiymatlar
const DEFAULT_DATA = {
  cardNumber: "",
  cardHolderName: "",
};

app.use(cors());
app.use(express.json());

// Ma'lumotni faylidan o'qish
function readData() {
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return {
      cardNumber: typeof parsed.cardNumber === "string" ? parsed.cardNumber : "",
      cardHolderName:
        typeof parsed.cardHolderName === "string" ? parsed.cardHolderName : "",
    };
  } catch {
    return { ...DEFAULT_DATA };
  }
}

// Ma'lumotni faylga yozish
function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
}

// Agar fayl mavjud bo'lmasa, yaratib qo'yish
if (!fs.existsSync(DATA_FILE)) {
  writeData(DEFAULT_DATA);
}

// Parolni tekshirish (header yoki body'dan oladi)
function checkPassword(req) {
  const provided =
    req.headers["x-admin-password"] ||
    (req.body && req.body.password) ||
    "";
  return ADMIN_PASSWORD !== "" && provided === ADMIN_PASSWORD;
}

// POST /api/login - admin panelga kirish uchun parolni tekshirish
app.post("/api/login", (req, res) => {
  if (checkPassword(req)) {
    return res.json({ success: true });
  }
  return res.status(401).json({ success: false, error: "Parol noto'g'ri" });
});

// GET /api/card - joriy karta ma'lumotlarini olish (ochiq - sahifa-6 ko'rsatadi)
app.get("/api/card", (req, res) => {
  res.json(readData());
});

// POST /api/card - karta ma'lumotlarini saqlash (parol talab qilinadi)
app.post("/api/card", (req, res) => {
  if (!checkPassword(req)) {
    return res.status(401).json({ error: "Ruxsat yo'q: parol noto'g'ri" });
  }

  const { cardNumber, cardHolderName } = req.body || {};

  if (typeof cardNumber !== "string" || typeof cardHolderName !== "string") {
    return res
      .status(400)
      .json({ error: "cardNumber va cardHolderName matn (string) bo'lishi kerak" });
  }

  const data = {
    cardNumber: cardNumber.trim(),
    cardHolderName: cardHolderName.trim(),
  };

  writeData(data);
  res.json({ success: true, ...data });
});

app.listen(PORT, () => {
  if (!ADMIN_PASSWORD) {
    console.warn(
      "OGOHLANTIRISH: ADMIN_PASSWORD .env faylida belgilanmagan! Saqlash ishlamaydi."
    );
  }
  console.log(`Backend ishga tushdi: http://localhost:${PORT}`);
});
