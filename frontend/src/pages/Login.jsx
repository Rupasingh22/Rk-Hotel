import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Hotel,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  Shield,
  Phone,
  User,
  ChevronLeft,
  Star,
  CheckCircle2,
  LogIn,
  KeyRound,
  UserPlus,
  Clock,
  MapPin,
  Wifi,
  Coffee,
  Crown,
  Gem,
} from 'lucide-react';

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   BACKGROUND SLIDESHOW IMAGES
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const bgImages = [
  'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1800&q=85',
  'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1800&q=85',
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=85',
  'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1800&q=85',
  'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1800&q=85',
];

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   MEMBER PERKS
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const perks = [
  { icon: Crown,  label: 'Exclusive Member Rates',    sub: 'Up to 30% off direct bookings' },
  { icon: Gem,    label: 'Loyalty Rewards Points',    sub: 'Earn on every stay & service' },
  { icon: Wifi,   label: 'Priority Concierge Access', sub: '24/7 personalised assistance' },
  { icon: Coffee, label: 'Complimentary Breakfast',   sub: 'For Platinum members & above' },
];

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   TESTIMONIALS
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const testimonials = [
  {
    name: 'Arjun Mehta',
    role: 'Platinum Member',
    text: 'Managing my bookings through the portal is effortless. True luxury from check-in to check-out.',
    avatar: 'AM',
    gradient: '#f59e0b, #ea580c',
  },
  {
    name: 'Priya Sharma',
    role: 'Couple Suite Guest',
    text: 'The personalised experience through the dashboard was unlike anything we have had before.',
    avatar: 'PS',
    gradient: '#f43f5e, #ec4899',
  },
  {
    name: 'Rahul Nair',
    role: 'Family Suite Resident',
    text: 'Booking our family stay was incredibly smooth. RK-Hotel never disappoints!',
    avatar: 'RN',
    gradient: '#3b82f6, #6366f1',
  },
];

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   FLOATING PARTICLES (decorative)
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size: Math.random() * 3 + 1,
  x: Math.random() * 100,
  y: Math.random() * 100,
  delay: Math.random() * 6,
  duration: Math.random() * 8 + 6,
}));


/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   MAIN LOGIN PAGE
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

/* CSS keyframes injected via <style> */
const KEYFRAMES = `
  @keyframes rkFloat {
    0%, 100% { transform: translateY(0) scale(1); opacity: 0.35; }
    50%       { transform: translateY(-22px) scale(1.15); opacity: 0.75; }
  }
  @keyframes rkShimmer {
    0%   { background-position: -200% center; }
    100% { background-position:  200% center; }
  }
  @keyframes rkPulseRing {
    0%   { transform: scale(0.88); opacity: 0.65; }
    70%  { transform: scale(1.22); opacity: 0; }
    100% { transform: scale(0.88); opacity: 0; }
  }
  @keyframes rkFadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes rkSpin {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes rkGlowPulse {
    0%, 100% { box-shadow: 0 0 20px rgba(217,119,6,0.18); }
    50%       { box-shadow: 0 0 48px rgba(217,119,6,0.45); }
  }
  @keyframes rkTSlide {
    0%   { opacity: 0; transform: translateX(18px); }
    12%  { opacity: 1; transform: translateX(0);    }
    88%  { opacity: 1; transform: translateX(0);    }
    100% { opacity: 0; transform: translateX(-18px);}
  }
  @keyframes rkOrb {
    0%, 100% { opacity: 0.55; transform: scale(1);    }
    50%       { opacity: 0.80; transform: scale(1.08); }
  }
`;

const Login = () => {
  const navigate = useNavigate();
  const formRef = useRef(null);

  const [mode, setMode] = useState('login');
  const [bgIndex, setBgIndex] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    rememberMe: false,
  });

  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState('');
  const [formVisible, setFormVisible] = useState(false);

  // Entrance animation
  useEffect(() => {
    const t = setTimeout(() => setFormVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  // Background slideshow
  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex(prev => (prev + 1) % bgImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Testimonial rotation
  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIndex(prev => (prev + 1) % testimonials.length);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

  const handleInput = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (mode === 'register' && !formData.fullName.trim()) errs.fullName = 'Full name is required.';
    if (!formData.email.trim()) errs.email = 'Email address is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errs.email = 'Enter a valid email address.';
    if (mode !== 'forgot') {
      if (!formData.password) errs.password = 'Password is required.';
      else if (mode === 'register' && formData.password.length < 8) errs.password = 'Password must be at least 8 characters.';
    }
    if (mode === 'register') {
      if (!formData.confirmPassword) errs.confirmPassword = 'Please confirm your password.';
      else if (formData.password !== formData.confirmPassword) errs.confirmPassword = 'Passwords do not match.';
    }
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setIsSubmitting(true);
    await new Promise((res) => setTimeout(res, 1600));
    setIsSubmitting(false);
    if (mode === 'login') {
      setSuccessMsg('Welcome back! Redirecting to your dashboard...');
      setTimeout(() => navigate('/'), 1800);
    } else if (mode === 'register') {
      setSuccessMsg('Account created! Please check your email to verify.');
    } else {
      setSuccessMsg('Password reset link sent to your email.');
    }
  };

  const switchMode = newMode => {
    setMode(newMode);
    setErrors({});
    setSuccessMsg('');
    setShowPassword(false);
    setShowConfirmPassword(false);
    setFormData({ fullName: '', email: '', phone: '', password: '', confirmPassword: '', rememberMe: false });
  };

  // Password strength calculator
  const passwordStrength = (() => {
    const p = formData.password;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 8) s++;
    if (p.length >= 12) s++;
    if (/[A-Z]/.test(p) && /[a-z]/.test(p)) s++;
    if (/\d/.test(p) && /[^A-Za-z0-9]/.test(p)) s++;
    return s;
  })();
  const strengthLabel  = ['', 'Weak', 'Fair', 'Good', 'Strong'][passwordStrength];
  const strengthColors = ['', '#ef4444', '#f97316', '#fbbf24', '#10b981'];

  const t = testimonials[testimonialIndex];

  /* Helper: input container style */
  const inputSty = (errKey, fieldKey) => ({
    background: focusedField === fieldKey ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.035)',
    border: `1.5px solid ${
      errors[errKey]            ? 'rgba(239,68,68,0.55)'
      : focusedField === fieldKey ? 'rgba(217,119,6,0.65)'
      : 'rgba(255,255,255,0.09)'
    }`,
    boxShadow: focusedField === fieldKey && !errors[errKey]
      ? '0 0 0 3px rgba(217,119,6,0.14)'
      : errors[errKey] ? '0 0 0 3px rgba(239,68,68,0.1)' : 'none',
    color: '#fff',
    outline: 'none',
    transition: 'all 0.22s ease',
    borderRadius: '12px',
    fontSize: '14px',
  });

  return (
    <>
      <style>{KEYFRAMES}</style>

      {/* ROOT */}
      <div className="min-h-screen w-full flex overflow-hidden" style={{ background: '#0a0a0a' }}>

        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
            LEFT PANEL â€” Immersive Visual Showcase
        â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        <div className="hidden lg:flex lg:w-[52%] xl:w-[56%] relative overflow-hidden flex-col">

          {/* Background Slideshow */}
          {bgImages.map((img, idx) => (
            <div
              key={idx}
              className="absolute inset-0"
              style={{
                opacity: idx === bgIndex ? 1 : 0,
                transition: 'opacity 1.6s cubic-bezier(0.4,0,0.2,1)',
                zIndex: idx === bgIndex ? 2 : 1,
              }}
            >
              <img
                src={img}
                alt=""
                className="w-full h-full object-cover object-center"
                style={{ transform: 'scale(1.06)', transition: 'transform 9s ease-out' }}
              />
            </div>
          ))}

          {/* Multi-layer dark overlays */}
          <div className="absolute inset-0 z-10" style={{ background: 'linear-gradient(to right, rgba(10,10,10,0.94) 0%, rgba(10,10,10,0.68) 55%, rgba(10,10,10,0.28) 100%)' }} />
          <div className="absolute inset-0 z-10" style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.97) 0%, transparent 55%, rgba(10,10,10,0.45) 100%)' }} />

          {/* Floating amber particles */}
          <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
            {PARTICLES.map(p => (
              <div
                key={p.id}
                className="absolute rounded-full bg-amber-400"
                style={{
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  opacity: 0.35,
                  animation: `rkFloat ${p.duration}s ${p.delay}s ease-in-out infinite`,
                }}
              />
            ))}
          </div>

          {/* Decorative ambient orb */}
          <div
            className="absolute z-10 pointer-events-none"
            style={{
              width: '700px', height: '700px',
              borderRadius: '50%',
              left: '20%', top: '50%',
              transform: 'translate(-50%,-50%)',
              background: 'radial-gradient(circle, rgba(217,119,6,0.10) 0%, transparent 68%)',
              animation: 'rkOrb 7s ease-in-out infinite',
            }}
          />

          {/* Content Layer */}
          <div className="relative z-20 flex flex-col h-full px-10 xl:px-14 py-10">

            {/* â”€â”€ Logo â”€â”€ */}
            <div className="flex items-center gap-3.5">
              <div
                className="relative w-12 h-12 rounded-2xl flex items-center justify-center text-white"
                style={{
                  background: 'linear-gradient(135deg, #f59e0b 0%, #b45309 100%)',
                  animation: 'rkGlowPulse 3s ease-in-out infinite',
                }}
              >
                <Hotel className="w-6 h-6" />
                {/* Pulse ring */}
                <div
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    border: '2px solid rgba(251,191,36,0.55)',
                    animation: 'rkPulseRing 2.6s cubic-bezier(0.4,0,0.6,1) infinite',
                  }}
                />
              </div>
              <div>
                <span className="font-serif text-2xl font-bold text-white tracking-wider">
                  RK<span className="text-amber-400">-HOTEL</span>
                </span>
                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-amber-400/75 -mt-0.5">
                  Luxury Stays & Suites
                </p>
              </div>
            </div>

            {/* â”€â”€ Central Tagline â”€â”€ */}
            <div className="mt-auto mb-auto pt-16 xl:pt-20">

              {/* Pill badge */}
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-amber-300 text-[11px] font-bold uppercase tracking-widest mb-6"
                style={{
                  background: 'rgba(217,119,6,0.13)',
                  border: '1px solid rgba(217,119,6,0.3)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <Sparkles className="w-3 h-3" />
                Exclusive Member Portal
              </div>

              {/* Headline */}
              <h1
                className="font-serif text-4xl xl:text-[2.85rem] font-bold text-white leading-[1.15] mb-5"
                style={{ textShadow: '0 2px 28px rgba(0,0,0,0.6)' }}
              >
                Your Gateway to<br />
                <span
                  style={{
                    background: 'linear-gradient(90deg, #fbbf24, #f59e0b, #d97706, #fbbf24)',
                    backgroundSize: '200% auto',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    animation: 'rkShimmer 4s linear infinite',
                  }}
                >
                  Unrivalled Luxury
                </span>
              </h1>

              <p className="text-stone-300/85 text-base xl:text-[17px] font-light max-w-sm leading-relaxed mb-9">
                Manage bookings, unlock exclusive perks, and enjoy 5-star hospitality â€” from one premium portal.
              </p>

              {/* Perks grid */}
              <div className="grid grid-cols-1 gap-2.5 max-w-sm">
                {perks.map(({ icon: Icon, label, sub }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3.5 transition-all duration-250"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '12px',
                      padding: '10px 14px',
                      backdropFilter: 'blur(4px)',
                      cursor: 'default',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(217,119,6,0.10)'; e.currentTarget.style.borderColor = 'rgba(217,119,6,0.28)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: 'linear-gradient(135deg, rgba(217,119,6,0.25), rgba(217,119,6,0.08))' }}
                    >
                      <Icon className="w-4 h-4 text-amber-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white text-xs font-bold leading-tight">{label}</p>
                      <p className="text-stone-500 text-[11px] mt-0.5">{sub}</p>
                    </div>
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-600/50 shrink-0" />
                  </div>
                ))}
              </div>
            </div>

            {/* â”€â”€ Testimonial Card â”€â”€ */}
            <div className="mt-auto">
              <div
                className="rounded-2xl p-5"
                style={{
                  background: 'rgba(255,255,255,0.055)',
                  border: '1px solid rgba(255,255,255,0.11)',
                  backdropFilter: 'blur(20px)',
                  boxShadow: '0 24px 64px rgba(0,0,0,0.45)',
                }}
              >
                {/* Stars */}
                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  ))}
                  <span className="ml-2 text-stone-500 text-[11px] font-medium">Verified Member</span>
                </div>

                {/* Rotating quote */}
                <p
                  key={testimonialIndex}
                  className="text-white/85 text-sm leading-relaxed italic mb-4"
                  style={{ animation: 'rkTSlide 4.2s ease-in-out' }}
                >
                  "{t.text}"
                </p>

                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-lg"
                    style={{ background: `linear-gradient(135deg, ${t.gradient})` }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white font-bold text-xs">{t.name}</p>
                    <p className="text-amber-400/65 text-[11px]">{t.role}</p>
                  </div>
                  {/* Dot nav */}
                  <div className="ml-auto flex gap-1.5">
                    {testimonials.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setTestimonialIndex(i)}
                        className="rounded-full transition-all duration-300"
                        style={{
                          height: '5px',
                          width: i === testimonialIndex ? '20px' : '5px',
                          background: i === testimonialIndex ? '#f59e0b' : 'rgba(255,255,255,0.22)',
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer info row */}
              <div className="mt-4 flex items-center justify-between text-[11px] text-stone-600 border-t pt-4" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-700/60" />
                  <span>Marine Drive Luxury Bay, City Centre</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-amber-700/60" />
                  <span>+91 98765 43210</span>
                </div>
              </div>
            </div>
          </div>

          {/* Slideshow dots */}
          <div className="absolute bottom-6 right-6 z-20 flex gap-1.5">
            {bgImages.map((_, i) => (
              <button
                key={i}
                onClick={() => setBgIndex(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  height: '4px',
                  width: i === bgIndex ? '22px' : '6px',
                  background: i === bgIndex ? '#f59e0b' : 'rgba(255,255,255,0.28)',
                }}
              />
            ))}
          </div>
        </div>

        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
            RIGHT PANEL â€” Form Area
        â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        <div
          className="flex-1 flex flex-col justify-center items-center px-5 sm:px-8 lg:px-10 xl:px-12 py-10 overflow-y-auto"
          style={{ background: 'linear-gradient(160deg, #0f0f0f 0%, #111 50%, #0d0d0d 100%)' }}
        >
          {/* Ambient radial glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(circle at 25% 75%, rgba(217,119,6,0.045) 0%, transparent 55%),
                           radial-gradient(circle at 75% 25%, rgba(217,119,6,0.03) 0%, transparent 50%)`,
            }}
          />

          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
              style={{
                background: 'linear-gradient(135deg, #f59e0b, #b45309)',
                boxShadow: '0 4px 16px rgba(217,119,6,0.38)',
              }}
            >
              <Hotel className="w-5 h-5" />
            </div>
            <span className="font-serif text-xl font-bold text-white tracking-wider">
              RK<span className="text-amber-400">-HOTEL</span>
            </span>
          </div>

          {/* Form card */}
          <div
            className="relative w-full max-w-[420px]"
            style={{
              opacity: formVisible ? 1 : 0,
              transform: formVisible ? 'translateY(0)' : 'translateY(26px)',
              transition: 'opacity 0.55s ease, transform 0.55s ease',
            }}
          >

            {/* â”€â”€ Mode toggle tabs â”€â”€ */}
            <div
              className="flex items-center gap-1 p-1 rounded-2xl mb-8"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              {[
                { key: 'login',    label: 'Sign In',  icon: LogIn },
                { key: 'register', label: 'Register', icon: UserPlus },
              ].map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => switchMode(key)}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all duration-220"
                  style={
                    mode === key
                      ? {
                          background: 'linear-gradient(135deg, #d97706, #b45309)',
                          color: '#fff',
                          boxShadow: '0 4px 20px rgba(217,119,6,0.38)',
                        }
                      : { color: 'rgba(255,255,255,0.32)' }
                  }
                  onMouseEnter={e => { if (mode !== key) e.currentTarget.style.color = 'rgba(255,255,255,0.65)'; }}
                  onMouseLeave={e => { if (mode !== key) e.currentTarget.style.color = 'rgba(255,255,255,0.32)'; }}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </div>

            {/* â”€â”€ Heading â”€â”€ */}
            <div className="mb-7">
              <div className="flex items-center gap-2.5 mb-2">
                <div
                  className="w-1 h-7 rounded-full shrink-0"
                  style={{ background: 'linear-gradient(to bottom, #f59e0b, #b45309)' }}
                />
                <h2
                  className="font-serif text-3xl font-bold text-white"
                  style={{ textShadow: '0 2px 14px rgba(0,0,0,0.5)' }}
                >
                  {mode === 'login'    && 'Welcome Back'}
                  {mode === 'register' && 'Join RK-Hotel'}
                  {mode === 'forgot'   && 'Reset Password'}
                </h2>
              </div>
              <p className="text-stone-500 text-sm pl-3.5">
                {mode === 'login'    && 'Sign in to access your exclusive member portal.'}
                {mode === 'register' && 'Create your account and unlock 5-star benefits.'}
                {mode === 'forgot'   && "Enter your email â€” we'll send a secure reset link."}
              </p>
            </div>

            {/* â”€â”€ Success toast â”€â”€ */}
            {successMsg && (
              <div
                className="mb-5 flex items-start gap-3 p-4 rounded-xl"
                style={{
                  background: 'rgba(16,185,129,0.1)',
                  border: '1px solid rgba(16,185,129,0.3)',
                  animation: 'rkFadeUp 0.35s ease both',
                }}
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-emerald-300 text-sm font-medium">{successMsg}</p>
              </div>
            )}

            {/* â”€â”€ FORM â”€â”€ */}
            <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-4">

              {/* Full Name */}
              {mode === 'register' && (
                <RKField
                  label="Full Name"
                  error={errors.fullName}
                  focused={focusedField === 'fullName'}
                >
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-600 pointer-events-none z-10" />
                  <input
                    id="fullName" type="text" name="fullName"
                    value={formData.fullName} onChange={handleInput}
                    onFocus={() => setFocusedField('fullName')}
                    onBlur={() => setFocusedField('')}
                    placeholder="Arjun Mehta"
                    className="w-full pl-10 pr-4 py-3"
                    style={inputSty('fullName', 'fullName')}
                  />
                </RKField>
              )}

              {/* Email */}
              <RKField label="Email Address" error={errors.email} focused={focusedField === 'email'}>
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-600 pointer-events-none z-10" />
                <input
                  id="email" type="email" name="email"
                  value={formData.email} onChange={handleInput}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField('')}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3"
                  style={inputSty('email', 'email')}
                />
              </RKField>

              {/* Phone */}
              {mode === 'register' && (
                <RKField
                  label={<>Phone <span style={{ color: 'rgba(255,255,255,0.2)', fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>(optional)</span></>}
                  error={errors.phone}
                  focused={focusedField === 'phone'}
                >
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-600 pointer-events-none z-10" />
                  <input
                    id="phone" type="tel" name="phone"
                    value={formData.phone} onChange={handleInput}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField('')}
                    placeholder="+91 98765 43210"
                    className="w-full pl-10 pr-4 py-3"
                    style={inputSty('phone', 'phone')}
                  />
                </RKField>
              )}

              {/* Password */}
              {mode !== 'forgot' && (
                <div>
                  <RKField label="Password" error={errors.password} focused={focusedField === 'password'}>
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-600 pointer-events-none z-10" />
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password} onChange={handleInput}
                      onFocus={() => setFocusedField('password')}
                      onBlur={() => setFocusedField('')}
                      placeholder={mode === 'register' ? 'Min. 8 characters' : 'â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢'}
                      className="w-full pl-10 pr-11 py-3"
                      style={inputSty('password', 'password')}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(p => !p)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 z-10 transition-colors duration-200"
                      style={{ color: showPassword ? '#f59e0b' : '#57534e' }}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </RKField>

                  {/* Strength meter */}
                  {mode === 'register' && formData.password && (
                    <div className="mt-2.5 px-0.5" style={{ animation: 'rkFadeUp 0.3s ease both' }}>
                      <div className="flex gap-1 mb-1">
                        {[1, 2, 3, 4].map(l => (
                          <div
                            key={l}
                            className="h-1 flex-1 rounded-full transition-all duration-400"
                            style={{
                              background: l <= passwordStrength
                                ? strengthColors[passwordStrength]
                                : 'rgba(255,255,255,0.07)',
                            }}
                          />
                        ))}
                      </div>
                      <p className="text-[11px]" style={{ color: strengthColors[passwordStrength] || 'rgba(255,255,255,0.35)' }}>
                        {strengthLabel} password
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Confirm Password */}
              {mode === 'register' && (
                <RKField label="Confirm Password" error={errors.confirmPassword} focused={focusedField === 'confirmPassword'}>
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-600 pointer-events-none z-10" />
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword} onChange={handleInput}
                    onFocus={() => setFocusedField('confirmPassword')}
                    onBlur={() => setFocusedField('')}
                    placeholder="Re-enter password"
                    className="w-full pl-10 pr-11 py-3"
                    style={inputSty('confirmPassword', 'confirmPassword')}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(p => !p)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 z-10 transition-colors duration-200"
                    style={{ color: showConfirmPassword ? '#f59e0b' : '#57534e' }}
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </RKField>
              )}

              {/* Remember Me + Forgot */}
              {mode === 'login' && (
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2.5 cursor-pointer group select-none">
                    <div
                      onClick={() => setFormData(p => ({ ...p, rememberMe: !p.rememberMe }))}
                      className="flex items-center justify-center shrink-0 transition-all duration-200 cursor-pointer"
                      style={{
                        width: '18px', height: '18px',
                        borderRadius: '5px',
                        border: `2px solid ${formData.rememberMe ? '#d97706' : 'rgba(255,255,255,0.2)'}`,
                        background: formData.rememberMe ? '#d97706' : 'transparent',
                      }}
                    >
                      {formData.rememberMe && (
                        <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <span className="text-stone-500 text-sm group-hover:text-stone-300 transition-colors">Remember me</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => switchMode('forgot')}
                    className="text-sm font-semibold transition-colors duration-200"
                    style={{ color: '#f59e0b' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#fbbf24')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#f59e0b')}
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              {/* Terms */}
              {mode === 'register' && (
                <p className="text-xs text-stone-600 leading-relaxed">
                  By creating an account you agree to our{' '}
                  <span className="text-amber-500 cursor-pointer hover:underline">Terms of Service</span> and{' '}
                  <span className="text-amber-500 cursor-pointer hover:underline">Privacy Policy</span>.
                </p>
              )}

              {/* â”€â”€ CTA Button â”€â”€ */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full relative flex items-center justify-center gap-2.5 py-3.5 rounded-xl text-sm font-bold text-white mt-2 overflow-hidden transition-all duration-220 active:scale-[0.98]"
                style={
                  isSubmitting
                    ? { background: 'rgba(180,83,9,0.65)', cursor: 'not-allowed' }
                    : {
                        background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 45%, #b45309 100%)',
                        boxShadow: '0 8px 32px rgba(217,119,6,0.38)',
                      }
                }
                onMouseEnter={e => { if (!isSubmitting) e.currentTarget.style.boxShadow = '0 14px 44px rgba(217,119,6,0.58)'; }}
                onMouseLeave={e => { if (!isSubmitting) e.currentTarget.style.boxShadow = '0 8px 32px rgba(217,119,6,0.38)'; }}
              >
                {/* Shimmer */}
                {!isSubmitting && (
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.09) 50%, transparent 100%)',
                      backgroundSize: '200% 100%',
                      animation: 'rkShimmer 2.6s linear infinite',
                    }}
                  />
                )}

                {isSubmitting ? (
                  <>
                    <svg className="w-4 h-4" style={{ animation: 'rkSpin 0.75s linear infinite' }} fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    <span>Processingâ€¦</span>
                  </>
                ) : (
                  <>
                    {mode === 'login'    && <><LogIn    className="w-4 h-4" /><span>Sign In to Portal</span></>}
                    {mode === 'register' && <><UserPlus  className="w-4 h-4" /><span>Create My Account</span></>}
                    {mode === 'forgot'   && <><KeyRound  className="w-4 h-4" /><span>Send Reset Link</span></>}
                    <ArrowRight className="w-4 h-4 ml-auto" />
                  </>
                )}
              </button>
            </form>

            {/* â”€â”€ Divider â”€â”€ */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }} />
              </div>
              <div className="relative flex justify-center">
                <span
                  className="px-4 text-[11px] font-medium"
                  style={{ background: '#111', color: 'rgba(255,255,255,0.22)' }}
                >
                  or continue with
                </span>
              </div>
            </div>

            {/* â”€â”€ Social Buttons â”€â”€ */}
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  label: 'Google',
                  icon: (
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                  ),
                },
                {
                  label: 'Facebook',
                  icon: (
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#1877F2">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  ),
                },
              ].map(({ label, icon }) => (
                <button
                  key={label}
                  type="button"
                  className="flex items-center justify-center gap-2.5 py-3 rounded-xl text-sm font-semibold transition-all duration-200"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: 'rgba(255,255,255,0.6)',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.14)'; e.currentTarget.style.color = '#fff'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; }}
                >
                  {icon}
                  <span>{label}</span>
                </button>
              ))}
            </div>

            {/* â”€â”€ Switch mode â”€â”€ */}
            <p className="mt-6 text-center text-sm" style={{ color: 'rgba(255,255,255,0.28)' }}>
              {mode === 'login' ? (
                <>New to RK-Hotel?{' '}
                  <button
                    onClick={() => switchMode('register')}
                    className="font-bold transition-colors duration-200"
                    style={{ color: '#f59e0b' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#fbbf24')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#f59e0b')}
                  >
                    Create a free account
                  </button>
                </>
              ) : mode === 'register' ? (
                <>Already a member?{' '}
                  <button
                    onClick={() => switchMode('login')}
                    className="font-bold transition-colors duration-200"
                    style={{ color: '#f59e0b' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#fbbf24')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#f59e0b')}
                  >
                    Sign In
                  </button>
                </>
              ) : (
                <>Remembered it?{' '}
                  <button
                    onClick={() => switchMode('login')}
                    className="font-bold transition-colors duration-200"
                    style={{ color: '#f59e0b' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#fbbf24')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#f59e0b')}
                  >
                    Back to Sign In
                  </button>
                </>
              )}
            </p>

            {/* â”€â”€ Trust badges â”€â”€ */}
            <div
              className="mt-7 flex items-center justify-center gap-5 flex-wrap pt-5"
              style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
            >
              {[
                { icon: Shield, label: 'SSL Encrypted' },
                { icon: Clock,  label: '24/7 Concierge' },
                { icon: Star,   label: '5-Star Verified' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-1.5" style={{ color: 'rgba(255,255,255,0.2)' }}>
                  <Icon className="w-3.5 h-3.5 text-amber-800/55" />
                  <span className="text-[11px] font-medium">{label}</span>
                </div>
              ))}
            </div>

            {/* â”€â”€ Back to home â”€â”€ */}
            <div className="text-center mt-3">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-xs font-medium transition-colors duration-200"
                style={{ color: 'rgba(255,255,255,0.18)' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#f59e0b')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.18)')}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Back to RK-Hotel Home
              </Link>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   HELPER: Form field wrapper with animated label
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const RKField = ({ label, error, focused, children }) => (
  <div>
    <label
      className="block text-[11px] font-bold uppercase tracking-widest mb-1.5 transition-colors duration-200"
      style={{ color: focused ? '#f59e0b' : 'rgba(255,255,255,0.32)' }}
    >
      {label}
    </label>
    <div className="relative">{children}</div>
    {error && (
      <p
        className="mt-1.5 text-xs text-red-400 flex items-center gap-1.5"
        style={{ animation: 'rkFadeUp 0.25s ease both' }}
      >
        <span className="w-1 h-1 rounded-full bg-red-400 shrink-0" />
        {error}
      </p>
    )}
  </div>
);


export default Login;
