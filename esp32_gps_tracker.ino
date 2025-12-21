#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h> // optional but handy; can parse manually

// ====== تعديل هنا ======
const char* WIFI_SSID = "YOUR_SSID";
const char* WIFI_PASS = "YOUR_PASS";
// IP أو اسم الجهاز اللي شغّال عليه السيرفر (مثال 192.168.1.100)
const char* SERVER_IP = "192.168.1.100";
const int SERVER_PORT = 8080;
// =======================

const int CONTROL_PIN = 2; // اللمبة/LED متوصّلة على GPIO2
unsigned long lastPoll = 0;
const unsigned long POLL_INTERVAL = 1500; // ms

void setup() {
  Serial.begin(115200);
  pinMode(CONTROL_PIN, OUTPUT);
  digitalWrite(CONTROL_PIN, LOW); // افتراضاً off

  WiFi.begin(WIFI_SSID, WIFI_PASS);
  Serial.print("Connecting to WiFi");
  int tries = 0;
  while (WiFi.status() != WL_CONNECTED && tries < 20) {
    delay(500);
    Serial.print('.');
    tries++;
  }
  if (WiFi.status() == WL_CONNECTED) {
    Serial.println();
    Serial.print("Connected. IP: ");
    Serial.println(WiFi.localIP());
  } else {
    Serial.println();
    Serial.println("WiFi failed to connect.");
  }
}

void loop() {
  unsigned long now = millis();
  if (now - lastPoll >= POLL_INTERVAL) {
    lastPoll = now;
    pollServer();
  }
  // ممكن تضيف هنا مهام تانية
}

void pollServer() {
  if (WiFi.status() != WL_CONNECTED) {
    Serial.println("WiFi not connected, skipping poll");
    return;
  }

  HTTPClient http;
  String url = String("http://") + SERVER_IP + ":" + SERVER_PORT + "/command";
  http.begin(url);
  int httpCode = http.GET();
  if (httpCode > 0) {
    if (httpCode == HTTP_CODE_OK) {
      String payload = http.getString();
      Serial.print("Payload: ");
      Serial.println(payload);
      // parse JSON بسيط
      // نتوقع: {"pin":2,"state":1,"ts":...}
      int p = -1;
      int s = -1;
      // طريقة سهلة بدون مكتبة:
      int idxPin = payload.indexOf("\"pin\"");
      if (idxPin >= 0) {
        int colon = payload.indexOf(':', idxPin);
        if (colon >= 0) p = payload.substring(colon+1).toInt();
      }
      int idxState = payload.indexOf("\"state\"");
      if (idxState >= 0) {
        int colon = payload.indexOf(':', idxState);
        if (colon >= 0) s = payload.substring(colon+1).toInt();
      }

      // طبق الأمر لو كان موجه لـ pin 2
      if (p == CONTROL_PIN && (s == 0 || s == 1)) {
        digitalWrite(CONTROL_PIN, s ? HIGH : LOW);
        Serial.printf("Applied: pin %d -> %d\n", p, s);
      } else {
        Serial.println("No valid command for this pin.");
      }
    } else {
      Serial.printf("GET not OK, code=%d\n", httpCode);
    }
  } else {
    Serial.printf("GET failed, error: %s\n", http.errorToString(httpCode).c_str());
  }
  http.end();
}