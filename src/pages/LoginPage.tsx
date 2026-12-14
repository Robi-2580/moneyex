import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, Shield, Wallet, TrendingUp, BarChart3, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function LoginPage() {
  const { login, register, loginWithGoogle, continueAsGuest } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const reduceMotion = useReducedMotion();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await register(email, password, name);
        setSuccess('অ্যাকাউন্ট তৈরি হয়েছে! ইমেইল ভেরিফাই করুন।');
      }
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError('');
    try {
      await loginWithGoogle();
    } catch (err: any) {
      setError(err.message || 'Google login failed');
    }
  };

  const features = [
    { icon: Wallet, title: 'মাল্টি ওয়ালেট', desc: 'ক্যাশ, ব্যাংক, মোবাইল' },
    { icon: TrendingUp, title: 'আয়-ব্যয়', desc: 'সহজ হিসাব' },
    { icon: BarChart3, title: 'রিপোর্ট', desc: 'চোখে দেখুন প্রবাহ' },
    { icon: Shield, title: 'নিরাপদ', desc: 'আপনার নিজের হিসাব' },
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-background">
      <section className="hidden lg:flex lg:w-[54%] xl:w-[56%] min-h-screen flex-col justify-center gap-6 xl:gap-8 relative overflow-hidden rounded-r-[4rem] bg-secondary text-secondary-foreground px-9 xl:px-16 py-8" aria-label="PaysaPro অর্থ ব্যবস্থাপনা">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="relative z-10 max-w-xl mx-auto w-full"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 rounded-2xl bg-secondary-foreground/10 border border-secondary-foreground/15 flex items-center justify-center">
              <Wallet size={22} strokeWidth={2.2} />
            </div>
            <div>
              <div className="text-xl font-extrabold">PaysaPro</div>
              <div className="text-xs text-secondary-foreground/65">আপনার ব্যক্তিগত হিসাবখাতা</div>
            </div>
          </div>
          <h2 className="text-3xl xl:text-4xl font-extrabold leading-tight max-w-lg">
            টাকার হিসাব থাকুক
            <span className="block text-primary">হাতের মুঠোয়</span>
          </h2>
          <p className="mt-3 text-sm xl:text-base text-secondary-foreground/70 max-w-md">
            আয়, ব্যয়, ওয়ালেট আর দেনা-পাওনা—সবকিছু এক জায়গায় গুছিয়ে রাখুন।
          </p>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="relative z-10 max-w-xl w-full mx-auto"
          aria-hidden="true"
        >
          <div className="rounded-2xl bg-card text-card-foreground border border-border p-5 xl:p-6 shadow-xl">
            <div className="flex items-center justify-between gap-3 mb-5">
              <div>
                <p className="text-sm font-bold">মাসিক হিসাব</p>
                <p className="text-xs text-muted-foreground mt-1">আয় ও ব্যয়ের প্রবাহ</p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-success/10 text-success px-3 py-1.5 text-xs font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-success" />
                সব এক নজরে
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="rounded-xl bg-muted/70 p-3">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="w-2 h-2 rounded-full bg-success" /> আয়
                </div>
                <div className="flex items-end gap-1.5 h-10 mt-2">
                  {["h-4", "h-6", "h-5", "h-8", "h-7", "h-10"].map((height, index) => (
                    <motion.div key={`income-${index}`} initial={reduceMotion ? false : { scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.45, delay: 0.25 + index * 0.06 }} className={`flex-1 ${height} origin-bottom rounded-t-sm bg-success/70`} />
                  ))}
                </div>
              </div>
              <div className="rounded-xl bg-muted/70 p-3">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="w-2 h-2 rounded-full bg-primary" /> ব্যয়
                </div>
                <div className="flex items-end gap-1.5 h-10 mt-2">
                  {["h-6", "h-4", "h-8", "h-5", "h-7", "h-6"].map((height, index) => (
                    <motion.div key={`expense-${index}`} initial={reduceMotion ? false : { scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.45, delay: 0.3 + index * 0.06 }} className={`flex-1 ${height} origin-bottom rounded-t-sm bg-primary/65`} />
                  ))}
                </div>
              </div>
            </div>

            <div className="relative h-20 rounded-xl bg-muted/50 overflow-hidden px-3 pt-2">
              <div className="absolute inset-x-3 top-1/2 border-t border-dashed border-border" />
              <div className="absolute inset-x-3 bottom-3 border-t border-dashed border-border" />
              <svg viewBox="0 0 420 76" preserveAspectRatio="none" className="relative w-full h-full overflow-visible">
                <motion.path
                  d="M4 61 C42 55 48 34 86 41 S128 56 160 35 S210 40 242 26 S292 42 326 18 S375 22 416 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="text-primary"
                  initial={reduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.15, delay: 0.35, ease: 'easeInOut' }}
                />
                <motion.circle cx="416" cy="5" r="4" className="fill-primary" initial={reduceMotion ? { scale: 1 } : { scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.25, type: 'spring', stiffness: 280, damping: 16 }} />
              </svg>
            </div>
            <div className="flex justify-between px-1 pt-2 text-[10px] text-muted-foreground">
              <span>শুরু</span><span>মাসের অগ্রগতি</span><span>আজ</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.32 }}
          className="relative z-10 max-w-xl w-full mx-auto grid grid-cols-2 xl:grid-cols-4 gap-2.5"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.38 + index * 0.07 }}
              className="flex items-center gap-2.5 rounded-xl border border-secondary-foreground/10 bg-secondary-foreground/5 px-3 py-2.5"
            >
              <feature.icon size={17} className="shrink-0 text-primary" />
              <div className="min-w-0">
                <p className="text-xs font-bold truncate">{feature.title}</p>
                <p className="text-[10px] text-secondary-foreground/60 truncate">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="flex-1 flex items-center justify-center p-5 sm:p-8 lg:p-10">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden text-center mb-6">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-2.5">
              <Wallet size={27} className="text-primary" strokeWidth={2.2} />
            </div>
            <div className="text-2xl font-extrabold text-foreground">PaysaPro</div>
            <p className="text-sm text-muted-foreground mt-1">টাকার হিসাব থাকুক হাতের মুঠোয়</p>
          </div>

          <div className="bg-card rounded-2xl p-6 sm:p-8 shadow-xl border border-border/70">
            <div className="flex bg-muted rounded-xl p-1 mb-6" role="group" aria-label="সাইন ইন বা সাইন আপ বেছে নিন">
              <button
                type="button"
                onClick={() => { setIsLogin(true); setError(''); setSuccess(''); }}
                aria-pressed={isLogin}
                className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${
                  isLogin ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                সাইন ইন
              </button>
              <button
                type="button"
                onClick={() => { setIsLogin(false); setError(''); setSuccess(''); }}
                aria-pressed={!isLogin}
                className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${
                  !isLogin ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                সাইন আপ
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={isLogin ? 'login' : 'register'}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <h1 className="text-xl font-bold mb-1">
                  {isLogin ? 'ফিরে আসার জন্য স্বাগতম!' : 'নতুন অ্যাকাউন্ট তৈরি করুন'}
                </h1>
                <p className="text-muted-foreground text-sm mb-5">
                  {isLogin ? 'আপনার অ্যাকাউন্টে সাইন ইন করুন' : 'ফ্রি অ্যাকাউন্ট তৈরি করে শুরু করুন'}
                </p>

                {error && (
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-destructive/10 text-destructive text-sm p-3 rounded-xl mb-4 flex items-center gap-2"
                  >
                    <AlertCircle size={16} /> {error}
                  </motion.div>
                )}

                {success && (
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-success/10 text-success text-sm p-3 rounded-xl mb-4 flex items-center gap-2"
                  >
                    <CheckCircle2 size={16} /> {success}
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-3">
                  {!isLogin && (
                    <div className="relative group">
                      <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
                      <input
                        aria-label="আপনার নাম"
                        value={name} onChange={e => setName(e.target.value)}
                        placeholder="আপনার নাম"
                        className="w-full pl-11 pr-4 py-3 bg-muted/60 rounded-xl outline-none font-medium focus:ring-2 focus:ring-primary/30 focus:bg-muted transition-all border border-transparent focus:border-primary/20"
                      />
                    </div>
                  )}
                  <div className="relative group">
                    <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <input
                      aria-label="ইমেইল অ্যাড্রেস"
                      type="email" value={email} onChange={e => setEmail(e.target.value)}
                      placeholder="ইমেইল অ্যাড্রেস" required
                      className="w-full pl-11 pr-4 py-3 bg-muted/60 rounded-xl outline-none font-medium focus:ring-2 focus:ring-primary/30 focus:bg-muted transition-all border border-transparent focus:border-primary/20"
                    />
                  </div>
                  <div className="relative group">
                    <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <input
                      aria-label="পাসওয়ার্ড"
                      type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                      placeholder="পাসওয়ার্ড" required minLength={6}
                      className="w-full pl-11 pr-11 py-3 bg-muted/60 rounded-xl outline-none font-medium focus:ring-2 focus:ring-primary/30 focus:bg-muted transition-all border border-transparent focus:border-primary/20"
                    />
                    <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors" aria-label={showPass ? 'পাসওয়ার্ড লুকান' : 'পাসওয়ার্ড দেখান'}>
                      {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>

                  <motion.button
                    whileHover={reduceMotion ? undefined : { scale: 1.01 }}
                    whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                    type="submit" disabled={loading}
                    className="w-full py-3.5 rounded-xl font-bold text-sm bg-primary text-primary-foreground shadow-lg shadow-primary/20 disabled:opacity-50 flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-primary/25 transition-shadow"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        {isLogin ? 'সাইন ইন করুন' : 'অ্যাকাউন্ট তৈরি করুন'}
                        <ArrowRight size={16} />
                      </>
                    )}
                  </motion.button>
                </form>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-3 my-5">
              <div className="flex-1 h-px bg-border" />
              <span className="text-xs text-muted-foreground font-medium">অথবা</span>
              <div className="flex-1 h-px bg-border" />
            </div>

            <div className="space-y-2.5">
              <motion.button
                whileHover={reduceMotion ? undefined : { scale: 1.01 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                onClick={handleGoogle}
                className="w-full py-3 rounded-xl font-semibold border border-border bg-card hover:bg-muted/70 transition-all flex items-center justify-center gap-3 shadow-sm hover:shadow-md text-sm"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google দিয়ে সাইন ইন
              </motion.button>

              <motion.button
                whileHover={reduceMotion ? undefined : { scale: 1.01 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                onClick={continueAsGuest}
                className="w-full py-3 rounded-xl font-semibold text-muted-foreground hover:bg-muted/50 transition-all text-sm border border-dashed border-border flex items-center justify-center gap-2"
              >
                <User size={16} /> গেস্ট মোডে চালিয়ে যান
              </motion.button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}