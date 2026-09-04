import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Eye, FileText, CheckCircle2 } from 'lucide-react';
import { CONTACT } from '../constants';
import { T_PRIVACY } from '../translations';

export default function PrivacyPolicy() {
  return (
    <div className="pt-24 pb-20 md:pb-24 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12" data-aos="fade-down">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-purple/10 text-accent-purple text-xs font-semibold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-4 h-4" />
            {T_PRIVACY.BADGE}
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-navy-900 dark:text-white font-display mb-4">{T_PRIVACY.HEADING}</h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-xl mx-auto">{T_PRIVACY.SUBTEXT}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white dark:bg-navy-900 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-navy-700 shadow-xl space-y-8" data-aos="fade-up">

          <section className="space-y-3">
            <div className="flex items-center gap-2 text-accent-purple font-bold font-display text-lg">
              <Eye className="w-5 h-5 shrink-0" />
              <h2>{T_PRIVACY.S1_TITLE}</h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{T_PRIVACY.S1_BODY}</p>
          </section>

          <hr className="border-slate-100 dark:border-navy-800" />

          <section className="space-y-3">
            <div className="flex items-center gap-2 text-accent-purple font-bold font-display text-lg">
              <FileText className="w-5 h-5 shrink-0" />
              <h2>{T_PRIVACY.S2_TITLE}</h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3">{T_PRIVACY.S2_INTRO}</p>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Evaluating ideas for team review and potential <strong>{T_PRIVACY.S2_ITEM1_STRONG}</strong>.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{T_PRIVACY.S2_ITEM2}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{T_PRIVACY.S2_ITEM3}</span>
              </li>
            </ul>
          </section>

          <hr className="border-slate-100 dark:border-navy-800" />

          <section className="space-y-3">
            <div className="flex items-center gap-2 text-accent-purple font-bold font-display text-lg">
              <Lock className="w-5 h-5 shrink-0" />
              <h2>{T_PRIVACY.S3_TITLE}</h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{T_PRIVACY.S3_BODY}</p>
          </section>

          <hr className="border-slate-100 dark:border-navy-800" />

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-navy-900 dark:text-white font-display">{T_PRIVACY.S4_TITLE}</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {T_PRIVACY.S4_BODY}{' '}
              <a href={`mailto:${CONTACT.EMAIL}`} className="text-accent-purple hover:underline font-semibold">{CONTACT.EMAIL}</a>.
            </p>
          </section>

        </motion.div>
      </div>
    </div>
  );
}
