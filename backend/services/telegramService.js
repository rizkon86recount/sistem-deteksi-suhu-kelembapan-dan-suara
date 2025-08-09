const axios = require("axios");
const {
  TELEGRAM_BOT_TOKEN,
  TELEGRAM_CHAT_ID,
  SUHU_THRESHOLD = 30,
  SUARA_THRESHOLD = 60,
} = process.env;

// Pastikan nilainya bertipe angka
const suhuThreshold = parseFloat(SUHU_THRESHOLD);
const suaraThreshold = parseInt(SUARA_THRESHOLD);

async function sendTelegramNotif(input) {
  let message = null;

  if (typeof input === "number") {
    const suhu = input;
    if (suhu > suhuThreshold) {
      message = `⚠️ Peringatan! Suhu ruangan ${suhu}°C (di atas ${suhuThreshold}°C).`;
    } else {
      console.log(`ℹ️ Suhu aman (${suhu}°C), tidak kirim notifikasi.`);
    }
  } else if (typeof input === "object" && input !== null) {
    const { bising, level = 0 } = input;

    if (bising === true && level >= suaraThreshold) {
      message = `🔊 Deteksi kebisingan! Level suara: ${level}`;
    } else if (bising === true && level < suaraThreshold) {
      console.log(
        `ℹ️ Kebisingan terdeteksi tapi level rendah (${level}), tidak dikirim.`
      );
    } else {
      console.log("ℹ️ Tidak ada kebisingan, notifikasi tidak dikirim.");
    }
  }

  if (message) {
    try {
      const response = await axios.get(
        `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          params: {
            chat_id: TELEGRAM_CHAT_ID,
            text: message,
          },
        }
      );
      console.log("✅ Telegram sent:", response.data);
    } catch (err) {
      console.error("❌ Telegram error:", err.response?.data || err.message);
      throw new Error("Gagal kirim ke Telegram");
    }
  } else {
    console.warn("⚠️ Tidak ada pesan yang dikirim ke Telegram.");
  }
}

module.exports = { sendTelegramNotif };
