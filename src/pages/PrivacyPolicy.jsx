import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Eye, FileText, CheckCircle2 } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="pt-24 pb-20 md:pb-24 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
          data-aos="fade-down"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-purple/10 text-accent-purple text-xs font-semibold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-4 h-4" />
            Legal & Security
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-navy-900 dark:text-white font-display mb-4">
            Privacy Policy
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            At B2Y Infy Solutions and Idea Hub, we value your trust and protect your personal information and submitted ideas.
          </p>
        </motion.div>

        {/* Content Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-navy-900 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-navy-700 shadow-xl space-y-8"
          data-aos="fade-up"
        >
          {/* Section 1 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-accent-purple font-bold font-display text-lg">
              <Eye className="w-5 h-5 shrink-0" />
              <h2>1. Information We Collect</h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              When you use Idea Hub, we collect information you provide directly to us through forms, including your Name, Email Address, Contact Number, Idea Category, Concept Description, Problem & Solution Statements, Expected Impact, and optional supporting files.
            </p>
          </section>

          <hr className="border-slate-100 dark:border-navy-800" />

          {/* Section 2 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-accent-purple font-bold font-display text-lg">
              <FileText className="w-5 h-5 shrink-0" />
              <h2>2. How We Use Your Information</h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
              We use the collected information strictly for evaluating, processing, and rewarding submitted concepts:
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Evaluating ideas for team review and potential <strong>Z-Cat Money Rewards / Prizes</strong>.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Communicating with you regarding your submission status and reward eligibility.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Improving platform user experience and maintaining service security.</span>
              </li>
            </ul>
          </section>

          <hr className="border-slate-100 dark:border-navy-800" />

          {/* Section 3 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-accent-purple font-bold font-display text-lg">
              <Lock className="w-5 h-5 shrink-0" />
              <h2>3. Protection of Submitted Ideas & IP</h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              We respect your intellectual property rights. All submitted ideas remain confidential to B2Y Infy Solutions' evaluation team and will not be sold, rented, or distributed to unauthorized third parties without consent.
            </p>
          </section>

          <hr className="border-slate-100 dark:border-navy-800" />

          {/* Section 4 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-navy-900 dark:text-white font-display">
              4. Contact Us
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              If you have any questions about this Privacy Policy, please contact B2Y Infy Solutions at{' '}
              <a href="mailto:Info@b2yinfy.com" className="text-accent-purple hover:underline font-semibold">
                Info@b2yinfy.com
              </a>.
            </p>
          </section>
        </motion.div>

      </div>
    </div>
  );
}
