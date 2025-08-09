#include <WiFi.h>
#include <HTTPClient.h>
#include "DHT.h"

// === Konfigurasi WiFi ===
const char* ssid = "DEWAGORENGAN";
const char* password = "gorengan";

// === Konfigurasi API Backend ===
const char* suhuUrl = "http://192.168.8.101:3000/api/suhu";
const char* suaraUrl = "http://192.168.8.101:3000/api/suara";

// === Konfigurasi DHT ===
#define DHTPIN 2
#define DHTTYPE DHT11
DHT dht(DHTPIN, DHTTYPE);

// === Konfigurasi Sensor Suara ===
#define SOUND_ANALOG_PIN 34 // A0
#define SOUND_DIGITAL_PIN 15 // DO (opsional, tidak dipakai di sini)
const int noiseThreshold = 60; // ambang batas kebisingan analog

// === Timer ===
unsigned long lastSendTime = 0;
const unsigned long interval = 30000; // 30 detik

void setup() {
  Serial.begin(115200);
  delay(1000);

  dht.begin();
  pinMode(SOUND_DIGITAL_PIN, INPUT); // tidak dipakai, tapi tetap disiapkan

  WiFi.begin(ssid, password);
  Serial.print("Menghubungkan ke WiFi");

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  Serial.println();
  Serial.print("✅ Terhubung! IP ESP32: ");
  Serial.println(WiFi.localIP());

  lastSendTime = millis() - interval; // supaya langsung kirim pertama kali
}

void loop() {
  unsigned long now = millis();

  if (now - lastSendTime >= interval) {
    lastSendTime = now;

    // === Baca Suhu dari DHT11 ===
    float suhu = dht.readTemperature();
    if (isnan(suhu)) {
      Serial.println("❌ Sensor suhu tidak terbaca.");
    } else {
      Serial.print("🌡️ Suhu: ");
      Serial.print(suhu);
      Serial.println(" °C");

      if (WiFi.status() == WL_CONNECTED) {
        HTTPClient http;
        http.begin(suhuUrl);
        http.addHeader("Content-Type", "application/json");

        String payload = "{\"suhu\":" + String(suhu, 1) + "}";
        int status = http.POST(payload);

        if (status > 0) {
          Serial.print("✅ Data suhu terkirim. Status: ");
          Serial.println(status);
        } else {
          Serial.print("❌ Gagal kirim suhu. Code: ");
          Serial.println(status);
        }

        http.end();
      }
    }

    // === Baca Sensor Suara ===
    int soundAnalog = analogRead(SOUND_ANALOG_PIN);
    Serial.print("🎧 analogRead suara: ");
    Serial.println(soundAnalog);

    if (soundAnalog >= noiseThreshold) {
      Serial.println("🔊 Kebisingan terdeteksi (via analog threshold)!");

      if (WiFi.status() == WL_CONNECTED) {
        HTTPClient http;
        http.begin(suaraUrl);
        http.addHeader("Content-Type", "application/json");

        String payload = "{\"suara_bising\": true, \"level\":" + String(soundAnalog) + "}";
        int status = http.POST(payload);

        if (status > 0) {
          Serial.print("✅ Notifikasi suara terkirim. Status: ");
          Serial.println(status);
        } else {
          Serial.print("❌ Gagal kirim notifikasi suara. Code: ");
          Serial.println(status);
        }

        http.end();
      }
    }
  }

  delay(100); // loop delay ringan
}
