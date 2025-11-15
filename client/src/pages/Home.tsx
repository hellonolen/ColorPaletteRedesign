import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sparkles, Download, Copy, Save, Upload, Zap } from "lucide-react";

const Home: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [currentActivityIndex, setCurrentActivityIndex] = useState(0);
  const [selectedVibe, setSelectedVibe] = useState("Modern SaaS");
  const [prompt, setPrompt] = useState("");
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [showAnalysisModal, setShowAnalysisModal] = useState(false);
  const [showTemplatesModal, setShowTemplatesModal] = useState(false);
  const [showSavedThemesModal, setShowSavedThemesModal] = useState(false);
  const [apiKeys, setApiKeys] = useState({
    anthropic: "",
    openai: "",
    google: "",
  });
  const [selectedProvider, setSelectedProvider] = useState<"anthropic" | "openai" | "google">("anthropic");
  const [uploadedScreenshot, setUploadedScreenshot] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState("");
  const [codeFormat, setCodeFormat] = useState<"tailwind" | "css" | "css-in-js" | "styled-components">("tailwind");
  const [themeName, setThemeName] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const activities = [
    "Sarah transformed her SaaS dashboard",
    "Mike generated a Clean Finance theme",
    "Alex applied a Modern SaaS look",
    "Jordan created a Creator Studio theme",
    "Taylor refreshed their app's design",
    "Casey downloaded theme files",
  ];

  const vibeDetails = {
    "Modern SaaS": {
      colors: { primary: "#6366F1", accent: "#F8F9FA", text: "#0F172A" },
      gradient: "from-indigo-500 to-indigo-600",
      formula: "Monochromatic indigo + neutrals",
      description: "Clean, professional, tech-forward"
    },
    "Luxury Wellness": {
      colors: { primary: "#7C3AED", accent: "#EC4899", text: "#1F2937" },
      gradient: "from-purple-500 to-pink-500",
      formula: "Analogous purple/pink",
      description: "Sophisticated, premium, creative"
    },
    "Clean Finance": {
      colors: { primary: "#1E40AF", accent: "#F8FAFC", text: "#111827" },
      gradient: "from-blue-800 to-blue-900",
      formula: "Monochromatic navy + neutrals",
      description: "Trustworthy, stable, data-focused"
    },
    "Creator Studio": {
      colors: { primary: "#8B5CF6", accent: "#EC4899", text: "#1F2937" },
      gradient: "from-violet-500 to-fuchsia-500",
      formula: "Analogous purple/pink",
      description: "Bold, creative, expressive"
    },
    "Calm Dashboard": {
      colors: { primary: "#0EA5E9", accent: "#F1F5F9", text: "#0F172A" },
      gradient: "from-cyan-500 to-sky-500",
      formula: "Monochromatic cyan + neutrals",
      description: "Serene, organized, clarity-focused"
    },
    "Minimal Black": {
      colors: { primary: "#2D3748", accent: "#E2E8F0", text: "#1A202C" },
      gradient: "from-gray-700 to-gray-800",
      formula: "Achromatic + single accent",
      description: "Ultra-clean, modern, timeless"
    },
    "Bold Tech": {
      colors: { primary: "#0066FF", accent: "#FF6B35", text: "#1A1A1A" },
      gradient: "from-blue-600 to-orange-500",
      formula: "Complementary blue/orange",
      description: "High-energy, modern, attention-grabbing"
    },
    "Elegant Minimal": {
      colors: { primary: "#2D3748", accent: "#E2E8F0", text: "#1A202C" },
      gradient: "from-slate-700 to-slate-600",
      formula: "Monochromatic gray + accent",
      description: "Sophisticated, understated, timeless"
    },
    "Nature Organic": {
      colors: { primary: "#2F855A", accent: "#68D391", text: "#1C4532" },
      gradient: "from-green-700 to-green-500",
      formula: "Analogous greens",
      description: "Fresh, natural, calming"
    },
    "Vibrant Creative": {
      colors: { primary: "#6366F1", accent: "#10B981", text: "#1F2937" },
      gradient: "from-indigo-500 to-emerald-500",
      formula: "Complementary indigo/emerald",
      description: "Energetic, playful, dynamic"
    },
    "Corporate Trust": {
      colors: { primary: "#1E3A8A", accent: "#DBEAFE", text: "#0F172A" },
      gradient: "from-blue-900 to-blue-700",
      formula: "Monochromatic blue + cool neutrals",
      description: "Authoritative, reliable, professional"
    },
    "Soft Pastel": {
      colors: { primary: "#A78BFA", accent: "#C4B5FD", text: "#4C1D95" },
      gradient: "from-purple-400 to-purple-300",
      formula: "Analogous pastels",
      description: "Gentle, approachable, friendly"
    }
  };

  const saveApiKeyMutation = trpc.saveApiKey.useMutation();
  const analyzeScreenshotMutation = trpc.analyzeScreenshot.useMutation();
  const generateCodeMutation = trpc.generateCode.useMutation();
  const generateDownloadMutation = trpc.generateDownloadPackage.useMutation();
  const saveThemeMutation = trpc.saveTheme.useMutation();
  const { data: savedThemes } = trpc.getThemes.useQuery();
  const { data: promptTemplates } = trpc.getPromptTemplates.useQuery();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentActivityIndex((prev) => (prev + 1) % activities.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const details = vibeDetails[selectedVibe as keyof typeof vibeDetails];
    const generatedPrompt = `You are a front-end design expert. Transform my existing web application to use the "${selectedVibe}" visual theme following strict design principles.

**Theme Overview:**
${details.description}

**Color Palette (${details.formula}):**
- Primary: ${details.colors.primary}
- Accent: ${details.colors.accent}
- Text: ${details.colors.text}

**Design System Requirements:**

1. **Spacing & Layout Discipline:**
   - Fixed spacing scale: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px
   - Never use random padding or eyeballed spacing
   - Component padding: 16-24px
   - Section gaps: 32-48px
   - Inline spacing: 8-12px

2. **Typography Hierarchy:**
   - Font families: 1-2 maximum
   - Size scale: 12px, 14px, 16px, 20px, 24px, 32px, 48px
   - Body text: 14-16px with line-height 1.5
   - Headings: 24-32px with line-height 1.2
   - Font weights: 400 (body), 500 (labels), 600-700 (headings)

3. **Color Hierarchy:**
   - Use primary color for main actions and key UI elements
   - Use accent color for secondary actions and success states
   - Use neutrals for backgrounds and text
   - Avoid excessive gradients
   - Maintain WCAG AA contrast minimum

4. **Component System:**
   - Border radius: 8px, 12px (not larger)
   - Shadows: subtle only (sm for cards, md for dropdowns)
   - Buttons: 8-12px radius, clear hover states
   - Cards: minimal borders, restrained shadows

Apply these principles consistently across all components.`;
    setPrompt(generatedPrompt);
  }, [selectedVibe]);

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(prompt);
    toast.success("Prompt copied to clipboard!");
  };

  const handleSaveApiKey = async (provider: "anthropic" | "openai" | "google") => {
    try {
      await saveApiKeyMutation.mutateAsync({
        provider,
        apiKey: apiKeys[provider],
      });
      toast.success(`${provider} API key saved!`);
    } catch (error) {
      toast.error("Failed to save API key");
    }
  };

  const handleScreenshotUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedScreenshot(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyzeScreenshot = async () => {
    if (!uploadedScreenshot) {
      toast.error("Please upload a screenshot first");
      return;
    }
    try {
      const result = await analyzeScreenshotMutation.mutateAsync({
        imageData: uploadedScreenshot,
        provider: selectedProvider,
      });
      setAnalysis(result.analysis);
      setShowAnalysisModal(true);
      toast.success("Analysis complete!");
    } catch (error) {
      toast.error("Failed to analyze screenshot. Check your API key.");
    }
  };

  const handleGenerateCode = async () => {
    try {
      const result = await generateCodeMutation.mutateAsync({
        vibe: selectedVibe,
        colors: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors,
        format: codeFormat,
      });
      navigator.clipboard.writeText(result.code);
      toast.success(`${codeFormat} code copied to clipboard!`);
    } catch (error) {
      toast.error("Failed to generate code");
    }
  };

  const handleDownloadPackage = async () => {
    try {
      const result = await generateDownloadMutation.mutateAsync({
        vibe: selectedVibe,
        colors: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors,
      });
      const link = document.createElement("a");
      link.href = `data:application/zip;base64,${result.zipData}`;
      link.download = `${selectedVibe.toLowerCase().replace(/\s+/g, "-")}-theme.zip`;
      link.click();
      toast.success("Theme package downloaded!");
    } catch (error) {
      toast.error("Failed to generate download package");
    }
  };

  const handleSaveTheme = async () => {
    if (!themeName) {
      toast.error("Please enter a theme name");
      return;
    }
    try {
      await saveThemeMutation.mutateAsync({
        name: themeName,
        vibe: selectedVibe,
        colors: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors,
        prompt,
        screenshot: uploadedScreenshot || undefined,
      });
      toast.success("Theme saved!");
      setThemeName("");
    } catch (error) {
      toast.error("Failed to save theme");
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Animated gradient mesh background */}
      <div className="gradient-mesh" />

      {/* Hero Header */}
      <header className="relative z-10 glass border-b border-white/20 px-6 py-4">
        <div className="max-w-[1800px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-black text-xl shadow-premium glow-primary">
              T
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight gradient-text">
                Theme Refactor Studio
              </h1>
              <p className="text-sm text-muted-foreground font-medium">Transform your app's design without touching code</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={() => setShowApiKeyModal(true)} className="glass border-white/30">
              <Zap className="w-4 h-4 mr-2" />
              API Keys
            </Button>
            <Button variant="outline" size="sm" onClick={() => setShowSavedThemesModal(true)} className="glass border-white/30">
              <Save className="w-4 h-4 mr-2" />
              Saved Themes
            </Button>
          </div>
        </div>
      </header>

      {/* Social Proof Ticker */}
      <div className="relative z-10 glass border-b border-white/20 px-6 py-3">
        <div className="max-w-[1800px] mx-auto flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 glow-accent"></span>
            </span>
            <span className="text-sm font-bold text-emerald-600">Live</span>
          </div>
          <span 
            key={currentActivityIndex}
            className="text-sm font-semibold text-foreground animate-in fade-in slide-in-from-bottom-2 duration-500"
          >
            {activities[currentActivityIndex]}
          </span>
        </div>
      </div>

      {/* Main Content - Full Width Hero Comparison */}
      <div className="flex-1 flex flex-col lg:flex-row relative z-10">
        {/* Left Sidebar - Compact */}
        <aside className="w-full lg:w-80 xl:w-96 glass border-r border-white/20 flex flex-col">
          <div className="px-6 py-5 border-b border-white/20">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-black text-foreground">Create Theme</h2>
            </div>
            <p className="text-sm text-muted-foreground">Three quick steps. Built for non-designers.</p>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
            {/* Step 1 */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-bold text-foreground">1. Upload Screenshot</label>
                <span className="text-xs text-primary font-bold uppercase tracking-wider">Optional</span>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1 glass border-white/30"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleScreenshotUpload}
                />
                {uploadedScreenshot && (
                  <Button 
                    variant="default" 
                    size="sm"
                    onClick={handleAnalyzeScreenshot}
                    disabled={analyzeScreenshotMutation.isPending}
                    className="glow-primary"
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Analyze
                  </Button>
                )}
              </div>
            </div>

            {/* Step 2 - Vibe Selection with Visual Preview */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-foreground">2. Choose Your Vibe</label>
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(vibeDetails).map(([vibe, details]) => (
                  <button
                    key={vibe}
                    onClick={() => setSelectedVibe(vibe)}
                    className={`group relative rounded-xl overflow-hidden transition-all duration-300 ${
                      selectedVibe === vibe
                        ? "ring-2 ring-primary shadow-premium-lg scale-[1.02] glow-primary"
                        : "hover:scale-[1.01] shadow-premium hover:shadow-premium-lg"
                    }`}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${details.gradient} opacity-90`} />
                    <div className="relative p-4 text-left">
                      <div className="font-bold text-white text-sm mb-1 drop-shadow-lg">{vibe}</div>
                      <div className="text-xs text-white/90 font-medium drop-shadow">{details.description}</div>
                    </div>
                    {selectedVibe === vibe && (
                      <div className="absolute top-2 right-2">
                        <Sparkles className="w-5 h-5 text-white drop-shadow-lg animate-pulse-glow" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3 */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-foreground">3. Focus Areas</label>
              <div className="space-y-2.5">
                <label className="flex items-center gap-3 text-sm font-medium text-foreground cursor-pointer group">
                  <input type="checkbox" className="rounded w-4 h-4 border-2" defaultChecked />
                  <span className="group-hover:text-primary transition-colors">Keep layout, refresh visuals only</span>
                </label>
                <label className="flex items-center gap-3 text-sm font-medium text-foreground cursor-pointer group">
                  <input type="checkbox" className="rounded w-4 h-4 border-2" defaultChecked />
                  <span className="group-hover:text-primary transition-colors">Make cleaner and easier to read</span>
                </label>
                <label className="flex items-center gap-3 text-sm font-medium text-foreground cursor-pointer group">
                  <input type="checkbox" className="rounded w-4 h-4 border-2" />
                  <span className="group-hover:text-primary transition-colors">Add premium feel</span>
                </label>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-4 border-t border-white/20">
              <Button className="w-full h-12 text-base font-bold shadow-premium-lg glow-primary hover:scale-[1.02] transition-all">
                <Sparkles className="w-5 h-5 mr-2" />
                Generate Theme
              </Button>
            </div>
          </div>
        </aside>

        {/* Center - Dramatic Hero Comparison Slider */}
        <main className="flex-1 flex flex-col p-6 gap-6">
          {/* Hero Comparison */}
          <section className="flex-1 min-h-[600px] rounded-3xl overflow-hidden shadow-premium-lg relative group">
            <div 
              className="h-full relative cursor-ew-resize"
              onMouseDown={handleMouseDown}
              onMouseUp={handleMouseUp}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseUp}
            >
              {/* Before */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100">
                <div className="flex h-full">
                  <div className="w-56 border-r border-gray-300 bg-gray-200 p-5 flex flex-col">
                    <div className="mb-6">
                      <div className="w-10 h-10 rounded-lg bg-gray-400 mb-5" />
                      <div className="text-xs uppercase text-gray-600 font-bold mb-4">Navigation</div>
                    </div>
                    <div className="space-y-2">
                      {["Dashboard", "Analytics", "Reports", "Settings"].map((item, i) => (
                        <div
                          key={item}
                          className={`px-4 py-2.5 text-sm rounded ${
                            i === 0 ? "bg-gray-400 text-white font-semibold" : "text-gray-700"
                          }`}
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex-1 p-8 space-y-6 overflow-auto">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-2xl font-bold text-gray-900">Dashboard Overview</div>
                        <div className="text-sm text-gray-500 mt-1">Last updated 2 hours ago</div>
                      </div>
                      <button className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg">Export</button>
                    </div>

                    <div className="grid grid-cols-3 gap-5">
                      {[
                        { label: 'Total Users', value: '12,543', change: '+12%' },
                        { label: 'Revenue', value: '$45,231', change: '+8%' },
                        { label: 'Conversion', value: '3.24%', change: '-2%' }
                      ].map((stat, i) => (
                        <div key={i} className="bg-white border border-gray-200 rounded-xl p-5">
                          <div className="text-xs text-gray-500 font-medium mb-2">{stat.label}</div>
                          <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                          <div className="text-sm text-gray-600">{stat.change}</div>
                        </div>
                      ))}
                    </div>

                    <div className="bg-white border border-gray-200 rounded-xl p-6">
                      <div className="text-base font-semibold text-gray-900 mb-4">Activity Chart</div>
                      <div className="h-32 bg-gray-100 rounded-lg flex items-end justify-around p-4 gap-2">
                        {[40, 65, 45, 80, 55, 70, 60].map((height, i) => (
                          <div key={i} className="flex-1 bg-blue-400 rounded-t-lg" style={{ height: `${height}%` }} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* After - Dynamic */}
              <div 
                className="absolute inset-0 transition-all duration-300"
                style={{ 
                  clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
                  background: `linear-gradient(135deg, ${vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.accent} 0%, ${vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.accent}dd 100%)`
                }}
              >
                <div className="flex h-full">
                  <div className="w-56 border-r border-white/20 glass p-5 flex flex-col shadow-premium">
                    <div className="mb-6">
                      <div 
                        className="w-10 h-10 rounded-2xl shadow-premium mb-5 glow-primary transition-colors duration-300" 
                        style={{ backgroundColor: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.primary }}
                      />
                      <div className="text-xs uppercase tracking-wider text-gray-500 font-bold mb-4">Navigation</div>
                    </div>
                    <div className="space-y-2">
                      {[
                        { name: "Dashboard", icon: "◆" },
                        { name: "Analytics", icon: "◇" },
                        { name: "Reports", icon: "○" },
                        { name: "Settings", icon: "△" }
                      ].map((item, i) => (
                        <div
                          key={item.name}
                          className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300"
                          style={i === 0 ? {
                            backgroundColor: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.primary,
                            color: 'white',
                            boxShadow: `0 0 20px ${vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.primary}40`
                          } : {
                            color: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.text + '99'
                          }}
                        >
                          <span>{item.icon}</span>
                          <span>{item.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex-1 p-8 space-y-6 overflow-auto">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Analytics Dashboard</div>
                        <div 
                          className="text-4xl font-black tracking-tight transition-colors duration-300"
                          style={{ color: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.text }}
                        >
                          Performance Overview
                        </div>
                        <div className="text-sm text-gray-500 font-medium mt-2">Updated moments ago</div>
                      </div>
                      <button 
                        className="px-6 py-3 text-white text-sm font-bold rounded-xl shadow-premium-lg hover:scale-105 transition-all duration-300"
                        style={{ 
                          backgroundColor: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.primary,
                          boxShadow: `0 0 30px ${vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.primary}40`
                        }}
                      >
                        Export Data
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-5">
                      {[
                        { label: 'Total Users', value: '12,543', subtitle: '+12% vs last month', icon: '◆' },
                        { label: 'Revenue', value: '$45,231', subtitle: '+8% growth', icon: '◇' },
                        { label: 'Conversion', value: '3.24%', subtitle: 'Above target', icon: '○' }
                      ].map((stat, i) => (
                        <div key={i} className="glass border-white/30 rounded-2xl p-6 shadow-premium hover:shadow-premium-lg hover:scale-[1.02] transition-all">
                          <div className="flex items-start justify-between mb-4">
                            <div className="text-xs uppercase tracking-wider text-gray-500 font-bold">{stat.label}</div>
                            <span 
                              className="text-2xl transition-colors duration-300" 
                              style={{ color: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.primary }}
                            >
                              {stat.icon}
                            </span>
                          </div>
                          <div 
                            className="text-4xl font-black mb-2 transition-colors duration-300"
                            style={{ color: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.text }}
                          >
                            {stat.value}
                          </div>
                          <div className="text-sm text-gray-500 font-semibold">{stat.subtitle}</div>
                        </div>
                      ))}
                    </div>

                    <div className="glass border-white/30 rounded-2xl p-6 shadow-premium">
                      <div className="flex items-center justify-between mb-5">
                        <div>
                          <div 
                            className="text-lg font-black transition-colors duration-300"
                            style={{ color: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.text }}
                          >
                            Weekly Activity
                          </div>
                          <div className="text-sm text-gray-500 font-medium">Last 7 days performance</div>
                        </div>
                      </div>
                      <div className="h-36 flex items-end justify-around gap-3">
                        {[
                          { h1: 45, h2: 30 },
                          { h1: 70, h2: 45 },
                          { h1: 55, h2: 60 },
                          { h1: 85, h2: 40 },
                          { h1: 65, h2: 55 },
                          { h1: 80, h2: 50 },
                          { h1: 75, h2: 65 }
                        ].map((bar, i) => (
                          <div key={i} className="flex-1 flex flex-col gap-2 items-center">
                            <div 
                              className="w-full rounded-t-xl shadow-premium transition-all duration-300 hover:scale-105" 
                              style={{ 
                                height: `${bar.h1}%`,
                                backgroundColor: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.primary,
                                boxShadow: `0 0 20px ${vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.primary}40`
                              }} 
                            />
                            <div 
                              className="w-full rounded-t-xl shadow-premium transition-all duration-300 hover:scale-105" 
                              style={{ 
                                height: `${bar.h2}%`,
                                backgroundColor: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.accent
                              }} 
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Slider Handle - Dramatic */}
              <div 
                className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-accent shadow-premium-lg animate-pulse-glow"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-full shadow-premium-lg flex items-center justify-center text-white font-black text-xl border-4 border-white glow-primary animate-float">
                  ⟷
                </div>
              </div>
            </div>

            {/* Comparison Labels */}
            <div className="absolute bottom-6 left-0 right-0 flex justify-between px-8 pointer-events-none">
              <div className="glass border-white/30 px-6 py-3 rounded-full shadow-premium">
                <span className="text-sm font-bold text-gray-600">Before</span>
              </div>
              <div className="glass border-white/30 px-6 py-3 rounded-full shadow-premium glow-primary">
                <span className="text-sm font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">After</span>
              </div>
            </div>
          </section>

          {/* Bottom Controls Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Key Colors */}
            <div className="glass border-white/30 rounded-2xl p-5 shadow-premium">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Key Colors</span>
                <span className="text-xs text-primary font-bold">{selectedVibe}</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {Object.entries(vibeDetails[selectedVibe as keyof typeof vibeDetails].colors).map(([label, color]) => (
                  <div key={label} className="glass border-white/30 rounded-xl p-3 space-y-2 hover:scale-105 transition-all">
                    <div 
                      className="w-full h-12 rounded-lg border-2 border-white shadow-premium" 
                      style={{ backgroundColor: color }}
                    />
                    <div className="text-xs font-bold text-foreground capitalize">{label}</div>
                    <div className="text-[10px] font-mono text-muted-foreground">{color}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="glass border-white/30 rounded-2xl p-5 shadow-premium space-y-3">
              <div className="text-xs uppercase tracking-wider text-muted-foreground font-bold mb-3">Export Options</div>
              <Select value={codeFormat} onValueChange={(v: any) => setCodeFormat(v)}>
                <SelectTrigger className="glass border-white/30">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tailwind">Tailwind CSS</SelectItem>
                  <SelectItem value="css">Vanilla CSS</SelectItem>
                  <SelectItem value="css-in-js">CSS-in-JS</SelectItem>
                  <SelectItem value="styled-components">Styled Components</SelectItem>
                </SelectContent>
              </Select>
              <Button 
                variant="outline" 
                className="w-full glass border-white/30" 
                size="sm"
                onClick={handleGenerateCode}
                disabled={generateCodeMutation.isPending}
              >
                <Copy className="w-4 h-4 mr-2" />
                Generate & Copy Code
              </Button>
              <Button 
                variant="default" 
                className="w-full shadow-premium glow-primary" 
                size="sm"
                onClick={handleDownloadPackage}
                disabled={generateDownloadMutation.isPending}
              >
                <Download className="w-4 h-4 mr-2" />
                Download Package
              </Button>
            </div>

            {/* Save Theme */}
            <div className="glass border-white/30 rounded-2xl p-5 shadow-premium space-y-3">
              <div className="text-xs uppercase tracking-wider text-muted-foreground font-bold mb-3">Save Theme</div>
              <Input 
                placeholder="Theme name (e.g., My SaaS Theme)"
                value={themeName}
                onChange={(e) => setThemeName(e.target.value)}
                className="glass border-white/30"
              />
              <Button 
                variant="default" 
                className="w-full shadow-premium glow-primary" 
                size="sm"
                onClick={handleSaveTheme}
                disabled={saveThemeMutation.isPending}
              >
                <Save className="w-4 h-4 mr-2" />
                Save Theme
              </Button>
              <div className="text-xs text-muted-foreground text-center">
                {prompt.length} characters • ~{Math.ceil(prompt.length / 4)} tokens
              </div>
            </div>
          </div>

          {/* Prompt Section */}
          <div className="glass border-white/30 rounded-2xl p-5 shadow-premium">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Custom Prompt</span>
              <Button variant="ghost" size="sm" onClick={handleCopyPrompt} className="hover:bg-white/50">
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
            <textarea
              className="w-full h-48 text-xs font-mono rounded-xl glass border-white/30 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
          </div>
        </main>
      </div>

      {/* Modals */}
      <Dialog open={showApiKeyModal} onOpenChange={setShowApiKeyModal}>
        <DialogContent className="glass border-white/30">
          <DialogHeader>
            <DialogTitle>Configure API Keys</DialogTitle>
            <DialogDescription>
              Add your AI provider API keys to enable analysis features.
            </DialogDescription>
          </DialogHeader>
          <Tabs defaultValue="anthropic">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="anthropic">Claude</TabsTrigger>
              <TabsTrigger value="openai">ChatGPT</TabsTrigger>
              <TabsTrigger value="google">Gemini</TabsTrigger>
            </TabsList>
            <TabsContent value="anthropic" className="space-y-3">
              <div>
                <Label>Anthropic API Key</Label>
                <Input 
                  type="password"
                  placeholder="sk-ant-..."
                  value={apiKeys.anthropic}
                  onChange={(e) => setApiKeys({...apiKeys, anthropic: e.target.value})}
                  className="glass border-white/30"
                />
              </div>
              <Button onClick={() => handleSaveApiKey("anthropic")} className="glow-primary">Save Key</Button>
            </TabsContent>
            <TabsContent value="openai" className="space-y-3">
              <div>
                <Label>OpenAI API Key</Label>
                <Input 
                  type="password"
                  placeholder="sk-..."
                  value={apiKeys.openai}
                  onChange={(e) => setApiKeys({...apiKeys, openai: e.target.value})}
                  className="glass border-white/30"
                />
              </div>
              <Button onClick={() => handleSaveApiKey("openai")} className="glow-primary">Save Key</Button>
            </TabsContent>
            <TabsContent value="google" className="space-y-3">
              <div>
                <Label>Google AI API Key</Label>
                <Input 
                  type="password"
                  placeholder="AIza..."
                  value={apiKeys.google}
                  onChange={(e) => setApiKeys({...apiKeys, google: e.target.value})}
                  className="glass border-white/30"
                />
              </div>
              <Button onClick={() => handleSaveApiKey("google")} className="glow-primary">Save Key</Button>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>

      <Dialog open={showAnalysisModal} onOpenChange={setShowAnalysisModal}>
        <DialogContent className="glass border-white/30">
          <DialogHeader>
            <DialogTitle>Screenshot Analysis</DialogTitle>
          </DialogHeader>
          <div className="prose prose-sm max-w-none">
            <p className="whitespace-pre-wrap">{analysis}</p>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showSavedThemesModal} onOpenChange={setShowSavedThemesModal}>
        <DialogContent className="glass border-white/30">
          <DialogHeader>
            <DialogTitle>Your Saved Themes</DialogTitle>
          </DialogHeader>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {savedThemes && savedThemes.length > 0 ? (
              savedThemes.map((theme) => (
                <div key={theme.id} className="glass border-white/30 rounded-xl p-4 shadow-premium">
                  <div className="font-bold text-lg">{theme.name}</div>
                  <div className="text-sm text-muted-foreground mb-3">{theme.vibe}</div>
                  <div className="flex gap-2">
                    {Object.entries(JSON.parse(theme.colors)).map(([key, color]) => (
                      <div 
                        key={key}
                        className="w-8 h-8 rounded-lg border-2 border-white shadow-premium" 
                        style={{ backgroundColor: color as string }}
                      />
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground text-center py-12">No saved themes yet</p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Home;
