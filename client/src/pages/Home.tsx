import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const Home: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [currentActivityIndex, setCurrentActivityIndex] = useState(0);
  const [selectedVibe, setSelectedVibe] = useState("Luxury Wellness");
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
      colors: { primary: "#0066FF", accent: "#10B981", background: "#F8FAFC" },
      description: "Clean, professional, tech-forward with bright accents and generous white space"
    },
    "Luxury Wellness": {
      colors: { primary: "#E07A5F", accent: "#81B29A", background: "#FAF7F2" },
      description: "Warm, calming, premium with soft terracotta tones and natural spacing"
    },
    "Clean Finance": {
      colors: { primary: "#1E40AF", accent: "#059669", background: "#F9FAFB" },
      description: "Trustworthy, stable, data-focused with deep blues and structured layouts"
    },
    "Creator Studio": {
      colors: { primary: "#8B5CF6", accent: "#F59E0B", background: "#FEFCE8" },
      description: "Bold, creative, expressive with vibrant purples and energetic accents"
    },
    "Calm Dashboard": {
      colors: { primary: "#0EA5E9", accent: "#6366F1", background: "#F1F5F9" },
      description: "Serene, organized, clarity-focused with soft blues and minimal visual noise"
    },
    "Bold Launch": {
      colors: { primary: "#DC2626", accent: "#EA580C", background: "#FFF7ED" },
      description: "Energetic, attention-grabbing, conversion-focused with strong reds and urgency"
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
    const generatedPrompt = `You are a front-end design expert. Transform my existing web application to use the "${selectedVibe}" visual theme.

**Theme Overview:**
${details.description}

**Color Palette:**
- Primary: ${details.colors.primary}
- Accent: ${details.colors.accent}
- Background: ${details.colors.background}

**Design Requirements:**

1. **Colors & Visual Style:**
   - Apply the color palette consistently across all UI elements
   - Use the primary color for main actions, navigation highlights, and key interactive elements
   - Use the accent color for secondary actions, success states, and visual emphasis
   - Ensure sufficient contrast for accessibility (WCAG AA minimum)

2. **Typography:**
   - Establish clear hierarchy with heading sizes: H1 (2.5rem), H2 (2rem), H3 (1.5rem)
   - Use consistent font weights: headings (600-700), body (400), labels (500)
   - Set comfortable line-height: headings (1.2), body text (1.6)
   - Add subtle letter-spacing for headings (-0.02em) and labels (0.01em)

3. **Spacing & Layout:**
   - Use consistent spacing scale: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px
   - Add generous padding to cards and containers (24px minimum)
   - Maintain consistent gaps between sections (48px desktop, 32px mobile)
   - Keep layout structure intact—only refresh visual styling

4. **Components:**
   - Buttons: rounded corners (12px), clear hover states, shadow on primary actions
   - Cards: subtle borders or shadows, consistent border-radius (16px)
   - Inputs: clear focus states with ring effect, comfortable padding (12px vertical)
   - Navigation: highlight active states, smooth transitions

5. **Important Constraints:**
   - DO NOT change routes, API calls, or backend logic
   - DO NOT modify data structures or state management
   - DO NOT alter functionality or user flows
   - ONLY update visual styling: colors, spacing, typography, borders, shadows, and component appearance

**Output:**
Apply this theme using Tailwind CSS classes or CSS variables. Maintain all existing features and functionality while completely refreshing the visual presentation.`;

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
      toast.success("Prompt copied to clipboard!", {
        description: "Paste this into your coding assistant or share with your developer.",
      });
    } catch (err) {
      toast.error("Failed to copy", {
        description: "Please try selecting and copying the text manually.",
      });
    }
  };

  return (
    <>
      <div className="gradient-mesh" />
      <div className="min-h-screen bg-background/80 backdrop-blur-sm text-foreground flex flex-col relative">
        {/* Top Nav */}
        <header className="border-b border-border/50 bg-card/60 backdrop-blur-xl flex items-center justify-between px-6 md:px-10 py-5 sticky top-0 z-50">
          <div className="flex items-center gap-4">
            <div className="h-11 w-11 rounded-3xl bg-gradient-to-br from-[oklch(0.6_0.2_220)] to-[oklch(0.5_0.22_230)] flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/20">
              T
            </div>
            <div>
              <div className="font-bold text-foreground text-xl tracking-tight">Theme Refactor Studio</div>
              <div className="text-sm text-muted-foreground">Transform your app's design without touching code</div>
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-3 text-xs font-medium">
            <span className="px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">No code changes</span>
            <span className="px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20">For builders & founders</span>
          </div>
        </header>

        {/* Social Proof Ticker */}
        <div className="bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 border-b border-border/30 px-6 py-2.5 overflow-hidden">
          <div className="flex items-center justify-center gap-2 text-sm">
            <span className="inline-flex items-center gap-2 text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-medium">Live activity:</span>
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
          {/* Left Column – Simple 3-step flow */}
          <aside className="w-full lg:max-w-md border-b lg:border-b-0 lg:border-r border-border/50 bg-card/40 backdrop-blur-sm flex flex-col">
            <div className="px-7 py-6 border-b border-border/30">
              <h2 className="text-lg font-bold text-foreground mb-1.5">Create a new theme</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">Built for non-designers. Three quick steps to a fresh, professional look.</p>
            </div>

            <div className="flex-1 overflow-y-auto px-7 py-6 space-y-7">
              {/* Step 1: URL */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-foreground">1. Paste your app URL</label>
                  <span className="text-xs text-primary font-bold uppercase tracking-wider">Required</span>
                </div>
                <input
                  className="w-full text-sm rounded-2xl border-2 border-border bg-background/50 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  placeholder="https://your-app.com"
                />
                <p className="text-xs text-muted-foreground leading-relaxed">We analyze design only—your data stays private.</p>
              </div>

              {/* Step 2: Choose vibe */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-foreground">2. Choose the vibe</label>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Pick one</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {Object.keys(vibeDetails).map((vibe) => (
                    <button
                      key={vibe}
                      onClick={() => setSelectedVibe(vibe)}
                      className={`group rounded-2xl border-2 px-4 py-3.5 text-left transition-all hover:scale-[1.02] hover:shadow-lg ${
                        selectedVibe === vibe
                          ? "border-primary bg-primary/10 shadow-md shadow-primary/10"
                          : "border-border bg-background/50 hover:border-primary/50 hover:bg-primary/5"
                      }`}
                    >
                      <div className="font-semibold text-foreground text-sm mb-1">{vibe}</div>
                      <div className="text-xs text-muted-foreground leading-snug">
                        Colors, spacing, fonts adapt.
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Focus options */}
              <div className="space-y-3">
                <label className="text-sm font-semibold text-foreground">3. What should we focus on?</label>
                <div className="space-y-2.5 text-sm">
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input type="checkbox" className="mt-0.5 rounded border-border/50 text-primary focus:ring-primary/50 cursor-pointer" defaultChecked />
                    <span className="group-hover:text-foreground transition-colors">Keep layout the same, only refresh visuals</span>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input type="checkbox" className="mt-0.5 rounded border-border/50 text-primary focus:ring-primary/50 cursor-pointer" defaultChecked />
                    <span className="group-hover:text-foreground transition-colors">Make everything cleaner and easier to read</span>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input type="checkbox" className="mt-0.5 rounded border-border/50 text-primary focus:ring-primary/50 cursor-pointer" />
                    <span className="group-hover:text-foreground transition-colors">Add a higher-end, premium feel</span>
                  </label>
                </div>
              </div>

              {/* Try with Example Button */}
              <div className="pt-4 border-t border-dashed border-border/50">
                <Button 
                  variant="outline" 
                  className="w-full mb-3 border-2 hover:bg-secondary/20 hover:border-secondary text-sm font-semibold py-6 rounded-2xl"
                >
                  ✨ See instant transformation
                </Button>
                <p className="text-xs text-muted-foreground text-center mb-4">
                  Watch a real dashboard get a luxury wellness makeover in 3 seconds
                </p>
              </div>

              {/* Generate Button */}
              <div className="pt-2">
                <Button 
                  onClick={() => {
                    toast.success("Theme generated!", {
                      description: "Scroll down to see your custom prompt and preview.",
                    });
                  }}
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-xl hover:shadow-primary/20 text-white text-sm font-bold py-6 rounded-2xl transition-all hover:scale-[1.02]"
                >
                  Generate my new design
                </Button>
                <p className="mt-3 text-xs text-muted-foreground leading-relaxed text-center">
                  Get a visual preview plus an editable prompt you can customize and copy.
                </p>
              </div>
            </div>
          </aside>

          {/* Right side – Interactive Before/After + Details */}
          <main className="flex-1 flex flex-col overflow-hidden bg-background/40">
            {/* Tabs */}
            <div className="border-b border-border/50 bg-card/30 backdrop-blur-sm px-6 py-4 flex items-center justify-between">
              <div className="flex gap-4 text-sm font-semibold">
                <button className="pb-2 border-b-3 border-primary text-foreground">Preview</button>
                <button className="pb-2 border-b-3 border-transparent hover:border-border hover:text-foreground text-muted-foreground transition-all">Theme details</button>
                <button className="pb-2 border-b-3 border-transparent hover:border-border hover:text-foreground text-muted-foreground transition-all">Export options</button>
              </div>
              <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>New theme ready</span>
              </div>
            </div>

            <div className="flex-1 flex flex-col xl:flex-row gap-6 p-6 overflow-auto">
              {/* Interactive Before/After Slider */}
              <section className="flex-[1.3] flex flex-col gap-4">
                <div className="rounded-3xl border-2 border-border/50 bg-card shadow-2xl shadow-primary/5 overflow-hidden flex flex-col">
                  <div className="px-5 py-4 border-b border-border/30 bg-muted/30">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-bold text-foreground text-base">Interactive comparison</div>
                        <div className="text-xs text-muted-foreground mt-0.5">Drag the slider to see before & after</div>
                      </div>
                      <div className="flex gap-2 text-xs">
                        <span className="px-3 py-1.5 rounded-full bg-background border border-border text-muted-foreground font-medium">Before</span>
                        <span className="px-3 py-1.5 rounded-full bg-primary text-primary-foreground font-bold">After</span>
                      </div>
                    </div>
                  </div>

                  {/* Before/After Slider - Premium Redesign */}
                  <div 
                    className="relative h-[600px] overflow-hidden cursor-ew-resize select-none"
                    onMouseDown={handleMouseDown}
                    onMouseUp={handleMouseUp}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseUp}
                  >
                    {/* Before (full width) - Generic Corporate Style */}
                    <div className="absolute inset-0 bg-[#F5F5F7]">
                      <div className="flex h-full">
                        {/* Before Sidebar */}
                        <div className="w-56 border-r border-gray-200 bg-white p-5 flex flex-col">
                          <div className="mb-6">
                            <div className="w-8 h-8 rounded bg-gray-300 mb-4" />
                            <div className="text-[10px] uppercase tracking-wider text-gray-400 font-medium mb-3">Menu</div>
                          </div>
                          <div className="space-y-1.5">
                            {["Dashboard", "Analytics", "Reports", "Settings"].map((item, i) => (
                              <div
                                key={item}
                                className={`flex items-center gap-2.5 rounded-md px-3 py-2.5 text-sm transition-colors ${
                                  i === 0 ? "bg-gray-100 text-gray-900 font-medium" : "text-gray-600 hover:bg-gray-50"
                                }`}
                              >
                                <div className="w-4 h-4 rounded bg-gray-400" />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Before Main Content */}
                        <div className="flex-1 p-8 space-y-6 overflow-auto">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="text-xl font-semibold text-gray-900">Dashboard Overview</div>
                              <div className="text-sm text-gray-500 mt-1">Last updated 2 hours ago</div>
                            </div>
                            <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md">Export</button>
                          </div>

                          {/* Stats Grid */}
                          <div className="grid grid-cols-3 gap-4">
                            {[
                              { label: 'Total Users', value: '12,543', change: '+12%' },
                              { label: 'Revenue', value: '$45,231', change: '+8%' },
                              { label: 'Conversion', value: '3.24%', change: '-2%' }
                            ].map((stat, i) => (
                              <div key={i} className="bg-white border border-gray-200 rounded-lg p-4">
                                <div className="text-xs text-gray-500 mb-2">{stat.label}</div>
                                <div className="text-2xl font-semibold text-gray-900 mb-1">{stat.value}</div>
                                <div className="text-xs text-gray-600">{stat.change}</div>
                              </div>
                            ))}
                          </div>

                          {/* Chart Placeholder */}
                          <div className="bg-white border border-gray-200 rounded-lg p-5">
                            <div className="text-sm font-medium text-gray-900 mb-4">Activity Chart</div>
                            <div className="h-32 bg-gray-100 rounded flex items-end justify-around p-4 gap-2">
                              {[40, 65, 45, 80, 55, 70, 60].map((height, i) => (
                                <div key={i} className="flex-1 bg-blue-400 rounded-t" style={{ height: `${height}%` }} />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* After (clipped by slider) - Luxury Wellness Style */}
                    <div 
                      className="absolute inset-0"
                      style={{ 
                        clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
                        background: 'linear-gradient(135deg, #FAF7F2 0%, #F5EDE4 100%)'
                      }}
                    >
                      <div className="flex h-full">
                        {/* After Sidebar - Luxury Wellness */}
                        <div className="w-56 border-r border-[#E8DDD0] bg-gradient-to-b from-[#FFFBF5] to-[#FAF7F2] p-6 flex flex-col shadow-lg">
                          <div className="mb-8">
                            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#E07A5F] to-[#D4674F] shadow-lg mb-5" />
                            <div className="text-[10px] uppercase tracking-[0.15em] text-[#A0826D] font-semibold mb-4">Navigation</div>
                          </div>
                          <div className="space-y-2">
                            {[
                              { name: "Overview", icon: "◆" },
                              { name: "Wellness", icon: "◇" },
                              { name: "Insights", icon: "○" },
                              { name: "Profile", icon: "△" }
                            ].map((item, i) => (
                              <div
                                key={item.name}
                                className={`group flex items-center gap-3 rounded-2xl px-4 py-3.5 text-sm transition-all duration-300 ${
                                  i === 0
                                    ? "bg-gradient-to-r from-[#E07A5F] to-[#D4674F] text-white shadow-xl shadow-[#E07A5F]/30"
                                    : "text-[#8B7355] hover:bg-white/60 hover:shadow-md"
                                }`}
                              >
                                <span className={`text-base ${i === 0 ? 'text-white' : 'text-[#C9A88A]'}`}>{item.icon}</span>
                                <span className="font-medium">{item.name}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* After Main Content - Luxury Wellness */}
                        <div className="flex-1 p-10 space-y-8 overflow-auto">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="text-xs font-bold text-[#C9A88A] uppercase tracking-[0.15em] mb-2">Wellness Dashboard</div>
                              <div className="text-3xl font-bold text-[#3D2E24] tracking-tight">Your Journey</div>
                              <div className="text-sm text-[#8B7355] mt-2">Mindfully updated moments ago</div>
                            </div>
                            <button className="px-6 py-3 bg-gradient-to-r from-[#E07A5F] to-[#D4674F] text-white text-sm font-semibold rounded-2xl shadow-xl shadow-[#E07A5F]/20 hover:shadow-2xl hover:shadow-[#E07A5F]/30 transition-all">Share Progress</button>
                          </div>

                          {/* Premium Stats Grid */}
                          <div className="grid grid-cols-3 gap-6">
                            {[
                              { label: 'Mindful Minutes', value: '1,247', subtitle: 'This month', color: 'from-[#E07A5F] to-[#D4674F]', icon: '◆' },
                              { label: 'Wellness Score', value: '94', subtitle: 'Excellent', color: 'from-[#81B29A] to-[#6B9A7E]', icon: '◇' },
                              { label: 'Daily Streak', value: '28 days', subtitle: 'Keep going!', color: 'from-[#C9A88A] to-[#B39478]', icon: '○' }
                            ].map((stat, i) => (
                              <div key={i} className="relative group">
                                <div className="absolute inset-0 bg-gradient-to-br opacity-5 rounded-3xl blur-xl" style={{ background: `linear-gradient(135deg, ${stat.color})` }} />
                                <div className="relative bg-white/70 backdrop-blur-sm border border-[#E8DDD0] rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300">
                                  <div className="flex items-start justify-between mb-4">
                                    <div className="text-xs uppercase tracking-[0.12em] text-[#A0826D] font-semibold">{stat.label}</div>
                                    <span className={`text-2xl bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`}>{stat.icon}</span>
                                  </div>
                                  <div className={`text-4xl font-bold mb-2 bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`}>{stat.value}</div>
                                  <div className="text-xs text-[#8B7355] font-medium">{stat.subtitle}</div>
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Premium Chart */}
                          <div className="relative group">
                            <div className="absolute inset-0 bg-gradient-to-br from-[#E07A5F]/5 to-[#81B29A]/5 rounded-3xl blur-2xl" />
                            <div className="relative bg-white/70 backdrop-blur-sm border border-[#E8DDD0] rounded-3xl p-7 shadow-xl">
                              <div className="flex items-center justify-between mb-6">
                                <div>
                                  <div className="text-sm font-bold text-[#3D2E24] mb-1">Weekly Progress</div>
                                  <div className="text-xs text-[#8B7355]">Your wellness journey visualization</div>
                                </div>
                                <div className="flex gap-4 text-xs">
                                  <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-gradient-to-br from-[#E07A5F] to-[#D4674F]" />
                                    <span className="text-[#8B7355]">Activity</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-gradient-to-br from-[#81B29A] to-[#6B9A7E]" />
                                    <span className="text-[#8B7355]">Rest</span>
                                  </div>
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
                                  <div key={i} className="flex-1 flex flex-col gap-1.5 items-center">
                                    <div className="w-full bg-gradient-to-t from-[#E07A5F] to-[#F4A261] rounded-t-xl shadow-lg" style={{ height: `${bar.h1}%` }} />
                                    <div className="w-full bg-gradient-to-t from-[#81B29A] to-[#A8D5BA] rounded-t-xl shadow-lg" style={{ height: `${bar.h2}%` }} />
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Slider handle */}
                    <div 
                      className="absolute top-0 bottom-0 w-1 bg-primary shadow-2xl shadow-primary/50"
                      style={{ left: `${sliderPosition}%` }}
                    >
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-primary rounded-full shadow-xl flex items-center justify-center text-white font-bold border-4 border-background">
                        ⟷
                      </div>
                    </div>
                  </div>

                  <div className="px-5 py-3 bg-muted/20 border-t border-border/30 text-center">
                    <p className="text-sm text-muted-foreground font-medium">← Drag to compare → <span className="ml-2 text-foreground">Same features. Different impression.</span></p>
                  </div>
                </div>
              </section>

              {/* Right Sidebar: Key Colors, Additional Options, Custom Prompt */}
              <section className="flex-[0.8] flex flex-col gap-4">
                {/* Color tokens - FIRST */}
                <div className="rounded-3xl border-2 border-border/50 bg-card/80 backdrop-blur-sm p-5 shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Key Colors</span>
                    <span className="text-xs text-muted-foreground font-medium">{selectedVibe}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {Object.entries(vibeDetails[selectedVibe as keyof typeof vibeDetails].colors).map(([label, color]) => (
                      <div key={label} className="rounded-2xl border border-border bg-muted/50 p-3 space-y-2">
                        <div className="flex items-center gap-2">
                          <span 
                            className="h-6 w-6 rounded-full shadow-md border-2 border-background"
                            style={{ background: color }}
                          />
                          <span className="text-xs text-muted-foreground font-medium capitalize">{label}</span>
                        </div>
                        <span className="text-xs text-foreground font-mono font-semibold">{color}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Export options - SECOND */}
                <div className="rounded-3xl border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5 p-5 shadow-lg">
                  <div className="mb-4">
                    <div className="text-xs uppercase tracking-wider text-primary font-bold mb-1">Additional Options</div>
                    <div className="text-sm font-bold text-foreground">Download or integrate</div>
                  </div>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start border-2 hover:bg-secondary/10 hover:border-secondary font-semibold py-6 rounded-2xl">
                      <span className="mr-2">⬇️</span> Download theme files (Tailwind, CSS, JSON)
                    </Button>
                    <Button variant="outline" className="w-full justify-start border-2 hover:bg-foreground/5 font-semibold py-6 rounded-2xl">
                      <span className="mr-2">🔗</span> Connect GitHub (Pro)
                    </Button>
                  </div>
                </div>

                {/* Editable Prompt - THIRD (LAST) */}
                <div className="rounded-3xl border-2 border-border/50 bg-card/80 backdrop-blur-sm shadow-lg flex flex-col overflow-hidden">
                  <div className="px-5 py-4 border-b border-border/30 bg-muted/30 flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="text-xs uppercase tracking-wider text-muted-foreground font-bold mb-1">Your Custom Prompt</div>
                      <div className="text-base font-bold text-foreground">Edit and copy to your developer</div>
                    </div>
                    <Button 
                      onClick={copyPromptToClipboard}
                      size="sm"
                      className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-xl shadow-md"
                    >
                      📋 Copy
                    </Button>
                  </div>
                  <div className="flex-1 p-5">
                    <textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      className="w-full h-[400px] text-sm font-mono leading-relaxed bg-background/50 border-2 border-border rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary resize-none"
                      placeholder="Your custom prompt will appear here..."
                    />
                    <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
                      This prompt is fully editable. Customize it to match your specific needs, then copy and paste into your coding assistant or share with your developer.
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
