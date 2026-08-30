import { motion } from 'framer-motion';
import { Lightbulb, Share2, Users, Hammer, Rocket } from 'lucide-react';

const STEPS = [
  { icon: Lightbulb, title: 'Think', desc: 'Every breakthrough starts with a spark of curiosity.' },
  { icon: Share2, title: 'Share', desc: 'Put your idea out there for the world to see.' },
  { icon: Users, title: 'Connect', desc: 'Find collaborators, mentors, and supporters.' },
  { icon: Hammer, title: 'Build', desc: 'Turn concepts into prototypes and products.' },
  { icon: Rocket, title: 'Impact', desc: 'Create change that matters on a global scale.' },
];

const STATS = [
  { value: '10K+', label: 'Ideas' },
  { value: '25K+', label: 'Creators' },
  { value: '100K+', label: 'Upvotes' },
  { value: '50+', label: 'Countries' },
];

export default function About() {
  return (
    <div className="pt-24 pb-24 md:pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-3xl md:text-5xl font-bold text-navy-900 dark:text-white font-display mb-4">
            Ideas Start Small.{' '}
            <span className="gradient-text">Impact Doesn't.</span>
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Idea Hub is where creators, dreamers, and builders come together to share ideas that shape the future.
          </p>
        </motion.div>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 p-8 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700"
        >
          <h2 className="text-2xl font-bold text-navy-900 dark:text-white mb-4 font-display">Our Mission</h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            We believe every person has ideas worth sharing. Idea Hub exists to democratize innovation — giving everyone a platform to voice their concepts, connect with like-minded creators, and find the support needed to bring ideas to life. From a napkin sketch to a launched product, we're here for every step of the journey.
          </p>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 p-8 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700"
        >
          <h2 className="text-2xl font-bold text-navy-900 dark:text-white mb-4 font-display">Why Idea Hub?</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { title: 'Discover', desc: 'Browse thousands of ideas across every category imaginable.' },
              { title: 'Collaborate', desc: 'Connect with creators who share your passion and vision.' },
              { title: 'Validate', desc: 'Get real feedback through upvotes, comments, and community engagement.' },
              { title: 'Launch', desc: 'Take your idea from concept to reality with community support.' },
            ].map((item) => (
              <div key={item.title}>
                <h3 className="font-semibold text-navy-900 dark:text-white mb-1">{item.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold text-navy-900 dark:text-white mb-8 font-display text-center">How It Works</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-5 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700"
              >
                <div className="w-12 h-12 rounded-xl bg-accent-purple/10 flex items-center justify-center mx-auto mb-3">
                  <step.icon className="w-6 h-6 text-accent-purple" />
                </div>
                <span className="text-xs font-bold text-accent-purple">{i + 1}</span>
                <h3 className="font-semibold text-navy-900 dark:text-white mt-1 mb-1">{step.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center p-6 rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 dark:from-navy-800 dark:to-navy-900">
                <p className="text-3xl font-bold text-white font-display">{stat.value}</p>
                <p className="text-sm text-slate-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.section>

        <section id="guidelines" className="mb-16 p-8 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700">
          <h2 className="text-xl font-bold text-navy-900 dark:text-white mb-3 font-display">Community Guidelines</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">Be respectful, constructive, and original. Share ideas you genuinely believe in. Give credit where due. Help others grow.</p>
        </section>

        <section id="contact" className="mb-16 p-8 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700">
          <h2 className="text-xl font-bold text-navy-900 dark:text-white mb-3 font-display">Contact</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">Reach us at <a href="mailto:hello@ideahub.com" className="text-accent-purple hover:underline">hello@ideahub.com</a></p>
        </section>

        <section id="privacy" className="mb-8 p-8 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700">
          <h2 className="text-xl font-bold text-navy-900 dark:text-white mb-3 font-display">Privacy Policy</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">We respect your privacy. Your data is stored locally and we never share personal information with third parties.</p>
        </section>

        <section id="terms" className="p-8 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700">
          <h2 className="text-xl font-bold text-navy-900 dark:text-white mb-3 font-display">Terms of Service</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">By using Idea Hub, you agree to share ideas responsibly and respect intellectual property rights of others.</p>
        </section>
      </div>
    </div>
  );
}
