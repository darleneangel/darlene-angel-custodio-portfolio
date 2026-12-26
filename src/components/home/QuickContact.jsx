import { useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiCheck, HiClipboardCopy, HiMail } from "react-icons/hi";
import { Link } from "react-router-dom";

const EMAIL = "angel.lustre2005@gmail.com";

function QuickContact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const input = document.createElement("input");
      input.value = EMAIL;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }

    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl bg-zinc-950 p-5 text-white dark:border dark:border-zinc-800">
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-fuchsia-500/20 blur-3xl" />

      <div className="relative">
        <a
          href={`mailto:${EMAIL}`}
          aria-label="Send an email"
          className="mb-5 flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 transition hover:bg-[#9F3F67]"
        >
          <HiMail className="text-lg" />
        </a>

        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
          Let's connect
        </p>

        <h2 className="mt-1 text-xl font-black leading-tight">
          Have an idea?
          <br />
          Let's talk.
        </h2>

        <button
          type="button"
          onClick={copyEmail}
          title="Click to copy email"
          className="mt-4 flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-left transition hover:bg-white/10"
        >
          <span className="truncate text-xs text-zinc-300">
            {copied ? "Email copied!" : EMAIL}
          </span>

          {copied ? (
            <HiCheck className="ml-2 shrink-0 text-emerald-400" />
          ) : (
            <HiClipboardCopy className="ml-2 shrink-0 text-zinc-400" />
          )}
        </button>

        <div className="mt-3.5 flex items-center gap-2">
          <a
            href="https://github.com/darleneangel"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-sm transition hover:bg-white hover:text-zinc-950"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-sm transition hover:bg-white hover:text-zinc-950"
          >
            <FaLinkedinIn />
          </a>

          <Link
            to="/contact"
            className="ml-auto flex h-9 items-center rounded-lg bg-white px-4 text-xs font-bold text-zinc-950 transition hover:bg-zinc-200"
          >
            Contact Me
          </Link>
        </div>
      </div>
    </div>
  );
}

export default QuickContact;