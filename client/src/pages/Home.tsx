import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const Home: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [currentActivityIndex, setCurrentActivityIndex] = useState(0);
  const [selectedVibe, setSelectedVibe] = useState("Modern SaaS");
  const [prompt, setPrompt] = useState("");

  const activities = [
    "Sarah transformed her SaaS dashboard 2 minutes ago",
    "Mike generated a Clean Finance theme just now",
    "Alex applied a Modern SaaS look 5 minutes ago",
    "Jordan created a Creator Studio theme 3 minutes ago",
    "Taylor refreshed their app's design 1 minute ago",
    "Casey downloaded theme files 4 minutes ago",
  ];

  const vibeDetails = {
    "Modern SaaS": {
      colors: { primary: "#5B6FD8", accent: "#F8F9FA", text: "#1F2937" },
      formula: "Monochromatic blue + neutrals",
      description: "Clean, professional, tech-forward with desaturated blue and generous white space"
    },
    "Luxury Wellness": {
      colors: { primary: "#7C3AED", accent: "#EC4899", text: "#1F2937" },
      formula: "Analogous purple/pink + neutral",
      description: "Sophisticated, premium, creative with purple tones and refined spacing"
    },
    "Clean Finance": {
      colors: { primary: "#1E40AF", accent: "#F8FAFC", text: "#111827" },
      formula: "Monochromatic navy + neutrals",
      description: "Trustworthy, stable, data-focused with deep blues and structured layouts"
    },
    "Creator Studio": {
      colors: { primary: "#8B5CF6", accent: "#EC4899", text: "#1F2937" },
      formula: "Analogous purple/pink",
      description: "Bold, creative, expressive with vibrant purple tones"
    },
    "Calm Dashboard": {
      colors: { primary: "#0EA5E9", accent: "#F1F5F9", text: "#0F172A" },
      formula: "Monochromatic cyan + neutrals",
      description: "Serene, organized, clarity-focused with soft blues and minimal visual noise"
    },
    "Minimal Black": {
      colors: { primary: "#2D3748", accent: "#E2E8F0", text: "#1A202C" },
      formula: "Achromatic + single accent",
      description: "Ultra-clean, modern, timeless with maximum contrast"
    },
    "Bold Tech": {
      colors: { primary: "#0066FF", accent: "#FF6B35", text: "#1A1A1A" },
      formula: "Complementary blue/orange",
      description: "High-energy, modern, attention-grabbing with bold complementary contrast"
    },
    "Elegant Minimal": {
      colors: { primary: "#2D3748", accent: "#E2E8F0", text: "#1A202C" },
      formula: "Monochromatic gray + accent",
      description: "Sophisticated, understated, timeless with refined neutral palette"
    },
    "Nature Organic": {
      colors: { primary: "#2F855A", accent: "#68D391", text: "#1C4532" },
      formula: "Analogous greens",
      description: "Fresh, natural, calming with harmonious green tones"
    },
    "Vibrant Creative": {
      colors: { primary: "#6366F1", accent: "#10B981", text: "#1F2937" },
      formula: "Complementary indigo/emerald",
      description: "Energetic, playful, dynamic with balanced complementary harmony"
    },
    "Corporate Trust": {
      colors: { primary: "#1E3A8A", accent: "#DBEAFE", text: "#0F172A" },
      formula: "Monochromatic blue + cool neutrals",
      description: "Authoritative, reliable, professional with traditional corporate blues"
    },
    "Soft Pastel": {
      colors: { primary: "#A78BFA", accent: "#C4B5FD", text: "#4C1D95" },
      formula: "Analogous pastels",
      description: "Gentle, approachable, friendly with soft harmonious pastels"
    }
  };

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
   - Inputs: 8px radius, clear focus rings

5. **Visual Refinement:**
   - Reduce bulkiness: use generous whitespace
   - Avoid over-decoration
   - Let content breathe
   - Use restraint over excess

6. **Important Constraints:**
   - DO NOT change routes, API calls, or backend logic
   - DO NOT modify data structures or state management
   - DO NOT alter functionality or user flows
   - ONLY update visual styling: colors, spacing, typography, borders, shadows

**Output:**
Apply this theme using Tailwind CSS classes or CSS variables. Follow the design system strictly for world-class consistency.`;

    setPrompt(generatedPrompt);
  }, [selectedVibe]);

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderPosition(percentage);
  };

  const copyPromptToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      toast.success("Prompt copied!", {
        description: "Paste into your coding assistant or share with your developer.",
      });
    } catch (err) {
      toast.error("Failed to copy", {
        description: "Please select and copy the text manually.",
      });
    }
  };

  return (
    <>
      <div className="gradient-mesh" />
      <div className="min-h-screen bg-background text-foreground flex flex-col relative">
        {/* Header - Reduced padding from py-5 to py-4, px-10 to px-6 */}
        <header className="border-b border-border bg-card/40 backdrop-blur-sm flex items-center justify-between px-6 py-4 sticky top-0 z-50">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg shadow-sm">
              T
            </div>
            <div>
              <div className="font-bold text-foreground text-lg tracking-tight">Theme Refactor Studio</div>
              <div className="text-xs text-muted-foreground">Transform your app's design without touching code</div>
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-2 text-xs font-medium">
            <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">No code changes</span>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">For builders</span>
          </div>
        </header>

        {/* Social Proof - Reduced padding */}
        <div className="bg-muted/30 border-b border-border px-6 py-2 overflow-hidden">
          <div className="flex items-center justify-center gap-2 text-sm">
            <span className="inline-flex items-center gap-2 text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-medium">Live:</span>
            </span>
            <span 
              key={currentActivityIndex}
              className="text-foreground font-medium animate-in fade-in slide-in-from-bottom-2 duration-500"
            >
              {activities[currentActivityIndex]}
            </span>
          </div>
        </div>

        {/* Main Layout */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          {/* Left Sidebar - Reduced padding from px-7 py-6 to px-5 py-4 */}
          <aside className="w-full lg:max-w-md border-b lg:border-b-0 lg:border-r border-border bg-card/30 flex flex-col">
            <div className="px-5 py-4 border-b border-border">
              <h2 className="text-base font-bold text-foreground mb-1">Create a new theme</h2>
              <p className="text-sm text-muted-foreground">Built for non-designers. Three quick steps.</p>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6">
              {/* Step 1 - Reduced spacing */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-foreground">1. Paste your app URL</label>
                  <span className="text-xs text-primary font-bold uppercase tracking-wide">Required</span>
                </div>
                <input
                  className="w-full text-sm rounded-lg border border-border bg-background px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  placeholder="https://your-app.com"
                />
                <p className="text-xs text-muted-foreground">We analyze design only—your data stays private.</p>
              </div>

              {/* Step 2 - Reduced spacing, smaller radius */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-foreground">2. Choose the vibe</label>
                  <span className="text-xs text-muted-foreground uppercase tracking-wide">Pick one</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {Object.keys(vibeDetails).map((vibe) => (
                    <button
                      key={vibe}
                      onClick={() => setSelectedVibe(vibe)}
                      className={`rounded-lg border px-2 py-2 text-left transition-all hover:scale-[1.01] ${
                        selectedVibe === vibe
                          ? "border-primary bg-primary/5 shadow-sm"
                          : "border-border bg-background hover:border-primary/50"
                      }`}
                    >
                      <div className="font-semibold text-foreground text-xs mb-0.5 leading-tight">{vibe}</div>
                      <div className="text-[10px] text-muted-foreground leading-tight">Design system</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3 - Reduced spacing */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">3. Focus areas</label>
                <div className="space-y-2 text-sm">
                  <label className="flex items-start gap-2 cursor-pointer group">
                    <input type="checkbox" className="mt-0.5 rounded border-border text-primary focus:ring-primary/50" defaultChecked />
                    <span className="group-hover:text-foreground transition-colors">Keep layout, refresh visuals only</span>
                  </label>
                  <label className="flex items-start gap-2 cursor-pointer group">
                    <input type="checkbox" className="mt-0.5 rounded border-border text-primary focus:ring-primary/50" defaultChecked />
                    <span className="group-hover:text-foreground transition-colors">Make cleaner and easier to read</span>
                  </label>
                  <label className="flex items-start gap-2 cursor-pointer group">
                    <input type="checkbox" className="mt-0.5 rounded border-border text-primary focus:ring-primary/50" />
                    <span className="group-hover:text-foreground transition-colors">Add premium feel</span>
                  </label>
                </div>
              </div>

              {/* Try Example - Reduced padding */}
              <div className="pt-3 border-t border-dashed border-border">
                <Button 
                  variant="outline" 
                  className="w-full mb-2 border hover:bg-secondary/10 hover:border-secondary text-sm font-semibold py-5 rounded-lg"
                >
                  ✨ See instant transformation
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  Watch a real dashboard transformation in 3 seconds
                </p>
              </div>

              {/* Generate Button - Reduced padding */}
              <div className="pt-2">
                <Button 
                  onClick={() => {
                    toast.success("Theme generated!", {
                      description: "Scroll to see your custom prompt and preview.",
                    });
                  }}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-bold py-5 rounded-lg transition-all hover:shadow-md"
                >
                  Generate my new design
                </Button>
                <p className="mt-2 text-xs text-muted-foreground text-center">
                  Get a visual preview plus an editable prompt.
                </p>
              </div>
            </div>
          </aside>

          {/* Right Content - Reduced padding */}
          <main className="flex-1 flex flex-col overflow-hidden bg-background/30">
            {/* Tabs - Reduced padding */}
            <div className="border-b border-border bg-card/20 px-5 py-3 flex items-center justify-between">
              <div className="flex gap-4 text-sm font-semibold">
                <button className="pb-2 border-b-2 border-primary text-foreground">Preview</button>
                <button className="pb-2 border-b-2 border-transparent hover:border-border hover:text-foreground text-muted-foreground transition-all">Theme details</button>
                <button className="pb-2 border-b-2 border-transparent hover:border-border hover:text-foreground text-muted-foreground transition-all">Export</button>
              </div>
              <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Ready</span>
              </div>
            </div>

            <div className="flex-1 flex flex-col xl:flex-row gap-4 p-4 overflow-auto">
              {/* Comparison - Reduced padding, smaller radius */}
              <section className="flex-[1.3] flex flex-col gap-3">
                <div className="rounded-xl border border-border bg-card shadow-lg overflow-hidden flex flex-col">
                  <div className="px-4 py-3 border-b border-border bg-muted/20">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-bold text-foreground text-sm">Interactive comparison</div>
                        <div className="text-xs text-muted-foreground mt-0.5">Drag slider to compare</div>
                      </div>
                      <div className="flex gap-2 text-xs">
                        <span className="px-2 py-1 rounded-full bg-background border border-border text-muted-foreground font-medium">Before</span>
                        <span className="px-2 py-1 rounded-full bg-primary text-primary-foreground font-bold">After</span>
                      </div>
                    </div>
                  </div>

                  {/* Slider - Increased height slightly for better visibility */}
                  <div 
                    className="relative h-[500px] overflow-hidden cursor-ew-resize select-none"
                    onMouseDown={handleMouseDown}
                    onMouseUp={handleMouseUp}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseUp}
                  >
                    {/* Before - Generic */}
                    <div className="absolute inset-0 bg-[#F5F5F7]">
                      <div className="flex h-full">
                        <div className="w-48 border-r border-gray-200 bg-white p-4 flex flex-col">
                          <div className="mb-4">
                            <div className="w-7 h-7 rounded bg-gray-300 mb-3" />
                            <div className="text-[10px] uppercase tracking-wide text-gray-400 font-medium mb-2">Menu</div>
                          </div>
                          <div className="space-y-1">
                            {["Dashboard", "Analytics", "Reports", "Settings"].map((item, i) => (
                              <div
                                key={item}
                                className={`flex items-center gap-2 rounded px-2 py-2 text-sm ${
                                  i === 0 ? "bg-gray-100 text-gray-900 font-medium" : "text-gray-600"
                                }`}
                              >
                                <div className="w-3 h-3 rounded bg-gray-400" />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex-1 p-6 space-y-4 overflow-auto">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="text-lg font-semibold text-gray-900">Dashboard Overview</div>
                              <div className="text-sm text-gray-500 mt-0.5">Last updated 2 hours ago</div>
                            </div>
                            <button className="px-3 py-1.5 bg-blue-600 text-white text-sm font-medium rounded">Export</button>
                          </div>

                          <div className="grid grid-cols-3 gap-3">
                            {[
                              { label: 'Total Users', value: '12,543', change: '+12%' },
                              { label: 'Revenue', value: '$45,231', change: '+8%' },
                              { label: 'Conversion', value: '3.24%', change: '-2%' }
                            ].map((stat, i) => (
                              <div key={i} className="bg-white border border-gray-200 rounded-lg p-3">
                                <div className="text-xs text-gray-500 mb-1">{stat.label}</div>
                                <div className="text-xl font-semibold text-gray-900 mb-0.5">{stat.value}</div>
                                <div className="text-xs text-gray-600">{stat.change}</div>
                              </div>
                            ))}
                          </div>

                          <div className="bg-white border border-gray-200 rounded-lg p-4">
                            <div className="text-sm font-medium text-gray-900 mb-3">Activity Chart</div>
                            <div className="h-24 bg-gray-100 rounded flex items-end justify-around p-3 gap-1.5">
                              {[40, 65, 45, 80, 55, 70, 60].map((height, i) => (
                                <div key={i} className="flex-1 bg-blue-400 rounded-t" style={{ height: `${height}%` }} />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* After - Dynamic Theme Preview */}
                    <div 
                      className="absolute inset-0 transition-all duration-300"
                      style={{ 
                        clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
                        background: `linear-gradient(135deg, ${vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.accent} 0%, ${vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.accent}dd 100%)`
                      }}
                    >
                      <div className="flex h-full">
                        <div className="w-48 border-r border-gray-200 bg-white/80 backdrop-blur-sm p-4 flex flex-col shadow-sm">
                          <div className="mb-5">
                            <div 
                              className="w-8 h-8 rounded-lg shadow-sm mb-4 transition-colors duration-300" 
                              style={{ backgroundColor: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.primary }}
                            />
                            <div className="text-[10px] uppercase tracking-[0.12em] text-gray-500 font-semibold mb-3">Navigation</div>
                          </div>
                          <div className="space-y-1.5">
                            {[
                              { name: "Dashboard", icon: "◆" },
                              { name: "Analytics", icon: "◇" },
                              { name: "Reports", icon: "○" },
                              { name: "Settings", icon: "△" }
                            ].map((item, i) => (
                              <div
                                key={item.name}
                                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-all duration-300"
                                style={i === 0 ? {
                                  backgroundColor: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.primary,
                                  color: 'white'
                                } : {
                                  color: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.text + '99'
                                }}
                              >
                                <span className="text-sm">{item.icon}</span>
                                <span className="font-medium">{item.name}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex-1 p-6 space-y-5 overflow-auto">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="text-xs font-bold text-gray-500 uppercase tracking-[0.12em] mb-1">Analytics Dashboard</div>
                              <div 
                                className="text-2xl font-bold tracking-tight transition-colors duration-300"
                                style={{ color: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.text }}
                              >
                                Performance Overview
                              </div>
                              <div className="text-sm text-gray-500 mt-1">Updated moments ago</div>
                            </div>
                            <button 
                              className="px-4 py-2 text-white text-sm font-semibold rounded-lg shadow-sm hover:shadow-md transition-all duration-300"
                              style={{ backgroundColor: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.primary }}
                            >
                              Export Data
                            </button>
                          </div>

                          <div className="grid grid-cols-3 gap-4">
                            {[
                              { label: 'Total Users', value: '12,543', subtitle: '+12% vs last month', icon: '◆' },
                              { label: 'Revenue', value: '$45,231', subtitle: '+8% growth', icon: '◇' },
                              { label: 'Conversion', value: '3.24%', subtitle: 'Above target', icon: '○' }
                            ].map((stat, i) => (
                              <div key={i} className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-all">
                                <div className="flex items-start justify-between mb-3">
                                  <div className="text-xs uppercase tracking-[0.1em] text-gray-500 font-semibold">{stat.label}</div>
                                  <span 
                                    className="text-lg transition-colors duration-300" 
                                    style={{ color: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.primary }}
                                  >
                                    {stat.icon}
                                  </span>
                                </div>
                                <div 
                                  className="text-3xl font-bold mb-1 transition-colors duration-300"
                                  style={{ color: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.text }}
                                >
                                  {stat.value}
                                </div>
                                <div className="text-xs text-gray-500 font-medium">{stat.subtitle}</div>
                              </div>
                            ))}
                          </div>

                          <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-5 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                              <div>
                                <div 
                                  className="text-sm font-bold transition-colors duration-300"
                                  style={{ color: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.text }}
                                >
                                  Weekly Activity
                                </div>
                                <div className="text-xs text-gray-500">Last 7 days performance</div>
                              </div>
                              <div className="flex gap-3 text-xs">
                                <div className="flex items-center gap-1.5">
                                  <div 
                                    className="w-2.5 h-2.5 rounded-full transition-colors duration-300" 
                                    style={{ backgroundColor: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.primary }}
                                  />
                                  <span className="text-gray-500">Revenue</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                  <div 
                                    className="w-2.5 h-2.5 rounded-full transition-colors duration-300" 
                                    style={{ backgroundColor: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.accent }}
                                  />
                                  <span className="text-gray-500">Users</span>
                                </div>
                              </div>
                            </div>
                            <div className="h-28 flex items-end justify-around gap-2">
                              {[
                                { h1: 45, h2: 30 },
                                { h1: 70, h2: 45 },
                                { h1: 55, h2: 60 },
                                { h1: 85, h2: 40 },
                                { h1: 65, h2: 55 },
                                { h1: 80, h2: 50 },
                                { h1: 75, h2: 65 }
                              ].map((bar, i) => (
                                <div key={i} className="flex-1 flex flex-col gap-1 items-center">
                                  <div 
                                    className="w-full rounded-t-lg shadow-sm transition-colors duration-300" 
                                    style={{ 
                                      height: `${bar.h1}%`,
                                      backgroundColor: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.primary
                                    }} 
                                  />
                                  <div 
                                    className="w-full rounded-t-lg shadow-sm transition-colors duration-300" 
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

                    {/* Slider Handle - Reduced size */}
                    <div 
                      className="absolute top-0 bottom-0 w-1 bg-primary shadow-lg"
                      style={{ left: `${sliderPosition}%` }}
                    >
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-primary rounded-full shadow-lg flex items-center justify-center text-white font-bold border-2 border-background">
                        ⟷
                      </div>
                    </div>
                  </div>

                  <div className="px-4 py-2 bg-muted/10 border-t border-border text-center">
                    <p className="text-sm text-muted-foreground">← Drag to compare → <span className="ml-2 text-foreground font-medium">Same features. Different impression.</span></p>
                  </div>
                </div>
              </section>

              {/* Right Sidebar - Reduced padding, smaller radius */}
              <section className="flex-[0.8] flex flex-col gap-3">
                {/* Key Colors */}
                <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs uppercase tracking-wide text-muted-foreground font-bold">Key Colors</span>
                    <span className="text-xs text-muted-foreground font-medium">{selectedVibe}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {Object.entries(vibeDetails[selectedVibe as keyof typeof vibeDetails].colors).map(([label, color]) => (
                      <div key={label} className="rounded-lg border border-border bg-muted/30 p-2 space-y-1.5">
                        <div className="flex items-center gap-1.5">
                          <span 
                            className="h-5 w-5 rounded-full shadow-sm border border-background"
                            style={{ background: color }}
                          />
                          <span className="text-xs text-muted-foreground font-medium capitalize">{label}</span>
                        </div>
                        <span className="text-xs text-foreground font-mono font-semibold block">{color}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Additional Options */}
                <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 shadow-sm">
                  <div className="mb-3">
                    <div className="text-xs uppercase tracking-wide text-primary font-bold mb-0.5">Additional Options</div>
                    <div className="text-sm font-bold text-foreground">Download or integrate</div>
                  </div>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start border hover:bg-secondary/10 hover:border-secondary font-semibold py-5 rounded-lg text-sm">
                      <span className="mr-2">⬇️</span> Download theme files (Tailwind, CSS, JSON)
                    </Button>
                    <Button variant="outline" className="w-full justify-start border hover:bg-foreground/5 font-semibold py-5 rounded-lg text-sm">
                      <span className="mr-2">🔗</span> Connect GitHub (Pro)
                    </Button>
                  </div>
                </div>

                {/* Custom Prompt */}
                <div className="rounded-xl border border-border bg-card shadow-sm flex flex-col overflow-hidden">
                  <div className="px-4 py-3 border-b border-border bg-muted/10 flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <div className="text-xs uppercase tracking-wide text-muted-foreground font-bold mb-0.5">Your Custom Prompt</div>
                      <div className="text-sm font-bold text-foreground">Edit and copy to your developer</div>
                    </div>
                    <Button 
                      onClick={copyPromptToClipboard}
                      size="sm"
                      className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-lg shadow-sm"
                    >
                      📋 Copy
                    </Button>
                  </div>
                  <div className="flex-1 p-4">
                    <textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      className="w-full h-[350px] text-sm font-mono leading-relaxed bg-background border border-border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary resize-none"
                      placeholder="Your custom prompt will appear here..."
                    />
                    <p className="mt-2 text-xs text-muted-foreground">
                      Fully editable. Customize to match your needs, then copy and paste.
                    </p>
                  </div>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default Home;
