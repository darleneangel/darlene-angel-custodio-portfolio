import { useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiCheck, HiClipboardCopy, HiMail } from "react-icons/hi";
import { Link } from "react-router-dom";

const EMAIL = "angel.lustre2005@gmail.com";

function QuickContact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(EMAIL);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-zinc-950 p-7 text-white dark:border dark:border-zinc-800">
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-fuchsia-500/20 blur-3xl" />

      <div className="relative">
        <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
          <HiMail className="text-xl" />
        </div>

        <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
          Let's connect
        </p>

        <h2 className="mt-2 text-2xl font-black">
          Have an idea?
          <br />
          Let's talk.
        </h2>

        <button
          onClick={copyEmail}
          className="mt-6 flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left transition hover:bg-white/10"
        >
          <span className="truncate text-sm text-zinc-300">
            {EMAIL}
          </span>

          {copied ? (
            <HiCheck className="ml-3 shrink-0 text-emerald-400" />
          ) : (
            <HiClipboardCopy className="ml-3 shrink-0 text-zinc-400" />
          )}
        </button>

        <div className="mt-5 flex gap-2">
          <a
            href="https://github.com/darleneangel"
            target="_blank"
            rel="noreferrer"
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 transition hover:bg-white hover:text-zinc-950"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 transition hover:bg-white hover:text-zinc-950"
          >
            <FaLinkedinIn />
          </a>

          <Link
            to="/contact"
            className="ml-auto flex items-center rounded-xl bg-white px-5 text-sm font-bold text-zinc-950 transition hover:bg-zinc-200"
          >
            Contact Me
          </Link>
        </div>
      </div>
    </div>
  );
}

export default QuickContact;