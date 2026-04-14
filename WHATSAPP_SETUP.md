# 📱 Free WhatsApp Setup Guide

## ✅ How It Works

Your Vedanta Enquiry app now uses **completely FREE WhatsApp messaging**! 

- No API keys needed
- No third-party service charges  
- Messages send directly using WhatsApp Web
- Automatic messages from your personal/business WhatsApp number

## 🚀 Setup Steps

### 1. Create `.env.local` File

Copy the content from `.env.example`:

```env
MONGO_URI=mongodb+srv://Vedanta:VedantaVTA@vedanta.hktiw5g.mongodb.net/?appName=Vedanta
WHATSAPP_SENDER_NUMBER=917992271483
ENABLE_WHATSAPP=true
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Backend Server

In a **new terminal**:

```bash
npm run dev:server
```

You'll see:
```
🚀 Server running at http://localhost:3001
📱 Initializing WhatsApp...
📱 Scan QR Code to authenticate WhatsApp:
[QR CODE WILL APPEAR]
```

### 4. Scan QR Code

- Open WhatsApp on your phone (7992271483 or any number you want)
- Go to Settings → Linked Devices → Link a Device
- Scan the QR code from your terminal
- ✅ WhatsApp is now linked!

### 5. Run Frontend (in another terminal)

```bash
npm run dev
```

Visit: `http://localhost:5173/`

## 🔄 How to Use

1. Fill out the form and submit
2. Backend automatically sends WhatsApp message
3. Message includes:
   - Enquiry ID
   - Course name
   - Shift details
   - Vedanta branding

## 📧 Message Format

The automatic message looks like:

```
🎓 Thank you John! 

Your Enquiry ID: VEDabc123

Course: DSA
Shift: Morning

We will contact you soon with more details.

Vedanta Institute
```

## 🔐 Security Notes

- WhatsApp session is stored locally (in `.wwebjs_cache` folder)
- No external API keys exposed
- Database only stores form data, not sensitive WhatsApp info
- Session auto-recreates if deleted

## ⚙️ Customization

### Change Message Template

Edit `server.js` or `api/enquiry.js`:

```javascript
const message = `🎓 Thank you ${req.body.name}! 

Your Enquiry ID: *${id}*

Course: ${req.body.course}
Shift: ${req.body.shift}

We will contact you soon with more details.

*Vedanta Institute*`;
```

### Change Sender Number

Update in `.env.local`:

```env
WHATSAPP_SENDER_NUMBER=919876543210
```

### Disable WhatsApp

```env
ENABLE_WHATSAPP=false
```

## 🚢 Deploy to Vercel

Unfortunately, **Vercel doesn't support WhatsApp Web's automated QR scanning** (needs persistent file system).

**Options:**

1. **Keep WhatsApp on your local server** - Run backend locally, host frontend on Vercel
2. **Use CallMeBot API** - Switch back to the paid/limited service
3. **Use Twilio SANDbox** - Free trial with Twilio numbers

For now, it's best to:
- Keep `server.js` running on your laptop
- Deploy frontend to Vercel
- Link them with proper backend URL

## 🛠️ Troubleshooting

### "WhatsApp client not ready"

**Solution:** Session expired
```bash
rm -r .wwebjs_cache
npm run dev:server
# Scan QR code again
```

### "Cannot send to this number"

**Solution:** Wrong phone format
```
❌ 9876543210        (missing country code)
✅ 919876543210      (with country code)
```

### QR Code not appearing

**Solution:** Try:
```bash
npm install --save-optional
npm run dev:server
```

### Message not sending

1. Check if WhatsApp is online on your phone
2. Verify phone number format (91XXXXXXXXXX)
3. Ensure form data is correct

## 📊 Monitoring

Check the terminal output:

```
✅ WhatsApp message sent to 919876543210
⚠️  WhatsApp error: Session expired
📝 Enquiry created: VEDabc123
```

## 💡 Tips

- Keep server running 24/7 for continuous messaging
- Use a VPS (Heroku, Railway, DigitalOcean) for production
- QR code expires after ~5 minutes of inactivity
- Session persists - no need to scan QR every time

---

**Ready to send FREE WhatsApp messages? Let's go! 🎉**
