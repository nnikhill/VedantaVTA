# Vedanta Enquiry - Deployment Checklist

## Pre-Deployment Checklist ✅

### Frontend
- [ ] All form fields working correctly
- [ ] Styling looks good
- [ ] Error messages display properly
- [ ] Success message shows enquiry ID
- [ ] Form resets after successful submission
- [ ] Responsive on mobile devices

### Backend
- [ ] API endpoint responds to POST requests
- [ ] Enquiry data saves to MongoDB
- [ ] Unique ID generation works
- [ ] Error handling implemented
- [ ] CORS enabled

### Database
- [ ] MongoDB cluster created
- [ ] Database user created
- [ ] Connection string tested locally

### WhatsApp (Optional)
- [ ] CallMeBot account created
- [ ] WhatsApp connected
- [ ] API key obtained

## Deployment Steps

### 1. GitHub Setup
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/vedanta-enquiry.git
git push -u origin main
```

### 2. Vercel Deployment
1. Go to Vercel.com
2. Sign in with GitHub
3. Click "New Project"
4. Select vedanta-enquiry repository
5. Add environment variables:
   - MONGO_URI
   - CALLMEBOT_API_KEY (optional)
6. Click Deploy

### 3. Verify Deployment
- [ ] Frontend loads at vercel-app.vercel.app
- [ ] Submit test enquiry
- [ ] Check MongoDB for saved data
- [ ] Verify WhatsApp message (if enabled)

## Environment Variables for Vercel

```
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/vedanta?retryWrites=true&w=majority
CALLMEBOT_API_KEY=your_api_key_here
```

## Testing After Deployment

1. **Submit Test Form**
   - Check if enquiry appears in MongoDB
   - Verify unique ID is generated
   - Check WhatsApp notification

2. **Error Testing**
   - Try submitting empty form
   - Try invalid email
   - Try invalid phone number

3. **Performance**
   - Check page load time
   - Test on slow network

## Post-Deployment

- [ ] Share URL with team
- [ ] Setup form responses notification
- [ ] Monitor MongoDB usage
- [ ] Track enquiry submissions
- [ ] Update course offerings as needed

## Troubleshooting

### App Deploy Fails
- Check build logs in Vercel
- Ensure all dependencies in package.json
- Verify .vercel.json is correct

### API Not Working
- Check Vercel function logs
- Test with Postman/curl locally
- Verify MONGO_URI is correct

### No Data Saving
- Check MongoDB connection
- Verify API key permissions
- Check Vercel environment variables

### WhatsApp Not Sending
- Verify CALLMEBOT_API_KEY is set
- Test API key validity
- Check phone number format (91XXXXXXXXXX)

---

**Ready to deploy? Let's go! 🚀**
