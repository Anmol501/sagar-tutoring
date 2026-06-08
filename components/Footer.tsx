const WHATSAPP = "917381501874";
const EMAIL = "mohantysagar1998@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/sagar-mohanty11/";

export default function Footer() {
  return (
    <footer className="border-t hairline py-10 mt-auto">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid md:grid-cols-3 gap-6 items-start">
        <div>
          <div className="serif text-lg flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--warm)]" />
            Sagar Mohanty
          </div>
          <p className="text-xs text-[var(--ink-muted)] mt-2 max-w-xs leading-relaxed">
            One-on-one tutoring in Calculus, Statistics, and Linear Algebra. Bengaluru, India.
          </p>
        </div>
        <div className="text-sm">
          <div className="text-xs uppercase tracking-wider text-[var(--ink-muted)] mb-3">Reach me</div>
          <ul className="space-y-1.5 text-[var(--ink-soft)]">
            <li><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)]">Chat on WhatsApp</a></li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-[var(--ink)] break-all">{EMAIL}</a></li>
            <li><a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)]">LinkedIn</a></li>
          </ul>
        </div>
        <div className="text-sm">
          <div className="text-xs uppercase tracking-wider text-[var(--ink-muted)] mb-3">Site</div>
          <ul className="space-y-1.5 text-[var(--ink-soft)]">
            <li><a href="#subjects" className="hover:text-[var(--ink)]">Subjects</a></li>
            <li><a href="#how-i-teach" className="hover:text-[var(--ink)]">How I teach</a></li>
            <li><a href="/tools" className="hover:text-[var(--ink)]">Free tools</a></li>
            <li><a href="#faq" className="hover:text-[var(--ink)]">FAQ</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-5 sm:px-8 mt-10 pt-6 border-t hairline text-xs text-[var(--ink-muted)] flex flex-wrap justify-between gap-2">
        <span>© {new Date().getFullYear()} Sagar Mohanty. All rights reserved.</span>
        <span>Built with care · Hosted on Vercel</span>
      </div>
    </footer>
  );
}
