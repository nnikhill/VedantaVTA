import express from "express";
import mongoose from "mongoose";
import { initializeWhatsApp, sendWhatsAppMessage } from "./api/whatsappService.js";
import { nanoid } from "nanoid";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  next();
});

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI;
if (MONGO_URI) {
  mongoose.connect(MONGO_URI)
    .then(() => console.log("✅ MongoDB से connected!"))
    .catch(err => console.error("❌ MongoDB error:", err.message));
}

const EnquirySchema = new mongoose.Schema({
  name: String,
  number: String,
  email: String,
  shift: String,
  course: String,
  qualification: String,
  enquiryId: String,
  createdAt: { type: Date, default: Date.now }
});

const Enquiry = mongoose.models.Enquiry || mongoose.model("Enquiry", EnquirySchema);

// Routes

// API Endpoint - Submit Enquiry
app.post("/api/enquiry", async (req, res) => {
  try {
    const id = "VED" + nanoid(6);

    // Save to MongoDB
    const enquiry = await Enquiry.create({
      ...req.body,
      enquiryId: id
    });

    console.log(`\n✅ Enquiry created: ID = ${id}`);

    // Send WhatsApp message
    if (process.env.ENABLE_WHATSAPP === "true") {
      const phone = req.body.number;
      const message = `🎓 Thank you ${req.body.name}! 

Your Enquiry ID: *${id}*

Course: ${req.body.course}
Shift: ${req.body.shift}

We will contact you soon with more details.

*Vedanta Institute*`;

      try {
        await sendWhatsAppMessage(phone, message);
      } catch (whatsappErr) {
        console.error("⚠️  WhatsApp message error:", whatsappErr.message);
        // Don't fail the enquiry
      }
    }

    res.status(201).json({
      success: true,
      id,
      message: "Enquiry submitted successfully"
    });
  } catch (error) {
    console.error("API Error:", error);
    res.status(500).json({
      error: "Failed to submit enquiry",
      details: error.message
    });
  }
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Server is running" });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n${"=".repeat(50)}`);
  console.log(`🚀 Vedanta Server Running!\n`);
  console.log(`🌐 Server URL: http://localhost:${PORT}`);
  console.log(`📝 API Endpoint: http://localhost:${PORT}/api/enquiry`);
  console.log(`${"=".repeat(50)}\n`);

  // Initialize WhatsApp if enabled
  if (process.env.ENABLE_WHATSAPP === "true") {
    console.log("📱 WhatsApp initialize हो रहा है...\n");
    initializeWhatsApp()
      .then(() => {
        console.log("✅ WhatsApp setup complete!\n");
      })
      .catch(err => {
        console.error("❌ WhatsApp error:", err.message);
        process.exit(1);
      });
  } else {
    console.log("⚙️  WhatsApp mode: DISABLED\n");
  }
});
