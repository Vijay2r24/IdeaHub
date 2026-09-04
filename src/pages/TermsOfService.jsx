import { motion } from 'framer-motion';
import { FileText, Shield, Gift, CheckCircle2, AlertCircle } from 'lucide-react';
import { CONTACT } from '../constants';
import { T_TERMS } from '../translations';

export default function TermsOfService() {
  return (
    <div className="pt-24 pb-20 md:pb-24 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12" data-aos="fade-down">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-purple/10 text-accent-purple text-xs font-semibold uppercase tracking-wider mb-4">
            <FileText className="w-4 h-4" />
            {T_TERMS.BADGE}
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-navy-900 dark:text-white font-display mb-4">{T_TERMS.HEADING}</h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-xl mx-auto">{T_TERMS.SUBTEXT}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white dark:bg-navy-900 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-navy-700 shadow-xl space-y-8" data-aos="fade-up">

          <section className="space-y-3">
            <div className="flex items-center gap-2 text-accent-purple font-bold font-display text-lg">
              <Shield className="w-5 h-5 shrink-0" />
              <h2>{T_TERMS.S1_TITLE}</h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{T_TERMS.S1_BODY}</p>
          </section>

          <hr className="border-slate-100 dark:border-navy-800" />

          <section className="space-y-3">
            <div className="flex items-center gap-2 text-accent-purple font-bold font-display text-lg">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <h2>{T_TERMS.S2_TITLE}</h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{T_TERMS.S2_BODY}</p>
          </section>

          <hr className="border-slate-100 dark:border-navy-800" />

          <section className="space-y-3">
            <div className="flex items-center gap-2 text-accent-purple font-bold font-display text-lg">
              <Gift className="w-5 h-5 shrink-0" />
              <h2>{T_TERMS.S3_TITLE}</h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {T_TERMS.S3_BODY_1} <strong>{T_TERMS.S3_STRONG}</strong> {T_TERMS.S3_BODY_2}
            </p>
          </section>

          <hr className="border-slate-100 dark:border-navy-800" />

          <section className="space-y-3">
            <div className="flex items-center gap-2 text-accent-purple font-bold font-display text-lg">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <h2>{T_TERMS.S4_TITLE}</h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{T_TERMS.S4_BODY}</p>
          </section>

          <hr className="border-slate-100 dark:border-navy-800" />

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-navy-900 dark:text-white font-display">{T_TERMS.S5_TITLE}</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {T_TERMS.S5_BODY}{' '}
              <a href={`mailto:${CONTACT.EMAIL}`} className="text-accent-purple hover:underline font-semibold">{CONTACT.EMAIL}</a>.
            </p>
          </section>

        </motion.div>
      </div>
    </div>
  );
}
