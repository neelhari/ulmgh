import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Store,
  PackageCheck,
  Wallet,
  TrendingUp,
  Tag,
  ShieldCheck,
  Bell,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Layers,
  Image as ImageIcon,
  MessageCircle,
  Download,
  Star,
  ChevronDown,
  Smartphone,
  Rocket,
  IndianRupee,
} from 'lucide-react';

const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.ulmgh.vendor&pcampaignid=web_share';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000/api';

const FALLBACK_PLANS = [
  {
    id: 45,
    name: 'Free',
    price: '1.00',
    months: 3,
    is_active: true,
    features: {
      product_limit: '100',
      category_limit: '8',
      images_per_product: '100',
      videos_per_product: '10',
      featured_product_limit: '10',
      commission_percent: '10',
      seo_enabled: true,
      coupons_enabled: true,
      analytics_enabled: true,
      homepage_featured: true,
      whatsapp_button_enabled: true,
      order_management_enabled: true,
      inventory_management_enabled: true,
      verification_badge_enabled: true,
      reviews_enabled: true,
      support_type: 'Basic',
    },
  },
];

const APP_FEATURES = [
  {
    icon: Store,
    title: 'Instant Storefront Setup',
    desc: 'Add products, sizes, colors, and pricing from your phone in minutes—no website or coding needed.',
  },
  {
    icon: PackageCheck,
    title: 'Live Order & Dispatch Alerts',
    desc: 'Get instant push notifications for every order, update statuses, print invoices, and track deliveries.',
  },
  {
    icon: Wallet,
    title: 'Wallet & Direct Bank Payouts',
    desc: 'See every rupee earned, transparent commission breakdowns, and request payouts anytime.',
  },
  {
    icon: Tag,
    title: 'Coupons & Offer Campaigns',
    desc: 'Launch storewide or product-specific discounts and promo codes to drive repeat orders.',
  },
  {
    icon: TrendingUp,
    title: 'Real-Time Sales Analytics',
    desc: 'Track top-selling items, daily revenue, and low-stock alerts before you ever run out.',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp & Verified Trust',
    desc: 'Connect directly with buyers via WhatsApp and build credibility with a Verified Seller badge.',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    icon: Download,
    title: 'Download ULMGH-369 Vendor',
    desc: 'Install the official app free from Google Play in seconds on any Android phone.',
  },
  {
    step: '02',
    icon: Rocket,
    title: 'Activate Your Free Starting Plan',
    desc: 'Unlock up to 100 product listings, 8 categories, and rich media uploads for just ₹1 / 3 months.',
  },
  {
    step: '03',
    icon: IndianRupee,
    title: 'Sell & Receive Direct Payouts',
    desc: 'Accept orders, ship across India, and track your earnings straight in your vendor wallet.',
  },
];

const FAQS = [
  {
    q: 'What is included in the Free Starting Plan?',
    a: 'You get 3 months of full access for a ₹1 activation fee—including up to 100 products, 8 categories, 100 images & 10 videos per product, 10 featured slots, SEO tools, coupons, analytics, WhatsApp button, and a verified seller badge.',
  },
  {
    q: 'Do I need a website or technical knowledge to use the Vendor App?',
    a: 'Not at all. Everything—from product uploads and inventory to payments and shipping—is managed inside the ULMGH-369 Vendor app and web Vendor Panel.',
  },
  {
    q: 'How do payouts and commissions work?',
    a: 'The starting plan carries a flat 10% platform commission on completed sales. Your net earnings appear directly in your Vendor Wallet, where you can request payouts anytime.',
  },
  {
    q: 'Can I manage my store on both mobile and desktop?',
    a: 'Yes! Your account stays synced across the ULMGH-369 Vendor Android app and the web Vendor Panel so you can run your business from anywhere.',
  },
];

function PlayStoreButton({ className = '', compact = false }) {
  return (
    <a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-3 bg-gray-950 hover:bg-black text-white rounded-2xl border border-white/20 shadow-[0_12px_30px_rgba(0,0,0,0.35)] hover:shadow-[0_16px_36px_rgba(254,102,3,0.28)] active:scale-[0.98] transition-all group ${
        compact ? 'px-4 py-2.5' : 'px-5 sm:px-6 py-3.5'
      } ${className}`}
    >
      <svg viewBox="0 0 24 24" className={`${compact ? 'w-6 h-6' : 'w-7 h-7'} shrink-0`} aria-hidden="true">
        <path fill="#4285F4" d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.334V3.148c0-.52.23-.998.61-1.334z" />
        <path fill="#34A853" d="M17.207 8.586L13.793 12l3.414 3.414 3.857-2.202c.77-.44.77-1.984 0-2.424l-3.857-2.202z" />
        <path fill="#FBBC05" d="M3.61 22.186L13.793 12l3.414 3.414-12.1 6.91c-.542.31-1.132.253-1.497-.138z" />
        <path fill="#EA4335" d="M17.207 8.586L5.107 1.676c-.542-.31-1.132-.253-1.497.138L13.793 12l3.414-3.414z" />
      </svg>
      <div className="text-left leading-tight">
        <span className="block text-[9px] sm:text-[10px] uppercase tracking-widest text-gray-300 font-semibold">
          Get it on
        </span>
        <span className={`block font-extrabold tracking-tight ${compact ? 'text-sm' : 'text-base sm:text-lg'}`}>
          Google Play
        </span>
      </div>
      <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-brand-orange transition-colors ml-0.5 shrink-0" />
    </a>
  );
}

export function VendorAboutAppPage() {
  const [plans, setPlans] = useState(FALLBACK_PLANS);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    let active = true;
    fetch(`${BACKEND_URL}/subscriptions/plans`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.plans) && data.plans.length > 0) {
          setPlans(data.plans);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const startingPlan = plans[0] || FALLBACK_PLANS[0];
  const f = startingPlan.features || {};

  const planHighlights = [
    f.product_limit ? `Up to ${f.product_limit} Products` : 'Up to 100 Products',
    f.category_limit ? `Up to ${f.category_limit} Categories` : 'Up to 8 Categories',
    f.images_per_product ? `${f.images_per_product} Images per Product` : '100 Images per Product',
    f.videos_per_product ? `${f.videos_per_product} Videos per Product` : '10 Videos per Product',
    f.featured_product_limit ? `${f.featured_product_limit} Featured Product Slots` : '10 Featured Product Slots',
    f.commission_percent ? `${f.commission_percent}% Platform Commission` : '10% Platform Commission',
    f.order_management_enabled !== false && 'Full Order & Inventory Management',
    f.coupons_enabled !== false && 'Custom Coupons & Offers',
    f.seo_enabled !== false && 'Built-in Product SEO Tools',
    f.analytics_enabled !== false && 'Vendor Analytics Dashboard',
    f.verification_badge_enabled !== false && 'Verified Seller Badge',
    f.whatsapp_button_enabled !== false && 'WhatsApp Customer Button',
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-[#f6f7f6] text-gray-900 overflow-x-hidden pb-24 md:pb-0">
      {/* ── HERO SECTION ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#022A21] via-[#043b2e] to-[#064d3c] text-white">
        <div className="absolute -top-24 -right-24 w-72 sm:w-96 h-72 sm:h-96 bg-brand-orange/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 sm:w-80 h-72 sm:h-80 bg-emerald-400/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 pt-8 pb-12 sm:py-16 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Copy & App Identity */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 space-y-5 sm:space-y-6"
            >
              {/* App Identity Strip */}
              <div className="flex items-center gap-3.5 sm:gap-4 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3 sm:p-3.5 w-full sm:w-fit">
                <img
                  src="/vendor-app-icon.png"
                  alt="ULMGH-369 Vendor App Icon"
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl shadow-lg ring-2 ring-white/25 object-cover shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-extrabold text-base sm:text-lg tracking-tight text-white">
                      ULMGH-369 Vendor
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-brand-orange text-[10px] font-extrabold uppercase tracking-wider text-white">
                      Official App
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-emerald-100/90 mt-0.5">
                    Local to Global • Built for Indian Sellers
                  </p>
                  <div className="flex items-center gap-1 mt-1 text-xs text-amber-300 font-semibold">
                    <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                    <span>Free Starting Plan • ₹{Number(startingPlan.price ?? 1).toFixed(0)} for {startingPlan.months || 3} Months</span>
                  </div>
                </div>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.12] font-serif tracking-tight">
                Turn Your Shop Into an{' '}
                <span className="text-brand-orange">Always-On Digital Storefront</span>
              </h1>

              <p className="text-gray-200 text-sm sm:text-lg leading-relaxed max-w-2xl">
                Upload products in minutes, get instant order alerts, manage inventory, and receive
                direct payouts—right from your Android smartphone with the{' '}
                <strong>ULMGH-369 Vendor</strong> app.
              </p>

              {/* Primary CTAs — full width on mobile */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <PlayStoreButton className="w-full sm:w-auto" />
                <Link
                  to="/vendor-signup"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-brand-orange hover:bg-orange-600 text-white font-bold text-sm sm:text-base shadow-lg hover:shadow-xl active:scale-[0.98] transition-all"
                >
                  Create Seller Account
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Quick Trust Pills */}
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-5 pt-1 text-xs sm:text-sm text-gray-200">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
                  100 Free Products
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
                  Instant Order Alerts
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
                  Zero Coding Needed
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
                  Direct Bank Payouts
                </span>
              </div>
            </motion.div>

            {/* Right: Mobile App Preview Frame + Starting Plan Highlight */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="w-full max-w-md bg-gradient-to-b from-white/15 to-white/5 backdrop-blur-lg border border-white/20 rounded-[2rem] p-4 sm:p-6 shadow-2xl space-y-4">
                {/* Mini Phone Header */}
                <div className="flex items-center justify-between bg-[#022019]/80 rounded-2xl px-4 py-3 border border-white/10">
                  <div className="flex items-center gap-3">
                    <img
                      src="/vendor-app-icon.png"
                      alt="ULMGH Vendor"
                      className="w-10 h-10 rounded-xl object-cover shadow"
                    />
                    <div>
                      <p className="text-xs font-bold text-white">Seller Dashboard</p>
                      <p className="text-[11px] text-emerald-300 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                        Store Live • Verified
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-brand-orange/20 border border-brand-orange/40 text-brand-orange text-[11px] font-bold">
                    {startingPlan.name || 'Free'} Plan
                  </span>
                </div>

                {/* Mini Metrics Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/10 rounded-2xl p-3.5 border border-white/10">
                    <p className="text-[11px] text-gray-300 uppercase tracking-wider">Starting Fee</p>
                    <p className="text-2xl sm:text-3xl font-black text-brand-orange mt-0.5">
                      ₹{Number(startingPlan.price ?? 1).toFixed(0)}
                    </p>
                    <p className="text-[11px] text-emerald-200">{startingPlan.months || 3} Months Access</p>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-3.5 border border-white/10">
                    <p className="text-[11px] text-gray-300 uppercase tracking-wider">Product Limit</p>
                    <p className="text-2xl sm:text-3xl font-black text-white mt-0.5">
                      {f.product_limit || 100}
                    </p>
                    <p className="text-[11px] text-gray-300">{f.category_limit || 8} Categories</p>
                  </div>
                </div>

                {/* Highlight Checklist */}
                <div className="bg-[#022019]/70 rounded-2xl p-4 border border-white/10 space-y-2 text-xs sm:text-sm text-gray-100">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
                    <span>{f.images_per_product || 100} images &amp; {f.videos_per_product || 10} videos per product</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
                    <span>{f.featured_product_limit || 10} homepage featured slots included</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
                    <span>Coupons, SEO, analytics &amp; order tracking</span>
                  </div>
                </div>

                <PlayStoreButton className="w-full" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── IMPACT STATS STRIP ── */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 -mt-6 relative z-20">
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-gray-100">
          {[
            { value: `${f.product_limit || 100}`, label: 'Product Listings Included' },
            { value: `₹${Number(startingPlan.price ?? 1).toFixed(0)}`, label: `${startingPlan.months || 3}-Month Starting Plan` },
            { value: `${f.images_per_product || 100}+`, label: 'Images Per Product' },
            { value: '100%', label: 'Mobile Store Control' },
          ].map((stat) => (
            <div key={stat.label} className="p-4 sm:p-6 text-center">
              <p className="text-2xl sm:text-3xl font-black text-[#022A21]">{stat.value}</p>
              <p className="text-xs sm:text-sm text-gray-500 font-medium mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 3-STEP HOW IT WORKS ── */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 pt-12 sm:pt-16 pb-6">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
            Launch in Minutes
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#022A21] mt-1.5 font-serif">
            Start Selling in 3 Simple Steps
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {HOW_IT_WORKS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-gray-100 shadow-sm flex md:flex-col items-start gap-4"
              >
                <div className="flex items-center gap-3 shrink-0">
                  <div className="w-12 h-12 rounded-2xl bg-[#022A21] text-brand-orange flex items-center justify-center font-black">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="hidden md:inline-block text-xs font-extrabold tracking-widest text-gray-400">
                    STEP {item.step}
                  </span>
                </div>
                <div>
                  <span className="md:hidden text-[10px] font-extrabold tracking-widest text-brand-orange uppercase">
                    Step {item.step}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-[#022A21]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── WHAT THE VENDOR APP OFFERS ── */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-16">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
            Everything Inside the App
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#022A21] mt-1.5 font-serif">
            Built for Speed, Growth &amp; Control
          </h2>
          <p className="text-gray-600 mt-2 text-sm sm:text-base">
            Every tool you need to run a modern online business—packed into one lightweight Android app.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {APP_FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex sm:block items-start gap-4"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-orange-50 text-brand-orange border border-orange-100 flex items-center justify-center sm:mb-4 shrink-0">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#022A21] mb-1">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── VENDOR SUBSCRIPTION PLANS ── */}
      <section className="bg-white border-y border-gray-100 py-12 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-50 text-brand-orange border border-orange-200 text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Vendor Subscription Plans
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#022A21] font-serif">
              Start With Our Free Starting Plan
            </h2>
            <p className="text-gray-600 mt-2 text-sm sm:text-base">
              No heavy upfront fees. Launch your store with full features and scale as your sales grow.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {plans.map((plan, idx) => {
              const pf = plan.features || {};
              const isStarting = idx === 0 || String(plan.name).toLowerCase().includes('free');
              const featureRows = idx === 0
                ? planHighlights
                : [
                    pf.product_limit && `Up to ${pf.product_limit} Products`,
                    pf.category_limit && `Up to ${pf.category_limit} Categories`,
                    pf.images_per_product && `${pf.images_per_product} Images per Product`,
                    pf.videos_per_product && `${pf.videos_per_product} Videos per Product`,
                    pf.featured_product_limit && `${pf.featured_product_limit} Featured Slots`,
                    pf.commission_percent && `${pf.commission_percent}% Platform Commission`,
                    pf.order_management_enabled && 'Order & Inventory Management',
                    pf.coupons_enabled && 'Coupons & Offers',
                    pf.seo_enabled && 'Product SEO Tools',
                    pf.analytics_enabled && 'Analytics Dashboard',
                    pf.verification_badge_enabled && 'Verified Seller Badge',
                  ].filter(Boolean);

              return (
                <div
                  key={plan.id || plan.name}
                  className={`rounded-3xl p-6 sm:p-9 transition-all ${
                    isStarting
                      ? 'bg-gradient-to-br from-[#022A21] via-[#043b2e] to-[#054335] text-white shadow-2xl ring-2 ring-brand-orange'
                      : 'bg-[#f6f7f6] text-gray-900 border border-gray-200'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/15">
                    <div>
                      <span
                        className={`inline-block text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-2 ${
                          isStarting
                            ? 'bg-brand-orange text-white'
                            : 'bg-gray-200 text-gray-700'
                        }`}
                      >
                        {isStarting ? 'Recommended Starting Plan' : 'Vendor Plan'}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-extrabold font-serif">
                        {plan.name} Vendor Plan
                      </h3>
                    </div>

                    <div className="sm:text-right">
                      <div className="flex items-baseline sm:justify-end gap-1.5">
                        <span className={`text-4xl sm:text-5xl font-black ${isStarting ? 'text-brand-orange' : 'text-[#022A21]'}`}>
                          ₹{Number(plan.price ?? 0).toFixed(0)}
                        </span>
                        <span className={`text-sm ${isStarting ? 'text-gray-300' : 'text-gray-500'}`}>
                          / {plan.months} months
                        </span>
                      </div>
                      <p className={`text-xs mt-1 ${isStarting ? 'text-emerald-200' : 'text-gray-500'}`}>
                        Introductory store activation
                      </p>
                    </div>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm py-6">
                    {featureRows.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            isStarting ? 'text-brand-orange' : 'text-emerald-600'
                          }`}
                        />
                        <span className={isStarting ? 'text-gray-100' : 'text-gray-700'}>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <PlayStoreButton className="w-full sm:flex-1" />
                    <Link
                      to="/vendor-signup"
                      className={`w-full sm:flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl font-bold text-sm sm:text-base transition-all ${
                        isStarting
                          ? 'bg-brand-orange hover:bg-orange-600 text-white shadow-lg'
                          : 'bg-[#022A21] hover:bg-[#054335] text-white'
                      }`}
                    >
                      Get Started with {plan.name}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FAQ ACCORDION (MOBILE-FRIENDLY) ── */}
      <section className="max-w-[920px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
        <div className="text-center mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
            Common Questions
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#022A21] mt-1.5 font-serif">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-bold text-sm sm:text-base text-[#022A21]"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-brand-orange shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ── BOTTOM CTA BANNER ── */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 pb-12 sm:pb-20">
        <div className="bg-gradient-to-r from-[#022A21] to-[#054335] rounded-3xl p-6 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <img
              src="/vendor-app-icon.png"
              alt="ULMGH-369 Vendor"
              className="w-16 h-16 rounded-2xl shadow-lg ring-2 ring-white/20 shrink-0"
            />
            <div>
              <h2 className="text-xl sm:text-3xl font-extrabold font-serif">
                Ready to Grow With ULMGH-369?
              </h2>
              <p className="text-gray-200 text-xs sm:text-base mt-1 max-w-xl">
                Download the ULMGH-369 Vendor app on Google Play and activate your Free Starting Plan today.
              </p>
            </div>
          </div>
          <PlayStoreButton className="w-full md:w-auto shrink-0" />
        </div>
      </section>

      {/* ── MOBILE STICKY DOWNLOAD BAR ── */}
      <div className="md:hidden fixed bottom-[64px] left-0 right-0 z-40 bg-[#022A21]/95 backdrop-blur-md border-t border-white/15 px-3 py-2.5 flex items-center justify-between gap-3 shadow-[0_-8px_24px_rgba(0,0,0,0.2)]">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src="/vendor-app-icon.png"
            alt="ULMGH Vendor"
            className="w-10 h-10 rounded-xl object-cover shrink-0 ring-1 ring-white/20"
          />
          <div className="min-w-0">
            <p className="text-xs font-extrabold text-white truncate">ULMGH-369 Vendor</p>
            <p className="text-[10px] text-emerald-200 truncate">Free Starting Plan • Google Play</p>
          </div>
        </div>
        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-1.5 bg-brand-orange hover:bg-orange-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md active:scale-95 transition-all"
        >
          <Download className="w-3.5 h-3.5" />
          Install App
        </a>
      </div>
    </div>
  );
}
