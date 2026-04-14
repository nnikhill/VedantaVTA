
import pkg from "whatsapp-web.js";
const { Client, LocalAuth } = pkg;

import qrcode from "qrcode";
import path from "path";
import { fileURLToPath } from "url";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let client = null;
let isReady = false;

export async function initializeWhatsApp() {
  if (client && isReady) return client;

  console.log("\n🔄 WhatsApp initialize हो रहा है... (पहली बार ~30 seconds ले सकता है)\n");

  client = new Client({
    authStrategy: new LocalAuth({
      clientId: "vedanta-client"
    }),
    puppeteer: {
      headless: true,
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-dev-shm-usage",
        "--disable-gpu"
      ]
    }
  });

  client.on("qr", async (qr) => {
    console.log("\n📱 WhatsApp QR Code मिल गया!\n");
    console.log("🔗 अपने PHONE से निचे QR Code को SCAN करो:\n");
    console.log(qr);
    console.log("\n⏳ 45 सेकंड के अंदर स्कैन करो!\n");

    // QR को image के रूप में save करे
    try {
      const qrPath = path.join(process.cwd(), "whatsapp-qr.png");
      await qrcode.toFile(qrPath, qr);
      console.log(`💾 QR Image को save किया गया: ${qrPath}\n`);
    } catch (err) {
      console.error("QR save error:", err.message);
    }
  });

  client.on("ready", () => {
    isReady = true;
    console.log("\n✅ ✅ ✅ WhatsApp Connected! Messages भेजने के लिए तैयार!\n");
  });

  client.on("auth_failure", (msg) => {
    console.error("\n❌ Authentication failed:", msg);
    isReady = false;
  });

  client.on("disconnected", (reason) => {
    console.warn("\n⚠️  WhatsApp Disconnect हो गया:", reason);
    isReady = false;
  });

  client.on("error", (error) => {
    console.error("❌ Error:", error.message);
  });

  try {
    await client.initialize();
    return client;
  } catch (error) {
    console.error("\n❌ INITIALIZATION FAILED!\n");
    console.log("💡 यह करो:\n");
    console.log("1. Ctrl+C दबाओ terminal को बंद करने के लिए");
    console.log("2. इस फोल्डर को खोलो: .wwebjs_cache");
    console.log("3. सभी फाइलें DELETE करो");
    console.log("4. फिर से 'npm run dev:server' चलाओ\n");
    console.error("Detailed error:", error.message);
    process.exit(1);
  }
}

export async function sendWhatsAppMessage(phoneNumber, message) {
  try {
    if (!isReady || !client) {
      throw new Error("WhatsApp ready नहीं है। पहले QR scan करो!");
    }

    // Format करो: 9876543210 -> 919876543210@c.us
    let num = phoneNumber.replace(/\D/g, "");
    
    if (!num.startsWith("91")) {
      num = "91" + num;
    }
    
    const formattedNumber = num + "@c.us";

    console.log(`\n📤 Message भेज रहे हैं: ${phoneNumber}`);

    const result = await client.sendMessage(formattedNumber, message);
    
    console.log(`✅ Message Send हो गया (ID: ${result.id})`);
    console.log(`📱 Recipient: ${phoneNumber}\n`);
    
    return { success: true, messageId: result.id };
  } catch (error) {
    console.error(`\n❌ WhatsApp error:`, error.message);
    
    if (error.message.includes("valid WhatsApp number")) {
      throw new Error(`❌ ${phoneNumber} एक valid WhatsApp number नहीं है!`);
    }
    
    throw error;
  }
}

export function isWhatsAppReady() {
  return isReady;
}

export function closeWhatsApp() {
  if (client) {
    client.destroy();
    client = null;
    isReady = false;
    console.log("WhatsApp closed");
  }
}
