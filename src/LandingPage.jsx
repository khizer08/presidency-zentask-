import { useCallback } from 'react'

export default function LandingPage({ onStartJourney, onViewFlowchart }) {
  const scrollTo = useCallback((id) => {
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  return (
    <div className="landing-page">
      <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-3xl shadow-[0_20px_40px_rgba(76,85,182,0.04)]">
        <div className="flex justify-between items-center max-w-7xl mx-auto px-8 py-4">
          <div className="text-2xl font-bold tracking-tighter text-indigo-600 font-headline">ZenTask</div>
          <div className="hidden md:flex items-center gap-10 text-sm font-medium tracking-tight">
            <a
              href="#focus"
              className="text-indigo-600 font-bold border-b-2 border-indigo-500/30"
              onClick={(e) => { e.preventDefault(); scrollTo('focus') }}
            >
              Focus
            </a>
            <a
              href="#methods"
              className="text-slate-500 hover:text-indigo-500 transition-colors duration-300"
              onClick={(e) => { e.preventDefault(); scrollTo('methods') }}
            >
              Methods
            </a>
            <a
              href="#vision"
              className="text-slate-500 hover:text-indigo-500 transition-colors duration-300"
              onClick={(e) => { e.preventDefault(); scrollTo('vision') }}
            >
              Vision
            </a>
          </div>
          <button
            type="button"
            className="primary-btn-gradient text-on-primary px-6 py-2.5 rounded-full font-label font-semibold text-sm scale-95 active:scale-90 transition-transform shadow-lg shadow-primary/20"
            onClick={onStartJourney}
          >
            Start Focus
          </button>
        </div>
      </nav>

      <section id="focus" className="relative min-h-screen flex items-center pt-24 overflow-hidden aurora-gradient">
        <div className="max-w-7xl mx-auto px-8 w-full grid lg:grid-cols-2 gap-16 items-center">
          <div className="z-10">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              Introducing the Anti-Overwhelm Engine
            </span>
            <h1 className="text-6xl md:text-7xl font-extrabold font-headline leading-[1.1] mb-8 tracking-tighter text-on-surface">
              Clear your mind. <br />
              <span className="text-gradient">Focus on what matters.</span>
            </h1>
            <p className="text-xl text-on-surface-variant max-w-lg mb-10 leading-relaxed">
              ZenTask helps you turn chaos into clarity—without overwhelm. A cognitive-first approach to getting things done.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                type="button"
                className="primary-btn-gradient text-on-primary px-8 py-4 rounded-full font-label font-bold text-lg shadow-xl shadow-primary/30 transition-transform hover:scale-105"
                onClick={onStartJourney}
              >
                Start Your Focus Journey
              </button>
              <button
                type="button"
                className="bg-surface-container-highest text-on-surface px-8 py-4 rounded-full font-label font-bold text-lg transition-all hover:bg-surface-container-high"
                onClick={onViewFlowchart}
              >
                See How It Works
              </button>
            </div>
          </div>

          <div className="relative h-[600px] flex items-center justify-center">
            <div className="absolute top-10 right-10 glass-card p-6 rounded-xl w-64 shadow-2xl animate-bounce" style={{ animationDuration: '4s' }}>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-error-container/20 rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-error">sentiment_very_dissatisfied</span>
                </div>
                <span className="font-bold text-on-surface">😓 Overwhelmed</span>
              </div>
              <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full w-[90%] bg-error" />
              </div>
              <p className="text-xs mt-3 text-on-surface-variant">Cognitive load: Very High</p>
            </div>
            <div className="absolute top-1/2 left-0 -translate-y-1/2 glass-card p-6 rounded-xl w-64 shadow-2xl animate-bounce" style={{ animationDuration: '5s' }}>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-secondary-container/30 rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary">sentiment_satisfied</span>
                </div>
                <span className="font-bold text-on-surface">🙂 Normal</span>
              </div>
              <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full w-[40%] bg-secondary" />
              </div>
              <p className="text-xs mt-3 text-on-surface-variant">Cognitive load: Balanced</p>
            </div>
            <div className="absolute bottom-10 right-20 glass-card p-6 rounded-xl w-64 shadow-2xl animate-bounce" style={{ animationDuration: '6s' }}>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-primary-container/30 rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary">psychology</span>
                </div>
                <span className="font-bold text-on-surface">💪 Focused</span>
              </div>
              <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full w-[10%] bg-primary" />
              </div>
              <p className="text-xs mt-3 text-on-surface-variant">Cognitive load: Flow State</p>
            </div>
            <div className="w-80 h-80 bg-primary/5 rounded-full blur-3xl absolute animate-pulse" />
          </div>
        </div>
      </section>

      <section id="problem" className="py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-headline font-bold mb-6">
              Too many tasks. <span className="text-outline">Not enough clarity.</span>
            </h2>
            <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">Traditional apps give you lists. ZenTask gives you space to breathe.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            <div className="bg-surface-container-low rounded-xl p-8 flex flex-col gap-4 opacity-60 scale-95 origin-right transition-all hover:opacity-100">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase text-outline">Old Way: Chaos</span>
              </div>
              <div className="p-4 bg-surface-container-highest rounded-lg flex items-center gap-3">
                <span className="material-symbols-outlined text-outline">check_box_outline_blank</span>
                <div className="h-4 w-48 bg-outline/20 rounded" />
              </div>
              <div className="p-4 bg-surface-container-highest rounded-lg flex items-center gap-3">
                <span className="material-symbols-outlined text-outline">check_box_outline_blank</span>
                <div className="h-4 w-32 bg-outline/20 rounded" />
              </div>
              <div className="p-4 bg-surface-container-highest rounded-lg flex items-center gap-3">
                <span className="material-symbols-outlined text-outline">check_box_outline_blank</span>
                <div className="h-4 w-56 bg-outline/20 rounded" />
              </div>
              <div className="p-4 bg-surface-container-highest rounded-lg flex items-center gap-3">
                <span className="material-symbols-outlined text-outline">check_box_outline_blank</span>
                <div className="h-4 w-40 bg-outline/20 rounded" />
              </div>
              <div className="mt-4 text-center italic text-sm text-on-surface-variant">"Where do I even start?"</div>
            </div>
            <div className="glass-card rounded-xl p-10 shadow-2xl relative overflow-hidden flex flex-col items-center justify-center text-center">
              <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
              <span className="text-xs font-bold uppercase text-primary mb-12">ZenTask: Clarity</span>
              <div className="w-full max-w-xs space-y-8">
                <h3 className="text-2xl font-headline font-bold">Focus on This:</h3>
                <div className="p-8 bg-surface-container-lowest rounded-xl shadow-lg border border-primary/10">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="material-symbols-outlined text-primary" data-weight="fill">target</span>
                  </div>
                  <span className="font-bold text-lg text-on-surface">Draft the Project Proposal</span>
                  <p className="text-sm text-on-surface-variant mt-2">Just 15 minutes. That's it.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="methods" className="py-32 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-4xl font-headline font-bold text-center mb-16">The Science of Less</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-card p-10 rounded-xl transition-all hover:-translate-y-2">
              <div className="text-5xl font-extrabold text-primary/10 mb-6 font-headline">01</div>
              <h3 className="text-xl font-bold mb-4">Brain Dump</h3>
              <p className="text-on-surface-variant leading-relaxed">Empty your mind without worrying about order or dates. Just talk, type, or scribble.</p>
              <div className="mt-8 pt-8 border-t border-outline-variant/10">
                <img
                  className="w-full h-40 object-cover rounded-lg"
                  data-alt="minimalist user interface showing a soft focus input field for brain dumping tasks with calming blue tones"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBhG5Si6dqiyUr93OAP2hGN7hRBtrqHjNOPAm0mfUVjyVbvJ3RWvHtVudJAzehZQyS-R4jiUNk5WrYWfnkSpNvK_99GwzLhvrd8p6lrCUNaNh9Hg3EayBnYdmoEylUnn5QVC12sN8H2xPDFRbgblCKDc3_fDnYH1EXUO9laK9VrMaMhfnJQDVNV4HKz0EQZYzw7rtFQKuuIRh7NL8gJRYGFtgLhA4L1xLRgg8ym8HPAYEr-XWVpmsV17Un0W3eZdhEOchCsDmJq6c6"
                />
              </div>
            </div>
            <div className="glass-card p-10 rounded-xl transition-all hover:-translate-y-2">
              <div className="text-5xl font-extrabold text-primary/10 mb-6 font-headline">02</div>
              <h3 className="text-xl font-bold mb-4">Auto-Organize</h3>
              <p className="text-on-surface-variant leading-relaxed">Our engine categorizes tasks by mental energy required, not just deadlines.</p>
              <div className="mt-8 pt-8 border-t border-outline-variant/10">
                <img
                  className="w-full h-40 object-cover rounded-lg"
                  data-alt="abstract visualization of tasks being sorted into soft colored categories using organic shapes and glows"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7c47nL5jmY9mXfF5xWs5jIjIIOIXjKZuGWXwXFr6LQWv5kOdLTJmc-9nT8Ull5gNo-HpoYTbBwW9kmW6etAuOwg_KFK9rPzXDXpE6vwMktQFy6BEPOEJX64qUanqZEiO6ag3EQ2UoCmgae936LvqGDEXzIF86Ma9CIg-EP8hqYc83ZZVjIeNfHvdcGPMg_xftG4IaetqBD75T24U4G58_wCKXqsNWYtX1LQiQKUP1GQCF6q6YQGu0dh9QlECbetHdKO_BVWCQxeuv"
                />
              </div>
            </div>
            <div className="glass-card p-10 rounded-xl transition-all hover:-translate-y-2">
              <div className="text-5xl font-extrabold text-primary/10 mb-6 font-headline">03</div>
              <h3 className="text-xl font-bold mb-4">Adaptive Focus</h3>
              <p className="text-on-surface-variant leading-relaxed">The UI changes based on your stress levels. Only see what you can handle right now.</p>
              <div className="mt-8 pt-8 border-t border-outline-variant/10">
                <img
                  className="w-full h-40 object-cover rounded-lg"
                  data-alt="dynamic dashboard showing a single task highlighted with soft radial light and a minimalist timer"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9MC_kwIdzvUdryMC9zJdFPj4IONXgWYwyrCnAJ9htjz397JDlcjMU0---tdveELhnFKv-Falh67PGK_p3wx4cNpomYy-dC1TxrApG4eji7-n8_BqcwrFdHpXbYIEyuwPSOtLZpau2BuxejwZUcSfF2a4UoWFsJgJ6idMoWpaeSCu-hZl4-ASLCkw0PJ34hBj2z5RJrjiUJ8KYTCSpRWbSlPyRwhSBKS24GdYQHH6x5Uq2u4OfESshwMBp_il6UYGjm4jhALLmv_UL"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-headline font-bold mb-4">One UI, Infinite Calm</h2>
            <p className="text-on-surface-variant">The interface adapts to your cognitive load.</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="flex flex-col">
              <div className="bg-error/5 p-4 rounded-t-xl text-center font-bold text-error text-sm">Overwhelmed State</div>
              <div className="bg-surface-container-highest border-x border-b border-outline-variant/20 p-8 rounded-b-xl flex-grow">
                <div className="p-6 bg-surface-container-lowest rounded-lg shadow-sm border border-error/20 text-center">
                  <span className="text-xs font-bold text-error/60 block mb-2">SINGLE FOCUS MODE</span>
                  <div className="font-bold">Drink a glass of water</div>
                </div>
              </div>
              <p className="mt-4 text-xs text-on-surface-variant text-center">UI hides everything but the most basic next step.</p>
            </div>
            <div className="flex flex-col">
              <div className="bg-secondary/5 p-4 rounded-t-xl text-center font-bold text-secondary text-sm">Balanced State</div>
              <div className="bg-surface-container-highest border-x border-b border-outline-variant/20 p-8 rounded-b-xl flex-grow space-y-4">
                <div className="p-4 bg-surface-container-lowest rounded-lg shadow-sm border border-secondary/20">
                  <div className="font-bold text-sm">Review emails</div>
                </div>
                <div className="p-4 bg-surface-container-lowest rounded-lg shadow-sm border border-secondary/20">
                  <div className="font-bold text-sm">Weekly sync prep</div>
                </div>
                <div className="p-4 bg-surface-container-lowest rounded-lg shadow-sm border border-secondary/20">
                  <div className="font-bold text-sm">Call the dentist</div>
                </div>
              </div>
              <p className="mt-4 text-xs text-on-surface-variant text-center">Standard task view with clear prioritization.</p>
            </div>
            <div className="flex flex-col">
              <div className="bg-primary/5 p-4 rounded-t-xl text-center font-bold text-primary text-sm">High-Flow State</div>
              <div className="bg-surface-container-highest border-x border-b border-outline-variant/20 p-8 rounded-b-xl flex-grow">
                <div className="text-center mb-6">
                  <div className="text-4xl font-headline font-bold text-primary">25:00</div>
                  <div className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">Flow Timer</div>
                </div>
                <div className="space-y-2 opacity-80">
                  <div className="p-3 bg-surface-container-lowest rounded-lg text-xs font-bold">Write core logic</div>
                  <div className="p-3 bg-surface-container-lowest rounded-lg text-xs font-bold">Fix component bug</div>
                  <div className="p-3 bg-surface-container-lowest rounded-lg text-xs font-bold">Update docs</div>
                  <div className="p-3 bg-surface-container-lowest rounded-lg text-xs font-bold">Deploy to stage</div>
                  <div className="p-3 bg-surface-container-lowest rounded-lg text-xs font-bold">Client update</div>
                </div>
              </div>
              <p className="mt-4 text-xs text-on-surface-variant text-center">Full workflow view for maximum output.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-surface">
        <div className="max-w-5xl mx-auto px-8">
          <div className="glass-card rounded-xl p-16 flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1">
              <h2 className="text-4xl font-headline font-bold mb-6">
                Feeling stuck? <br />
                <span className="text-primary">We simplify it.</span>
              </h2>
              <p className="text-on-surface-variant text-lg leading-relaxed mb-8">
                Our "De-escalate" button breaks massive, scary tasks into micro-steps that your brain actually wants to do.
              </p>
              <button className="bg-secondary text-on-secondary px-6 py-3 rounded-full font-bold flex items-center gap-2">
                <span className="material-symbols-outlined">reduce_capacity</span>
                De-escalate Task
              </button>
            </div>
            <div className="flex-1 w-full space-y-4">
              <div className="p-6 bg-error/10 border border-error/20 rounded-xl">
                <span className="text-xs font-bold text-error uppercase">The Scary Task</span>
                <div className="text-xl font-bold mt-2">Write 5000 word report</div>
              </div>
              <div className="flex justify-center">
                <span className="material-symbols-outlined text-outline">arrow_downward</span>
              </div>
              <div className="space-y-2">
                <div className="p-4 bg-secondary/10 border border-secondary/20 rounded-xl text-sm font-medium">1. Open the document template</div>
                <div className="p-4 bg-secondary/10 border border-secondary/20 rounded-xl text-sm font-medium">2. Type the header title</div>
                <div className="p-4 bg-secondary/10 border border-secondary/20 rounded-xl text-sm font-medium">3. List 3 key bullet points</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-40 bg-inverse-surface text-surface relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 to-slate-950 opacity-100" />
        <div className="max-w-4xl mx-auto px-8 relative z-10 text-center">
          <div className="w-24 h-24 bg-primary/20 rounded-full blur-2xl mx-auto mb-12" />
          <h2 className="text-5xl md:text-6xl font-headline font-extralight italic mb-12 tracking-tight">"Let’s just focus on one step."</h2>
          <div className="glass-card bg-white/5 p-12 rounded-xl backdrop-blur-xl border-white/5 inline-block w-full max-w-xl">
            <div className="text-sm font-bold text-primary-container mb-12 uppercase tracking-widest">Current Reality</div>
            <div className="text-3xl font-headline font-bold mb-4">Finalize the hero image</div>
            <p className="text-surface/50 text-sm">That's it. Nothing else exists right now.</p>
            <div className="mt-12 flex justify-center gap-4">
              <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
              <div className="w-3 h-3 bg-primary/40 rounded-full" />
              <div className="w-3 h-3 bg-primary/20 rounded-full" />
            </div>
          </div>
        </div>
      </section>

      <section id="vision" className="py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="glass-card p-8 rounded-xl border-outline-variant/10">
              <div className="w-12 h-12 bg-secondary-container/30 rounded-xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-secondary">mood</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Emotion-based UI</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">The interface colors and complexity shift based on your mood input to prevent cognitive burnout.</p>
            </div>
            <div className="glass-card p-8 rounded-xl border-outline-variant/10">
              <div className="w-12 h-12 bg-primary-container/30 rounded-xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-primary">auto_awesome</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Smart Prioritization</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">Not all tasks are equal. We highlight what matters using the Eisenhower matrix and cognitive load metrics.</p>
            </div>
            <div className="glass-card p-8 rounded-xl border-outline-variant/10">
              <div className="w-12 h-12 bg-tertiary-container/30 rounded-xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-tertiary">psychology_alt</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Chaos-to-Clarity</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">A specialized workflow designed for neurodivergent brains and high-stress professionals.</p>
            </div>
            <div className="glass-card p-8 rounded-xl border-outline-variant/10">
              <div className="w-12 h-12 bg-error-container/30 rounded-xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-error">relax</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Stress-Reduction Mode</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">A one-click toggle that simplifies the entire dashboard into a minimal, calming workspace.</p>
            </div>
            <div className="glass-card p-8 rounded-xl border-outline-variant/10">
              <div className="w-12 h-12 bg-surface-container-highest rounded-xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-on-surface">lock_open</span>
              </div>
              <h3 className="text-xl font-bold mb-3">No Login Required</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">Start organizing immediately. Your data stays on your device until you choose to sync.</p>
            </div>
            <div className="bg-primary-container/20 p-8 rounded-xl flex flex-col justify-center items-center text-center">
              <h3 className="text-xl font-bold mb-3">Ready to start?</h3>
              <p className="text-on-surface-variant text-sm mb-6">Experience the engine for yourself.</p>
              <button
                type="button"
                className="primary-btn-gradient text-on-primary px-6 py-2 rounded-full font-bold shadow-lg"
                onClick={onStartJourney}
              >
                Try It Now
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 aurora-gradient">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="text-5xl md:text-6xl font-headline font-bold mb-8 tracking-tight">Take control of your mind today.</h2>
          <p className="text-xl text-on-surface-variant mb-12">Join 50,000+ users who found their focus with ZenTask.</p>
          <button
            type="button"
            className="primary-btn-gradient text-on-primary px-12 py-5 rounded-full font-label font-bold text-xl shadow-2xl shadow-primary/40 transition-transform hover:scale-105"
            onClick={onStartJourney}
          >
            Try ZenTask Now
          </button>
          <p className="mt-6 text-sm text-on-surface-variant font-medium">Free forever for personal use. No credit card required.</p>
        </div>
      </section>

      <footer className="bg-surface-container-low w-full py-12 px-8">
        <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto gap-6">
          <div className="text-lg font-bold text-indigo-600 font-headline">ZenTask</div>
          <div className="flex gap-8 text-xs text-slate-500">
            <a className="hover:text-indigo-400 transition-colors" href="#">Privacy</a>
            <a className="hover:text-indigo-400 transition-colors" href="#">Terms</a>
            <a className="hover:text-indigo-400 transition-colors" href="#">Support</a>
            <a className="hover:text-indigo-400 transition-colors" href="#">Philosophy</a>
          </div>
          <p className="text-xs text-slate-500">© 2024 ZenTask. Designed for the Supportive Horizon.</p>
        </div>
      </footer>
    </div>
  )
}
