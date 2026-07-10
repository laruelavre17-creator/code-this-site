import { Link } from "@tanstack/react-router";
import { Send, Sparkles, Star } from "lucide-react";
import { SITE } from "@/config/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-background/70 backdrop-blur-2xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-3 rounded-full px-2 py-1 transition hover:bg-white/5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
            <img src={SITE.logoUrl} alt="" className="h-8 w-8 rounded-full object-cover" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="display hidden text-sm tracking-[0.2em] text-gradient-gold sm:block">
              {SITE.brandName}
            </span>
            <span className="hidden text-[10px] uppercase tracking-[0.28em] text-muted-foreground sm:block">
              Premium delivery
            </span>
          </div>
        </Link>
        <div className="flex items-center gap-2">
          <a
            href={SITE.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary hidden sm:inline-flex"
          >
            <Star className="h-3.5 w-3.5" /> Recensioni
          </a>
          <a
            href={SITE.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <Send className="h-3.5 w-3.5" /> Telegram
          </a>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-background/40 backdrop-blur">
      <div className="mx-auto flex min-h-20 max-w-7xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
            <Sparkles className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="text-sm font-semibold tracking-[0.16em] text-foreground">{SITE.brandName}</p>
            <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">Sito dimostrativo</p>
          </div>
        </div>
        <p className="text-center text-[10px] font-semibold uppercase tracking-[0.25em] text-muted-foreground sm:text-left">
          © {SITE.year} {SITE.brandName}
        </p>
        <a
          href={SITE.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Telegram"
          className="btn-primary w-fit px-4 py-3"
        >
          <Send className="h-3.5 w-3.5" /> Contattaci
        </a>
      </div>
    </footer>
  );
}
