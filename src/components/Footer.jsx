import { Link } from 'react-router-dom';
import { Lightbulb, MapPin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-navy-950 text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-navy-800 mt-auto pt-8 pb-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 2-Column Layout (Section 1 & Section 4) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-6 items-start">
          
          {/* Section 1: Brand & Bio */}
          <div className="md:col-span-6 lg:col-span-6 space-y-3">
            <Link to="/" className="group flex items-center gap-2 flex-shrink-0">
              <div className="relative">
                <img
                  src="/b2y-logo.png"
                  alt="B2Y Infy Solutions"
                  className="h-9 w-auto transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-bold text-sm sm:text-base tracking-[0.06em] bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  B2Y Infy Solutions
                </span>
                <span className="text-sm font-semibold tracking-[0.08em] font-lucida logo_sub mt-0.5" style={{ color: "#ff6247" }}>
                  you Believe We Achieve
                </span>
              </div>
            </Link>
            
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-md">
              Leading technology solutions provider specializing in digital transformation, cloud solutions, and innovative software development.
            </p>

            {/* Social Icons */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/company/b2yinfy/"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-navy-800 hover:bg-accent-purple/10 hover:text-accent-purple flex items-center justify-center text-slate-500 transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>

              {/* Twitter / X */}
              <a
                href="https://x.com/b2yinfy"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-navy-800 hover:bg-accent-purple/10 hover:text-accent-purple flex items-center justify-center text-slate-500 transition-colors"
                aria-label="X (Twitter)"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/b2yinfysolutions"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-navy-800 hover:bg-accent-purple/10 hover:text-accent-purple flex items-center justify-center text-slate-500 transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H7.5v-3H10V9.5C10 7.01 11.49 5.65 13.75 5.65c1.08 0 2.21.19 2.21.19v2.43h-1.25c-1.23 0-1.61.77-1.61 1.56V12h2.74l-.44 3h-2.3v6.8c4.56-.93 8-4.96 8-9.8z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/b2yinfysolutions"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-navy-800 hover:bg-accent-purple/10 hover:text-accent-purple flex items-center justify-center text-slate-500 transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://www.youtube.com/watch?v=OSG3sdSiOi8"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-navy-800 hover:bg-red-500/10 hover:text-red-500 flex items-center justify-center text-slate-500 transition-colors"
                aria-label="YouTube"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href="https://www.whatsapp.com/channel/0029VaZpddKF1YlQjvFsbH2A"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-navy-800 hover:bg-emerald-500/10 hover:text-emerald-500 flex items-center justify-center text-slate-500 transition-colors"
                aria-label="WhatsApp"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.119.555 4.109 1.525 5.835L0 24l6.324-1.503C7.994 23.46 9.947 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.848 0-3.579-.494-5.079-1.356l-.364-.21-3.766.895.918-3.665-.23-.377A9.957 9.957 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm5.472-7.618c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347z" />
                </svg>
              </a>

            </div>
          </div>

          {/* Section 4: Get In Touch */}
          <div className="md:col-span-6 lg:col-span-6 space-y-3">
            <div className="flex items-center gap-2">
              <h3 className="text-xs sm:text-sm font-bold text-navy-900 dark:text-white font-display uppercase tracking-wider">
                Get In Touch
              </h3>
              <div className="h-0.5 flex-1 bg-accent-purple/20" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-500 dark:text-slate-400">
              
              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-full bg-accent-purple/10 text-accent-purple flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <div>
                  <p className="font-bold text-navy-900 dark:text-white text-[11px] uppercase tracking-wider mb-0.5">
                    Bengaluru
                  </p>
                  <p className="leading-snug text-[11px]">
                    Saket Callipolis, Sarjapur - Marathahalli Road, Bengaluru 560035
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-full bg-accent-purple/10 text-accent-purple flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <div>
                  <p className="font-bold text-navy-900 dark:text-white text-[11px] uppercase tracking-wider mb-0.5">
                    Hyderabad
                  </p>
                  <p className="leading-snug text-[11px]">
                    Providence Chamber Apartments, Begumpet, Hyderabad 500016
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-full bg-accent-purple/10 text-accent-purple flex items-center justify-center shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <div>
                  <p className="font-bold text-navy-900 dark:text-white text-[11px] uppercase tracking-wider mb-0.5">
                    Email
                  </p>
                  <a href="mailto:Info@b2yinfy.com" className="hover:text-accent-purple transition-colors text-[11px]">
                    Info@b2yinfy.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-full bg-accent-purple/10 text-accent-purple flex items-center justify-center shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <div>
                  <p className="font-bold text-navy-900 dark:text-white text-[11px] uppercase tracking-wider mb-0.5">
                    Phone
                  </p>
                  <a href="tel:+918919906085" className="hover:text-accent-purple transition-colors text-[11px]">
                    +91 8919906085
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-200 dark:border-navy-800 pt-4 text-center text-xs text-slate-500 dark:text-slate-400">
          <p className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <span>© 2026 B2Y Infy Solutions. All rights reserved.</span>
            <span className="text-slate-300 dark:text-navy-700">|</span>
            <Link
              to="/privacy-policy"
              className="hover:text-accent-purple transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-slate-300 dark:text-navy-700">|</span>
            <Link
              to="/terms-of-service"
              className="hover:text-accent-purple transition-colors"
            >
              Terms of Service
            </Link>
          </p>
        </div>

      </div>
    </footer>
  );
}
