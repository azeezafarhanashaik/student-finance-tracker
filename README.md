# 💰 Student Finance Tracker

An AI-powered, automation-driven personal expense management system designed specifically for students to track their spending, monitor budgets, and improve financial awareness — without accessing sensitive banking information.

---

## 📖 Overview

Student Finance Tracker is a web-based application that allows students to log daily expenses in a structured way. The system integrates workflow automation and AI-based analysis to provide smart financial insights, spending pattern analysis, and budget alerts.

Unlike traditional finance apps, this project does **not require bank account integration**, ensuring privacy and simplicity.

---

## 🚀 Features

### ✅ Core Features
- Add, edit, and delete expenses
- Category-based expense tracking
- Monthly and daily budget management
- Expense history with filtering and search
- Visual financial insights (charts & summaries)

### 🤖 AI-Powered Features
- Automatic expense categorization
- Spending pattern detection
- Budget overuse prediction
- Savings forecasting
- Smart recommendations

### 🔔 Smart Alerts
- Budget threshold warnings
- Overspending notifications
- Monthly summary reports via email

### 🔐 Privacy-First Design
- No banking API integration
- No transaction scraping
- Manual entry system
- Secure sheet access control

---

## 🏗️ System Architecture

Frontend (Web Application)  
⬇  
Webhook Trigger  
⬇  
Automation Workflow (n8n)  
⬇  
Google Sheets (Database)  
⬇  
AI Processing & Analysis  
⬇  
Insights + Email Alerts  

---

## 🛠️ Tech Stack

### 🌐 Frontend
- HTML / CSS / JavaScript (or React)
- Responsive UI design

### ⚙️ Backend & Automation
- n8n – Workflow automation engine
- Google Sheets – Backend database
- Webhooks for frontend-backend communication

### 🤖 AI Integration
- AI API for:
  - Categorization
  - Spending analysis
  - Budget recommendations


---

## 📊 Data Flow

1. Student submits expense via web form.
2. Data is sent to n8n webhook.
3. n8n validates and stores the entry in Google Sheets.
4. AI processes data for categorization and analysis.
5. Dashboard updates with insights.
6. Alerts are sent if budget thresholds are exceeded.

---

## 🎯 Objectives

- Improve financial awareness among students
- Provide structured money management
- Demonstrate integration of:
  - Web development
  - Workflow automation
  - AI-driven analytics
- Maintain complete user privacy

---

## 🔮 Future Enhancements

- Voice-based expense entry
- OCR bill scanning
- Mobile application version
- Multi-user dashboard
- Encrypted storage
- Advanced predictive analytics

---

## 🧪 Use Cases

- College students managing pocket money
- Hostel students tracking monthly expenses
- Scholarship recipients managing funds
- Beginners learning financial discipline

---

## 📈 Why This Project is Unique

- No traditional backend server required
- Serverless-style automation architecture
- AI-enhanced financial intelligence
- Privacy-first approach
- Scalable & cost-effective


