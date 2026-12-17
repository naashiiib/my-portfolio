import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function ContactFooter() {
  const { contact, brand } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const input = document.createElement('input');
      input.value = contact.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <footer
      id="contact"
      className="pt-20 sm:pt-28 pb-24 px-5 sm:px-8 lg:px-14 bg-[#08080A]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start pb-16 border-b border-white/10">
          {/* Left: LET'S WORK TOGETHER. */}
          <div className="lg:col-span-5">
            <p
              data-agent="Copy"
              className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#E8391D] mb-2"
            >
              {contact.eyebrow}
            </p>
            <h2
              data-agent="Typeset"
              className="font-display text-[clamp(3rem,7.5vw,5.2rem)] uppercase leading-[0.9] text-[#F4F4F5] mb-5 text-balance"
            >
              {contact.headlineWhite}
              <br />
              <span className="text-[#E8391D]">{contact.headlineAccent}</span>
            </h2>
            <p className="text-sm text-[#A1A1AA] max-w-sm leading-relaxed">
              {contact.lead}
            </p>
          </div>

          {/* Middle: Stacked Contact Rows */}
          <div className="lg:col-span-4 space-y-2.5">
            <div className="rounded-[4px] border border-white/12 bg-[#0F0F13] px-4 py-3 flex items-center justify-between gap-3">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2.5 text-sm font-medium text-[#F4F4F5] hover:text-[#E8391D] transition-colors min-w-0 truncate"
              >
                <Mail className="h-4 w-4 text-[#E8391D] shrink-0" />
                <span className="truncate">{contact.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-white/15 bg-white/5 px-2.5 py-1.5 font-mono-label text-[10px] uppercase tracking-wider text-[#F4F4F5] hover:border-[#E8391D] hover:text-[#E8391D] transition-colors shrink-0 min-h-[32px]"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={contact.phoneHref}
              className="rounded-[4px] border border-white/12 bg-[#0F0F13] px-4 py-3 flex items-center justify-between gap-3 hover:border-[#E8391D] transition-colors min-h-[48px]"
            >
              <span className="inline-flex items-center gap-2.5 text-sm font-medium text-[#F4F4F5] tabular-nums-display">
                <Phone className="h-4 w-4 text-[#E8391D] shrink-0" />
                <span>{contact.phoneDisplay}</span>
              </span>
              <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                CALL
              </span>
            </a>

            {contact.socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-[4px] border border-white/12 bg-[#0F0F13] px-4 py-3 flex items-center justify-between gap-3 hover:border-[#E8391D] transition-colors min-h-[48px]"
              >
                <div className="flex items-baseline gap-3 min-w-0">
                  <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#A1A1AA] w-16 shrink-0">
                    {social.label}
                  </span>
                  <span className="text-sm text-[#F4F4F5] group-hover:text-[#E8391D] transition-colors truncate">
                    {social.handle}
                  </span>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-[#A1A1AA] group-hover:text-[#E8391D] shrink-0" />
              </a>
            ))}
          </div>

          {/* Right: SHIP IT FOR REAL. */}
          <div className="lg:col-span-3 lg:text-right">
            <p
              data-agent="Palette"
              className="font-display text-[clamp(2.5rem,5vw,3.75rem)] uppercase leading-[0.92] text-[#F4F4F5]"
            >
              {contact.subHeadlineWhite}
              <br />
              <span className="text-[#E8391D]">{contact.subHeadlineAccent}</span>
            </p>
          </div>
        </div>

        {/* Bottom Footer Row */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono-label text-[11px] uppercase tracking-widest text-[#A1A1AA]">
          <p className="text-[#F4F4F5]">{brand.name}</p>
          <p>{brand.university}</p>
          <p>{contact.location}</p>
        </div>
      </div>
    </footer>
  );
}
