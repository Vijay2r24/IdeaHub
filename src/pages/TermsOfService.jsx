import { motion } from 'framer-motion';
import { FileText, Shield, Gift, CheckCircle2, AlertCircle } from 'lucide-react';

export default function TermsOfService() {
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
            <FileText className="w-4 h-4" />
            Terms & Conditions
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-navy-900 dark:text-white font-display mb-4">
            Terms of Service
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Please review the terms governing your use of Idea Hub and submission of innovative concepts to B2Y Infy Solutions.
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
              <Shield className="w-5 h-5 shrink-0" />
              <h2>1. Acceptance of Terms</h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              By accessing Idea Hub or submitting any idea, project, or document, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the platform.
            </p>
          </section>

          <hr className="border-slate-100 dark:border-navy-800" />

          {/* Section 2 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-accent-purple font-bold font-display text-lg">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <h2>2. Originality & Ownership Declaration</h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              You warrant and declare that all ideas, text, and supporting material submitted through Idea Hub are your own original work and do not infringe upon any third-party intellectual property, trademark, copyright, or trade secrets.
            </p>
          </section>

          <hr className="border-slate-100 dark:border-navy-800" />

          {/* Section 3 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-accent-purple font-bold font-display text-lg">
              <Gift className="w-5 h-5 shrink-0" />
              <h2>3. Z-Cat Money Reward / Prize Eligibility</h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Submitting an idea does not automatically guarantee financial compensation. All submitted ideas will be reviewed by the B2Y Infy Solutions panel. Selected ideas may be eligible for a <strong>Z-Cat Money Reward / Prize</strong> based on feasibility, uniqueness, and business impact. The team's evaluation decision is final.
            </p>
          </section>

          <hr className="border-slate-100 dark:border-navy-800" />

          {/* Section 4 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-accent-purple font-bold font-display text-lg">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <h2>4. Platform Use Guidelines</h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Users must refrain from submitting spam, offensive material, malicious software, or confidential information belonging to third parties. B2Y Infy Solutions reserves the right to remove any submission violating these guidelines.
            </p>
          </section>

          <hr className="border-slate-100 dark:border-navy-800" />

          {/* Section 5 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-navy-900 dark:text-white font-display">
              5. Contact & Support
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              For questions regarding our Terms of Service, please reach out to{' '}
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
