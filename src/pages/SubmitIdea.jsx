import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Mail, Phone, User, Gift, Award, Sparkles, Lightbulb, Rocket, Coins, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';
import Button from '../components/Button';
import { INITIAL_FORM, SUBMIT_CONFIG, EMAILJS, ROUTES } from '../constants';
import { T_CATEGORIES, T_SUBMIT, T_VALIDATION } from '../translations';

emailjs.init(EMAILJS.PUBLIC_KEY);

function SubmitIdeaAnimation() {
  return (
    <div className="relative w-full aspect-square max-w-xs sm:max-w-sm mx-auto flex items-center justify-center my-4 lg:my-6">
      <div className="absolute inset-0 bg-gradient-to-tr from-accent-purple/20 via-amber-500/15 to-accent-blue/20 rounded-full blur-3xl" />

      <motion.div
        animate={{ scale: [1, 1.06, 1], rotate: [0, 4, -4, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-3xl bg-gradient-to-tr from-accent-purple via-purple-600 to-amber-400 p-0.5 shadow-2xl shadow-purple-500/30 flex items-center justify-center z-10"
      >
        <div className="w-full h-full bg-navy-950/85 rounded-[22px] backdrop-blur-xl flex flex-col items-center justify-center p-4 text-center">
          <motion.div animate={{ y: [-4, 4, -4] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}>
            <Lightbulb className="w-10 h-10 sm:w-12 sm:h-12 text-amber-400 drop-shadow-[0_0_15px_rgba(251,191,36,0.6)] mb-2" />
          </motion.div>
          <span className="text-[10px] sm:text-xs font-bold tracking-wider text-amber-300 uppercase font-display">
            {T_SUBMIT.ORBIT_CENTER}
          </span>
        </div>
      </motion.div>

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className="absolute w-64 h-64 sm:w-72 sm:h-72 rounded-full border border-dashed border-amber-500/30 dark:border-amber-400/20"
      />

      {[
        { animate: { y: [0, -10, 0] }, transition: { duration: 4, delay: 0 },   pos: 'absolute top-2 left-0 sm:left-2 z-20',   icon: <Gift className="w-4 h-4 text-amber-500 shrink-0" />,   label: T_SUBMIT.BADGE_REWARDS },
        { animate: { y: [0, 12, 0] },  transition: { duration: 4.5, delay: 0.8 }, pos: 'absolute bottom-6 right-0 sm:right-2 z-20', icon: <Sparkles className="w-4 h-4 text-purple-500 shrink-0" />, label: T_SUBMIT.BADGE_REVIEW },
        { animate: { y: [0, -8, 0] },  transition: { duration: 3.5, delay: 1.5 }, pos: 'absolute bottom-2 left-2 sm:left-4 z-20',   icon: <Rocket className="w-4 h-4 text-blue-500 shrink-0" />,    label: T_SUBMIT.BADGE_REALITY },
        { animate: { y: [0, 10, 0] },  transition: { duration: 5, delay: 1 },     pos: 'absolute top-4 right-2 sm:right-4 z-20',    icon: <Coins className="w-4 h-4 text-emerald-500 shrink-0" />,  label: T_SUBMIT.BADGE_MONEY },
      ].map((b) => (
        <motion.div key={b.label} animate={b.animate} transition={b.transition} className={b.pos}>
          <div className="flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-white/90 dark:bg-navy-800/90 border border-slate-200 dark:border-navy-700 shadow-xl text-xs font-semibold text-navy-900 dark:text-white backdrop-blur-md">
            {b.icon}
            <span>{b.label}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default function SubmitIdea() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.submitterName.trim())  newErrors.submitterName  = T_VALIDATION.NAME;
    if (!form.email.trim())          newErrors.email          = T_VALIDATION.EMAIL;
    if (!form.contactNumber.trim())  newErrors.contactNumber  = T_VALIDATION.CONTACT;
    if (!form.category)              newErrors.category       = T_VALIDATION.CATEGORY;
    if (!form.description.trim())    newErrors.description    = T_VALIDATION.DESCRIPTION;
    if (!form.problem.trim())        newErrors.problem        = T_VALIDATION.PROBLEM;
    if (!form.solution.trim())       newErrors.solution       = T_VALIDATION.SOLUTION;
    if (!form.impact.trim())         newErrors.impact         = T_VALIDATION.IMPACT;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    const templateParams = {
      title:                     form.submitterName || SUBMIT_CONFIG.EMAILJS_TITLE_FALLBACK,
      name:                      form.submitterName,
      email:                     form.email,
      contact_number:            form.contactNumber,
      idea_category:             form.category,
      idea_description:          form.description,
      problem:                   form.problem,
      how_it_works:              form.solution,
      expected_impact:           form.impact,
      additional_comments:       form.additionalComments || SUBMIT_CONFIG.DEFAULT_COMMENTS,
      original_work_declaration: SUBMIT_CONFIG.EMAILJS_ORIGINAL_WORK,
    };

    try {
      const res = await emailjs.send(EMAILJS.SERVICE_ID, EMAILJS.TEMPLATE_ID, templateParams, EMAILJS.PUBLIC_KEY);
      console.log('EmailJS Success:', res.status, res.text);
    } catch (err) {
      console.error('EmailJS Error:', err);
    } finally {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => navigate(ROUTES.HOME), SUBMIT_CONFIG.REDIRECT_DELAY_MS);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 pb-24">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center px-4 max-w-lg mx-auto">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="w-10 h-10 text-green-500" />
          </motion.div>
          <h2 className="text-2xl md:text-3xl font-bold text-navy-900 dark:text-white mb-3 font-display">
            {T_SUBMIT.SUCCESS_HEADING}
          </h2>
          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-sm leading-relaxed mb-4 font-medium flex items-start gap-3 text-left">
            <Gift className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-amber-950 dark:text-amber-100 mb-1">{T_SUBMIT.SUCCESS_THANK_YOU}</p>
              <p className="text-amber-800 dark:text-amber-200">
                {T_SUBMIT.SUCCESS_REWARD_NOTE} <strong>{T_SUBMIT.SUCCESS_REWARD_HIGHLIGHT}</strong>.
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-500">{T_SUBMIT.SUCCESS_REDIRECT}</p>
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

          {/* Left: Info & Animation */}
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
                {T_SUBMIT.BADGE}
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white font-display mb-2">
                {T_SUBMIT.HEADING_1} <br className="hidden sm:inline" />
                <span className="gradient-text">{T_SUBMIT.HEADING_HIGHLIGHT}</span>
              </h1>
              <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                {T_SUBMIT.SUBTEXT}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-500/10 via-purple-500/10 to-blue-500/10 border border-amber-500/30 text-slate-800 dark:text-slate-200 text-xs sm:text-sm shadow-sm" data-aos="zoom-in">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 shrink-0">
                  <Gift className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <p className="font-bold text-navy-900 dark:text-white mb-1 font-display">{T_SUBMIT.REWARD_TITLE}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {T_SUBMIT.REWARD_DESC}{' '}
                    <strong className="text-amber-600 dark:text-amber-400">{T_SUBMIT.REWARD_HIGHLIGHT}</strong>.
                  </p>
                </div>
              </div>
            </div>

            <SubmitIdeaAnimation />
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 bg-white dark:bg-navy-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-navy-700 shadow-xl shadow-purple-500/5"
            data-aos="fade-left"
          >
            <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="submitterName" className={labelClasses}>
                    {T_SUBMIT.LABEL_NAME} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                    <input id="submitterName" value={form.submitterName} onChange={(e) => update('submitterName', e.target.value)} className={inputWithIconClasses(errors.submitterName)} />
                  </div>
                  {errors.submitterName && <p className="text-red-500 text-xs mt-0.5">{errors.submitterName}</p>}
                </div>

                <div>
                  <label htmlFor="email" className={labelClasses}>
                    {T_SUBMIT.LABEL_EMAIL} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                    <input id="email" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} className={inputWithIconClasses(errors.email)} />
                  </div>
                  {errors.email && <p className="text-red-500 text-xs mt-0.5">{errors.email}</p>}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="contactNumber" className={labelClasses}>
                    {T_SUBMIT.LABEL_CONTACT} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                    <input id="contactNumber" type="tel" value={form.contactNumber} onChange={(e) => update('contactNumber', e.target.value)} className={inputWithIconClasses(errors.contactNumber)} />
                  </div>
                  {errors.contactNumber && <p className="text-red-500 text-xs mt-0.5">{errors.contactNumber}</p>}
                </div>

                <div>
                  <label htmlFor="category" className={labelClasses}>
                    {T_SUBMIT.LABEL_CATEGORY} <span className="text-red-500">*</span>
                  </label>
                  <select id="category" value={form.category} onChange={(e) => update('category', e.target.value)} className={inputClasses(errors.category)}>
                    <option value="">{T_SUBMIT.LABEL_CATEGORY_PH}</option>
                    {T_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  {errors.category && <p className="text-red-500 text-xs mt-0.5">{errors.category}</p>}
                </div>
              </div>

              {[
              { id: 'description', label: T_SUBMIT.LABEL_DESCRIPTION, field: 'description' },
                { id: 'problem',     label: T_SUBMIT.LABEL_PROBLEM,     field: 'problem' },
                { id: 'solution',    label: T_SUBMIT.LABEL_SOLUTION,    field: 'solution' },
                { id: 'impact',      label: T_SUBMIT.LABEL_IMPACT,      field: 'impact' },
              ].map(({ id, label, field }) => (
                <div key={id}>
                  <label htmlFor={id} className={labelClasses}>
                    {label} <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id={id}
                    value={form[field]}
                    onChange={(e) => update(field, e.target.value)}
                    rows={2}
                    className={`${inputClasses(errors[field])} resize-none`}
                  />
                  {errors[field] && <p className="text-red-500 text-xs mt-0.5">{errors[field]}</p>}
                </div>
              ))}

              <div>
                <label htmlFor="additionalComments" className={labelClasses}>
                  {T_SUBMIT.LABEL_COMMENTS}{' '}
                  <span className="text-slate-400 font-normal text-[11px]">{T_SUBMIT.LABEL_COMMENTS_OPTIONAL}</span>
                </label>
                <textarea
                  id="additionalComments"
                  value={form.additionalComments}
                  onChange={(e) => update('additionalComments', e.target.value)}
                  rows={2}
                  className={`${inputClasses(false)} resize-none`}
                />
              </div>

              <Button type="submit" size="md" disabled={loading} className="w-full shadow-md shadow-purple-500/20 mt-2 flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>{T_SUBMIT.BTN_SUBMITTING}</span>
                  </>
                ) : (
                  <span>{T_SUBMIT.BTN_SUBMIT}</span>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
