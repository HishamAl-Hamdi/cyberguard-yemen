import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Shield, ShieldAlert, ShieldX, Search, Globe, Lock, AlertTriangle, Settings, Activity, Cpu, Server, Wifi, LayoutGrid, FileText } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const SCAN_STEPS = [
  "Establishing Secure Connection...",
  "Querying VirusTotal Database...",
  "Analyzing Domain Reputation...",
  "Running URLScan.io Diagnostics...",
  "Extracting Behavioral Signatures...",
  "Loading Groq Qwen-32b AI Model...",
  "Generating Bilingual Intelligence Report...",
  "Finalizing Threat Verdict..."
];

export default function App() {
  const [url, setUrl] = useState('');
  const [webhookUrl, setWebhookUrl] = useState('https://hishamhm23.app.n8n.cloud/webhook/scan');
  const [showSettings, setShowSettings] = useState(false);
  const [status, setStatus] = useState('idle'); // idle, scanning, result, error
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [scanStep, setScanStep] = useState(0);

  // --- Interactive Parallax Background ---
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const smoothX = useSpring(mouseX, { damping: 20, stiffness: 100 });
  const smoothY = useSpring(mouseY, { damping: 20, stiffness: 100 });
  
  const gridX = useTransform(smoothX, [-0.5, 0.5], [30, -30]);
  const gridY = useTransform(smoothY, [-0.5, 0.5], [30, -30]);
  
  const orb1X = useTransform(smoothX, [-0.5, 0.5], [80, -80]);
  const orb1Y = useTransform(smoothY, [-0.5, 0.5], [80, -80]);
  
  const orb2X = useTransform(smoothX, [-0.5, 0.5], [-80, 80]);
  const orb2Y = useTransform(smoothY, [-0.5, 0.5], [-80, 80]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      mouseX.set(e.clientX / innerWidth - 0.5);
      mouseY.set(e.clientY / innerHeight - 0.5);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    let interval;
    if (status === 'scanning') {
      interval = setInterval(() => {
        setScanStep(prev => (prev < SCAN_STEPS.length - 1 ? prev + 1 : prev));
      }, 3000); 
    } else {
      setScanStep(0);
    }
    return () => clearInterval(interval);
  }, [status]);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!url || !webhookUrl) return;

    setStatus('scanning');
    setErrorMsg('');
    setResult(null);
    setScanStep(0);
    
    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url })
      });

      if (!response.ok) throw new Error(`Server Error: ${response.status}`);
      const data = await response.json();
      if (data.error) throw new Error(data.error);

      setResult(data);
      setStatus('result');
    } catch (err) {
      console.error(err);
      setErrorMsg(err.message || 'Failed to connect to n8n Webhook. Make sure the workflow is active.');
      setStatus('error');
    }
  };

  const getVerdictConfig = (verdict) => {
    switch(verdict) {
      case 'SAFE': 
        return { icon: Shield, title: 'SECURE', cls: 'safe', color: '#10b981' };
      case 'SUSPICIOUS': 
        return { icon: AlertTriangle, title: 'SUSPICIOUS', cls: 'suspicious', color: '#f59e0b' };
      case 'PHISHING': 
        return { icon: ShieldX, title: 'PHISHING', cls: 'phishing', color: '#ef4444' };
      default: 
        return { icon: Shield, title: 'UNKNOWN', cls: 'safe', color: '#10b981' };
    }
  };

  return (
    <div className="app-wrapper">
      <div className="scanlines"></div>

      <motion.div className="cyber-grid-container" style={{ x: gridX, y: gridY }}>
        <div className="cyber-grid"></div>
      </motion.div>
      
      <motion.div className="glow-orb orb-1" style={{ x: orb1X, y: orb1Y }}></motion.div>
      <motion.div className="glow-orb orb-2" style={{ x: orb2X, y: orb2Y }}></motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`main-container ${status === 'result' ? 'expanded' : ''}`}
      >
        <header className="header">
          <motion.div 
            className="logo-container"
            animate={{ boxShadow: ['0 0 0px var(--accent-blue)', '0 0 20px var(--accent-blue)', '0 0 0px var(--accent-blue)'] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Shield size={40} className="logo-icon" />
          </motion.div>
          <h1>CYBER<span>GUARD</span></h1>
          <p className="subtitle">Yemeni Threat Intelligence Matrix</p>
        </header>

        <motion.div className="glass-terminal" layout transition={{ duration: 0.5, type: "spring" }}>
          <div className="terminal-header">
            <span className="dot red"></span>
            <span className="dot yellow"></span>
            <span className="dot green"></span>
            <span className="terminal-title">sys_scan.exe</span>
          </div>

          <form onSubmit={handleAnalyze} className="search-form">
            <div className="input-wrapper">
              <Globe className="input-icon" size={22} />
              <input 
                type="text" 
                className="cyber-input" 
                placeholder="Initialize scan sequence (Paste URL)..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                disabled={status === 'scanning'}
              />
              <button 
                type="submit" 
                className={`cyber-button ${status === 'scanning' ? 'scanning' : ''}`}
                disabled={!url || status === 'scanning'}
              >
                {status === 'scanning' ? <Activity className="spin" /> : <Search />}
              </button>
            </div>
          </form>

          <AnimatePresence mode="wait">
            {status === 'scanning' && (
              <motion.div 
                key="scanning"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="scanning-hud"
              >
                <div className="hud-grid">
                  <div className="hud-item"><Cpu size={18}/> Engine: Online</div>
                  <div className="hud-item"><Server size={18}/> Node: Active</div>
                  <div className="hud-item"><Wifi size={18}/> Uplink: Stable</div>
                </div>
                
                <div className="scan-progress-container">
                  <div className="scan-text">
                    <span className="blink">&gt;_ </span>
                    {SCAN_STEPS[scanStep]}
                  </div>
                  <div className="progress-bar-bg">
                    <motion.div 
                      className="progress-bar-fill"
                      initial={{ width: "0%" }}
                      animate={{ width: `${((scanStep + 1) / SCAN_STEPS.length) * 100}%` }}
                      transition={{ duration: 1.5, ease: "easeInOut" }}
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {status === 'error' && (
              <motion.div 
                key="error"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="error-box"
              >
                <AlertTriangle size={32} />
                <h3>CONNECTION SEVERED</h3>
                <p>{errorMsg}</p>
              </motion.div>
            )}

            {status === 'result' && result && (
              <ResultDisplay result={result} config={getVerdictConfig(result.verdict)} />
            )}
          </AnimatePresence>
        </motion.div>

        {/* Settings Toggle */}
        <div className="settings-container">
          <button onClick={() => setShowSettings(!showSettings)} className="settings-btn">
            <Settings size={14} /> Backend Config
          </button>
          <AnimatePresence>
            {showSettings && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="settings-panel"
              >
                <label>n8n Webhook URL endpoint:</label>
                <input 
                  type="text" 
                  value={webhookUrl}
                  onChange={(e) => setWebhookUrl(e.target.value)}
                  className="settings-input"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

function ResultDisplay({ result, config }) {
  const Icon = config.icon;
  const [activeTab, setActiveTab] = useState('english'); // english or arabic
  
  return (
    <motion.div 
      key="result"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`result-dashboard theme-${config.cls}`}
    >
      <div className="verdict-banner-premium">
        <div className="banner-left">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
            className="verdict-icon-lg"
          >
            <Icon size={48} />
          </motion.div>
          <div className="verdict-info">
            <h2>{config.title}</h2>
            <p className="target-url">{result.url}</p>
          </div>
        </div>
        <div className="banner-right">
          <div className="score-ring-container">
             <div className="score-ring">
               <svg viewBox="0 0 36 36" className="circular-chart">
                 <path className="circle-bg"
                   d="M18 2.0845
                     a 15.9155 15.9155 0 0 1 0 31.831
                     a 15.9155 15.9155 0 0 1 0 -31.831"
                 />
                 <motion.path className="circle"
                   strokeDasharray={`${result.score}, 100`}
                   d="M18 2.0845
                     a 15.9155 15.9155 0 0 1 0 31.831
                     a 15.9155 15.9155 0 0 1 0 -31.831"
                   initial={{ pathLength: 0 }}
                   animate={{ pathLength: result.score / 100 }}
                   transition={{ duration: 2, ease: "easeOut" }}
                 />
               </svg>
               <div className="score-number">
                 <span className="value">{result.score}</span>
                 <span className="label">SCORE</span>
               </div>
             </div>
          </div>
        </div>
      </div>

      <div className="telemetry-grid">
        <div className="telemetry-card">
          <div className="telemetry-icon"><Lock size={20} /></div>
          <div className="telemetry-details">
            <span className="t-label">VirusTotal Malicious</span>
            <span className="t-value">
              <strong className={result.malicious > 0 ? 'text-danger' : 'text-safe'}>{result.malicious}</strong> / {result.total} Engines
            </span>
          </div>
        </div>
        <div className="telemetry-card">
          <div className="telemetry-icon"><Cpu size={20} /></div>
          <div className="telemetry-details">
            <span className="t-label">AI Engine</span>
            <span className="t-value">QWEN-32B (Groq)</span>
          </div>
        </div>
      </div>

      <div className="report-container">
        <div className="report-tabs">
          <button 
            className={`tab-btn ${activeTab === 'english' ? 'active' : ''}`}
            onClick={() => setActiveTab('english')}
          >
            <FileText size={16} /> English Intelligence
          </button>
          <button 
            className={`tab-btn ${activeTab === 'arabic' ? 'active' : ''}`}
            onClick={() => setActiveTab('arabic')}
          >
            <LayoutGrid size={16} /> التقرير العربي
          </button>
        </div>

        <div className="report-content-wrapper">
          <AnimatePresence mode="wait">
            {activeTab === 'english' && (
              <motion.div 
                key="en"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="markdown-body"
              >
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{result.analysis}</ReactMarkdown>
              </motion.div>
            )}
            {activeTab === 'arabic' && (
              <motion.div 
                key="ar"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="markdown-body arabic"
              >
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{result.arabicReport}</ReactMarkdown>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
