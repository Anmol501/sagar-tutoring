const WHATSAPP = "917381501874";
const EMAIL = "mohantysagar1998@gmail.com";

export default function Booking() {
  const waMsg = encodeURIComponent(
    "Hi Sagar, I'd like to book a free trial session. My subject:  / My board / level: "
  );
  return (
    <section id="book" className="py-20 sm:py-28">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="card p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[var(--warm-soft)] blur-3xl opacity-60" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-[var(--accent-soft)] blur-3xl opacity-60" />

          <div className="relative">
            <div className="text-center mb-10">
              <span className="eyebrow">Get started</span>
              <h2 className="serif text-3xl sm:text-5xl mt-3">
                Book your free 20-min trial.
              </h2>
              <p className="mt-5 text-[var(--ink-soft)] max-w-xl mx-auto leading-relaxed">
                Easiest is WhatsApp — fastest reply, and you can send a screenshot of whatever you're stuck on. Email works too.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
              <a
                href={`https://wa.me/${WHATSAPP}?text=${waMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 p-5 rounded-xl border-2 border-[var(--warm)] bg-[var(--warm)] text-white hover:scale-[1.02] transition"
              >
                <div>
                  <div className="text-xs uppercase tracking-wider opacity-80">Recommended</div>
                  <div className="serif text-xl mt-1">Chat on WhatsApp</div>
                  <div className="text-sm opacity-80 mt-0.5">Fastest reply, send a screenshot of any problem</div>
                </div>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.7-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3M12 2C6.5 2 2 6.5 2 12c0 1.7.4 3.4 1.3 4.9L2 22l5.3-1.4c1.4.8 3.1 1.2 4.7 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2"/></svg>
              </a>

              <a
                href={`mailto:${EMAIL}?subject=Trial%20session%20request&body=Hi%20Sagar%2C%0A%0AI%27d%20like%20to%20book%20a%20trial%20session.%0A%0ASubject%3A%20%0ABoard%20%2F%20Level%3A%20%0AYour%20timezone%3A%20%0A%0AThanks%21`}
                className="group flex items-center justify-between gap-4 p-5 rounded-xl border border-[var(--rule-strong)] bg-[var(--bg-elevated)] hover:border-[var(--ink)] transition"
              >
                <div>
                  <div className="text-xs uppercase tracking-wider text-[var(--ink-muted)]">Or</div>
                  <div className="serif text-xl mt-1">Email</div>
                  <div className="text-sm text-[var(--ink-soft)] mt-0.5 break-all">{EMAIL}</div>
                </div>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[var(--ink-soft)] group-hover:text-[var(--ink)]"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>
              </a>
            </div>

            <p className="text-center mt-8 text-xs text-[var(--ink-muted)] max-w-md mx-auto leading-relaxed">
              Reply usually within a few hours · Sessions over Google Meet or Zoom · No commitment after the trial
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
