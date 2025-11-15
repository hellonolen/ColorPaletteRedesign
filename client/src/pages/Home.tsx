import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const Home: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [currentActivityIndex, setCurrentActivityIndex] = useState(0);

  const activities = [
    "Sarah transformed her SaaS dashboard 2 minutes ago",
    "Mike generated a Clean Finance theme just now",
    "Alex applied a Modern SaaS look 5 minutes ago",
    "Jordan created a Creator Studio theme 3 minutes ago",
    "Taylor refreshed their app's design 1 minute ago",
    "Casey downloaded theme files 4 minutes ago",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentActivityIndex((prev) => (prev + 1) % activities.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderPosition(percentage);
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
                  {[
                    "Modern SaaS",
                    "Luxury Wellness",
                    "Clean Finance",
                    "Creator Studio",
                    "Calm Dashboard",
                    "Bold Launch",
                  ].map((label, i) => (
                    <button
                      key={label}
                      className={`group rounded-2xl border-2 px-4 py-3.5 text-left transition-all hover:scale-[1.02] hover:shadow-lg ${
                        i === 1
                          ? "border-primary bg-primary/10 shadow-md shadow-primary/10"
                          : "border-border bg-background/50 hover:border-primary/50 hover:bg-primary/5"
                      }`}
                    >
                      <div className="font-semibold text-foreground text-sm mb-1">{label}</div>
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
                <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-xl hover:shadow-primary/20 text-white text-sm font-bold py-6 rounded-2xl transition-all hover:scale-[1.02]">
                  Generate my new design
                </Button>
                <p className="mt-3 text-xs text-muted-foreground leading-relaxed text-center">
                  Get a visual preview plus a one-click snippet for your developer or coding assistant.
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

                  {/* Before/After Slider */}
                  <div 
                    className="relative h-[500px] overflow-hidden cursor-ew-resize select-none"
                    onMouseDown={handleMouseDown}
                    onMouseUp={handleMouseUp}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseUp}
                  >
                    {/* Before (full width) */}
                    <div className="absolute inset-0 bg-slate-100">
                      <div className="flex h-full">
                        <div className="w-48 border-r border-slate-200 bg-white p-4 space-y-2">
                          <div className="text-xs uppercase tracking-wide text-slate-400 mb-3">Navigation</div>
                          {["Overview", "Clients", "Billing", "Settings"].map((item, i) => (
                            <div
                              key={item}
                              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${
                                i === 0 ? "bg-slate-200 text-slate-900 font-medium" : "text-slate-600"
                              }`}
                            >
                              <span className="h-2 w-2 rounded-full bg-slate-400" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                        <div className="flex-1 p-6 space-y-4">
                          <div className="text-sm font-semibold text-slate-900">Generic Dashboard</div>
                          <div className="grid grid-cols-3 gap-4">
                            {[1, 2, 3].map((i) => (
                              <div key={i} className="rounded-lg border border-slate-200 bg-white p-4">
                                <div className="h-8 w-8 rounded-full bg-slate-300 mb-2" />
                                <div className="text-xs text-slate-500">Metric {i}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* After (clipped by slider) */}
                    <div 
                      className="absolute inset-0 bg-gradient-to-br from-[oklch(0.98_0.01_30)] to-[oklch(0.96_0.015_35)]"
                      style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                    >
                      <div className="flex h-full">
                        <div className="w-48 border-r border-[oklch(0.9_0.02_30)] bg-[oklch(0.99_0.005_30)] p-4 space-y-2">
                          <div className="text-xs uppercase tracking-wide text-[oklch(0.5_0.05_30)] mb-3 font-semibold">Navigation</div>
                          {["Overview", "Clients", "Billing", "Settings"].map((item, i) => (
                            <div
                              key={item}
                              className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm transition-all ${
                                i === 0
                                  ? "bg-gradient-to-r from-[oklch(0.65_0.15_25)] to-[oklch(0.6_0.12_30)] text-white font-semibold shadow-lg"
                                  : "text-[oklch(0.4_0.05_30)] hover:bg-[oklch(0.95_0.01_30)]"
                              }`}
                            >
                              <span className={`h-2 w-2 rounded-full ${i === 0 ? 'bg-white' : 'bg-[oklch(0.65_0.12_28)]'}`} />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                        <div className="flex-1 p-8 space-y-6">
                          <div>
                            <div className="text-xs font-bold text-[oklch(0.6_0.12_28)] uppercase tracking-wider mb-1">Luxury Wellness</div>
                            <div className="text-lg font-bold text-[oklch(0.25_0.03_30)]">Elevated Dashboard</div>
                          </div>
                          <div className="grid grid-cols-3 gap-5">
                            {[
                              { color: 'oklch(0.65_0.15_25)', label: 'Wellness' },
                              { color: 'oklch(0.55_0.15_160)', label: 'Growth' },
                              { color: 'oklch(0.6_0.18_220)', label: 'Balance' }
                            ].map((item, i) => (
                              <div key={i} className="rounded-2xl border border-[oklch(0.9_0.02_30)] bg-white/80 backdrop-blur-sm p-5 shadow-lg hover:shadow-xl transition-all">
                                <div 
                                  className="h-10 w-10 rounded-2xl mb-3 shadow-md"
                                  style={{ background: item.color }}
                                />
                                <div className="text-xs text-[oklch(0.5_0.05_30)] font-medium">{item.label} Metric</div>
                              </div>
                            ))}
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

              {/* Theme Details & Export */}
              <section className="flex-[0.8] flex flex-col gap-4">
                {/* Theme summary */}
                <div className="rounded-3xl border-2 border-border/50 bg-card/80 backdrop-blur-sm p-5 shadow-lg">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="text-xs uppercase tracking-wider text-muted-foreground font-bold mb-1">Theme Summary</div>
                      <div className="text-base font-bold text-foreground">Design system in plain language</div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-muted border border-border text-xs text-muted-foreground font-semibold whitespace-nowrap">
                      Non-designer friendly
                    </span>
                  </div>
                  <ul className="space-y-2.5 text-sm text-foreground/80 leading-relaxed">
                    <li className="flex gap-2"><span className="text-primary font-bold">•</span> Softer colors with calm backgrounds and intentional accent colors</li>
                    <li className="flex gap-2"><span className="text-primary font-bold">•</span> Consistent spacing so every section feels aligned and professional</li>
                    <li className="flex gap-2"><span className="text-primary font-bold">•</span> Readable typography with clear hierarchy and visual rhythm</li>
                    <li className="flex gap-2"><span className="text-primary font-bold">•</span> Modern components with unified rounded, premium styling</li>
                  </ul>
                </div>

                {/* Color tokens */}
                <div className="rounded-3xl border-2 border-border/50 bg-card/80 backdrop-blur-sm p-5 shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Key Colors</span>
                    <Button variant="outline" size="sm" className="text-xs rounded-full border-2">View all tokens</Button>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { color: 'oklch(0.6_0.2_220)', label: 'Primary', hex: '#0066FF' },
                      { color: 'oklch(0.55_0.15_160)', label: 'Accent', hex: '#10B981' },
                      { color: 'oklch(0.96_0.005_220)', label: 'Background', hex: '#F8FAFC' }
                    ].map((item) => (
                      <div key={item.label} className="rounded-2xl border border-border bg-muted/50 p-3 space-y-2">
                        <div className="flex items-center gap-2">
                          <span 
                            className="h-6 w-6 rounded-full shadow-md border-2 border-background"
                            style={{ background: item.color }}
                          />
                          <span className="text-xs text-muted-foreground font-medium">{item.label}</span>
                        </div>
                        <span className="text-xs text-foreground font-mono font-semibold">{item.hex}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Export options */}
                <div className="rounded-3xl border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5 p-5 shadow-lg">
                  <div className="mb-4">
                    <div className="text-xs uppercase tracking-wider text-primary font-bold mb-1">Ready to apply?</div>
                    <div className="text-sm font-bold text-foreground">Choose your workflow</div>
                  </div>
                  <div className="space-y-3">
                    <Button className="w-full justify-start bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-6 rounded-2xl shadow-lg hover:shadow-xl transition-all">
                      <span className="mr-2">📋</span> Copy snippet for your developer
                    </Button>
                    <Button variant="outline" className="w-full justify-start border-2 hover:bg-secondary/10 hover:border-secondary font-semibold py-6 rounded-2xl">
                      <span className="mr-2">⬇️</span> Download theme files (Tailwind, CSS, JSON)
                    </Button>
                    <Button variant="outline" className="w-full justify-start border-2 hover:bg-foreground/5 font-semibold py-6 rounded-2xl">
                      <span className="mr-2">🔗</span> Connect GitHub (Pro)
                    </Button>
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
