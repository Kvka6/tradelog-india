"use client";
import { useState, useEffect, useRef } from "react";
import { Brain, Send, Loader, Trash2, Globe } from "lucide-react";

type Message = { role: "user" | "assistant"; text: string };
type Lang = "english" | "telugu" | "hindi";

const LANG_CONFIG: Record<Lang, {
  label: string;
  flag: string;
  placeholder: string;
  thinking: string;
  clearBtn: string;
  subtitle: string;
  savedNote: string;
  quickQuestions: string[];
  welcomeText: string;
  systemLang: string;
}> = {
  english: {
    label: "English",
    flag: "🇬🇧",
    placeholder: "Ask anything about trading... e.g. How do I start investing?",
    thinking: "Thinking...",
    clearBtn: "Clear chat",
    subtitle: "Ask anything about trading — I explain in simple language",
    savedNote: "Chat history is saved automatically",
    quickQuestions: [
      "How do I invest ₹500 in mutual funds?",
      "What is SIP and how does it work?",
      "Explain Nifty CE vs PE simply",
      "What is stop loss and how to set it?",
      "How do I start intraday trading?",
      "What is India VIX?",
      "Explain candlestick patterns for beginners",
      "What is the 1% risk rule in trading?",
    ],
    welcomeText: "Namaste! I am your TradeLog India AI Assistant.\n\nAsk me anything about trading — mutual funds, intraday, F&O, SIP, how to start investing. I will explain it simply.\n\nNote: I give education only, not specific buy/sell advice (SEBI rule).",
    systemLang: "Respond in English only.",
  },
  telugu: {
    label: "తెలుగు",
    flag: "🇮🇳",
    placeholder: "ట్రేడింగ్ గురించి ఏదైనా అడగండి... ఉదా: ₹500 తో ఎలా పెట్టుబడి పెట్టాలి?",
    thinking: "ఆలోచిస్తున్నాను...",
    clearBtn: "చాట్ క్లియర్ చేయి",
    subtitle: "ట్రేడింగ్ గురించి ఏదైనా అడగండి — నేను సరళంగా వివరిస్తాను",
    savedNote: "చాట్ హిస్టరీ స్వయంచాలకంగా సేవ్ అవుతుంది",
    quickQuestions: [
      "మ్యూచువల్ ఫండ్స్‌లో ₹500 ఎలా పెట్టుబడి పెట్టాలి?",
      "SIP అంటే ఏమిటి, అది ఎలా పని చేస్తుంది?",
      "Nifty CE vs PE సులభంగా వివరించండి",
      "స్టాప్ లాస్ అంటే ఏమిటి, ఎలా పెట్టాలి?",
      "ఇంట్రాడే ట్రేడింగ్ ఎలా మొదలుపెట్టాలి?",
      "India VIX అంటే ఏమిటి?",
      "కాండిల్‌స్టిక్ పాటర్న్స్ వివరించండి",
      "1% రిస్క్ రూల్ అంటే ఏమిటి?",
    ],
    welcomeText: "నమస్కారం! నేను మీ TradeLog India AI అసిస్టెంట్.\n\nమ్యూచువల్ ఫండ్స్, ఇంట్రాడే, F&O, SIP, పెట్టుబడి ఎలా మొదలుపెట్టాలి అనే విషయాల గురించి నన్ను అడగండి. నేను సరళంగా వివరిస్తాను.\n\nగమనిక: నేను విద్యా సమాచారం మాత్రమే ఇస్తాను, నిర్దిష్ట స్టాక్ కొనుగోలు/అమ్మకం సలహా ఇవ్వను (SEBI నిబంధన).",
    systemLang: "తెలుగులో మాత్రమే సమాధానం ఇవ్వండి. సరళమైన తెలుగు వాడండి. ఏ ఆర్థిక పదాన్నైనా వెంటనే తెలుగులో వివరించండి.",
  },
  hindi: {
    label: "हिंदी",
    flag: "🇮🇳",
    placeholder: "ट्रेडिंग के बारे में कुछ भी पूछें... जैसे ₹500 में कैसे निवेश करें?",
    thinking: "सोच रहा हूँ...",
    clearBtn: "चैट साफ़ करें",
    subtitle: "ट्रेडिंग के बारे में कुछ भी पूछें — मैं सरल भाषा में समझाऊँगा",
    savedNote: "चैट इतिहास अपने आप सेव होता है",
    quickQuestions: [
      "₹500 में म्यूचुअल फंड में कैसे निवेश करें?",
      "SIP क्या है और यह कैसे काम करता है?",
      "Nifty CE vs PE आसानी से समझाएं",
      "स्टॉप लॉस क्या है और कैसे लगाएं?",
      "इंट्राडे ट्रेडिंग कैसे शुरू करें?",
      "India VIX क्या है?",
      "कैंडलस्टिक पैटर्न समझाएं",
      "1% रिस्क रूल क्या है?",
    ],
    welcomeText: "नमस्ते! मैं आपका TradeLog India AI असिस्टेंट हूँ।\n\nम्यूचुअल फंड, इंट्राडे, F&O, SIP, निवेश कैसे शुरू करें — इन सब के बारे में मुझसे पूछें। मैं सरल भाषा में समझाऊँगा।\n\nनोट: मैं केवल शिक्षा देता हूँ, कोई खरीद/बिक्री की सलाह नहीं (SEBI नियम).",
    systemLang: "केवल हिंदी में जवाब दें। सरल हिंदी इस्तेमाल करें। किसी भी वित्तीय शब्द को तुरंत हिंदी में समझाएं।",
  },
};


export default function AIAssistantPage() {
  const [lang, setLang] = useState<Lang>("english");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const cfg = LANG_CONFIG[lang];

  // Load saved chat + language from localStorage on first render
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem("ai_lang") as Lang | null;
      if (savedLang && LANG_CONFIG[savedLang]) setLang(savedLang);
      const saved = localStorage.getItem("ai_chat_history");
      if (saved) {
        const parsed = JSON.parse(saved) as Message[];
        if (parsed.length > 0) { setMessages(parsed); return; }
      }
    } catch {}
    // Show welcome in current language
    setMessages([{ role: "assistant", text: LANG_CONFIG[lang].welcomeText }]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Save chat to localStorage whenever messages change
  useEffect(() => {
    if (messages.length === 0) return;
    try { localStorage.setItem("ai_chat_history", JSON.stringify(messages)); } catch {}
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function changeLang(newLang: Lang) {
    setLang(newLang);
    localStorage.setItem("ai_lang", newLang);
    const welcome: Message = { role: "assistant", text: LANG_CONFIG[newLang].welcomeText };
    setMessages([welcome]);
    localStorage.setItem("ai_chat_history", JSON.stringify([welcome]));
  }

  function clearChat() {
    const welcome: Message = { role: "assistant", text: cfg.welcomeText };
    setMessages([welcome]);
    localStorage.removeItem("ai_chat_history");
  }

  async function sendMessage(text: string) {
    if (!text.trim() || loading) return;
    const userMsg: Message = { role: "user", text };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, language: cfg.systemLang }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: "assistant", text: data.reply || "Sorry, I could not process that. Please try again." }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", text: "AI service unavailable. Please add your Gemini API key in the .env.local file. See setup instructions." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6 flex flex-col h-[calc(100vh-48px)] relative">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Brain size={24} className="text-indigo-400" />
            AI Trading Assistant
          </h1>
          <p className="text-slate-400 text-sm mt-1">{cfg.subtitle}</p>
          <p className="text-xs text-green-400 mt-1">{cfg.savedNote}</p>
        </div>
        <button onClick={clearChat} className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-red-400 transition-colors mt-1">
          <Trash2 size={13} /> {cfg.clearBtn}
        </button>
      </div>

      {/* Language Selector */}
      <div className="flex items-center gap-2 mb-4">
        <Globe size={14} className="text-slate-400" />
        <span className="text-xs text-slate-400 mr-1">Language:</span>
        {(["english", "telugu", "hindi"] as Lang[]).map(l => (
          <button key={l} onClick={() => changeLang(l)}
            className={"px-3 py-1 rounded-full text-xs font-semibold border transition-all " +
              (lang === l
                ? "bg-indigo-600 border-indigo-500 text-white"
                : "bg-[#1f2937] border-[#374151] text-slate-400 hover:text-white hover:border-indigo-700")
            }>
            {LANG_CONFIG[l].flag} {LANG_CONFIG[l].label}
          </button>
        ))}
      </div>

      {/* Quick Questions */}
      <div className="flex flex-wrap gap-2 mb-4">
        {cfg.quickQuestions.map((q) => (
          <button key={q} onClick={() => sendMessage(q)}
            className="text-xs bg-[#1f2937] hover:bg-[#374151] text-slate-300 px-3 py-1.5 rounded-full border border-[#374151] transition-colors">
            {q}
          </button>
        ))}
      </div>

      {/* Chat */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 bg-[#0d1117] rounded-xl p-4 border border-[#1f2937]">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[80%] rounded-xl px-4 py-3 text-sm whitespace-pre-line ${
              msg.role === "user"
                ? "bg-blue-600 text-white rounded-br-sm"
                : "bg-[#1f2937] text-slate-200 rounded-bl-sm"
            }`}>
              {msg.role === "assistant" && (
                <div className="flex items-center gap-1.5 text-indigo-400 text-xs font-semibold mb-1">
                  <Brain size={12} /> AI Assistant {LANG_CONFIG[lang].flag}
                </div>
              )}
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-[#1f2937] rounded-xl px-4 py-3 flex items-center gap-2">
              <Loader size={14} className="text-indigo-400 animate-spin" />
              <span className="text-sm text-slate-400">{cfg.thinking}</span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          className="input-field flex-1"
          placeholder={cfg.placeholder}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendMessage(input)}
        />
        <button
          className="btn-primary flex items-center gap-2 shrink-0"
          onClick={() => sendMessage(input)}
          disabled={loading}
        >
          <Send size={16} />
          {lang === "telugu" ? "పంపు" : lang === "hindi" ? "भेजें" : "Send"}
        </button>
      </div>
    </div>
  );
}
