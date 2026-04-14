# Vedanta Enquiry - Full Stack Application

A modern, free, and Vercel-ready full-stack enquiry form for Vedanta courses.

## 🚀 Features

- ✅ React + Vite + Tailwind CSS Frontend
- ✅ Vercel Serverless API Backend
- ✅ MongoDB Database (Free tier)
- ✅ WhatsApp Notifications (Optional)
- ✅ Fully Responsive Design
- ✅ Error Handling & Validation
- ✅ Production Ready

## 📋 Prerequisites

- Node.js 16+
- MongoDB Atlas Account (Free)
- Vercel Account (Free)
- Git & GitHub Account
- Optional: CallMeBot Account for WhatsApp

## 🛠️ Local Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup MongoDB

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user
4. Get your connection string (looks like: `mongodb+srv://...`)
5. Create `.env.local` file:

```env
MONGO_URI=mongodb+srv://your_username:your_password@your_cluster.mongodb.net/vedanta?retryWrites=true&w=majority
CALLMEBOT_API_KEY=your_api_key_here
```

### 3. Run Locally

```bash
npm run dev
```

Visit: http://localhost:5173

## 📱 WhatsApp Setup (Optional)

1. Go to [CallMeBot](https://www.callmebot.com/)
2. Connect your WhatsApp
3. Get your API Key
4. Add `CALLMEBOT_API_KEY` to `.env.local`

## 🚢 Deploy to Vercel

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Init: Vedanta Enquiry App"
git branch -M main
git remote add origin https://github.com/your_username/vedanta-enquiry.git
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [Vercel](https://vercel.com)
2. Click "New Project"
3. Import from GitHub
4. Select your repository
5. Add Environment Variables:
   - `MONGO_URI`: Your MongoDB connection string
   - `CALLMEBOT_API_KEY`: Your WhatsApp API key (optional)
6. Click Deploy

## 📁 Project Structure

```
vedanta-enquiry/
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   └── index.css
├── api/
│   └── enquiry.js          # Vercel serverless function
├── public/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
├── vercel.json
├── .env.example
└── .gitignore
```

## 🔌 API Endpoint

### POST `/api/enquiry`

**Request Body:**
```json
{
  "name": "John Doe",
  "number": "9876543210",
  "email": "john@example.com",
  "shift": "Morning",
  "course": "DSA",
  "qualification": "B.Tech"
}
```

**Response:**
```json
{
  "success": true,
  "id": "VED_abc123",
  "message": "Enquiry submitted successfully"
}
```

## 📊 Database Schema

**Enquiry Collection:**
```javascript
{
  name: String,
  number: String,
  email: String,
  shift: String,
  course: String,
  qualification: String,
  enquiryId: String,
  createdAt: Date
}
```

## 🎨 Customization

### Change Form Fields
Edit `src/App.jsx` to add/remove fields

### Change Colors
Edit `tailwind.config.js` or update Tailwind classes in `src/App.jsx`

### Change API Endpoint
Update the POST URL in `src/App.jsx`

## 🐛 Troubleshooting

### "Cannot find module 'nanoid'"
```bash
npm install nanoid
```

### MongoDB Connection Error
- Check your connection string in `.env.local`
- Whitelist your IP in MongoDB Atlas
- Ensure cluster is running

### Vercel Deploy Fails
- Check build logs in Vercel dashboard
- Ensure all environment variables are set
- Verify `api/enquiry.js` syntax

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `MONGO_URI` | MongoDB connection string | Yes |
| `CALLMEBOT_API_KEY` | WhatsApp API key | No |

## 🔐 Security Tips

- Never commit `.env` files
- Use strong MongoDB passwords
- Keep API keys private
- Validate input on both frontend and backend
- Use HTTPS in production

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review MongoDB Atlas documentation
3. Check Vercel deployment docs

## 📄 License

MIT License - Feel free to use for your projects!

---

**Made with ❤️ for Vedanta**
