import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Mail, Phone, User, Gift, Award, Sparkles, Lightbulb, Rocket, Coins, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';
import Button from '../components/Button';
import { useIdeas } from '../hooks/useIdeas';

// Initialize EmailJS with Public Key
emailjs.init('x3xhrCr3giGJONW02');

const CATEGORIES = [
  'Technology & AI Innovation',
  'Software & Mobile Application',
  'Cloud & Infrastructure',
  'Business Strategy & Growth',
  'Product Feature Idea',
  'Process Automation & Improvement',
  'Digital Marketing & Sales',
  'Creative & Non-Technical',
  'Other Innovative Concept',
];

const INITIAL_FORM = {
  submitterName: '',
  email: '',
  contactNumber: '',
  category: '',
  description: '',
  problem: '',
  solution: '',
  impact: '',
  estimatedEffort: '',
  additionalComments: '',
  consent: false,
};

function SubmitIdeaAnimation() {
  return (
    <div className="relative w-full aspect-square max-w-xs sm:max-w-sm mx-auto flex items-center justify-center my-4 lg:my-6">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-accent-purple/20 via-amber-500/15 to-accent-blue/20 rounded-full blur-3xl" />

      {/* Central Pulsing Sphere */}
      <motion.div
        animate={{ scale: [1, 1.06, 1], rotate: [0, 4, -4, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-3xl bg-gradient-to-tr from-accent-purple via-purple-600 to-amber-400 p-0.5 shadow-2xl shadow-purple-500/30 flex items-center justify-center z-10"
      >
        <div className="w-full h-full bg-navy-950/85 rounded-[22px] backdrop-blur-xl flex flex-col items-center justify-center p-4 text-center">
          <motion.div
            animate={{ y: [-4, 4, -4] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Lightbulb className="w-10 h-10 sm:w-12 sm:h-12 text-amber-400 drop-shadow-[0_0_15px_rgba(251,191,36,0.6)] mb-2" />
          </motion.div>
          <span className="text-[10px] sm:text-xs font-bold tracking-wider text-amber-300 uppercase font-display">Idea Hub</span>
        </div>
      </motion.div>

      {/* Orbit Rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className="absolute w-64 h-64 sm:w-72 sm:h-72 rounded-full border border-dashed border-amber-500/30 dark:border-amber-400/20"
      />

      {/* Floating Badges */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, delay: 0 }}
        className="absolute top-2 left-0 sm:left-2 z-20"
      >
        <div className="flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-white/90 dark:bg-navy-800/90 border border-slate-200 dark:border-navy-700 shadow-xl text-xs font-semibold text-navy-900 dark:text-white backdrop-blur-md">
          <Gift className="w-4 h-4 text-amber-500 shrink-0" />
          <span>Z-Cat Rewards</span>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, delay: 0.8 }}
        className="absolute bottom-6 right-0 sm:right-2 z-20"
      >
        <div className="flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-white/90 dark:bg-navy-800/90 border border-slate-200 dark:border-navy-700 shadow-xl text-xs font-semibold text-navy-900 dark:text-white backdrop-blur-md">
          <Sparkles className="w-4 h-4 text-purple-500 shrink-0" />
          <span>Review & Prizes</span>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, delay: 1.5 }}
        className="absolute bottom-2 left-2 sm:left-4 z-20"
      >
        <div className="flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-white/90 dark:bg-navy-800/90 border border-slate-200 dark:border-navy-700 shadow-xl text-xs font-semibold text-navy-900 dark:text-white backdrop-blur-md">
          <Rocket className="w-4 h-4 text-blue-500 shrink-0" />
          <span>Turn Into Reality</span>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        className="absolute top-4 right-2 sm:right-4 z-20"
      >
        <div className="flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-white/90 dark:bg-navy-800/90 border border-slate-200 dark:border-navy-700 shadow-xl text-xs font-semibold text-navy-900 dark:text-white backdrop-blur-md">
          <Coins className="w-4 h-4 text-emerald-500 shrink-0" />
          <span>Money Rewards</span>
        </div>
      </motion.div>
    </div>
  );
}

export default function SubmitIdea() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const { addIdea } = useIdeas();
  const navigate = useNavigate();

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.submitterName.trim()) newErrors.submitterName = 'Please enter your name.';
    if (!form.email.trim()) newErrors.email = 'Please enter your email address.';
    if (!form.contactNumber.trim()) newErrors.contactNumber = 'Please enter your contact number.';
    if (!form.category) newErrors.category = 'Please select a category.';
    if (!form.description.trim()) newErrors.description = 'Please describe your idea.';
    if (!form.problem.trim()) newErrors.problem = 'Please specify what problem it solves.';
    if (!form.solution.trim()) newErrors.solution = 'Please explain how it will work.';
    if (!form.impact.trim()) newErrors.impact = 'Please enter expected impact / benefits.';
    if (!form.consent) newErrors.consent = 'You must agree to the declaration / consent.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }

    setLoading(true);

    const templateParams = {
      title: form.submitterName || 'IDEA HUB Submission',
      name: form.submitterName,
      email: form.email,
      contact_number: form.contactNumber,
      idea_category: form.category,
      idea_description: form.description,
      problem: form.problem,
      how_it_works: form.solution,
      expected_impact: form.impact,
      estimated_cost: form.estimatedEffort || 'N/A',
      additional_comments: form.additionalComments || 'N/A',
      original_work_declaration: form.consent ? 'Confirmed (I declare that this idea is my original work)' : 'No',
    };

    try {
      const res = await emailjs.send(
        'service_60vtfpn',
        'template_qlot2jb',
        templateParams,
        'x3xhrCr3giGJONW02'
      );
      console.log('EmailJS Success:', res.status, res.text);
    } catch (err) {
      console.error('EmailJS Error:', err);
    } finally {
      addIdea({
        ...form,
        title: form.description ? form.description.slice(0, 40) + '...' : 'New Idea',
        stage: 'Just an idea',
        tags: form.category ? [form.category] : [],
      });
      setLoading(false);
      setSuccess(true);
      setTimeout(() => navigate('/'), 2500);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 pb-24">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center px-4 max-w-lg mx-auto"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="w-10 h-10 text-green-500" />
          </motion.div>
          <h2 className="text-2xl md:text-3xl font-bold text-navy-900 dark:text-white mb-3 font-display">
            Your idea has been submitted! 🚀
          </h2>
          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-sm leading-relaxed mb-4 font-medium flex items-start gap-3 text-left">
            <Gift className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-amber-950 dark:text-amber-100 mb-1">
                Thank you for sharing your idea!
              </p>
              <p className="text-amber-800 dark:text-amber-200">
                Our team will review it, and selected ideas may be eligible for a <strong>Z-Cat Money Reward / Prize</strong>.
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-500">We'll reach out to you by email/contact. Redirecting to home...</p>
        </motion.div>
      </div>
    );
  }

  const inputClasses = (hasError) =>
    `w-full px-3 py-2 text-xs sm:text-sm rounded-lg bg-slate-50 dark:bg-navy-800/80 border ${
      hasError ? 'border-red-500' : 'border-slate-200 dark:border-navy-700'
    } text-navy-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-accent-purple/50 transition-all`;

  const inputWithIconClasses = (hasError) =>
    `w-full pl-8 pr-3 py-2 text-xs sm:text-sm rounded-lg bg-slate-50 dark:bg-navy-800/80 border ${
      hasError ? 'border-red-500' : 'border-slate-200 dark:border-navy-700'
    } text-navy-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-accent-purple/50 transition-all`;

  const labelClasses = 'block text-xs font-semibold text-navy-900 dark:text-white mb-1';

  return (
    <div className="pt-24 pb-24 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column: Animation & Informational Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 lg:sticky lg:top-24 space-y-5"
            data-aos="fade-right"
          >
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-semibold mb-3">
                <Award className="w-3.5 h-3.5" />
                Idea Hub Submissions
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white font-display mb-2">
                Have an Idea? <br className="hidden sm:inline" />
                <span className="gradient-text">Share It.</span>
              </h1>
              <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                Every great project starts with a simple thought. Submit your vision and get evaluated by our team.
              </p>
            </div>

            {/* Z-Cat Rewards Banner */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-500/10 via-purple-500/10 to-blue-500/10 border border-amber-500/30 text-slate-800 dark:text-slate-200 text-xs sm:text-sm shadow-sm" data-aos="zoom-in">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 shrink-0">
                  <Gift className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <p className="font-bold text-navy-900 dark:text-white mb-1 font-display">
                    Z-Cat Rewards Program
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Thank you for sharing your idea! Our team will review it, and selected ideas may be eligible for a <strong className="text-amber-600 dark:text-amber-400">Z-Cat Money Reward / Prize</strong>.
                  </p>
                </div>
              </div>
            </div>

            {/* Eye-Catching Animation */}
            <SubmitIdeaAnimation />
          </motion.div>

          {/* Right Column: Compact Submission Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 bg-white dark:bg-navy-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-navy-700 shadow-xl shadow-purple-500/5"
            data-aos="fade-left"
          >
            <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
              
              {/* Name & Email Address */}
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="submitterName" className={labelClasses}>
                    Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                    <input
                      id="submitterName"
                      value={form.submitterName}
                      onChange={(e) => update('submitterName', e.target.value)}
                      className={inputWithIconClasses(errors.submitterName)}
                    />
                  </div>
                  {errors.submitterName && <p className="text-red-500 text-xs mt-0.5">{errors.submitterName}</p>}
                </div>

                <div>
                  <label htmlFor="email" className={labelClasses}>
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      className={inputWithIconClasses(errors.email)}
                    />
                  </div>
                  {errors.email && <p className="text-red-500 text-xs mt-0.5">{errors.email}</p>}
                </div>
              </div>

              {/* Contact Number & Idea Category */}
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="contactNumber" className={labelClasses}>
                    Contact Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                    <input
                      id="contactNumber"
                      type="tel"
                      value={form.contactNumber}
                      onChange={(e) => update('contactNumber', e.target.value)}
                      className={inputWithIconClasses(errors.contactNumber)}
                    />
                  </div>
                  {errors.contactNumber && <p className="text-red-500 text-xs mt-0.5">{errors.contactNumber}</p>}
                </div>

                <div>
                  <label htmlFor="category" className={labelClasses}>
                    Idea Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="category"
                    value={form.category}
                    onChange={(e) => update('category', e.target.value)}
                    className={inputClasses(errors.category)}
                  >
                    <option value="">Select Category</option>
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  {errors.category && <p className="text-red-500 text-xs mt-0.5">{errors.category}</p>}
                </div>
              </div>

              {/* Describe Your Idea */}
              <div>
                <label htmlFor="description" className={labelClasses}>
                  Describe Your Idea <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="description"
                  value={form.description}
                  onChange={(e) => update('description', e.target.value)}
                  rows={2}
                  className={`${inputClasses(errors.description)} resize-none`}
                />
                {errors.description && <p className="text-red-500 text-xs mt-0.5">{errors.description}</p>}
              </div>

              {/* What Problem Does It Solve? */}
              <div>
                <label htmlFor="problem" className={labelClasses}>
                  What Problem Does It Solve? <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="problem"
                  value={form.problem}
                  onChange={(e) => update('problem', e.target.value)}
                  rows={2}
                  className={`${inputClasses(errors.problem)} resize-none`}
                />
                {errors.problem && <p className="text-red-500 text-xs mt-0.5">{errors.problem}</p>}
              </div>

              {/* How Will It Work? */}
              <div>
                <label htmlFor="solution" className={labelClasses}>
                  How Will It Work? <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="solution"
                  value={form.solution}
                  onChange={(e) => update('solution', e.target.value)}
                  rows={2}
                  className={`${inputClasses(errors.solution)} resize-none`}
                />
                {errors.solution && <p className="text-red-500 text-xs mt-0.5">{errors.solution}</p>}
              </div>

              {/* Expected Impact / Benefits */}
              <div>
                <label htmlFor="impact" className={labelClasses}>
                  Expected Impact / Benefits <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="impact"
                  value={form.impact}
                  onChange={(e) => update('impact', e.target.value)}
                  rows={2}
                  className={`${inputClasses(errors.impact)} resize-none`}
                />
                {errors.impact && <p className="text-red-500 text-xs mt-0.5">{errors.impact}</p>}
              </div>

              {/* Estimated Effort or Cost */}
              <div>
                <label htmlFor="estimatedEffort" className={labelClasses}>
                  Estimated Effort or Cost <span className="text-slate-400 font-normal text-[11px]">(Optional)</span>
                </label>
                <input
                  id="estimatedEffort"
                  value={form.estimatedEffort}
                  onChange={(e) => update('estimatedEffort', e.target.value)}
                  className={inputClasses(false)}
                />
              </div>

              {/* Additional Comments */}
              <div>
                <label htmlFor="additionalComments" className={labelClasses}>
                  Additional Comments <span className="text-slate-400 font-normal text-[11px]">(Optional)</span>
                </label>
                <textarea
                  id="additionalComments"
                  value={form.additionalComments}
                  onChange={(e) => update('additionalComments', e.target.value)}
                  rows={2}
                  className={`${inputClasses(false)} resize-none`}
                />
              </div>

              {/* Declaration / Consent Checkbox */}
              <div className="pt-2 border-t border-slate-100 dark:border-navy-800">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => update('consent', e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded text-accent-purple border-slate-300 focus:ring-accent-purple cursor-pointer"
                  />
                  <span className="text-xs text-slate-600 dark:text-slate-300 leading-tight">
                    I declare that this idea is my original work and agree to the team reviewing it for potential <strong className="text-navy-900 dark:text-white">Z-Cat Money Rewards / Prizes</strong>. <span className="text-red-500">*</span>
                  </span>
                </label>
                {errors.consent && <p className="text-red-500 text-xs mt-1">{errors.consent}</p>}
              </div>

              <Button type="submit" size="md" disabled={loading} className="w-full shadow-md shadow-purple-500/20 mt-2 flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Submitting Idea...</span>
                  </>
                ) : (
                  <span>Submit Idea</span>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
