import { Link } from 'react-router-dom';
import { Lightbulb } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center">
                <Lightbulb className="w-4 h-4 text-white" />
              </div>
              <span className="text-base font-bold text-white font-display">IDEA HUB</span>
            </Link>
            <p className="text-sm text-slate-400 italic">"Your idea could change everything."</p>
            <p className="text-xs text-slate-500 mt-1">Share. Discover. Connect. Build.</p>
          </div>
          <p className="text-xs text-slate-500">© 2026 Idea Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
