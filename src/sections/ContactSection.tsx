import { useState, type FormEvent } from "react";
import { ArrowUpRight, Download, FileText, Mail, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import SectionHeader from "@/components/SectionHeader";
import SectionLabel from "@/components/SectionLabel";
import { profile } from "@/data/profile";

const contacts = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  { label: "Phone", value: profile.phone, href: profile.phoneHref, icon: Phone },
  {
    label: "GitHub",
    value: "github.com/geraldfranz",
    href: profile.github,
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/geraldfranzberja",
    href: profile.linkedin,
    icon: FaLinkedin,
  },
];

const inputClass =
  "w-full rounded-lg border border-[var(--card-border)] bg-[image:var(--card-gradient)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-faint)] focus:border-[var(--text-muted)]";

const rowClass =
  "flex items-center justify-between gap-4 border-b border-[var(--card-border)] py-5 transition hover:bg-black/[0.03] dark:hover:bg-white/[0.05]";

const labelClass =
  "font-mono text-xs uppercase tracking-widest text-[var(--text-faint)]";

function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(`Portfolio Message from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="mx-auto max-w-3xl scroll-mt-20 border-t border-[var(--card-border)] py-16">
      <SectionHeader
        eyebrow="Let's connect"
        title="Get in Touch."
        intro="Have a question, an opportunity, or just want to connect? Feel free to reach out. I'd be happy to hear from you."
      />

      <div className="mt-14 border-t border-[var(--card-border)]">
        {contacts.map(({ label, value, href, icon: Icon }) => {
          const external = href.startsWith("https://");
          return (
            <a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
              className={rowClass}
            >
              <div className="flex min-w-0 items-center gap-4">
                <Icon size={18} className="shrink-0 text-[var(--text-muted)]" />
                <div className="min-w-0">
                  <p className={labelClass}>{label}</p>
                  <p className="mt-1 break-all text-sm font-medium">{value}</p>
                </div>
              </div>
              <ArrowUpRight size={16} className="shrink-0 text-[var(--text-faint)]" />
            </a>
          );
        })}

        <a href={profile.resume} download={profile.resumeFileName} className={rowClass}>
          <div className="flex items-center gap-4">
            <FileText size={18} className="text-[var(--text-muted)]" />
            <div>
              <p className={labelClass}>Resume</p>
              <p className="mt-1 text-sm font-medium">Download PDF</p>
            </div>
          </div>
          <Download size={16} className="text-[var(--text-faint)]" />
        </a>
      </div>

      <div className="mt-16">
        <SectionLabel>01 — send a message</SectionLabel>
        <form onSubmit={handleSubmit} className="mt-4 space-y-5 border-t border-[var(--card-border)] pt-6">
          <div className="space-y-2">
            <label htmlFor="name" className={labelClass}>Your name</label>
            <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" required className={inputClass} />
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className={labelClass}>Your email</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" required className={inputClass} />
          </div>
          <div className="space-y-2">
            <label htmlFor="message" className={labelClass}>Your message</label>
            <textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write your message..." rows={5} required className={`${inputClass} resize-y`} />
          </div>
          <button
            type="submit"
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--card-border)] bg-[image:var(--card-gradient)] px-5 py-3 text-sm font-medium transition hover:opacity-80"
          >
            Send Message
            <ArrowUpRight size={15} />
          </button>
          <p className="text-xs text-[var(--text-faint)]">
            This opens your email app with the message filled in.
          </p>
        </form>
      </div>
    </section>
  );
}

export default ContactSection;
