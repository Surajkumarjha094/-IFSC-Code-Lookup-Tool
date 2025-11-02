# 🏦 IFSC Code Lookup Tool

A modern, fast, and user-friendly **web application** to look up Indian bank details using IFSC codes. Provides comprehensive bank information instantly with a beautiful, responsive UI.

**GitHub Description:**  
> Fast and intuitive web app to fetch bank details using IFSC codes with dual API support, validation, and real-time results.

---

## ✨ Features

- **Instant IFSC Lookup** – Enter any valid IFSC code and get detailed bank information  
- **Dual API Support** – Uses Razorpay and JustInClicks APIs for maximum coverage  
- **Real-time Validation** – Instant feedback on IFSC code format validity  
- **Comprehensive Details** – Bank name, branch, address, contact, and payment support (RTGS, NEFT, IMPS, UPI)  
- **Sample Codes** – Preloaded examples to test functionality quickly  
- **Responsive Design** – Works seamlessly on desktop, tablet, and mobile devices  
- **Beautiful UI** – Modern interface with smooth animations and intuitive interactions  

---

## 🛠️ Technologies Used

- **React** – UI framework  
- **TypeScript** – Type safety  
- **Vite** – Fast build tool  
- **Tailwind CSS** – Styling  
- **shadcn/ui** – UI components  
- **Lucide React** – Icons  

---

## 📋 What is an IFSC Code?

IFSC (Indian Financial System Code) is an **11-character alphanumeric code** used to identify bank branches in India for electronic payment systems like NEFT, RTGS, and IMPS.

**Format**: `ABCD0123456` (4 letters + 7 alphanumeric characters)

---

## 🚦 Getting Started

### Prerequisites

- Node.js (v18 or higher)  
- npm or bun  

### Installation

```bash
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to project directory
cd <YOUR_PROJECT_NAME>

# Install dependencies
npm install

# Start development server
npm run dev
```

Open `http://localhost:8080` in your browser to use the application.

---

## 🎯 Usage

1. Enter a valid 11-character IFSC code in the search box  
2. Click **Get Bank Details** or press Enter  
3. View comprehensive bank information including:  
   - Bank name and branch  
   - Full address (city, district, state)  
   - Contact information  
   - Supported payment methods (RTGS, NEFT, IMPS, UPI)  

---

## 🌟 Suggested Next Steps

### Easy Enhancements
- Add recent search history (browser storage)  
- Add a **Copy to Clipboard** button for bank details  
- Display bank logo images  
- Dark/light mode toggle  

### Intermediate Features
- Search by bank name and location  
- Batch IFSC lookup (CSV upload)  
- Export bank details as PDF  
- Expand sample IFSC codes by state  

### Advanced Features
- Enable Lovable Cloud for user accounts and favorites  
- Compare multiple branches side by side  
- Create a public API endpoint  
- Add analytics to track popular searches  

---

