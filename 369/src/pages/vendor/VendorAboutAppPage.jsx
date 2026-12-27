import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Smartphone,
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
    title: 'Complete Storefront Control',
    desc: 'Launch and manage your digital store from your phone. Add products, variants, sizes, colors, and pricing in minutes.',
  },
  {
    icon: PackageCheck,
    title: 'Real-Time Order Management',
    desc: 'Receive instant order alerts, update fulfillment statuses, generate invoices, and track deliveries seamlessly.',
  },
  {
    icon: Wallet,
    title: 'Transparent Wallet & Payouts',
    desc: 'Monitor every sale, view clear commission breakdowns, and request payouts directly from your vendor wallet.',
  },
  {
    icon: Tag,
    title: 'Offers, Coupons & Promotions',
    desc: 'Create storewide or product-specific discounts and coupon codes to boost conversions and repeat buyers.',
  },
  {
    icon: TrendingUp,
    title: 'Live Analytics & Insights',
    desc: 'Track revenue trends, top-selling products, and inventory levels so you never miss a restock.',
  },
  {
    icon: Bell,
    title: 'Push Notifications & Support',
    desc: 'Stay updated with instant push alerts for new orders, approvals, and direct vendor support tickets.',
  },
];

const VENDOR_BENEFITS = [
  {
    icon: Layers,
    title: 'Zero Technical Setup',
    text: 'No website hosting or coding required—your storefront, payments, and logistics are ready out of the box.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Seller Trust',
    text: 'Earn a verified seller badge, customer reviews, and secure Razorpay-powered checkout that builds buyer confidence.',
  },
  {
    icon: ImageIcon,
    title: 'Rich Media & SEO Built-In',
    text: 'Showcase up to 100 images and 10 videos per product with built-in SEO metadata to rank in search.',
  },
  {
    icon: MessageCircle,
    title: 'Direct Customer & WhatsApp Reach',
    text: 'Enable WhatsApp inquiry buttons and featured homepage placements to turn local shoppers into loyal customers.',
  },
];

function PlayStoreButton({ className = '' }) {
  return (
    <a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-3.5 bg-gray-950 hover:bg-black text-white px-6 py-3.5 rounded-2xl border border-white/15 shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all group ${className}`}
    >
      <svg viewBox="0 0 24 24" className="w-7 h-7 shrink-0" aria-hidden="true">
        <path fill="#4285F4" d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.334V3.148c0-.52.23-.998.61-1.334z" />
        <path fill="#34A853" d="M17.207 8.586L13.793 12l3.414 3.414 3.857-2.202c.77-.44.77-1.984 0-2.424l-3.857-2.202z" />
        <path fill="#FBBC05" d="M3.61 22.186L13.793 12l3.414 3.414-12.1 6.91c-.542.31-1.132.253-1.497-.138z" />
        <path fill="#EA4335" d="M17.207 8.586L5.107 1.676c-.542-.31-1.132-.253-1.497.138L13.793 12l3.414-3.414z" />
      </svg>
      <div className="text-left leading-tight">
        <span className="block text-[10px] uppercase tracking-widest text-gray-300 font-semibold">
          Get it on
        </span>
        <span className="block text-base md:text-lg font-extrabold tracking-tight">
          Google Play
        </span>
      </div>
      <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-brand-orange transition-colors ml-1" />
    </a>
  );
}

export function VendorAboutAppPage() {
  const [plans, setPlans] = useState(FALLBACK_PLANS);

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
    <div className="min-h-screen bg-[#f7f8f7] text-gray-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#022A21] via-[#04392d] to-[#054335] text-white">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-orange/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-14 md:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs sm:text-sm font-semibold tracking-wider uppercase text-brand-orange">
                <Smartphone className="w-4 h-4" />
                ULMGH-369 Vendor App
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight font-serif">
                Run Your Entire Store From{' '}
                <span className="text-brand-orange">Your Pocket</span>
              </h1>

              <p className="text-gray-200 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl">
                The official <strong>ULMGH Vendor</strong> Android app empowers local entrepreneurs,
                artisans, farmers, weavers, and businesses to list products, manage orders, track
                earnings, and grow from <strong>Local to Global</strong>—all in one place.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <PlayStoreButton />
                <Link
                  to="/vendor-signup"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl bg-brand-orange hover:bg-orange-600 text-white font-bold text-sm sm:text-base shadow-lg hover:shadow-xl transition-all"
                >
                  Start Selling Now
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-3 text-xs sm:text-sm text-gray-300">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange" />
                  Free Starting Plan Available
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange" />
                  Fast Onboarding
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange" />
                  Direct Bank Payouts
                </span>
              </div>
            </motion.div>

            {/* Right Highlight Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
                    Starting Plan Highlight
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-200 text-xs font-bold border border-emerald-300/30">
                    {startingPlan.months || 3} Months Validity
                  </span>
                </div>

                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-serif text-white">
                    {startingPlan.name || 'Free'} Vendor Plan
                  </h2>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-4xl sm:text-5xl font-black text-brand-orange">
                      ₹{Number(startingPlan.price ?? 1).toFixed(0)}
                    </span>
                    <span className="text-sm text-gray-300">
                      / {startingPlan.months || 3} months introductory activation
                    </span>
                  </div>
                </div>

                <ul className="space-y-2.5 text-sm text-gray-100 border-t border-white/15 pt-4">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
                    List up to <strong>{f.product_limit || 100} products</strong> across{' '}
                    <strong>{f.category_limit || 8} categories</strong>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
                    <strong>{f.images_per_product || 100} images</strong> &amp;{' '}
                    <strong>{f.videos_per_product || 10} videos</strong> per product
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
                    Orders, inventory, coupons, SEO &amp; analytics included
                  </li>
                </ul>

                <PlayStoreButton className="w-full justify-center" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What the Vendor App Offers */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-14 md:py-20">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
            Everything You Need to Sell
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#022A21] mt-2 font-serif">
            Powerful Tools Inside the ULMGH Vendor App
          </h2>
          <p className="text-gray-600 mt-3 text-sm sm:text-base">
            Built for speed and simplicity—manage your entire business workflow right from your
            Android smartphone or the web Vendor Panel.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {APP_FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#022A21] text-brand-orange flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#022A21] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Vendor Panel & Benefits */}
      <section className="bg-white border-y border-gray-100 py-14 md:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
                Vendor Panel Benefits
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#022A21] font-serif leading-tight">
                Why Sellers Choose ULMGH-369
              </h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                Whether you are an independent artisan, farmer, wholesaler, or retail brand, the
                ULMGH Vendor Panel gives you enterprise-grade tools without the overhead.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/vendor-guidelines"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#022A21] hover:text-brand-orange transition-colors"
                >
                  Read Vendor Guidelines
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {VENDOR_BENEFITS.map((b) => {
                const Icon = b.icon;
                return (
                  <div
                    key={b.title}
                    className="p-6 rounded-2xl bg-[#f7f8f7] border border-gray-100 space-y-2.5"
                  >
                    <Icon className="w-6 h-6 text-brand-orange" />
                    <h3 className="font-bold text-[#022A21] text-base">{b.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{b.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Vendor Subscription Plans */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-14 md:py-20">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-50 text-brand-orange border border-orange-200 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Vendor Subscription Plans
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#022A21] font-serif">
            Start Free &amp; Scale With Confidence
          </h2>
          <p className="text-gray-600 mt-3 text-sm sm:text-base">
            Every new vendor begins with our generous Free Starting Plan—packed with full catalog,
            order, marketing, and analytics features.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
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
                className={`rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all ${
                  isStarting
                    ? 'bg-gradient-to-br from-[#022A21] to-[#054335] text-white shadow-2xl ring-2 ring-brand-orange md:col-span-2 lg:col-span-1'
                    : 'bg-white text-gray-900 border border-gray-200 shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full ${
                        isStarting
                          ? 'bg-brand-orange text-white'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {isStarting ? 'Recommended Starting Plan' : 'Vendor Plan'}
                    </span>
                    <span className={`text-xs font-semibold ${isStarting ? 'text-emerald-200' : 'text-gray-500'}`}>
                      {plan.months} Months
                    </span>
                  </div>

                  <h3 className="text-2xl font-extrabold font-serif">{plan.name} Plan</h3>
                  <div className="flex items-baseline gap-2 mt-3 mb-6">
                    <span className={`text-4xl font-black ${isStarting ? 'text-brand-orange' : 'text-[#022A21]'}`}>
                      ₹{Number(plan.price ?? 0).toFixed(0)}
                    </span>
                    <span className={`text-sm ${isStarting ? 'text-gray-300' : 'text-gray-500'}`}>
                      / {plan.months} months
                    </span>
                  </div>

                  <ul className="space-y-3 text-sm mb-8">
                    {featureRows.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            isStarting ? 'text-brand-orange' : 'text-emerald-600'
                          }`}
                        />
                        <span className={isStarting ? 'text-gray-100' : 'text-gray-700'}>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <Link
                    to="/vendor-signup"
                    className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl font-bold text-sm transition-all ${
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
      </section>

      {/* Bottom CTA Banner */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 md:pb-24">
        <div className="bg-gradient-to-r from-[#022A21] to-[#054335] rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-3 max-w-xl text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-serif">
              Download the ULMGH Vendor App Today
            </h2>
            <p className="text-gray-200 text-sm sm:text-base">
              Get started with the Free Starting Plan, upload your catalog in minutes, and manage
              every order on the go from Google Play.
            </p>
          </div>
          <div className="shrink-0">
            <PlayStoreButton />
          </div>
        </div>
      </section>
    </div>
  );
}
