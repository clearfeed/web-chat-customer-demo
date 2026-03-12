import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Navigation */}
      <nav className="border-b border-slate-100 bg-white/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image
              src="/cf-logo-round.png"
              alt="ClearFeed"
              width={130}
              height={32}
              className="h-8 w-auto"
            />
          </div>
          <a
            href="https://www.clearfeed.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
          >
            clearfeed.ai →
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-16 px-6">
        {/* Background gradient blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-50 rounded-full blur-3xl opacity-60" />
          <div className="absolute top-20 right-1/4 w-72 h-72 bg-purple-50 rounded-full blur-3xl opacity-50" />
        </div>

        <div className="relative max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-indigo-100">
              <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
              Live Demo
            </div>
            <div className="inline-flex items-center gap-1.5 bg-violet-50 text-violet-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-violet-100">
              <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2a1 1 0 011 1v1.07A8.001 8.001 0 0119.93 11H21a1 1 0 110 2h-1.07A8.001 8.001 0 0113 19.93V21a1 1 0 11-2 0v-1.07A8.001 8.001 0 014.07 13H3a1 1 0 110-2h1.07A8.001 8.001 0 0111 4.07V3a1 1 0 011-1zm0 4a6 6 0 100 12A6 6 0 0012 6zm0 2a4 4 0 110 8 4 4 0 010-8zm0 2a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
              AI Agent Enabled
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 leading-tight tracking-tight mb-5">
            ClearFeed{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
              Web Chat Widget
            </span>
          </h1>

          <p className="text-lg text-slate-500 max-w-xl mx-auto mb-8 leading-relaxed">
            Enable customers to initiate chats and submit support requests via a
            lightweight chat widget — with an{" "}
            <span className="text-slate-700 font-medium">AI Agent</span> that
            resolves queries instantly, powered by ClearFeed.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://www.clearfeed.ai/slack/integration/web-chat"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white border border-slate-200 hover:border-indigo-300 text-slate-700 font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Learn More
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
              How to Use This Demo
            </h2>
            <p className="text-slate-500 max-w-lg mx-auto">
              The ClearFeed widget is already active on this page. Click the chat
              icon in the bottom-right corner to start a conversation.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-5">
            {/* Step 1 */}
            <div className="step-card bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
              <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center mb-4">
                <span className="text-indigo-600 font-bold text-lg">1</span>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Click the Chat Icon</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Look for the chat bubble in the bottom-right corner of this page and
                click it to open the widget.
              </p>
            </div>

            {/* Step 2 */}
            <div className="step-card bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
              <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center mb-4">
                <span className="text-purple-600 font-bold text-lg">2</span>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Start a Conversation</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Type your message or question. The widget supports rich text and
                file attachments for seamless communication.
              </p>
            </div>

            {/* Step 3 */}
            <div className="step-card bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
              <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center mb-4">
                <span className="text-emerald-600 font-bold text-lg">3</span>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Get Support</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                The AI Agent attempts to resolve your query instantly. If it
                can&apos;t, your request is escalated to the support team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Agent callout */}
      <section className="py-14 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center gap-6 bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-8">
            <div className="flex-shrink-0 w-12 h-12 bg-violet-100 rounded-2xl flex items-center justify-center">
              <svg className="w-6 h-6 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
              </svg>
            </div>
            <div className="flex-1 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                <h3 className="font-semibold text-slate-900">AI Agent is active in this demo</h3>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">
                ClearFeed&apos;s AI Agent is connected to your knowledge base and resolves common queries automatically —
                no human needed. Complex requests are seamlessly escalated to your team in Slack.
              </p>
            </div>
            <a
              href="https://www.clearfeed.ai/ai-agents"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 inline-flex items-center gap-1.5 text-sm font-medium text-violet-600 hover:text-violet-700 transition-colors whitespace-nowrap"
            >
              Learn about AI Agents
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Image
              src="/cf-logo.svg"
              alt="ClearFeed"
              width={100}
              height={24}
              className="h-6 w-auto opacity-60"
            />
            <span className="text-slate-300">|</span>
            <span>Web Chat Widget Demo</span>
          </div>
          <div className="flex items-center gap-5 text-sm">
            <a
              href="https://docs.clearfeed.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-indigo-600 transition-colors"
            >
              Docs
            </a>
            <a
              href="https://www.clearfeed.ai/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-indigo-600 transition-colors"
            >
              Privacy
            </a>
            <a
              href="https://www.clearfeed.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-indigo-600 transition-colors"
            >
              clearfeed.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
