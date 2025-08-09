const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const { sendTelegramNotif } = require("../services/telegramService");

exports.postSuhu = async (req, res) => {
  try {
    const { suhu } = req.body;
    const data = await prisma.suhu.create({ data: { value: suhu } });
    await sendTelegramNotif(suhu);
    res.json({ message: "Data suhu berhasil disimpan", data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getSuhu = async (req, res) => {
  try {
    const data = await prisma.suhu.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
    });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.postSuara = async (req, res) => {
  try {
    console.log("📥 Body suara:", req.body);

    const { suara_bising = false, level = 0 } = req.body;

    console.log("✅ Interpreted:", suara_bising, level);

    const data = await prisma.suara.create({
      data: {
        level,
        bising: Boolean(suara_bising),
      },
    });

    if (suara_bising) {
      try {
        console.log("🚀 Memanggil sendTelegramNotif...");
        await sendTelegramNotif({ bising: true, level });
      } catch (e) {
        console.warn("⚠️ Gagal kirim notifikasi suara:", e.message);
      }
    }

    res.json({ message: "Data suara berhasil disimpan", data });
  } catch (error) {
    console.error("❌ Error postSuara:", error);
    res.status(500).json({ error: error.message });
  }
};

exports.getSuara = async (req, res) => {
  try {
    const data = await prisma.suara.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
    });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
