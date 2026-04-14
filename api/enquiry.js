import { nanoid } from "nanoid";
import mongoose from "mongoose";
import { sendWhatsAppMessage } from "./whatsappService.js";

const MONGO_URI = process.env.MONGO_URI;

if (!mongoose.connections[0].readyState) {
  mongoose.connect(MONGO_URI);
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

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const id = "VED" + nanoid(6);

    // Create enquiry in MongoDB
    const data = await Enquiry.create({ 
      ...req.body, 
      enquiryId: id 
    });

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
        console.log(`✅ WhatsApp message sent to ${phone}`);
      } catch (whatsappErr) {
        console.error("⚠️  WhatsApp notification error:", whatsappErr.message);
        // Don't fail the enquiry if WhatsApp fails
      }
    }

    return res.status(201).json({ 
      success: true, 
      id,
      message: "Enquiry submitted successfully"
    });
  } catch (error) {
    console.error("API Error:", error);
    return res.status(500).json({ 
      error: "Failed to submit enquiry",
      details: error.message 
    });
  }
}
