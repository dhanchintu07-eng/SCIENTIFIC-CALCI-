# ⚡ AgroLink Lite - Quick Start Guide

## 🚀 Start in 30 Seconds

### Step 1: Open Application
```
1. Right-click index.html
2. Select "Open with" → Browser (Chrome/Firefox/Edge)
3. You're live!
```

### Step 2: Test as Farmer
```
Click: 👨‍🌾 Farmer tab

Fill form:
  Crop Name: Wheat
  Price: 45
  Location: Punjab

Click: ✅ Submit & Add to Blockchain

Expected: ✅ Green success message
```

### Step 3: Verify as Buyer
```
Click: 🛒 Buyer tab

You should see:
  ✓ Wheat card
  ✓ Price: ₹45
  ✓ Status: 🟢 Verified
  ✓ QR code (scannable)
```

### Step 4: Review Blockchain
```
Click: 🔗 Blockchain tab

You should see:
  ✓ Block #0 (Genesis)
  ✓ Block #1 (Your wheat listing)
  ✓ Hashes & timestamps
  ✓ Previous hash chain
```

---

## 🧪 Test Fraud Detection (Optional)

Try adding these to see fraud alerts:

### Test 1: Duplicate Listing
```
Crop: Wheat
Price: 45
Location: Punjab
Expected: 🔴 Duplicate Listing
```

### Test 2: Suspicious Price
```
Crop: Corn
Price: 2
Location: Maharashtra
Expected: 🔴 Suspicious Price
```

### Test 3: Unrealistic Price
```
Crop: Rice
Price: 200000
Location: Haryana
Expected: 🔴 Unrealistic Price
```

---

## 📁 Project Structure

```
AgroLink Lite/
├── index.html                    ← OPEN THIS FILE
├── css/
│   └── style.css                 ← All styling
├── js/
│   ├── blockchain.js             ← Blockchain logic
│   ├── fraud-detection.js        ← Fraud checks
│   └── app.js                    ← Application logic
├── README.md                     ← Full documentation
└── QUICKSTART.md                 ← This file
```

---

## ✅ What You Should See

### Home Page
- 🌾 AgroLink Lite title
- Clean intro text
- Two big buttons: Farmer & Buyer

### Farmer Page
- Simple form with 3 fields
- Submit button
- Status messages (green/red)

### Buyer Page
- Grid of crop cards
- Crop name, price, location
- Fraud status badge (green/red)
- QR code per listing

### Blockchain Page
- Genesis block (Block #0)
- All listings as blocks
- Hash chains visible
- Total block count

---

## 🔧 If Something Goes Wrong

### QR Codes not showing?
```
→ Check internet (API needs connection)
→ Reload page
→ Check browser console (F12)
```

### Data not saving?
```
→ Ensure LocalStorage enabled (most browsers auto-enable)
→ Try different browser
→ Check DevTools → Application → Storage
```

### Form won't submit?
```
→ Fill ALL fields (Name, Price, Location)
→ Check for red validation messages
→ Try simpler values (no special chars)
```

### Blockchain empty?
```
→ Refresh page
→ Check browser console for errors
→ Clear LocalStorage & reload:
   F12 → Console → localStorage.removeItem('agroChain')
```

---

## 🎯 Demo Scenario (5 minutes)

**Goal:** Show judges a working fraud-prevention system

1. **Open** the app (30 sec)
2. **Add 3 crops** as farmer (1 min)
   - Wheat, ₹45, Punjab ✅
   - Rice, ₹30, Haryana ✅
   - Wheat, ₹45, Punjab 🔴 (Duplicate)
3. **Show buyer dashboard** (30 sec)
   - Point out fraud status badges
   - Show QR codes
4. **Show blockchain** (30 sec)
   - Point out hash chain
   - Explain immutability
5. **Message:** "Every transaction verified. No fraud possible." ✅

---

## 📱 Mobile Friendly?
Yes! Works on phones too:
- Responsive design
- Buttons scale properly
- QR codes display well
- Easy to tap

---

## 💾 Where is Data Stored?

**Browser LocalStorage** (client-side only):
- No server needed
- Data persists after refresh
- Can be exported/imported manually

**To backup:**
```javascript
// Console (F12):
copy(JSON.stringify(JSON.parse(localStorage.getItem('agroChain'))))
```

**To restore:**
```javascript
// Delete old:
localStorage.removeItem('agroChain');

// Paste backup:
localStorage.setItem('agroChain', '[paste_here]');

// Reload:
location.reload();
```

---

## 🚀 Ready?

**Click → Add → Verify → Success**

That's the entire flow. Clean. Simple. Effective.

Good luck! 🎯
