# 🚀 GitHub Pages Deployment Guide

## Your Portfolio URL: https://KhaledIbrahim.github.io

## Step-by-Step Instructions:

### **1. Create a GitHub Account (if you don't have one)**
- Go to [github.com](https://github.com)
- Click "Sign up"
- Follow the registration steps

---

### **2. Create a New Repository**

1. Click the **"+"** icon (top right) → **"New repository"**
2. Fill in the details:
   - **Repository name**: `KhaledIbrahim.github.io` (MUST be exactly this!)
   - **Description**: "My professional portfolio website"
   - **Public** (must be public for free GitHub Pages)
   - ✅ Check "Add a README file"
3. Click **"Create repository"**

**IMPORTANT:** The repository name MUST be `KhaledIbrahim.github.io` (your username + .github.io)

---

### **3. Initialize Git in Your Project**

Open a terminal in your project folder and run:

```bash
git init
git add .
git commit -m "Initial commit: Portfolio website"
```

---

### **4. Connect to GitHub**

Replace `yourusername` with your actual GitHub username:

```bash
git remote add origin https://github.com/KhaledIbrahim/KhaledIbrahim.github.io.git
git branch -M main
git push -u origin main
```

**Note:** GitHub will ask for your credentials. Use your GitHub username and a **Personal Access Token** (not your password).

#### **How to create a Personal Access Token:**
1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Give it a name like "Portfolio Deploy"
4. Select scopes: ✅ `repo` (full control)
5. Click "Generate token"
6. **Copy the token** (you won't see it again!)
7. Use this token as your password when pushing

---

### **5. Update package.json**

**IMPORTANT:** Before deploying, update line 6 in `package.json`:

Change:
```json
"homepage": "https://yourusername.github.io/portfolio",
```

To:
```json
"homepage": "https://YOUR_ACTUAL_USERNAME.github.io/portfolio",
```

Replace `YOUR_ACTUAL_USERNAME` with your GitHub username!

---

### **6. Deploy to GitHub Pages**

Run this command:

```bash
npm run deploy
```

This will:
1. Build your project
2. Create a `gh-pages` branch
3. Push the built files to GitHub

---

### **7. Enable GitHub Pages**

1. Go to your repository on GitHub
2. Click **Settings** (top menu)
3. Scroll down to **Pages** (left sidebar)
4. Under "Source":
   - Branch: Select `gh-pages`
   - Folder: Select `/ (root)`
5. Click **Save**

---

### **8. Access Your Website**

Your website will be live at:
```
https://yourusername.github.io/portfolio/
```

⏱️ **Wait 2-5 minutes** for the first deployment to complete.

---

## 🔄 **Updating Your Website**

Whenever you make changes:

```bash
git add .
git commit -m "Update portfolio"
git push origin main
npm run deploy
```

---

## 🌐 **Custom Domain (Optional)**

If you want a custom domain like `khaledibrahim.com`:

1. Buy a domain from Namecheap, GoDaddy, etc.
2. In your repository settings → Pages → Custom domain
3. Enter your domain and follow the DNS instructions

---

## ✅ **Quick Checklist:**

- [ ] Created GitHub account
- [ ] Created repository named `portfolio`
- [ ] Updated `package.json` with your GitHub username
- [ ] Ran `git init` and `git add .`
- [ ] Ran `git commit -m "Initial commit"`
- [ ] Connected to GitHub with `git remote add origin`
- [ ] Pushed code with `git push -u origin main`
- [ ] Ran `npm run deploy`
- [ ] Enabled GitHub Pages in repository settings
- [ ] Waited 2-5 minutes
- [ ] Visited `https://yourusername.github.io/portfolio/`

---

## 🆘 **Common Issues:**

### **Issue: "Permission denied"**
- Make sure you're using a Personal Access Token, not your password

### **Issue: "Repository not found"**
- Check that the repository name matches
- Make sure the repository is public

### **Issue: "404 Page not found"**
- Wait 2-5 minutes after first deployment
- Check that GitHub Pages is enabled in Settings
- Make sure the `gh-pages` branch exists

### **Issue: "Blank page"**
- Check that `base: '/portfolio/'` is in `vite.config.ts`
- Check that `homepage` in `package.json` matches your repo name

---

## 📧 **Need Help?**

If you get stuck, let me know which step you're on and what error you're seeing!

---

**Your website URL will be:**
```
https://KhaledIbrahim.github.io
```

🎉 **Good luck with your deployment!**
