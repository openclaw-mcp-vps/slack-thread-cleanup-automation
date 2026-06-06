export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Slack Automation
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Auto-archive dead Slack threads<br />
          <span className="text-[#58a6ff]">after X days</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          ThreadSweep connects to your Slack workspace and silently archives or deletes threads that have gone cold — based on rules you define. No more noise, no more clutter.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Started — $19/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. Works with any Slack workspace.</p>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {["Slack OAuth", "Configurable inactivity window", "Whitelist channels", "Blacklist threads", "Webhook-driven", "Audit log"].map((f) => (
            <span key={f} className="bg-[#161b22] border border-[#30363d] text-[#8b949e] text-sm px-3 py-1 rounded-full">{f}</span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$19</p>
          <p className="text-[#8b949e] text-sm mb-6">per month, per workspace</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited channels monitored",
              "Custom inactivity rules (1–365 days)",
              "Whitelist & blacklist support",
              "Real-time Slack webhooks",
              "Full audit log & history",
              "Email digest reports",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does ThreadSweep decide what to archive?</h3>
            <p className="text-[#8b949e] text-sm">You set an inactivity threshold (e.g. 14 days). Any thread with no new messages after that window is automatically archived or deleted based on your preference. You can whitelist important channels or pin threads to exclude them.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Is it safe? Can I recover archived threads?</h3>
            <p className="text-[#8b949e] text-sm">ThreadSweep archives threads by default — Slack keeps the content accessible to admins. You can also configure it to only notify you before taking action, giving you a review window. A full audit log is always available in your dashboard.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">What Slack permissions does it need?</h3>
            <p className="text-[#8b949e] text-sm">ThreadSweep uses Slack OAuth and requests only the minimum scopes needed: reading channel history and managing channel archives. It never reads private DMs and all access can be revoked from your Slack admin panel at any time.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-sm text-[#8b949e]">
        © {new Date().getFullYear()} ThreadSweep. All rights reserved.
      </footer>
    </main>
  );
}
