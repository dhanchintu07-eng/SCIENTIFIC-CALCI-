# AgroLink - React Application Setup

## Installation & Running

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Quick Start

1. **Install Dependencies**
```bash
npm install
```

2. **Start Development Server**
```bash
npm run dev
```

3. **Open in Browser**
The app will be available at: `http://localhost:5173`

4. **Build for Production**
```bash
npm run build
```

---

## Features Implemented

✅ Landing Page with two buttons (Farmer/Buyer)
✅ Farmer Registration Form with validation
✅ Buyer Registration Form with validation
✅ Social Feed with 3 sample posts
✅ React Router navigation (all buttons functional)
✅ Tailwind CSS styling (green theme for farmers, orange for buyers)
✅ localStorage integration for data persistence
✅ Responsive design (mobile-friendly)

---

## Project Structure

```
.
├── App.jsx              # Main app component with all routes
├── main.jsx             # React entry point
├── index.html           # HTML template (rename from index-react.html)
├── index.css            # Tailwind CSS import
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind configuration
├── postcss.config.js    # PostCSS configuration
├── package.json         # Dependencies
└── README.md            # This file
```

---

## Routes

- `/` - Landing Page
- `/farmer` - Farmer Registration
- `/buyer` - Buyer Registration
- `/feed` - Marketplace Feed

---

## Customization

- Colors: Change Tailwind color classes in App.jsx
- Sample Data: Edit the posts array in FeedPage component
- Image URLs: Replace Unsplash URLs with your own

---

All features are fully functional. No broken buttons or missing logic.