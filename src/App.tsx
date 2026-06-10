/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Cpu, 
  Network, 
  Server, 
  Wifi, 
  Layers, 
  ShieldCheck, 
  Activity, 
  Phone, 
  ArrowRight, 
  Search, 
  FileText, 
  X, 
  Check, 
  CheckCircle2, 
  Menu, 
  Zap, 
  Gauge, 
  Smartphone, 
  Send, 
  ShoppingCart, 
  Plus, 
  Minus, 
  Trash2, 
  ExternalLink,
  Laptop,
  Flame,
  Briefcase,
  Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, uiTranslations, getLocalizedProduct, getLocalizedWilayas } from './translations';

// Define TS Types for high reliability
interface SFPVariant {
  name: string;
  type: string;
  range: string;
  wavelength: string;
  protocols: string;
  fiber: string;
}

interface Product {
  id: string;
  title: string;
  model: string;
  image: string;
  tagline: string;
  category: string;
  origin: string;
  badges: string[];
  specs: Record<string, string>;
  acronyms?: Record<string, string>;
  variants?: SFPVariant[];
  ledLayout?: { name: string; desc: string; activeColor: string }[];
  safetySteps?: { phase: string; title: string; desc: string }[];
  overview: string;
}

// Product 1 content mapping
const Product1SFP: Product = {
  id: "cisco-glc-lh-smd",
  title: "Cisco GLC-LH-SMD 1G SFP Transceiver",
  model: "GLC-LH-SMD",
  image: "product1.png",
  tagline: "High-Performance Long-Haul Optical SFP Module with Digital Monitoring",
  category: "Optics & Transceivers",
  origin: "MADE IN CHINA",
  badges: ["1 Gbps", "10 km", "Single-Mode/Multi-Mode"],
  overview: "Cisco 1000BASE-LX/LH SFP transceiver module optimized for single-mode fiber (SMF) and compatible with multi-mode fiber (MMF). Features DOM support for reliable, real-time network telemetry monitoring.",
  acronyms: {
    "LC": "Lucent Connector Duplex (Double compact latching connector)",
    "LH": "Long Haul (Gigabit Ethernet long-distance protocol 1000BASE-LX/LH)",
    "SM": "Single-Mode (Optimized for long-range fiber, compatible with Multi-mode via patch cord)",
    "D": "Digital Optical Monitoring (DOM - Real-time diagnostic telemetry for temperature and signal)"
  },
  specs: {
    "Form Factor": "SFP (Small Form-factor Pluggable)",
    "Data Rate": "1 Gbps (1000 Mbps) bidirectional",
    "Wavelength": "1310 nm",
    "Maximum Distance": "10 km (on SMF single-mode fiber) / 550 m (on MMF multi-mode fiber)",
    "Protocol Code": "1000BASE-LX/LH",
    "Connector Type": "Standard Duplex LC",
    "Integrated Monitoring": "Built-in DOM / DDM (Temperature, Voltage, Tx/Rx Optical Power)",
    "Hot-swappable": "Yes (Hot-swappable without system downtime)",
    "Standard Compliance": "IEEE 802.3z, MSA Compliant"
  }
};

// Product 2 content mapping
const Product2SFPP: Product = {
  id: "cisco-10g-sfpp-series",
  title: "Cisco 10G SFP+ Transceiver Modules",
  model: "SFP-10G-LR Series",
  image: "product2.png",
  tagline: "Next-Generation Enterprise 10 Gbps Interconnective Fiber Optics",
  category: "Optics & Transceivers",
  origin: "MADE IN CHINA",
  badges: ["10 Gbps", "10GBASE", "High-Bandwidth"],
  overview: "Cisco SFP+ 10 Gigabit transceiver series offering ultra-fast, low-latency network interconnectivity. Ideal for Algerian enterprise core-network links and data-center server scaling.",
  variants: [
    {
      name: "SFP-10G-LR (Standard)",
      type: "Single-Mode (SMF - G.652)",
      range: "10 km",
      wavelength: "1310 nm",
      protocols: "Ethernet, OTN, WAN PHY (Extended temperature range)",
      fiber: "SMF Duplex LC"
    },
    {
      name: "SFP-10G-LR-S (Enterprise Baseline)",
      type: "Single-Mode (SMF)",
      range: "10 km",
      wavelength: "1310 nm",
      protocols: "Ethernet Protocol Only (Ideal for SMEs)",
      fiber: "SMF Duplex LC"
    },
    {
      name: "SFP-10G-SR-S (Short Range Enterprise)",
      type: "Multi-Mode (MMF - OM3/OM4)",
      range: "300 m (OM3) / 400 m (OM4)",
      wavelength: "850 nm",
      protocols: "Ethernet Protocol Only (Short distance link)",
      fiber: "MMF Duplex LC"
    }
  ],
  specs: {
    "Form Factor": "SFP+ (Enhanced Small Form-factor Pluggable)",
    "Nominal Data Rate": "10 Gbps nominal",
    "Optical Interface": "Enhanced Duplex LC",
    "DDM/DOM Support": "Yes, carrier-grade real-time signal diagnostics",
    "Latching Mechanism": "Reinforced hot-swappable mechanical latching",
    "Network Standards": "SFF-8431, SFF-8472, IEEE 802.3ae"
  }
};

// Product 3 content mapping
const Product3Router: Product = {
  id: "tcl-4g-router-cat6",
  title: "TCL 4G/LTE Advanced Cat. 6 Router",
  model: "TCL LinkHub HH60",
  image: "product3.png",
  tagline: "Enterprise-grade High-speed Wi-Fi 6 AX1500 Multi-User Router with eSIM",
  category: "Enterprise Routers",
  origin: "PREMIUM ASSEMBLY",
  badges: ["4G/LTE Cat. 6", "Wi-Fi 6 AX1500", "Multi-User 64+"],
  ledLayout: [
    { name: "Power Indicator (PWR)", desc: "Steady blue LED indicating that the device is powered correctly.", activeColor: "#00d2ff" },
    { name: "Internet / WAN Status", desc: "Flashes dynamically during active packet transit.", activeColor: "#10b981" },
    { name: "Wi-Fi 6 Active", desc: "Indicates dual-band 2.4 GHz and 5 GHz ultra-fast Wi-Fi is active.", activeColor: "#00d2ff" },
    { name: "Physical LAN Connect", desc: "Active when a local device (PC, Switch) is connected via RJ45 cable.", activeColor: "#3b82f6" },
    { name: "Signal Strength LED", desc: "LED bars indicating signal reception strength for Algerian carriers.", activeColor: "#00d2ff" }
  ],
  overview: "Dual-band enterprise router combining network-grade LTE Category 6 mobile access with the Wi-Fi 6 (802.11ax) standard. Ideal for ensuring WAN redundancy (failover backup) for Algerian business sites and remote branch offices.",
  specs: {
    "Mobile Network Tech": "4G/LTE Category 6 with Carrier Aggregation (CA)",
    "Max Mobile Speed": "300 Mbps download / 50 Mbps upload",
    "Carrier Compatibility": "100% Unlocked (Mobilis, Djezzy, Ooredoo) - Tested on Algerian networks with eSIM virtual chip option",
    "Wireless Wi-Fi Tech": "Dual-Band Wi-Fi 6 AX1500 (802.11ax), ultra-fast 2.4GHz & 5GHz",
    "Device Capacity": "Up to 64+ concurrent smart clients or IP devices",
    "Physical Ethernet Ports": "1 Gigabit RJ45 WAN/LAN Port + 3 Gigabit RJ45 LAN Ports",
    "VoIP Phone Port": "1 RJ11 Port for corporate telephone / analog landline linkage"
  }
};

// Product 4 content mapping
const Product4Converter: Product = {
  id: "fiber-media-converter-gigabit",
  title: "Gigabit SM Dual-Fiber Optic Media Converter",
  model: "NXC-G100-20SM",
  image: "product4.png",
  tagline: "Industrial-grade Fibre-to-Ethernet Converter with SC Duplex & Auto-negotiation",
  category: "Fiber Transmission",
  origin: "NEXGEN DESIGNED",
  badges: ["Gigabit 1000M", "SC Dual Fiber", "20 km Range"],
  overview: "Professional-grade fiber optic transceiver designed to extend local gigabit Ethernet networks beyond standard copper limits, transmitting over single-mode fiber up to an incredible distance of 20 kilometers.",
  ledLayout: [
    { name: "PWR", desc: "Main electric power input indicator.", activeColor: "#10b981" },
    { name: "Link/Act (Fiber Link)", desc: "Optical link status. Steady green indicates a stable network handshake, flashing indicates active data stream.", activeColor: "#00d2ff" },
    { name: "SD (Signal Detect)", desc: "Indicates active incoming optical wavelength detection.", activeColor: "#f59e0b" },
    { name: "FDX / COL", desc: "On for Full Duplex mode, off for Half Duplex, flashes on packet collision.", activeColor: "#10b981" },
    { name: "1000M (RJ45 Speed)", desc: "Steady on for Gigabit network speed, off for 10/100M speed.", activeColor: "#00d2ff" },
    { name: "TX Link/Act (RJ45)", desc: "Physical sync and packet transit indicator on the RJ45 copper port.", activeColor: "#3b82f6" }
  ],
  specs: {
    "Ethernet Port Speed": "10/100/1000 Mbps auto-adaptive (Auto-MDI/MDI-X)",
    "Optical Medium": "Single-Mode Fiber (SMF), dual-strand",
    "Optical Connector": "Factory-sealed SC Duplex connector",
    "Max Operating Range": "20 Kilometers of direct fiber optic infrastructure",
    "Wavelength": "1310 nm",
    "Network Standards": "IEEE 802.3, IEEE 802.3u, IEEE 802.3ab, IEEE 802.3z",
    "Frame Support": "Jumbo Frames (up to 9K bytes), 802.1Q VLAN Tagging, and QoS priority support",
    "Chassis & Construction": "Heavy-duty anti-interference metal housing, suitable for rackmount placement"
  }
};

// Product 5 content mapping
const Product5PoE: Product = {
  id: "tplink-gigabit-poe-injector",
  title: "TP-Link Active Gigabit PoE Injector",
  model: "TL-POE150S",
  image: "product5.png",
  tagline: "Active Auto-sensing Gigabit Power-over-Ethernet Smart Injector",
  category: "Power over Ethernet",
  origin: "OFFICIAL DISTRIBUTOR",
  badges: ["Active PoE", "Gigabit LAN", "15.4 Watts Max"],
  safetySteps: [
    { phase: "Verify 1", title: "PoE-Compatible Check", desc: "The injector sends a safe, passive testing voltage to analyze impedance and confirm the target device is PoE compliant." },
    { phase: "Classify 2", title: "Determining Power Class", desc: "Queries the receiver's internal circuits to detect the exact power class and reserve appropriate watt delivery." },
    { phase: "Power 3", title: "Active 48V Injection", desc: "After positive identification, ramps up power levels safely up to a maximum budget of 15.4W over Cat5e or higher cable." },
    { phase: "Safety 4", title: "Smart-Device Protection", desc: "Instantly cuts off power if cable is disconnected or non-PoE computer is plugged, preventing electrical damage." }
  ],
  overview: "Fully IEEE 802.3af compliant Active Gigabit PoE injector. Integrates electrical power and gigabit data streams into a single copper cable to simplify remote network devices distribution without separate power cords.",
  specs: {
    "Data Transmission Speed": "Gigabit Ethernet linespeed throughput (10/100/1000 Mbps)",
    "PoE Type": "Active PoE IEEE 802.3af Class compliant (Auto-sensing with surge protection)",
    "Power Budget Output": "Up to 15.4 Watts of continuous electric power",
    "Max Range": "Up to 100 meters on standard Cat5e / Cat6 / Cat7 Ethernet cables",
    "Physical Access Interfaces": "1 LAN RJ45 Data input, 1 PoE RJ45 Data + Power output",
    "Setup Method": "Pure Plug & Play, zero software or configuration required",
    "Typical Applications": "Ideal for powering IP Cameras, PTZ security nodes, enterprise wireless APs, and Algerian VoIP desk-phones."
  }
};

const ALL_PRODUCTS = [Product1SFP, Product2SFPP, Product3Router, Product4Converter, Product5PoE];

// Image Fallback Component
const ImageWithFallback: React.FC<{ src: string; alt: string; className: string }> = ({ src, alt, className }) => {
  const [imageError, setImageError] = useState(false);

  // Fallback vector patterns for a hyper-modern B2B feel
  const renderInteractiveFallback = () => {
    let designGradients = "from-cyan-900/30 to-blue-950/50";
    let iconElement = <Network className="w-16 h-16 text-cyber-blue opacity-80" />;

    if (src.includes("product1")) {
      designGradients = "from-[#003c4f]/40 to-[#030712]/80";
      iconElement = <Cpu className="w-16 h-16 text-[#00d2ff] opacity-95 pulse-neon" />;
    } else if (src.includes("product2")) {
      designGradients = "from-cyan-950/40 to-[#070c17]/90";
      iconElement = <Layers className="w-16 h-16 text-[#00d2ff] opacity-95 pulse-neon" />;
    } else if (src.includes("product3")) {
      designGradients = "from-slate-900/40 to-slate-950/80";
      iconElement = <Wifi className="w-16 h-16 text-emerald-400 opacity-95 pulse-neon" />;
    } else if (src.includes("product4")) {
      designGradients = "from-[#083344]/30 to-[#020617]/90";
      iconElement = <Server className="w-16 h-16 text-[#00d2ff] opacity-95 pulse-neon" />;
    } else if (src.includes("product5")) {
      designGradients = "from-[#0f172a]/70 to-[#030712]/95";
      iconElement = <Zap className="w-16 h-16 text-yellow-400 opacity-95 pulse-neon" />;
    }

    return (
      <div className={`w-full h-full bg-gradient-to-br ${designGradients} flex flex-col items-center justify-center relative overflow-hidden border border-white/5`}>
        {/* Dynamic network visual lines */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#00d2ff_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <div className="z-10 flex flex-col items-center justify-center p-4 text-center">
          {iconElement}
          <div className="mt-3 text-xs font-mono tracking-widest text-[#00d2ff] uppercase">SYSTEM ACTIVE</div>
          <p className="text-[10px] text-gray-500 font-mono mt-1">{src}</p>
        </div>
        
        {/* Decorative corner borders */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-cyan-500/35" />
        <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-cyan-500/35" />
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-cyan-500/35" />
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-cyan-500/35" />
      </div>
    );
  };

  return (
    <div className={`relative overflow-hidden w-full h-full ${className}`}>
      {imageError ? (
        renderInteractiveFallback()
      ) : (
        <img
          id={`img-${src.replace(/\//g, '-').replace(/\./g, '-')}`}
          src={src}
          alt={alt}
          className="w-full h-full object-cover select-none transition-transform duration-700 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
        />
      )}
    </div>
  );
};

// ============================================================================
// TRIPLE-INTEGRATION FORM SUBMISSION CONFIGURATIONS (WEB3FORMS & GOOGLE SHEETS)
// ============================================================================
// To activate background email alerts, paste your web3forms access key inside the string below:
export const WEB3FORMS_ACCESS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY_HERE";

// To activate logging to Google Sheets, paste your Google Apps Script Web App URL below:
export const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwK-oNoCoBkzqUjXxdR7jYnMUCuvt723bjC807HSicfjoasIbrU2FAezX1MVaQywhA/exec";
// ============================================================================

export default function App() {
  // Language State
  const [language, setLanguage] = useState<Language>('en');

  // Active translation dictionary
  const t = uiTranslations[language];

  // Navigation states
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Search & Tag Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Modal active states
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  
  // Custom states for interactive widgets inside modals
  const [selectedSFPVariantIndex, setSelectedSFPVariantIndex] = useState(0);
  const [simulatedLEDState, setSimulatedLEDState] = useState<Record<string, boolean>>({
    "PWR": true,
    "Link/Act": true,
    "SD": true,
    "FDX / COL": true,
    "1000M": true,
    "TX Link/Act": false, // start off / blinking
    "Internet / WAN": true,
    "Wi-Fi 6": true,
    "Physical LAN": true,
    "Signal Strength": true
  });

  // B2B Devis (Quote Inquiry Shopping Cart)
  const [quoteCart, setQuoteCart] = useState<Record<string, { product: Product; quantity: number }>>({});
  const [isQuoteDrawerOpen, setIsQuoteDrawerOpen] = useState(false);

  // Contact / Devis Form state
  const [formData, setFormData] = useState({
    nom: "",
    entreprise: "",
    email: "",
    telephone: "",
    wilaya: "Algiers",
    message: ""
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Filter Categories derived
  const categories = ["All", "Optics & Transceivers", "Enterprise Routers", "Fiber Transmission", "Power over Ethernet"];

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case "All": return t.catAll;
      case "Optics & Transceivers": return t.catOptics;
      case "Enterprise Routers": return t.catRouters;
      case "Fiber Transmission": return t.catFiber;
      case "Power over Ethernet": return t.catPoe;
      default: return cat;
    }
  };

  // Filtered products list
  const filteredProducts = useMemo(() => {
    return ALL_PRODUCTS.filter(p => {
      const localized = getLocalizedProduct(p, language);
      const matchesSearch = localized.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            localized.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            localized.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            localized.overview.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.overview.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat = selectedCategory === "All" || p.category === selectedCategory;
      return matchesSearch && matchesCat;
    });
  }, [searchQuery, selectedCategory, language]);

  // Handle Cart manipulations
  const addToQuote = (product: Product) => {
    setQuoteCart(prev => {
      const existing = prev[product.id];
      if (existing) {
        return {
          ...prev,
          [product.id]: { ...existing, quantity: existing.quantity + 1 }
        };
      }
      return {
        ...prev,
        [product.id]: { product, quantity: 1 }
      };
    });
    setIsQuoteDrawerOpen(true);
  };

  const updateQuantity = (productId: string, delta: number) => {
    setQuoteCart(prev => {
      const item = prev[productId];
      if (!item) return prev;
      const newQty = item.quantity + delta;
      if (newQty <= 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return {
        ...prev,
        [productId]: { ...item, quantity: newQty }
      };
    });
  };

  const removeFromCart = (productId: string) => {
    setQuoteCart(prev => {
      const copy = { ...prev };
      delete copy[productId];
      return copy;
    });
  };

  const getQuoteCartCount = (): number => {
    return (Object.values(quoteCart) as { product: Product; quantity: number }[]).reduce((acc, curr) => acc + curr.quantity, 0);
  };

  // Compile prefilled WhatsApp text block based on items in structural array
  const handleSendWhatsApp = () => {
    const phone = "0784864016";
    let text = `Hello NexGen IT, I would like to receive a custom B2B quote for my company:\n\n`;
    
    const items = Object.values(quoteCart) as { product: Product; quantity: number }[];
    if (items.length > 0) {
      items.forEach(item => {
        text += `- ${item.product.title} (Quantity: ${item.quantity})\n`;
      });
    } else {
      text += `I would like to obtain more information and custom quote estimates on your B2B network hardware inventory.`;
    }

    if (formData.entreprise) {
      text += `\nCompany: ${formData.entreprise} (${formData.nom})\nWilaya: ${formData.wilaya}\nPhone: ${formData.telephone}\n`;
    }

    text += `\nThank you, please contact me to discuss our requirements.`;
    const encoded = encodeURIComponent(text);
    window.open(`https://api.whatsapp.com/send?phone=213784864016&text=${encoded}`, '_blank');
  };

  const handleFormInlineSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Compile a highly structured, line-by-line B2B WhatsApp summary text in the requested elegant format
    const formattedDate = new Date().toLocaleString('fr-FR');
    const requirementsTxt = formData.message?.trim() || "Non précisé";

    let waText = `🏢 NexGen IT — Nouvelle Demande B2B\n`;
    waText += `━━━━━━━━━━━━━━━━━━━━━━\n`;
    waText += `👤 Nom complet : ${formData.nom}\n`;
    waText += `🏭 Société : ${formData.entreprise}\n`;
    waText += `📧 Email : ${formData.email}\n`;
    waText += `📞 Téléphone : ${formData.telephone}\n`;
    waText += `📍 Wilaya : ${formData.wilaya}\n`;
    waText += `📅 Date : ${formattedDate}\n`;
    waText += `━━━━━━━━━━━━━━━━━━━━━━\n`;
    waText += `💬 Besoins & Exigences :\n`;
    waText += `${requirementsTxt}\n`;
    waText += `━━━━━━━━━━━━━━━━━━━━━━\n`;
    waText += `✅ Merci de préparer une offre de prix détaillée.`;

    const items = Object.values(quoteCart) as { product: Product; quantity: number }[];
    const encodedText = encodeURIComponent(waText);
    const whatsappUrl = `https://wa.me/213784864016?text=${encodedText}`;

    // 2. BACKGROUND API SUBMISSION (EMAIL): Submit to Web3Forms / Formspree if configured
    if (WEB3FORMS_ACCESS_KEY && !WEB3FORMS_ACCESS_KEY.includes("YOUR_WEB3FORMS")) {
      const emailPayload = {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `New B2B Quote Inquiry from ${formData.entreprise}`,
        from_name: formData.nom,
        sender_email: formData.email,
        ...formData,
        hardware_items: items.map(item => `${item.product.title} (x${item.quantity})`).join(", ")
      };

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(emailPayload),
        keepalive: true
      })
      .then(res => res.json())
      .then(data => console.log("Web3Forms email inquiry sent successfully:", data))
      .catch(err => console.error("Web3Forms email submission failed:", err));
    } else {
      console.log("Web3Forms not configured. Submission email payload is:", formData);
    }

    // 3. BACKGROUND API SUBMISSION (GOOGLE SHEETS): Submit to Google Apps Script Web App
    if (GOOGLE_SCRIPT_URL) {
      const sheetsPayload = {
        timestamp: new Date().toISOString(),
        name: formData.nom,
        company: formData.entreprise,
        email: formData.email,
        phone: formData.telephone,
        wilaya: formData.wilaya,
        requirements: formData.message || "",
        cart_details: items.map(item => `${item.product.title} (x${item.quantity})`).join("; ")
      };

      // We send it as text/plain to comply with no-cors safe headers or fallback so the browser doesn't block it
      fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors", // Permits standard redirect responses in Apps Script without preflight blocks
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(sheetsPayload),
        keepalive: true
      })
      .then(() => console.log("Google Apps Script spreadsheet log triggered successfully."))
      .catch(err => console.error("Google Sheets logging submission failed:", err));
    } else {
      console.log("Google Apps Script URL not configured. Spreadsheet logging skipped.");
    }

    // 4. IMMEDIATE FOREGROUND REDIRECT (WHATSAPP)
    window.open(whatsappUrl, '_blank');

    // 5. Trigger local success screen transition and form cleanup
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({
        nom: "",
        entreprise: "",
        email: "",
        telephone: "",
        wilaya: "Alger",
        message: ""
      });
      // Optionally reset cart after client submits a formal quote
      setQuoteCart({});
    }, 5000);
  };

  // Scroll to catalog section helper
  const scrollToCatalog = () => {
    const el = document.getElementById('catalog-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div dir={language === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-[#050b1a] text-[#e2e8f0] font-sans selection:bg-[#00d2ff] selection:text-black antialiased relative">
      {/* Background Matrix/Subtle grid wireframes */}
      <div className="absolute inset-0 bg-[radial-gradient(#00d2ff_0.5px,transparent_0.5px)] [background-size:24px_24px] opacity-[0.06] pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] right-10 w-[600px] h-[600px] bg-blue-600/5 blur-[150px] rounded-full pointer-events-none" />

      {/* --- Sticky Navigation Header --- */}
      <header className="sticky top-0 z-40 w-full bg-[#050b1a]/85 backdrop-blur-xl border-b border-white/5 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Brand */}
          <a href="#" className="flex items-center space-x-3 rtl:space-x-reverse group" id="logo-branding-link">
            <div className="relative flex items-center justify-center w-11 h-11 rounded-lg bg-gradient-to-br from-[#00d2ff] to-[#1d4ed8] p-[1px] glow-blue">
              <div className="w-full h-full bg-[#050b1a] rounded-lg flex items-center justify-center">
                <Network className="w-5 h-5 text-[#00d2ff] pulse-neon" />
              </div>
            </div>
            <div>
              <span className="text-xl font-display font-bold tracking-tight text-white block">
                NexGen <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d2ff] to-cyan-400">IT</span>
              </span>
              <span className={`text-[10px] font-mono ${language === 'ar' ? 'tracking-normal' : 'tracking-widest'} text-[#00d2ff] block uppercase leading-none mt-0.5`}>{t.brandSub}</span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8 rtl:space-x-reverse" id="primary-desktop-navigation">
            <a href="#products-showcase" className="text-sm font-medium text-gray-300 hover:text-[#00d2ff] transition-colors duration-200">{t.ourEquipment}</a>
            <a href="#quote-pricing" className="text-sm font-medium text-gray-300 hover:text-[#00d2ff] transition-colors duration-200">{t.b2bQuickQuote}</a>
            <a href="#about-section" className="text-sm font-medium text-gray-300 hover:text-[#00d2ff] transition-colors duration-200">{t.ourExpertise}</a>
            <a href="#contact-footer" className="text-sm font-medium text-gray-300 hover:text-[#00d2ff] transition-colors duration-200">{t.supportHotline}</a>
          </nav>

          {/* Call to Actions & Cart triggers */}
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            
            {/* Language Selection Toggle */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
              id="language-selector-trigger"
              className="relative flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-2 rounded-lg border border-white/10 hover:border-[#00d2ff]/40 bg-white/5 hover:bg-[#00d2ff]/10 text-gray-300 hover:text-[#00d2ff] transition-all text-xs font-semibold cursor-pointer"
              title={language === 'en' ? "العربية" : "English"}
            >
              <Globe className="w-3.5 h-3.5 text-[#00d2ff]" />
              <span className="font-mono">{language === 'en' ? "AR" : "EN"}</span>
            </button>

            {/* Quote Cart Badge Button */}
            <button
              onClick={() => setIsQuoteDrawerOpen(true)}
              id="quote-cart-btn-indicator"
              className="relative p-2.5 rounded-lg border border-white/10 hover:border-[#00d2ff]/40 bg-white/5 hover:bg-[#00d2ff]/10 text-gray-300 hover:text-[#00d2ff] transition-all"
              title={t.quoteBasket}
            >
              <ShoppingCart className="w-5 h-5" />
              {getQuoteCartCount() > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#00d2ff] text-black font-bold font-mono text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,210,255,0.6)]">
                  {getQuoteCartCount()}
                </span>
              )}
            </button>

            {/* Direct Tech Assistance Phone CTA */}
            <a 
              href="tel:0784864016"
              id="header-phone-cta-button"
              className="hidden lg:inline-flex items-center space-x-2.5 rtl:space-x-reverse px-4 h-11 rounded-lg bg-gradient-to-r from-[#00d2ff]/10 to-[#00d2ff]/30 text-white font-semibold text-sm border border-[#00d2ff]/40 hover:border-[#00d2ff] hover:glow-blue transition-all duration-300"
            >
              <Phone className="w-4 h-4 text-[#00d2ff] pulse-neon" />
              <span className="font-mono">{t.call} : 0784864016</span>
            </a>

            {/* Mobile Menu Icon */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-hamburger-btn"
              className="p-2 md:hidden text-gray-400 hover:text-white rounded-lg hover:bg-white/5"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-white/5 bg-[#030611] overflow-hidden"
              id="mobile-expanded-menu"
            >
              <div className="px-4 py-6 space-y-4">
                <a 
                  href="#products-showcase" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-base font-semibold text-gray-300 hover:text-[#00d2ff]"
                >
                  {t.ourEquipment}
                </a>
                <a 
                  href="#quote-pricing" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-base font-semibold text-gray-300 hover:text-[#00d2ff]"
                >
                  {t.b2bQuickQuote}
                </a>
                <a 
                  href="#about-section" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-base font-semibold text-gray-300 hover:text-[#00d2ff]"
                >
                  {t.ourExpertise}
                </a>
                <div className="pt-4 border-t border-white/5">
                  <a 
                    href="tel:0784864016"
                    className="flex items-center justify-center space-x-3 rtl:space-x-reverse w-full py-3 rounded-lg bg-gradient-to-r from-[#00d2ff] to-[#1d4ed8] text-black font-bold font-mono shadow-md"
                  >
                    <Phone className="w-4 h-4" />
                    <span>0784864016</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* --- High-Impact Hero Section --- */}
      <section className="relative pt-12 pb-24 md:pt-20 md:pb-32 overflow-hidden" id="hero-corporation-presentation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column Text & Value Proposition */}
            <div className="lg:col-span-7 space-y-8 text-start">
              
              {/* Regional localization badge */}
              <div className="inline-flex items-center space-x-2 rtl:space-x-reverse px-3 py-1.5 rounded-full glass-panel border border-[#00d2ff]/20">
                <span className="w-2 h-2 rounded-full bg-[#00d2ff] animate-pulse" />
                <span className={`text-xs font-mono ${language === 'ar' ? 'tracking-normal' : 'tracking-wider'} uppercase text-cyan-300`}>
                  {t.heroLocationBadge}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white leading-[1.1]" id="hero-headline">
                {t.heroHeadline1} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d2ff] to-cyan-400">
                  {t.heroHeadlineHighlight}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-gray-400 max-w-2xl font-sans" id="hero-subtext">
                {t.heroSubtext}
              </p>

              {/* Grid indicators (Core strengths) */}
              <div className="grid grid-cols-2 gap-4 max-w-sm pt-2" id="hero-trust-metrics">
                <div className="flex items-center space-x-2.5 rtl:space-x-reverse">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full bg-[#00d2ff]/10 text-[#00d2ff]">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-medium text-gray-300">{t.nationwideDelivery}</span>
                </div>
                <div className="flex items-center space-x-2.5 rtl:space-x-reverse">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full bg-[#00d2ff]/10 text-[#00d2ff]">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-medium text-gray-300">{t.hardwareWarranty}</span>
                </div>
                <div className="flex items-center space-x-2.5 rtl:space-x-reverse">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full bg-[#00d2ff]/10 text-[#00d2ff]">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-medium text-gray-300">{t.technicalSupport}</span>
                </div>
                <div className="flex items-center space-x-2.5 rtl:space-x-reverse">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full bg-[#00d2ff]/10 text-[#00d2ff]">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-medium text-gray-300">{t.certifiedGenuine}</span>
                </div>
              </div>

              {/* Call to Action Group */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 rtl:space-x-reverse pt-4">
                <button
                  onClick={scrollToCatalog}
                  id="hero-cta-explore-catalog"
                  className={`px-8 py-4 rounded-lg bg-gradient-to-r from-[#00d2ff] to-[#1d4ed8] text-black font-semibold ${language === 'ar' ? 'tracking-normal' : 'tracking-wide'} hover:glow-blue hover:brightness-110 active:scale-95 transition-all flex items-center justify-center space-x-2 rtl:space-x-reverse text-sm`}
                >
                  <span>{t.exploreCatalog}</span>
                  <ArrowRight className="w-4 h-4 text-black rtl:rotate-180" />
                </button>
                <a
                  href="tel:0784864016"
                  id="hero-cta-call-direct"
                  className="px-8 py-4 rounded-lg bg-[#0e172a] hover:bg-slate-900 text-[#00d2ff] hover:text-white font-semibold border border-[#00d2ff]/20 hover:border-[#00d2ff]/60 flex items-center justify-center space-x-2 rtl:space-x-reverse text-sm transition-all"
                >
                  <Phone className="w-4 h-4 text-cyan-400" />
                  <span className="font-mono">{t.call} : 0784864016</span>
                </a>
              </div>
            </div>

            {/* Right Column Advanced Network Visual Representation */}
            <div className="lg:col-span-5 relative flex justify-center items-center" id="hero-graphic-visual">
              <div className="relative w-full max-w-[420px] aspect-square rounded-2xl glass-panel p-6 overflow-hidden flex flex-col justify-between glow-blue">
                
                {/* Visual interface header */}
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <div className="w-3 h-3 rounded-full bg-red-400 opacity-75" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400 opacity-75" />
                    <div className="w-3 h-3 rounded-full bg-[#00d2ff] opacity-75" />
                  </div>
                  <span className="text-[10px] font-mono text-[#00d2ff] uppercase tracking-widest">{t.telemetryMainframe}</span>
                </div>

                {/* Simulated Server/Telemetry rack UI */}
                <div className="space-y-4 py-8 flex-grow flex flex-col justify-center">
                  
                  {/* Layer segment 1 */}
                  <div className="p-3 bg-white/5 rounded-lg border border-white/5 flex items-center justify-between hover:border-cyan-500/20 transition-all">
                    <div className="flex items-center space-x-3 rtl:space-x-reverse">
                      <Server className="w-5 h-5 text-[#00d2ff]" />
                      <div className="text-start">
                        <span className="text-[11px] block font-mono text-gray-400">{language === 'ar' ? 'الترابط بالجزائر' : 'Algeria Interconnect'}</span>
                        <span className="text-[12px] font-semibold text-white block">{t.activeBackbone}</span>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase">
                      {t.synced}
                    </span>
                  </div>

                  {/* Layer segment 2 */}
                  <div className="p-3 bg-white/5 rounded-lg border border-white/5 flex items-center justify-between hover:border-cyan-500/20 transition-all">
                    <div className="flex items-center space-x-3 rtl:space-x-reverse">
                      <Wifi className="w-5 h-5 text-[#10b981]" />
                      <div className="text-start">
                        <span className="text-[11px] block font-mono text-gray-400">{language === 'ar' ? 'اتصال واي فاي 6 اللاسلكي' : 'Wi-Fi 6 Backhaul'}</span>
                        <span className="text-[12px] font-semibold text-white block">{language === 'ar' ? 'TCL فئة 6 متطور لاسلكي' : 'TCL Cat. 6 Advanced'}</span>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-[#00d2ff]/10 text-[#00d2ff] border border-[#00d2ff]/20 uppercase animate-pulse">
                      {t.active4g}
                    </span>
                  </div>

                  {/* Layer segment 3 */}
                  <div className="p-3 bg-white/5 rounded-lg border border-white/5 flex items-center justify-between hover:border-cyan-500/20 transition-all">
                    <div className="flex items-center space-x-3 rtl:space-x-reverse">
                      <Zap className="w-5 h-5 text-yellow-500" />
                      <div className="text-start">
                        <span className="text-[11px] block font-mono text-gray-400">{language === 'ar' ? 'حقن الطاقة والكهرباء' : 'Power Injection'}</span>
                        <span className="text-[12px] font-semibold text-white block">{t.powerInjection}</span>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 uppercase">
                      15.4W
                    </span>
                  </div>

                </div>

                {/* Visual interface footer status */}
                <div className="border-t border-white/5 pt-4 flex items-center justify-between text-[11px] font-mono text-gray-500">
                  <div className="flex items-center space-x-1.5 rtl:space-x-reverse">
                    <Gauge className="w-3.5 h-3.5 text-[#00d2ff]" />
                    <span>{language === 'ar' ? 'الاستجابة: 14 ملي ثانية (ألياف)' : 'Ping: 14ms (Fiber)'}</span>
                  </div>
                  <span>{t.securedConnection}</span>
                </div>

                {/* Decorative border anchors */}
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#00d2ff]/40 rounded-tr-xl" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#00d2ff]/40 rounded-bl-xl" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- Main Interactive Products Showcase & Catalog Grid --- */}
      <section className="py-20 md:py-28 bg-[#040916] border-t border-white/5 relative" id="products-showcase">
        <div className="absolute inset-0 bg-[#00d2ff]/[0.01] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="catalog-section">

          {/* Catalog Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight" id="catalog-header-title">
              {t.catalogTitle} <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d2ff] to-cyan-400">{t.catalogTitleHighlight}</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base font-sans">
              {t.catalogSubtitle}
            </p>
          </div>

          {/* Search, Filter and Quick stats controls */}
          <div className="mb-12 space-y-6">
            
            {/* Search Input bar and Category Pills */}
            <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between bg-white/5 p-4 rounded-xl border border-white/10" id="catalog-search-filters">
              
              {/* Search Bar Input */}
              <div className="relative flex-grow max-w-md text-start">
                <Search className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  id="catalog-search-query-field"
                  placeholder={t.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full ps-10 pe-10 py-2.5 bg-[#030611] border border-white/10 focus:border-[#00d2ff] focus:glow-blue rounded-lg text-sm text-white placeholder-gray-500 font-sans transition-all outline-none text-start"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery("")}
                    id="search-clear-btn"
                    className="absolute end-3 top-1/2 -translate-y-1/2 p-0.5 hover:bg-white/10 rounded text-gray-400 hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Category Pills list */}
              <div className="flex items-center space-x-2 rtl:space-x-reverse overflow-x-auto pb-2 lg:pb-0 scrollbar-none" id="catalog-category-filter-pills">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    id={`category-pill-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                      selectedCategory === cat 
                        ? 'bg-gradient-to-r from-[#00d2ff] to-[#14c0e6] text-black shadow-lg font-bold' 
                        : 'bg-[#030611] text-gray-400 hover:text-white hover:bg-white/5 border border-white/5'
                    }`}
                  >
                    {getCategoryLabel(cat)}
                  </button>
                ))}
              </div>

            </div>

            {/* Total search result indicator and quick support line */}
            <div className="flex items-center justify-between text-xs font-mono text-gray-500" id="catalog-results-telemetry">
              <span>{t.resultsCount.replace('{count}', String(filteredProducts.length)).replace('{total}', String(ALL_PRODUCTS.length))}</span>
              <a href="tel:0784864016" id="catalog-phone-direct-bar" className="text-[#00d2ff] hover:underline flex items-center space-x-1 rtl:space-x-reverse">
                <Phone className="w-3.5 h-3.5" />
                <span>{t.fastSupport}</span>
              </a>
            </div>

          </div>

          {/* Actual Catalog Grid Layout containing exactly 5 products */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-white/5 rounded-2xl border border-white/5" id="catalog-no-results-panel">
              <div className="w-16 h-16 bg-[#030611] rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10 text-gray-500">
                <Search className="w-6 h-6" />
              </div>
              <p className="text-gray-300 font-semibold">{t.noEquipmentFound}</p>
              <p className="text-gray-500 text-xs mt-1">{t.adjustFilters}</p>
              <button
                onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}
                id="reset-search-btn-trigger"
                className="mt-4 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-medium border border-white/10"
              >
                {t.resetFilters}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="catalog-responsive-grid">
              {filteredProducts.map((p) => {
                const isInCart = !!quoteCart[p.id];
                const localized = getLocalizedProduct(p, language);
                return (
                  <article 
                    key={p.id}
                    id={`product-card-${p.id}`}
                    className="group bg-[#0d1423]/75 border border-white/10 rounded-2xl p-5 hover:border-[#00d2ff]/40 transition-all duration-300 flex flex-col justify-between glow-hover relative overflow-hidden"
                  >
                    
                    {/* Origin flag badge */}
                    <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded text-[9px] font-mono tracking-widest text-[#00d2ff]/90 border border-white/10 uppercase z-10">
                      {p.origin}
                    </div>
 
                    {/* Product visual banner box */}
                    <div className="aspect-video w-full rounded-xl overflow-hidden bg-black/20 mb-5 border border-white/5 relative">
                      <ImageWithFallback 
                        src={p.image} 
                        alt={localized.title} 
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" 
                      />
                    </div>
 
                    {/* Product specs category and title */}
                    <div className="space-y-2 flex-grow">
                      <span className={`text-[10px] font-mono ${language === 'ar' ? 'tracking-normal' : 'tracking-widest'} text-cyan-400 uppercase font-bold block`}>{getCategoryLabel(p.category)}</span>
                      <h3 className="text-lg font-display font-bold text-white group-hover:text-[#00d2ff] transition-colors mt-1 leading-snug text-start">
                        {localized.title}
                      </h3>
                      <p className="text-xs text-gray-400 line-clamp-2 mt-2 leading-relaxed text-start">
                        {localized.tagline}
                      </p>
 
                       {/* Display Key Badges */}
                      <div className="flex flex-wrap gap-1.5 pt-3">
                        {localized.badges.map((badge, idx) => (
                          <span 
                            key={idx} 
                            id={`card-badge-${p.id}-${idx}`}
                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] text-gray-300 border border-white/5"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    </div>
 
                    {/* Footer actions of card */}
                    <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center justify-between gap-3">
                      
                      {/* View specification modal trigger */}
                      <button
                        onClick={() => {
                          setSelectedSFPVariantIndex(0); // Reset dropdown selection context
                          setActiveProduct(p);
                        }}
                        id={`btn-specs-trigger-${p.id}`}
                        className="flex-grow inline-flex items-center justify-center space-x-1.5 rtl:space-x-reverse h-11 px-4 rounded-lg bg-white/5 hover:bg-white/10 text-white font-medium text-xs hover:border hover:border-white/20 transition-all border border-transparent cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5 text-gray-400" />
                        <span>{t.specifications}</span>
                      </button>
 
                      {/* B2B Devis Quick basket add */}
                      <button
                        onClick={() => addToQuote(p)}
                        id={`btn-cart-add-trigger-${p.id}`}
                        className={`p-2.5 h-11 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
                          isInCart 
                            ? 'bg-[#00d2ff]/10 border border-[#00d2ff]/40 text-[#00d2ff]' 
                            : 'bg-gradient-to-r from-[#00d2ff] to-cyan-500 text-black hover:opacity-90 font-semibold'
                        }`}
                        title={isInCart ? t.addedToQuote : t.addQuote}
                      >
                        {isInCart ? <Check className="w-5 h-5 stroke-2" /> : <Plus className="w-5 h-5 text-black stroke-2" />}
                      </button>
                    </div>
 
                  </article>
                );
              })}
            </div>
          )}

        </div>
      </section>

      {/* --- Detailed Corporate Content Section: B2B Quote pricing assistance & Wilayas Distribution --- */}
      <section className="py-20 bg-gradient-to-b from-[#040916] to-[#030611] border-t border-white/5 relative" id="quote-pricing">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-12">
            {/* Left Box: Value and Algerian distribution pipeline map simulator */}
            <div className="lg:col-span-5 space-y-6" id="support-regions-infographics">
              <span className={`text-xs font-mono ${language === 'ar' ? 'tracking-normal' : 'tracking-widest'} text-[#00d2ff] uppercase block font-semibold text-start`}>{t.supportServices}</span>
              <h3 className="text-3xl font-display font-extrabold text-white text-start">
                {t.networkLogistics}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed text-start">
                {t.logisticsHubText}
              </p>

              {/* Wilayas checklist panel */}
              <div className="space-y-4 pt-4">
                <div className="flex items-start space-x-3 rtl:space-x-reverse">
                  <div className="mt-1 flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 flex-shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-start">
                    <h5 className="text-sm font-semibold text-white">{t.qaTitle}</h5>
                    <p className="text-xs text-gray-500">{t.qaDesc}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 rtl:space-x-reverse">
                  <div className="mt-1 flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 flex-shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-start">
                    <h5 className="text-sm font-semibold text-white">{t.compatibilityTitle}</h5>
                    <p className="text-xs text-gray-500">{t.compatibilityDesc}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 rtl:space-x-reverse">
                  <div className="mt-1 flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 flex-shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-start">
                    <h5 className="text-sm font-semibold text-white">{t.hotlineTitle}</h5>
                    <p className="text-xs text-gray-400">{t.hotlineDesc}</p>
                  </div>
                </div>
              </div>

              {/* Fast calling CTA trigger */}
              <div className="p-4 bg-gradient-to-r from-red-500/10 to-yellow-500/5 rounded-xl border border-red-500/20 flex items-center space-x-3 rtl:space-x-reverse">
                <Flame className="w-5 h-5 text-red-400 pulse-neon flex-shrink-0" />
                <span className="text-xs text-gray-300 text-start">
                  {t.urgentDeploymentText}
                </span>
              </div>
            </div>

            {/* Right Box: Digital B2B Inquiry form wizard */}
            <div className="lg:col-span-7 bg-[#0d1423]/60 rounded-2xl border border-white/15 p-6 sm:p-8 relative" id="quotation-interactive-terminal">
              
              {/* Form title */}
              <div className="mb-6 text-start">
                <h4 className="text-lg font-display font-bold text-white">{t.submitQuoteRequest}</h4>
                <p className="text-xs text-gray-500">{t.getInTouchText}</p>
              </div>

              {/* Real submission tracker status */}
              {formSubmitted ? (
                <div className="py-12 text-center space-y-4" id="form-submission-success-mask">
                  <div className="w-16 h-16 bg-cyan-500/10 border border-[#00d2ff]/40 rounded-full flex items-center justify-center mx-auto text-[#00d2ff] glow-blue">
                    <Check className="w-8 h-8 stroke-2" />
                  </div>
                  <h5 className="text-lg font-bold text-white font-display">{t.quoteSuccessTitle}</h5>
                  <p className="text-xs text-gray-400 max-w-sm mx-auto">
                    {t.quoteSuccessDesc}
                  </p>
                  <p className="text-[10px] text-gray-500 font-mono">{t.returningToForm}</p>
                </div>
              ) : (
                <form onSubmit={handleFormInlineSubmit} className="space-y-4" id="devis-b2b-form-element">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="text-start">
                      <label className={`block text-[11px] font-mono uppercase ${language === 'ar' ? 'tracking-normal' : 'tracking-wider'} text-gray-400 mb-1`} htmlFor="input-devis-nom">{t.fullNameLabel}</label>
                      <input
                        type="text"
                        id="input-devis-nom"
                        required
                        value={formData.nom}
                        onChange={(e) => setFormData(prev => ({ ...prev, nom: e.target.value }))}
                        placeholder={t.fullNamePlaceholder}
                        className="w-full px-3 py-2 bg-[#030611] border border-white/10 rounded-lg text-xs text-white focus:border-[#00d2ff] outline-none transition-all text-start"
                      />
                    </div>
                    <div className="text-start">
                      <label className={`block text-[11px] font-mono uppercase ${language === 'ar' ? 'tracking-normal' : 'tracking-wider'} text-gray-400 mb-1`} htmlFor="input-devis-entreprise">{t.companyNameLabel}</label>
                      <input
                        type="text"
                        id="input-devis-entreprise"
                        required
                        value={formData.entreprise}
                        onChange={(e) => setFormData(prev => ({ ...prev, entreprise: e.target.value }))}
                        placeholder={t.companyNamePlaceholder}
                        className="w-full px-3 py-2 bg-[#030611] border border-white/10 rounded-lg text-xs text-white focus:border-[#00d2ff] outline-none transition-all text-start"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="text-start">
                      <label className={`block text-[11px] font-mono uppercase ${language === 'ar' ? 'tracking-normal' : 'tracking-wider'} text-gray-400 mb-1`} htmlFor="input-devis-email">{t.emailLabel}</label>
                      <input
                        type="email"
                        id="input-devis-email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        placeholder={t.emailPlaceholder}
                        className="w-full px-3 py-2 bg-[#030611] border border-white/10 rounded-lg text-xs text-white focus:border-[#00d2ff] outline-none transition-all text-start"
                      />
                    </div>
                    <div className="text-start">
                      <label className={`block text-[11px] font-mono uppercase ${language === 'ar' ? 'tracking-normal' : 'tracking-wider'} text-gray-400 mb-1`} htmlFor="input-devis-telephone">{t.phoneLabel}</label>
                      <input
                        type="tel"
                        id="input-devis-telephone"
                        required
                        value={formData.telephone}
                        onChange={(e) => setFormData(prev => ({ ...prev, telephone: e.target.value }))}
                        placeholder={t.phonePlaceholder}
                        className="w-full px-3 py-2 bg-[#030611] border border-white/10 rounded-lg text-xs text-white focus:border-[#00d2ff] outline-none transition-all font-mono text-start"
                      />
                    </div>
                  </div>

                  <div className="text-start">
                    <label className={`block text-[11px] font-mono uppercase ${language === 'ar' ? 'tracking-normal' : 'tracking-wider'} text-gray-400 mb-1`} htmlFor="input-devis-wilaya">{t.destinationLabel}</label>
                    <select
                      id="input-devis-wilaya"
                      value={formData.wilaya}
                      onChange={(e) => setFormData(prev => ({ ...prev, wilaya: e.target.value }))}
                      className="w-full px-3 py-2 bg-[#030611] border border-white/10 rounded-lg text-xs text-white focus:border-[#00d2ff] outline-none transition-all text-start"
                    >
                      {getLocalizedWilayas(language).map(w => (
                        <option key={w.code} value={w.code}>{w.label}</option>
                      ))}
                    </select>
                  </div>

                  <div className="text-start">
                    <label className={`block text-[11px] font-mono uppercase ${language === 'ar' ? 'tracking-normal' : 'tracking-wider'} text-gray-400 mb-1`} htmlFor="input-devis-message">{t.requirementsLabel}</label>
                    <textarea
                      id="input-devis-message"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                      placeholder={t.requirementsPlaceholder}
                      className="w-full px-3 py-2 bg-[#030611] border border-white/10 rounded-lg text-xs text-white focus:border-[#00d2ff] outline-none transition-all font-sans text-start"
                    ></textarea>
                  </div>

                  {/* Submit buttons */}
                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      id="btn-form-direct-submit"
                      className="flex-grow py-3 rounded-lg bg-[#111827] text-white hover:bg-slate-900 font-semibold text-xs border border-white/10 flex items-center justify-center space-x-2 rtl:space-x-reverse transition-all cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5 text-[#00d2ff]" />
                      <span>{t.submitQuoteBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleSendWhatsApp}
                      id="btn-form-whatsapp-direct-submit"
                      className="py-3 px-6 rounded-lg bg-gradient-to-r from-emerald-500/25 to-emerald-500/10 text-emerald-400 hover:text-white hover:border-emerald-400 font-semibold text-xs border border-emerald-500/20 flex items-center justify-center space-x-2 rtl:space-x-reverse transition-all cursor-pointer"
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      <span>{t.whatsappContact}</span>
                    </button>
                  </div>

                </form>
              )}

            </div>

          </div>

        </div>
      </section>

      {/* --- Section About us / Corporate Expertise Statement --- */}
      <section className="py-20 bg-[#030611] border-t border-white/5 relative" id="about-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className={`text-xs font-mono ${language === 'ar' ? 'tracking-normal' : 'tracking-widest'} text-[#00d2ff] uppercase font-bold block`}>{t.aboutCertifications}</span>
            <h3 className="text-3xl font-display font-extrabold text-white">
              {t.aboutTitle}
            </h3>
            <p className="text-gray-400 text-sm">
              {t.aboutSubtitle}
            </p>
          </div>

          {/* Three column pillars of professional services */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="about-pillars-grid">
            
            <div className="p-6 bg-white/[0.02] border border-white/5 rounded-2xl space-y-4 hover:bg-white/[0.04] transition-all" id="pillar-card-1">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-[#00d2ff]">
                <Cpu className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white font-display text-start">{t.aboutPillar1Title}</h4>
              <p className="text-xs text-gray-400 leading-relaxed font-sans text-start">
                {t.aboutPillar1Desc}
              </p>
            </div>

            <div className="p-6 bg-white/[0.02] border border-white/5 rounded-2xl space-y-4 hover:bg-white/[0.04] transition-all" id="pillar-card-2">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Wifi className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white font-display text-start">{t.aboutPillar2Title}</h4>
              <p className="text-xs text-gray-400 leading-relaxed font-sans text-start">
                {t.aboutPillar2Desc}
              </p>
            </div>

            <div className="p-6 bg-white/[0.02] border border-white/5 rounded-2xl space-y-4 hover:bg-white/[0.04] transition-all" id="pillar-card-3">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white font-display text-start">{t.aboutPillar3Title}</h4>
              <p className="text-xs text-gray-400 leading-relaxed font-sans text-start">
                {t.aboutPillar3Desc}
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* --- Footer Area & Corporate details --- */}
      <footer className="bg-[#02040a] text-gray-400 border-t border-white/5 pt-16 pb-8 text-sm relative" id="contact-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
            
            {/* Column 1: Brand details */}
            <div className="md:col-span-5 space-y-5 text-start">
              <span className="text-xl font-display font-bold text-white block">
                NexGen <span className="text-[#00d2ff]">IT</span>
              </span>
              <p className="text-xs text-gray-500 leading-relaxed max-w-sm text-start">
                {t.footerDesc}
              </p>
              
              {/* Telephone direct link block */}
              <div className="space-y-2 text-start">
                <span className={`text-[10px] font-mono text-gray-600 block uppercase ${language === 'ar' ? 'tracking-normal' : 'tracking-widest'}`}>{t.directSupport}</span>
                <a 
                  href="tel:0784864016"
                  id="footer-call-anchor-link"
                  className="inline-flex items-center space-x-2 rtl:space-x-reverse text-white hover:text-[#00d2ff] group transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#00d2ff] group-hover:scale-110 transition-transform" />
                  <span className="font-mono text-base font-bold">0784864016</span>
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="md:col-span-3 space-y-4 text-start">
              <span className={`text-xs font-mono ${language === 'ar' ? 'tracking-normal' : 'tracking-widest'} text-[#00d2ff] block uppercase font-semibold`}>{t.quickNav}</span>
              <ul className="space-y-2.5 text-xs text-gray-400 text-start">
                <li><a onClick={scrollToCatalog} className="hover:text-[#00d2ff] cursor-pointer transition-colors block">{t.fnSfp}</a></li>
                <li><a onClick={scrollToCatalog} className="hover:text-[#00d2ff] cursor-pointer transition-colors block">{t.fnRouter}</a></li>
                <li><a onClick={scrollToCatalog} className="hover:text-[#00d2ff] cursor-pointer transition-colors block">{t.fnConverter}</a></li>
                <li><a onClick={scrollToCatalog} className="hover:text-[#00d2ff] cursor-pointer transition-colors block">{t.fnPoe}</a></li>
              </ul>
            </div>

            {/* Column 3: Corporate Presence & Social accounts placeholders */}
            <div className="md:col-span-4 space-y-4 text-start">
              <span className={`text-xs font-mono ${language === 'ar' ? 'tracking-normal' : 'tracking-widest'} text-[#00d2ff] block uppercase font-semibold`}>{t.connectWithUs}</span>
              <p className="text-xs text-gray-500 text-start">{t.socialDesc}</p>
              
              {/* Social links simulation */}
              <div className="flex items-center space-x-3 rtl:space-x-reverse pt-2" id="footer-social-panel">
                <a 
                  href="https://www.facebook.com/profile.php?id=61590717539587" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-xs font-semibold hover:border-[#00d2ff]/30 text-gray-300 hover:text-white transition-all cursor-pointer"
                >
                  Facebook
                </a>
                <a 
                  href="https://www.instagram.com/nexgen.it.dz/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-xs font-semibold hover:border-[#00d2ff]/30 text-gray-300 hover:text-white transition-all cursor-pointer"
                >
                  Instagram
                </a>
                <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-xs font-semibold text-gray-500 transition-all">
                  TikTok
                </span>
              </div>

              <div className="text-[11px] font-mono text-gray-600 mt-2 text-start">
                {t.mainOffice}
              </div>
            </div>

          </div>

          <div className="border-t border-white/5 pt-8 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-600">
            <span>{t.copyright}</span>
            <span>{t.certifiedFulfillment}</span>
          </div>

        </div>
      </footer>

      {/* --- IN-DEPTH DYNAMIC PRODUCT SPECIFICATION MODALS OVERLAYS --- */}
      <AnimatePresence>
        {activeProduct && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto"
            id="technical-modal-overlay"
          >
            {/* Modal Box */}
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              id={`modal-body-${activeProduct.id}`}
              className="relative w-full max-w-3xl rounded-2xl glass-modal glow-blue p-6 sm:p-8 space-y-6 my-8 max-h-[90vh] overflow-y-auto"
            >
              
              {/* Close Button Anchor */}
              <button
                onClick={() => setActiveProduct(null)}
                id="btn-close-modal-upper"
                className="absolute top-4 right-4 p-2 rounded-lg bg-[#030611] text-gray-400 hover:text-white border border-white/10 transition-all hover:bg-white/5 cursor-pointer"
                title={t.closeModal || "Close"}
              >
                <X className="w-5 h-5" />
              </button>

              {/* Title & Classification Banner */}
              {(() => {
                const localized = getLocalizedProduct(activeProduct, language);
                return (
                  <>
                    <div className="border-b border-white/[0.08] pb-5 text-start">
                      <div className={`flex items-center space-x-2 rtl:space-x-reverse text-cyan-400 font-mono text-xs uppercase ${language === 'ar' ? 'tracking-normal' : 'tracking-widest'} font-bold mb-1`}>
                        <Briefcase className="w-3.5 h-3.5" />
                        <span>{t.engineeringSpec || "B2B Engineering Specification"}</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-display font-bold text-white leading-tight">
                        {localized.title}
                      </h3>
                      <p className="text-xs text-gray-400 mt-1.5 font-sans leading-relaxed">
                        {localized.tagline}
                      </p>
                    </div>

                    {/* Core Overview Block */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch text-start">
                      
                      {/* Visual block fallbacks */}
                      <div className="md:col-span-4 rounded-xl overflow-hidden bg-black/40 border border-white/5 flex items-center justify-center relative min-h-[140px] md:min-h-0">
                        <ImageWithFallback src={activeProduct.image} alt={localized.title} className="w-full h-full object-cover" />
                      </div>

                      {/* Structured details bullet indicators */}
                      <div className="md:col-span-8 flex flex-col justify-center space-y-3.5 bg-white/[0.01] p-4 rounded-xl border border-white/5">
                        <span className={`text-[10px] font-mono text-cyan-400 uppercase ${language === 'ar' ? 'tracking-normal' : 'tracking-widest'} font-semibold block`}>{t.summaryOverview || "SUMMARY DESCRIPTION"}</span>
                        <p className="text-xs text-gray-300 leading-relaxed font-sans mt-1">
                          {localized.overview}
                        </p>
                        
                        {/* Badges indicators row */}
                        <div className="flex flex-wrap gap-2 pt-2">
                          <span className="px-2.5 py-1 rounded bg-[#00d2ff]/10 text-[#00d2ff] font-mono text-[10px] font-semibold tracking-wider uppercase border border-[#00d2ff]/15">
                            {localized.origin}
                          </span>
                          <span className="px-2.5 py-1 rounded bg-black/40 text-gray-400 font-mono text-[10px] uppercase border border-white/5">
                            {t.modelLabel || "Model"}: {activeProduct.model}
                          </span>
                        </div>
                      </div>

                    </div>
                  </>
                );
              })()}

              {/* INTERACTIVE WIDGETS BASED ON SPECIFIC PRODUCT SELECTION */}
              
              {/* INTERACTIVE WIDGET Product 1: Acronyms Translator decoder */}
              {activeProduct.acronyms && (
                <div className="p-4 bg-cyan-950/20 border border-cyan-500/20 rounded-xl space-y-3 text-start animate-fade-in" id="optical-terminologies-decoding">
                  <h4 className={`text-xs font-mono font-bold ${language === 'ar' ? 'tracking-normal' : 'tracking-wider'} text-[#00d2ff] uppercase flex items-center space-x-1.5 rtl:space-x-reverse`}>
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    <span>{t.ledExplanationTitle === "Explanation:" ? "Optical Terminologies Decoded" : "فك رموز المصطلحات البصرية"}</span>
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs leading-relaxed">
                    {Object.entries(activeProduct.acronyms).map(([key, value]) => (
                      <li key={key} id={`acronym-${key.toLowerCase()}`} className="bg-black/30 p-2.5 rounded border border-white/5">
                        <strong className="text-white font-mono bg-cyan-500/10 px-1 py-0.5 rounded text-[11px] mr-1.5">{key}</strong> 
                        <span className="text-gray-400 text-[11px]">{value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* INTERACTIVE WIDGET Product 2: SFP Variants interactive Selector */}
              {activeProduct.variants && (() => {
                const locProduct = getLocalizedProduct(activeProduct, language);
                const currentVariant = locProduct.variants[selectedSFPVariantIndex] || activeProduct.variants[selectedSFPVariantIndex];
                return (
                  <div className="bg-[#0b111e] p-4.5 rounded-xl border border-white/10 space-y-4 text-start" id="sfp-variants-tab-interactive">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-white/5">
                      <div>
                        <h4 className={`text-xs font-mono font-bold ${language === 'ar' ? 'tracking-normal' : 'tracking-wider'} text-[#00d2ff] uppercase`}>
                          {language === 'ar' ? "خيارات Cisco SFP+ 10G المتوفرة" : "Cisco SFP+ 10G Available Variants"}
                        </h4>
                        <p className="text-[11px] text-gray-500">
                          {language === 'ar' ? "اختر خياراً لمحاكاة ضبط تمديدات الألياف البصرية." : "Select an option to simulate optical fiber link budget parameters."}
                        </p>
                      </div>
                      
                      {/* Interactive Dropdown */}
                      <div className="relative w-full sm:w-auto">
                        <select 
                          id="sfp-variants-dropdown"
                          value={selectedSFPVariantIndex}
                          onChange={(e) => setSelectedSFPVariantIndex(Number(e.target.value))}
                          className="w-full sm:w-64 bg-[#030611] border border-white/10 rounded px-2.5 py-1.5 text-xs text-white uppercase font-mono text-[11px] outline-none focus:border-[#00d2ff] text-start"
                        >
                          {locProduct.variants.map((v: any, index: number) => (
                            <option key={index} value={index} className="bg-slate-900 text-white font-mono uppercase text-xs">
                              {v.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Highlight current selected SFP variants details */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                      <div className="bg-black/40 p-3 rounded border border-white/5 text-center">
                        <span className="text-[9px] font-mono text-gray-500 uppercase block">
                          {language === 'ar' ? "نوع الألياف للتوصيل" : "Service Fiber Core"}
                        </span>
                        <span className="text-xs font-bold text-white block mt-1 font-mono uppercase">
                          {currentVariant.type}
                        </span>
                      </div>
                      <div className="bg-black/40 p-3 rounded border border-white/5 text-center">
                        <span className="text-[9px] font-mono text-gray-500 uppercase block">
                          {language === 'ar' ? "المدى والسرعة القصوى" : "Range & Transmission"}
                        </span>
                        <span className="text-xs font-bold text-white block mt-1 font-mono uppercase">
                          {currentVariant.range} @ 10G
                        </span>
                      </div>
                      <div className="bg-black/40 p-3 rounded border border-white/5 text-center">
                        <span className="text-[9px] font-mono text-gray-500 uppercase block">
                          {language === 'ar' ? "الطول الموجي للمرسل" : "Optical Wavelength"}
                        </span>
                        <span className="text-xs font-bold text-[#00d2ff] block mt-1 font-mono">
                          {currentVariant.wavelength}
                        </span>
                      </div>
                    </div>

                    <div className="p-3 bg-white/[0.02] rounded text-xs text-gray-400 font-sans border-l-2 rtl:border-l-0 rtl:border-r-2 border-cyan-400 pl-3 pr-3">
                      <strong className="text-white">
                        {language === 'ar' ? "البروتوكولات المتوافقة والمدعومة :" : "Supported Protocols:"}
                      </strong> {currentVariant.protocols}
                    </div>
                  </div>
                );
              })()}

              {/* INTERACTIVE WIDGET Product 3 & 4: Live Diagnostic LEDs simulator */}
              {activeProduct.ledLayout && (
                <div className="p-4 bg-[#0a101d] rounded-xl border border-[#00d2ff]/25 space-y-3.5 text-start" id="live-led-diagnostics-board">
                  <div className="flex items-center justify-between pb-2 border-b border-white/5">
                    <div>
                      <h4 className={`text-xs font-mono font-bold ${language === 'ar' ? 'tracking-normal' : 'tracking-wider'} text-[#00d2ff] uppercase flex items-center space-x-1.5 rtl:space-x-reverse`}>
                        <Activity className="w-4 h-4 text-[#00d2ff] animate-pulse" />
                        <span>{t.ledSimulation}</span>
                      </h4>
                      <p className="text-[10px] text-gray-500">
                        {language === 'ar' ? "اضغط على الصمامات لمحاكاة الأعطال المادية وتلقي فحص الحالة." : "Click on the diodes to toggle light indications and simulate connection faults."}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        // Randomize or reset states
                        setSimulatedLEDState(prev => {
                          const copy = { ...prev };
                          Object.keys(copy).forEach(k => {
                            copy[k] = !copy[k];
                          });
                          return copy;
                        });
                      }}
                      id="btn-simulateuer-led-scramble"
                      className="px-2 py-1 bg-white/5 hover:bg-white/10 rounded text-[9px] font-mono text-gray-300 transition-all border border-white/5 cursor-pointer"
                    >
                      {t.ledScramble}
                    </button>
                  </div>

                  {/* LED visual row */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-1">
                    {activeProduct.ledLayout.map((led, index) => {
                      const simpleLedKey = led.name.split(' ')[0];
                      const statusActive = simulatedLEDState[simpleLedKey] !== false;
                      return (
                        <button
                          key={index}
                          onClick={() => {
                            setSimulatedLEDState(prev => ({
                              ...prev,
                              [simpleLedKey]: !prev[simpleLedKey]
                            }));
                          }}
                          id={`led-simulate-p-${index}`}
                          className="bg-black/35 p-2.5 rounded border border-white/5 text-center flex flex-col items-center justify-between hover:border-white/10 select-none cursor-pointer"
                        >
                          <span className="text-[9px] font-mono text-gray-400 block break-words tracking-tight w-full leading-none mb-2">{led.name}</span>
                          
                          {/* Glowing Diode circle */}
                          <div className="relative flex items-center justify-center my-1.5">
                            <span 
                              className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${
                                statusActive ? 'animate-pulse' : 'opacity-25'
                              }`}
                              style={{ 
                                backgroundColor: statusActive ? led.activeColor : '#4b5563',
                                boxShadow: statusActive ? `0 0 12px ${led.activeColor}` : 'none'
                              }}
                            />
                          </div>

                          <span className={`text-[8px] font-mono ${language === 'ar' ? 'tracking-normal' : 'tracking-widest'} mt-1 block uppercase font-bold`} style={{ color: statusActive ? led.activeColor : '#4b5563'}}>
                            {statusActive ? t.ledStable : t.ledNoLink}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active detailed explanation block */}
                  <div className="p-3 bg-black/40 rounded text-[11px] text-gray-400 leading-relaxed font-sans text-start">
                    <span className="text-white font-semibold">{t.ledExplanationTitle}</span> {t.ledExplanationDesc}
                  </div>
                </div>
              )}

              {/* INTERACTIVE WIDGET Product 5: PoE Safety Checklist step sequencer */}
              {activeProduct.safetySteps && (
                <div className="bg-[#0b1120] p-4.5 rounded-xl border border-white/10 space-y-4 text-start" id="poe-safety-features-sequence">
                  <div>
                    <h4 className={`text-xs font-mono font-bold ${language === 'ar' ? 'tracking-normal' : 'tracking-wider'} text-yellow-400 uppercase`}>{t.poeSequencerTitle}</h4>
                    <p className="text-[11px] text-gray-500">{t.poeSequencerDesc}</p>
                  </div>

                  {/* Timeline sequence of safety steps */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
                    {activeProduct.safetySteps.map((step, index) => {
                      // Dynamic translation for the 4 steps
                      let dPhase = step.phase;
                      let dTitle = step.title;
                      let dDesc = step.desc;
                      
                      if (language === 'ar') {
                        if (index === 0) {
                          dPhase = "التحقق 1";
                          dTitle = "الكشف عن متطلبات PoE";
                          dDesc = "يرسل الحاقن تيار اختبار آمن ومحدود لتحليل مقاومة الطاقة للتحقق من أن الجهاز الطرفي معد للعمل بجهد PoE.";
                        } else if (index === 1) {
                          dPhase = "التصنيف 2";
                          dTitle = "تحديد تصنيف الاستهلاك";
                          dDesc = "يجري فحص ومصادقة سريعة لتصنيف الأجهزة وتعيين ميزانية الواط الدقيقة المطلوبة لتجنب زيادة التغذية.";
                        } else if (index === 2) {
                          dPhase = "التشغيل 3";
                          dTitle = "شحن ذكي بجهد 48 فولت";
                          dDesc = "يبدأ تزويد الطاقة النشطة بأمان وفعالية وبكامل الدقة لتصل إلى 15.4 واط عبر كابلات إيثرنت قياسية.";
                        } else if (index === 3) {
                          dPhase = "مؤشر الأمان 4";
                          dTitle = "حماية الأجهزة غير المتوافقة";
                          dDesc = "يتوقف الإمداد فور رصد انقطاع الاتصال أو عند وصل تجهيزات لا تتبع لـ PoE مما يحول دون حدوث شورت كهربائي للأجهزة.";
                        }
                      }

                      return (
                        <div 
                          key={index} 
                          id={`poe-safety-card-${index}`}
                          className="bg-black/40 p-3 rounded border border-white/5 relative flex flex-col justify-between text-start"
                        >
                          <div>
                            <span className={`text-[9px] font-mono text-cyan-400 ${language === 'ar' ? 'tracking-normal' : 'tracking-wider'} bg-cyan-950/40 border border-cyan-500/20 px-1.5 py-0.5 rounded uppercase block w-max mb-2`}>
                              {dPhase}
                            </span>
                            <h5 className={`text-[11px] font-bold text-white uppercase ${language === 'ar' ? 'tracking-normal' : 'tracking-wider'}`}>{dTitle}</h5>
                            <p className="text-[10px] text-gray-400 mt-1.5 leading-snug">{dDesc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="p-3 bg-yellow-500/5 rounded border border-yellow-500/20 text-xs text-yellow-300 font-sans leading-relaxed text-start">
                    ⚙️ <strong>{t.poeKeyAdvantage}</strong> {t.poeKeyAdvantageDesc}
                  </div>
                </div>
              )}

              {/* Advanced Technical Specs Table */}
              <div className="text-start" id="modal-specs-table-box">
                <span className={`text-xs font-mono ${language === 'ar' ? 'tracking-normal' : 'tracking-widest'} text-[#00d2ff] uppercase font-bold block mb-3`}>
                  {t.specsTitle}
                </span>
                
                <div className="overflow-x-auto rounded-xl border border-white/10">
                  <table className="w-full text-xs font-sans text-[#cbd5e1] text-start">
                    <thead>
                      <tr className="bg-white/[0.03] border-b border-white/[0.08] font-mono text-gray-400 text-start">
                        <th className="p-3 text-start">{t.tableHeaderParam}</th>
                        <th className="p-3 text-start">{t.tableHeaderVal}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.04]">
                      {Object.entries(getLocalizedProduct(activeProduct, language).specs).map(([key, value]: any) => (
                        <tr key={key} className="hover:bg-white/[0.01] transition-all">
                          <td className="p-3 font-semibold text-gray-300 text-start">{key}</td>
                          <td className="p-3 text-gray-100 font-mono text-[11px] text-start">{value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Modal footer CTAs with direct triggers */}
              <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
                
                <div className="text-start">
                  <p className="text-[11px] text-gray-500">{t.wholsalePricingTitle}</p>
                  <p className="text-xs text-white font-semibold">{t.wholsalePricingDesc}</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                  <button
                    onClick={() => {
                      addToQuote(activeProduct);
                      setActiveProduct(null); // Return to view catalog/cart
                    }}
                    id="btn-modal-add-to-cart"
                    className="px-5 h-11 rounded-lg bg-[#00d2ff] text-black font-semibold text-xs active:scale-95 transition-all text-center flex items-center justify-center space-x-1 rtl:space-x-reverse"
                  >
                    <ShoppingCart className="w-4 h-4 text-black" />
                    <span>{t.addToB2BQuote}</span>
                  </button>

                  <a
                    href="tel:0784864016"
                    id="btn-modal-call-direct"
                    className={`px-5 h-11 rounded-lg bg-gradient-to-r from-red-500/10 to-red-500/25 border border-red-500/40 text-white font-semibold text-xs transition-all ${language === 'ar' ? 'tracking-normal' : 'tracking-wide'} text-center flex items-center justify-center space-x-1.5 rtl:space-x-reverse`}
                  >
                    <Phone className="w-4 h-4 text-red-400" />
                    <span className="font-mono">{t.call} (0784864016)</span>
                  </a>
                </div>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- FLOATING B2B DEVIS DRAWER (QUOTE CART) --- */}
      <AnimatePresence>
        {isQuoteDrawerOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex ${language === 'ar' ? 'justify-start' : 'justify-end'}`}
            id="quote-cart-drawer-overlay"
          >
            {/* Drawer Body panel */}
            <motion.div 
              initial={{ x: language === 'ar' ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: language === 'ar' ? "-100%" : "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className={`w-full max-w-md bg-[#070c17] ${language === 'ar' ? 'border-r' : 'border-l'} border-white/10 h-full p-6 flex flex-col justify-between shadow-2xl relative`}
            >
              
              {/* Close trigger */}
              <button
                onClick={() => setIsQuoteDrawerOpen(false)}
                id="btn-close-drawer"
                className={`absolute top-4 ${language === 'ar' ? 'right-4' : 'left-4'} p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 cursor-pointer`}
                title={t.closeModal || "Close info card"}
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-6 flex-grow flex flex-col justify-start pt-8 text-start">
                
                {/* Header indicators */}
                <div className="border-b border-white/5 pb-4">
                  <h3 className="text-lg font-display font-bold text-white flex items-center space-x-2 rtl:space-x-reverse">
                    <ShoppingCart className="w-5 h-5 text-[#00d2ff]" />
                    <span>{t.drawerTitle}</span>
                  </h3>
                  <p className="text-xs text-gray-400 mt-1 font-sans">
                    {t.drawerSubtitle}
                  </p>
                </div>

                {/* Items collection list */}
                <div className="flex-grow overflow-y-auto space-y-4 max-h-[50vh] pr-1">
                  {(Object.values(quoteCart) as { product: Product; quantity: number }[]).length === 0 ? (
                    <div className="py-16 text-center text-gray-500 space-y-3" id="blank-cart-placeholder">
                      <ShoppingCart className="w-12 h-12 stroke-1 text-gray-600 block mx-auto" />
                      <p className="text-sm">{t.drawerEmpty}</p>
                      <button
                        onClick={() => {
                          setIsQuoteDrawerOpen(false);
                          scrollToCatalog();
                        }}
                        id="btn-drawer-discover-direct"
                        className="text-xs text-[#00d2ff] underline hover:text-white"
                      >
                        {t.drawerSelectEquipment}
                      </button>
                    </div>
                  ) : (
                    (Object.values(quoteCart) as { product: Product; quantity: number }[]).map((item) => {
                      const localizedItem = getLocalizedProduct(item.product, language);
                      return (
                        <div 
                          key={item.product.id} 
                          id={`drawer-item-block-${item.product.id}`}
                          className="p-3 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-between gap-3 hover:border-white/10"
                        >
                          
                          {/* Abstract compact image representation */}
                          <div className="w-12 h-12 rounded bg-black/30 flex-shrink-0 overflow-hidden border border-white/5">
                            <ImageWithFallback src={item.product.image} alt={localizedItem.title} className="w-full h-full" />
                          </div>

                          {/* Title and control triggers */}
                          <div className="flex-grow min-w-0 text-start">
                            <h4 className="text-xs font-bold text-white truncate font-display">{localizedItem.title}</h4>
                            <span className="text-[9px] font-mono text-gray-500 block uppercase tracking-wider">{item.product.model}</span>
                            
                            {/* Quantity selector logic */}
                            <div className="flex items-center space-x-2.5 rtl:space-x-reverse mt-2">
                              <button
                                onClick={() => updateQuantity(item.product.id, -1)}
                                id={`btn-drawer-minus-${item.product.id}`}
                                className="w-5 h-5 rounded-md bg-white/5 hover:bg-white/15 text-gray-400 hover:text-white flex items-center justify-center border border-white/5 cursor-pointer text-xs"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs text-white font-mono font-bold w-4 text-center">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.product.id, 1)}
                                id={`btn-drawer-plus-${item.product.id}`}
                                className="w-5 h-5 rounded-md bg-white/5 hover:bg-white/15 text-gray-400 hover:text-white flex items-center justify-center border border-white/5 cursor-pointer text-xs"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>

                          {/* Direct delete button */}
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            id={`btn-drawer-trash-${item.product.id}`}
                            className="p-2 text-gray-500 hover:text-red-400 transition-colors"
                            title="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>

                        </div>
                      );
                    })
                  )}
                </div>

                {/* Estimate or currency simulation block */}
                {Object.values(quoteCart).length > 0 && (
                  <div className="p-3.5 bg-cyan-950/20 border border-cyan-500/15 rounded-xl text-start" id="simulated-pricing-algerian-dinar">
                    <span className={`text-[9px] font-mono text-cyan-400 ${language === 'ar' ? 'tracking-normal' : 'tracking-wider'} uppercase block`}>{t.drawerEstimatedTitle}</span>
                    <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">
                      {t.drawerEstimatedDesc}
                    </p>
                    <div className="flex items-center justify-between border-t border-white/5 pt-2 mt-2">
                      <span className="text-xs font-bold text-white font-display">{t.drawerAssignedEngineer}</span>
                      <span className={`text-xs text-[#00d2ff] font-mono ${language === 'ar' ? 'tracking-normal' : 'tracking-widest'}`}>{t.drawerRefName}</span>
                    </div>
                  </div>
                )}

              </div>

              {/* Action layout CTA inside drawer */}
              <div className="border-t border-white/10 pt-4 mt-4 space-y-3">
                <button
                  disabled={Object.values(quoteCart).length === 0}
                  onClick={handleSendWhatsApp}
                  id="drawer-send-whatsapp-trigger"
                  className="w-full py-3 rounded-lg bg-gradient-to-r from-emerald-500 to-emerald-600 hover:opacity-90 disabled:opacity-30 disabled:cursor-not-allowed text-black font-semibold text-xs flex items-center justify-center space-x-1.5 rtl:space-x-reverse transition-all cursor-pointer"
                >
                  <Smartphone className="w-4 h-4 text-black" />
                  <span>{t.drawerWhatsApp}</span>
                </button>

                <button
                  onClick={() => {
                    setIsQuoteDrawerOpen(false);
                    const el = document.getElementById('devis-b2b-form-element');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  disabled={Object.values(quoteCart).length === 0}
                  id="drawer-go-form-trigger"
                  className="w-full py-3 rounded-lg bg-[#111827] hover:bg-slate-900 disabled:opacity-30 disabled:cursor-not-allowed text-white font-semibold text-xs border border-white/5 text-center block transition-all cursor-pointer"
                >
                  {t.drawerSubmitForm}
                </button>

                <button
                  onClick={() => setIsQuoteDrawerOpen(false)}
                  id="drawer-continue-shopping-trigger"
                  className="w-full py-2 text-xs text-gray-500 hover:text-white transition-all text-center block cursor-pointer"
                >
                  {t.drawerReturn}
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
