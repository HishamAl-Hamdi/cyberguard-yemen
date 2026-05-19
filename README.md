# 🛡️ CyberGuard Yemen — AI-Powered Phishing Detection Platform

<div align="center">

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![n8n](https://img.shields.io/badge/n8n-Workflow%20Automation-orange?style=for-the-badge)
![AI](https://img.shields.io/badge/AI-Powered-purple?style=for-the-badge)
![Arabic](https://img.shields.io/badge/Language-Arabic%20%2B%20English-green?style=for-the-badge)
![University](https://img.shields.io/badge/Type-Final%20Year%20Project-blue?style=for-the-badge)

*An AI-driven bilingual phishing detection and threat analysis system built with n8n automation and a modern React frontend*

</div>

---

## 🌟 Project Overview

**CyberGuard Yemen** is a university final-year project that combines **AI-powered threat intelligence** with **automated workflow orchestration** via n8n. It detects phishing URLs and generates detailed bilingual (Arabic & English) security reports automatically.

---

## ⚡ Features

| Feature | Description |
|---------|-------------|
| 🔍 **Phishing Detection** | AI-driven analysis of submitted URLs for phishing indicators |
| 🤖 **n8n Automation** | Multi-stage LLM agent workflow for automated threat analysis |
| 🌐 **Bilingual Reports** | Full threat reports generated in Arabic and English |
| ⚛️ **React Frontend** | Modern, responsive web interface for URL submission and results |
| 📊 **Threat Dashboard** | Real-time display of threat level, indicators, and recommendations |
| 📋 **Structured Output** | JSON-formatted threat intelligence for downstream processing |

---

## 🏗️ Architecture

```
[User submits URL]
       │
       ▼
[React Frontend (Vite)]
       │  HTTP POST
       ▼
[n8n Workflow Engine]
  ├── Stage 1: URL Recon & Data Collection
  ├── Stage 2: LLM Agent — Threat Analysis
  ├── Stage 3: LLM Agent — Bilingual Report Generation
  └── Stage 4: JSON Response → Frontend
       │
       ▼
[Threat Report Displayed to User]
```

---

## 📁 Project Structure

```
n8n Final Project/
├── cyberguard-web/           # React + Vite frontend
│   ├── src/                  # React components & pages
│   ├── public/               # Static assets
│   ├── package.json          # Node dependencies
│   └── vite.config.js        # Vite configuration
└── cyberguard_workflow.json  # n8n workflow export (importable)
```

---

## 🚀 How to Run

### Frontend (React)
```bash
cd cyberguard-web
npm install
npm run dev
```
Visit `http://localhost:5173`

### Backend (n8n Workflow)
1. Install [n8n](https://n8n.io/) locally or use n8n Cloud
2. Import `cyberguard_workflow.json` via **n8n → Workflows → Import**
3. Configure your LLM API credentials (OpenAI / Ollama)
4. Activate the workflow

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 18, Vite, CSS |
| **Automation** | n8n (self-hosted) |
| **AI Engine** | LLM via n8n AI Agent nodes |
| **HTTP** | Webhook trigger → JSON response |

---

## 📋 Requirements

- Node.js 18+
- n8n (self-hosted or cloud)
- LLM API key (OpenAI, Groq, or Ollama)

---

## 👨‍💻 Author

**Hisham Al-Hamdi** — CS Student & Cybersecurity Researcher  
[![GitHub](https://img.shields.io/badge/GitHub-HishamAl--Hamdi-black?style=flat-square&logo=github)](https://github.com/HishamAl-Hamdi)
