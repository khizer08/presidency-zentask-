import flowchartImg from './assets/flowchart.png'

export default function FlowchartPage({ onBack, onStartJourney }) {
  const steps = [
    {
      title: 'Project Initiation',
      label: '1.',
      description: 'Capturing the initial chaos of scattered thoughts, emails, and to-dos before they overwhelm your focus.',
      icon: 'temp_preferences_custom',
    },
    {
      title: 'Site Excavation (Brain Dump)',
      label: '2.',
      description: 'Clearing the mental clutter. We dig deep to unearth every hidden task, leaving the site clean for new construction.',
      icon: 'cleaning_services',
    },
    {
      title: 'Foundation (Smart Extraction)',
      label: '3.',
      description: 'AI-driven identification of core pillars. We separate the noise from the signal to identify what truly moves the needle.',
      icon: 'grid_view',
    },
    {
      title: 'Concrete Mixing (Context Blending)',
      label: '4.',
      description: 'Balancing your energy with task urgency. We pour context into your schedule to ensure a solid structure.',
      icon: 'blender',
    },
    {
      title: 'Structural Framing (Adaptive UI)',
      label: '5.',
      description: 'Building your focus environment. The interface shifts dynamically to show only what you need to see right now.',
      icon: 'aspect_ratio',
    },
    {
      title: 'Roofing (Protective Focus)',
      label: '6.',
      description: 'Shielding from distractions. We put a lid on notifications and outside noise so you can dwell in deep work.',
      icon: 'shield',
    },
    {
      title: 'Wall Assembly (Micro-Step Deconstruction)',
      label: '7.',
      description: 'Breaking down large, scary tasks into manageable micro-steps. Each brick is easy to place.',
      icon: 'view_kanban',
    },
    {
      title: 'Exterior Finishes (Calm Review)',
      label: '8.',
      description: 'Reflecting on what was built. We wrap up the day with a summary that celebrates your flow and progress.',
      icon: 'auto_awesome',
    },
    {
      title: 'House Sale (Mental Clarity)',
      label: '9.',
      description: 'The final state of peace. You’ve built something meaningful. Close the door, walk away, and enjoy true rest.',
      icon: 'bedtime',
    },
  ]

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body selection:bg-primary/20">
      <header className="fixed top-0 w-full z-50 bg-surface/95 backdrop-blur-3xl shadow-xl shadow-indigo-500/5 border-b border-outline/10">
        <nav className="flex flex-wrap justify-between items-center max-w-7xl mx-auto px-8 h-20">
          <div className="text-2xl font-bold tracking-tighter text-indigo-600 font-headline">ZenTask</div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="rounded-full border border-outline px-5 py-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={onStartJourney}
              className="rounded-full bg-primary text-on-primary px-6 py-2.5 text-sm font-semibold shadow-lg shadow-primary/20 transition hover:bg-primary-dim"
            >
              Start Focus
            </button>
          </div>
        </nav>
      </header>

      <main className="relative pt-28 pb-24 overflow-hidden">
        <div className="absolute top-0 left-0 w-[480px] h-[480px] rounded-full bg-gradient-to-br from-primary/20 to-transparent blur-3xl opacity-40" />
        <div className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-gradient-to-br from-secondary/20 to-transparent blur-3xl opacity-40" />

        <section className="max-w-6xl mx-auto px-8 text-center mb-24">
          <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-secondary-container text-on-secondary-container font-label text-xs font-bold uppercase tracking-widest">
            Methodology
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold font-headline tracking-tight mb-6">
            From chaos to <span className="bg-clip-text text-transparent bg-gradient-to-br from-primary to-secondary">quiet clarity.</span>
          </h1>
          <p className="text-lg text-on-surface-variant max-w-3xl mx-auto leading-relaxed">
            We’ve deconstructed the art of productivity into a serene, architectural journey. Follow the horizon as we build your mental sanctuary.
          </p>
        </section>

        <section className="max-w-6xl mx-auto px-8 mb-24 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] items-start">
          <div className="rounded-[2rem] overflow-hidden border border-outline/20 shadow-2xl bg-white">
            <img src={flowchartImg} alt="ZenTask flowchart" className="w-full h-auto object-cover" />
          </div>
          <div className="glass-card rounded-[2rem] p-10 shadow-2xl border border-outline/10">
            <h2 className="text-4xl font-headline font-bold mb-6">Explore the flow</h2>
            <p className="text-on-surface-variant leading-relaxed mb-6">
              This is the exact flowchart experience you gave me, rebuilt inside ZenTask. Each phase moves you from scattered thoughts to structured focus with calm, intentional steps.
            </p>
            <div className="space-y-4">
              <div className="rounded-3xl bg-surface-container-lowest p-6 border border-outline/10">
                <div className="text-xs uppercase tracking-[0.25em] font-bold text-on-surface-variant mb-2">Why this works</div>
                <p className="text-on-surface-variant leading-relaxed">It’s not just a checklist. It’s a scaffold that organizes your energy, reduces decision fatigue, and makes the next action obvious.</p>
              </div>
              <div className="rounded-3xl bg-surface-container-lowest p-6 border border-outline/10">
                <div className="text-xs uppercase tracking-[0.25em] font-bold text-on-surface-variant mb-2">What you get</div>
                <p className="text-on-surface-variant leading-relaxed">A calm visual rhythm, a clear journey through your cognitive load, and a direct path back to the app when you're ready to start.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-8 grid gap-10">
          {steps.map((step, index) => (
            <div key={step.title} className="grid gap-8 lg:grid-cols-[1fr_1fr] items-center">
              <div className="glass-card rounded-[2rem] p-8 shadow-xl border border-outline/10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary text-3xl">
                    <span className="material-symbols-outlined">{step.icon}</span>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.3em] text-on-surface-variant">Step {step.label}</div>
                    <h3 className="text-2xl font-bold mt-2">{step.title}</h3>
                  </div>
                </div>
                <p className="text-on-surface-variant leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="mt-24 max-w-5xl mx-auto px-8">
          <div className="glass-card relative rounded-[2rem] p-12 border border-white/15 shadow-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 opacity-70" />
            <div className="relative text-center">
              <h2 className="text-4xl md:text-5xl font-headline font-extrabold mb-6">Ready to start your journey?</h2>
              <p className="text-on-surface-variant text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
                Build your mental sanctuary today. ZenTask is the intentional tool for the modern mind.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button
                  type="button"
                  onClick={onStartJourney}
                  className="rounded-full bg-primary text-white px-10 py-4 font-bold shadow-xl shadow-primary/30 hover:bg-primary-dim transition"
                >
                  Build My ZenTask
                </button>
                <button
                  type="button"
                  onClick={onBack}
                  className="rounded-full border border-outline px-10 py-4 text-sm font-semibold transition hover:bg-surface-container-high"
                >
                  Back to landing page
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-surface py-12">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-lg font-bold text-indigo-600 font-headline">ZenTask</div>
          <div className="flex flex-wrap justify-center gap-6 text-xs text-slate-500">
            <a className="hover:text-indigo-500 transition" href="#">Privacy Policy</a>
            <a className="hover:text-indigo-500 transition" href="#">Terms of Service</a>
            <a className="hover:text-indigo-500 transition" href="#">Status</a>
            <a className="hover:text-indigo-500 transition" href="#">Twitter</a>
            <a className="hover:text-indigo-500 transition" href="#">LinkedIn</a>
          </div>
          <div className="text-xs text-slate-500">© 2024 ZenTask. Cultivating focus through intentional design.</div>
        </div>
      </footer>
    </div>
  )
}
