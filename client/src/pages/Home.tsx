import React from "react";

// Theme Refactor Engine – Conceptual UI Mockup
// This is a static mockup focused on layout and structure, not functionality.

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Nav */}
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur flex items-center justify-between px-6 md:px-10 py-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-indigo-500 to-sky-500 flex items-center justify-center text-white font-semibold text-lg shadow-md">
            T
          </div>
          <div>
            <div className="font-semibold text-slate-900 text-lg">Theme Refactor Studio</div>
            <div className="text-xs text-slate-500">Drop in a URL → See a new look → Send to your AI</div>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-3 text-[11px]">
          <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">No code changes, just design</span>
          <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">Made for founders & builders</span>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Column – Simple 3-step flow */}
        <aside className="w-full lg:max-w-sm border-b lg:border-b-0 lg:border-r border-slate-200 bg-white flex flex-col">
          <div className="px-6 py-5 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-900 mb-1">Create a new theme</h2>
            <p className="text-xs text-slate-500">Built for non-designers. Three quick steps to a fresh look.</p>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
            {/* Step 1: URL */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-slate-800">1. Paste your app URL</label>
                <span className="text-[10px] text-sky-600 font-semibold uppercase tracking-wide">Required</span>
              </div>
              <input
                className="w-full text-xs rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400/70 focus:border-sky-400"
                placeholder="https://your-app.com"
              />
              <p className="text-[11px] text-slate-400">We only look at the design, not your data.</p>
            </div>

            {/* Step 2: Choose vibe */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-slate-800">2. Choose the vibe</label>
                <span className="text-[10px] text-slate-400 uppercase tracking-wide">Pick one</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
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
                    className={`rounded-xl border px-3 py-2 text-left text-[11px] bg-slate-50 hover:bg-sky-50/80 hover:border-sky-400 transition ${
                      i === 1 ? "border-sky-400 bg-sky-50/60" : "border-slate-200"
                    }`}
                  >
                    <div className="font-medium text-slate-800">{label}</div>
                    <div className="text-[10px] text-slate-400 truncate">
                      Colors, spacing, fonts all adapt to this.
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: How should we change it? */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-slate-800">3. What should we focus on?</label>
              </div>
              <div className="space-y-1.5 text-[11px]">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-slate-300" defaultChecked />
                  <span>Keep layout the same, only refresh visuals</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-slate-300" defaultChecked />
                  <span>Make everything cleaner and easier to read</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-slate-300" />
                  <span>Add a higher-end, premium feel</span>
                </label>
              </div>
            </div>

            {/* Generate Button */}
            <div className="pt-3 border-t border-dashed border-slate-200">
              <button className="w-full rounded-2xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold py-3 shadow-sm flex items-center justify-center gap-2">
                <span>See my new design</span>
                <span className="text-[10px] bg-white/15 px-1.5 py-0.5 rounded-full">Preview first</span>
              </button>
              <p className="mt-2 text-[11px] text-slate-400">
                You&apos;ll get a visual preview plus a one-click snippet to send to your AI assistant.
              </p>
            </div>
          </div>
        </aside>

        {/* Right side – Preview + Simple outputs */}
        <main className="flex-1 flex flex-col overflow-hidden bg-slate-50">
          {/* Simple tabs */}
          <div className="border-b border-slate-200 bg-white/80 backdrop-blur px-4 md:px-6 py-3 flex items-center justify-between">
            <div className="flex gap-3 text-[11px] font-medium text-slate-500">
              <button className="pb-2 border-b-2 border-sky-500 text-slate-900">Preview</button>
              <button className="pb-2 border-b-2 border-transparent hover:border-slate-200 hover:text-slate-800">Theme details</button>
              <button className="pb-2 border-b-2 border-transparent hover:border-slate-200 hover:text-slate-800">Send to AI</button>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-[11px] text-slate-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>New theme ready to review</span>
            </div>
          </div>

          <div className="flex-1 flex flex-col xl:flex-row gap-4 p-4 md:p-6 overflow-hidden">
            {/* Live Preview Card */}
            <section className="flex-[1.2] rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50 text-[11px]">
                <div className="flex items-center gap-2">
                  <div className="h-5 w-5 rounded-lg bg-sky-400" />
                  <div>
                    <div className="font-semibold text-slate-900">Your app with the new theme</div>
                    <div className="text-[10px] text-slate-500">This is only the look & feel. Your features stay the same.</div>
                  </div>
                </div>
                <div className="flex gap-2 text-[10px] text-slate-500">
                  <button className="px-2 py-1 rounded-full bg-white border border-slate-200">Before</button>
                  <button className="px-2 py-1 rounded-full bg-sky-500 text-white">After</button>
                </div>
              </div>

              {/* Mock layout preview */}
              <div className="flex min-h-[260px]">
                {/* Light sidebar */}
                <div className="w-44 border-r border-slate-100 bg-slate-50 p-3 space-y-3 text-[11px]">
                  <div className="text-[10px] uppercase tracking-wide text-slate-400">Navigation</div>
                  <div className="space-y-1.5">
                    {["Overview", "Clients", "Billing", "Settings"].map((item, i) => (
                      <div
                        key={item}
                        className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-slate-700 ${
                          i === 0
                            ? "bg-sky-100 border border-sky-200 font-medium"
                            : "hover:bg-slate-100"
                        }`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Content area */}
                <div className="flex-1 p-4 space-y-4 bg-slate-25">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-semibold text-sky-600 uppercase tracking-wide">Preview</div>
                      <div className="text-sm font-semibold text-slate-900">Cleaner, brighter layout</div>
                      <div className="text-[11px] text-slate-500">
                        Spacing, colors, and typography are updated based on your chosen vibe.
                      </div>
                    </div>
                    <div className="flex gap-2 text-[10px]">
                      <button className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700">
                        Toggle sections
                      </button>
                      <button className="px-3 py-1.5 rounded-full bg-sky-500 text-white">
                        Full-screen preview
                      </button>
                    </div>
                  </div>

                  {/* Cards row */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[11px]">
                    {["Key metrics", "Customer cards", "Status tags"].map((title, i) => (
                      <div
                        key={title}
                        className="rounded-2xl border border-slate-200 bg-slate-50 p-3 flex flex-col gap-2"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-[10px] uppercase tracking-wide text-slate-400">Preview block</div>
                            <div className="font-semibold text-slate-900">{title}</div>
                          </div>
                          <div
                            className={`h-7 w-7 rounded-full ${
                              i === 0
                                ? "bg-sky-400/90"
                                : i === 1
                                ? "bg-emerald-400/90"
                                : "bg-indigo-400/90"
                            }`}
                          />
                        </div>
                        <div className="text-[11px] text-slate-500 leading-snug">
                          Shows how cards, badges, and numbers will look using the new theme.
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Theme Summary & "Send to AI" */}
            <section className="flex-[0.9] flex flex-col gap-3">
              {/* Theme summary */}
              <div className="rounded-2xl border border-slate-200 bg-white p-3.5 flex flex-col gap-2 text-[11px]">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div>
                    <div className="text-[10px] uppercase tracking-wide text-slate-400">Theme summary</div>
                    <div className="text-xs font-semibold text-slate-900">Design system in plain language</div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-slate-50 border border-slate-200 text-[10px] text-slate-500">
                    For non-designers
                  </span>
                </div>
                <ul className="list-disc list-inside space-y-1.5 text-slate-600">
                  <li>Softer colors with a light, calm background and a single accent color.</li>
                  <li>Consistent spacing so every section feels aligned and intentional.</li>
                  <li>Readable typography with clear headings, labels, and body text.</li>
                  <li>Buttons, cards, and inputs all share the same rounded, modern style.</li>
                </ul>
              </div>

              {/* Quick tokens glimpse (simple) */}
              <div className="rounded-2xl border border-slate-200 bg-white p-3.5 text-[11px] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-wide text-slate-400">Key colors & spacing</span>
                  <button className="px-2.5 py-1 rounded-full bg-slate-50 border border-slate-200 text-[10px]">
                    View full details
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-2 flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="h-4 w-4 rounded-full bg-sky-500" />
                      <span className="text-[10px] text-slate-500">Primary</span>
                    </div>
                    <span className="text-[10px] text-slate-700">#1D9BF0</span>
                  </div>
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-2 flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="h-4 w-4 rounded-full bg-emerald-400" />
                      <span className="text-[10px] text-slate-500">Accent</span>
                    </div>
                    <span className="text-[10px] text-slate-700">#10B981</span>
                  </div>
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-2 flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="h-4 w-4 rounded-full bg-slate-200 border border-slate-300" />
                      <span className="text-[10px] text-slate-500">Background</span>
                    </div>
                    <span className="text-[10px] text-slate-700">#F5F7FB</span>
                  </div>
                </div>
              </div>

              {/* Apply options: AI, downloads, GitHub */}
              <div className="rounded-2xl border border-slate-200 bg-white p-3.5 text-[11px] space-y-3 flex flex-col">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-wide text-slate-400">How do you want to use this?</span>
                    <span className="font-medium text-slate-900">Apply the new theme to your app</span>
                  </div>
                  <span className="px-2 py-1 rounded-full bg-sky-50 border border-sky-200 text-[10px] text-sky-700">
                    Front-end only
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {/* Option 1: AI prompt */}
                  <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-2.5 flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold text-sky-700">Use with AI</span>
                      <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-white/70 border border-sky-100 text-sky-600">Recommended</span>
                    </div>
                    <p className="text-[10px] text-slate-600">
                      Copy a ready-made message for Manus, DeepAgent, or any LLM.
                    </p>
                    <button className="mt-1 px-2.5 py-1 rounded-full bg-sky-500 text-white text-[10px] self-start">
                      Copy AI message
                    </button>
                  </div>

                  {/* Option 2: Download theme files */}
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 flex flex-col gap-1.5">
                    <span className="text-[10px] font-semibold text-slate-800">Download theme files</span>
                    <p className="text-[10px] text-slate-600">
                      Tailwind config, CSS variables, and JSON tokens for your stack.
                    </p>
                    <div className="flex flex-wrap gap-1 mt-1 text-[9px] text-slate-500">
                      <span className="px-1.5 py-0.5 rounded-full bg-white border border-slate-200">Tailwind</span>
                      <span className="px-1.5 py-0.5 rounded-full bg-white border border-slate-200">CSS vars</span>
                      <span className="px-1.5 py-0.5 rounded-full bg-white border border-slate-200">Tokens JSON</span>
                    </div>
                  </div>

                  {/* Option 3: GitHub integration */}
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold text-slate-800">Connect GitHub</span>
                      <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-slate-900 text-white">Pro</span>
                    </div>
                    <p className="text-[10px] text-slate-600">
                      Open a pull request that applies this theme to your front-end code.
                    </p>
                    <button className="mt-1 px-2.5 py-1 rounded-full bg-slate-900 text-white text-[10px] self-start">
                      Connect repo
                    </button>
                  </div>
                </div>

                {/* AI message snippet */}
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold text-slate-800">AI apply message</span>
                    <span className="text-[9px] text-slate-400">Front-end only • No routes or data touched</span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Paste this into your AI assistant to update an existing app with the new visuals.
                  </p>
                  <pre className="mt-1 bg-white border border-slate-200 rounded-lg px-3 py-2 font-mono text-[10px] text-slate-700 overflow-x-auto">
{`You are a front-end engineer. Update my existing app to use this new
visual theme (colors, spacing, radii, typography, and component styles)
WITHOUT changing routes, backend logic, or data. Keep the layout and
features the same; only refresh the look and feel using the provided
theme tokens and Tailwind/CSS config.`}
                  </pre>
                </div>

                {/* Optional starter stack preview (B2 direction) */}
                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 p-3.5 text-[11px] space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[10px] uppercase tracking-wide text-slate-400">Optional starter app</div>
                      <div className="text-xs font-semibold text-slate-900">Spin up a themed starter project</div>
                    </div>
                    <span className="px-2 py-1 rounded-full bg-white border border-slate-200 text-[10px] text-slate-500">
                      B2 / advanced
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Generate a minimal front-end starter using this theme that you can deploy to your favorite host.
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <select className="text-[11px] w-full rounded-xl border border-slate-200 bg-white px-2 py-1.5">
                      <option>Next.js + Tailwind</option>
                      <option>Vite + React + Tailwind</option>
                      <option>Plain React + CSS vars</option>
                    </select>
                    <div className="flex flex-wrap gap-1 items-center text-[9px] text-slate-500">
                      <span className="px-1.5 py-0.5 rounded-full bg-white border border-slate-200">Vercel</span>
                      <span className="px-1.5 py-0.5 rounded-full bg-white border border-slate-200">Railway</span>
                      <span className="px-1.5 py-0.5 rounded-full bg-white border border-slate-200">Netlify</span>
                      <span className="px-1.5 py-0.5 rounded-full bg-white border border-slate-200">Fly.io</span>
                    </div>
                  </div>
                  <button className="mt-1 px-3 py-1.5 rounded-full bg-slate-900 text-white text-[10px] self-start">
                    Generate starter zip
                  </button>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Home;
