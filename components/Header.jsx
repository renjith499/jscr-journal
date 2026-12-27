"use client";

import { Menu, Moon, Search, Sun, X } from "lucide-react";
import Link from "next/link";
import { AuthButton } from "./auth/AuthButton";

const navigation = [
  ["Home", "/"],
  ["Articles", "/#articles"],
  ["Connected research", "/research-lineage"],
  ["Subjects", "/#categories"],
  ["Research tools", "/tools"],
  ["Learning & outreach", "/learn"],
  ["About", "/#about"],
];

export function Header({ darkMode, setDarkMode, open, setOpen }) {
  return (
    <header className="journal-header">
      <div className="journal-progress" style={{ width: "var(--scroll-progress, 0%)" }} />
      <div className="journal-container journal-masthead">
        <Link href="/" aria-label="JSCR home" className="journal-brand" onClick={() => setOpen(false)}>
          <span className="journal-wordmark">JSCR</span>
          <span className="journal-brand-title">Journal of Scientific Computing &amp; Research</span>
        </Link>
        <div className="hidden items-center gap-4 lg:flex">
          <AuthButton />
          <Link href="/#article-query" aria-label="Search articles" className="journal-icon-button"><Search size={19} /></Link>
          <button type="button" onClick={() => setDarkMode(!darkMode)} aria-label="Toggle theme" className="journal-icon-button">{darkMode ? <Sun size={19} /> : <Moon size={19} />}</button>
        </div>
        <button type="button" onClick={() => setOpen(!open)} className="journal-icon-button journal-menu-toggle lg:hidden" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="journal-mobile-nav">{open ? <X /> : <Menu />}</button>
      </div>
      <div className="journal-nav-band">
        <div className="journal-container hidden items-center justify-between gap-4 lg:flex">
          <nav className="journal-nav" aria-label="Main navigation">
            {navigation.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <Link href="/submit-paper" className="journal-submit">Submit manuscript</Link>
        </div>
      </div>
      {open && (
        <nav id="journal-mobile-nav" className="journal-container journal-mobile-nav lg:hidden" aria-label="Mobile navigation">
          {navigation.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
          <Link href="/submit-paper" className="journal-submit" onClick={() => setOpen(false)}>Submit manuscript</Link>
          <button type="button" onClick={() => setDarkMode(!darkMode)} className="journal-icon-button justify-start">{darkMode ? <Sun size={18} /> : <Moon size={18} />} Theme</button>
          <AuthButton mobile onNavigate={() => setOpen(false)} />
        </nav>
      )}
    </header>
  );
}
