import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useBlog } from "@/core/hooks/useBlog";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Zap,
  Shield,
  BarChart3,
  Globe,
  Lock,
  Cpu,
  ArrowRight,
  Check,
  Star,
  ChevronDown,
  Sparkles,
  Play,
  Monitor,
  Settings,
  Rocket,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/* ─── Intersection Observer hook ─── */
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function AnimatedSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, visible } = useInView();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ─── Data ─── */

const features = [
  { icon: Zap, title: "Lightning Fast", description: "Deploy in seconds with our optimized CI/CD pipeline. Zero-downtime deployments every time." },
  { icon: Shield, title: "Enterprise Security", description: "SOC 2 compliant with end-to-end encryption, RBAC, and audit logging built in." },
  { icon: BarChart3, title: "Advanced Analytics", description: "Real-time dashboards with custom metrics, funnel analysis, and team performance insights." },
  { icon: Globe, title: "Global CDN", description: "Content delivered from 200+ edge locations. Sub-50ms latency worldwide." },
  { icon: Lock, title: "Access Control", description: "Fine-grained permissions with SSO, SAML, and multi-factor authentication." },
  { icon: Cpu, title: "AI-Powered", description: "Smart automation that learns from your workflow to suggest optimizations and catch issues early." },
];

const showcases = [
  {
    title: "Intelligent Workflow Automation",
    description: "Automate repetitive tasks with AI that understands your development patterns. From code review to deployment, let LaunchPad handle the heavy lifting.",
    bullets: ["Automated code quality checks", "Smart PR routing and assignment", "Predictive issue detection"],
  },
  {
    title: "Real-Time Collaboration",
    description: "Work together seamlessly with live editing, instant notifications, and integrated communication tools designed for modern distributed teams.",
    bullets: ["Live presence indicators", "Threaded discussions on any artifact", "Integrated video calls"],
  },
  {
    title: "Comprehensive Developer Tools",
    description: "Everything you need in one platform. From project planning to production monitoring, LaunchPad provides a unified developer experience.",
    bullets: ["Built-in IDE extensions", "One-click staging environments", "Integrated error tracking"],
  },
];

const steps = [
  { num: 1, icon: Monitor, title: "Sign Up", description: "Create your account in 30 seconds. No credit card required to get started." },
  { num: 2, icon: Settings, title: "Configure", description: "Connect your repositories and customize your workflow in minutes." },
  { num: 3, icon: Rocket, title: "Launch", description: "Deploy your first project and start shipping faster than ever." },
];

const testimonials = [
  { quote: "LaunchPad cut our deployment time by 80%. What used to take hours now takes minutes. Our team is more productive than ever.", name: "Sarah Chen", title: "VP of Engineering", company: "TechFlow", initials: "SC" },
  { quote: "The AI-powered code review caught bugs we would have missed. It's like having an extra senior engineer on the team 24/7.", name: "Marcus Johnson", title: "CTO", company: "ScaleUp", initials: "MJ" },
  { quote: "We evaluated 12 different platforms before choosing LaunchPad. The developer experience and customer support are unmatched.", name: "Elena Rodriguez", title: "Lead Developer", company: "Nexus Labs", initials: "ER" },
];

const faqs = [
  { q: "How long does it take to get started?", a: "You can create an account and deploy your first project in under 5 minutes. Our onboarding wizard walks you through connecting your repository, configuring your pipeline, and deploying to production." },
  { q: "Is there a free plan available?", a: "Yes! Our free plan includes 1 project, 500 build minutes per month, and basic analytics. No credit card required. Upgrade to Pro or Enterprise when you need more." },
  { q: "Can I migrate from my current platform?", a: "Absolutely. We provide one-click migration tools for GitHub Actions, GitLab CI, Jenkins, CircleCI, and more. Our team will assist you with complex migrations at no extra cost." },
  { q: "What kind of support do you offer?", a: "Free plans include community support and docs. Pro plans include email support with 24-hour response times. Enterprise plans include dedicated Slack channels, phone support, and an assigned success manager." },
  { q: "Is my data secure?", a: "Security is our top priority. We're SOC 2 Type II certified, encrypt all data at rest and in transit, and provide detailed audit logs. Enterprise plans include SAML SSO and custom data retention policies." },
  { q: "Do you offer annual billing discounts?", a: "Yes, annual plans save you 20% compared to monthly billing. All annual plans include priority onboarding and a complimentary architecture review." },
];

const plans = [
  {
    name: "Free",
    monthlyPrice: 0,
    annualPrice: 0,
    description: "Perfect for side projects and learning",
    features: ["1 project", "500 build minutes / month", "Community support", "Basic analytics", "Standard deployments"],
    highlighted: false,
    cta: "Get Started",
  },
  {
    name: "Pro",
    monthlyPrice: 29,
    annualPrice: 23,
    description: "For growing teams shipping fast",
    features: ["Unlimited projects", "5,000 build minutes / month", "Email support (24h)", "Advanced analytics", "Preview environments", "Custom domains", "Team collaboration"],
    highlighted: true,
    cta: "Start Free Trial",
  },
  {
    name: "Enterprise",
    monthlyPrice: 99,
    annualPrice: 79,
    description: "For organizations at scale",
    features: ["Everything in Pro", "Unlimited build minutes", "Priority support + SLA", "SSO / SAML", "Audit logs", "Custom integrations", "Dedicated success manager", "99.99% uptime SLA"],
    highlighted: false,
    cta: "Contact Sales",
  },
];

const logos = ["Acme Inc", "Globex", "Initech", "Hooli", "Pied Piper", "Stark Industries"];

/* ─── Component ─── */

const Index = () => {
  const [annual, setAnnual] = useState(false);
  const { data: blogData } = useBlog({ perPage: 3 });
  const posts = blogData?.data ?? [];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      {/* ════════ HERO ════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-slate-950">
        {/* Background effects */}
        <div className="absolute inset-0 dot-grid opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-blue-600/10 via-transparent to-brand-purple-600/5" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-brand-blue-600/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-brand-purple-600/8 rounded-full blur-[100px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 lg:py-40 w-full">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <AnimatedSection>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-sm mb-8">
                <Sparkles className="w-4 h-4 text-brand-teal-400" />
                <span className="text-sm font-medium text-white/80">
                  Now with AI-powered features
                </span>
              </div>
            </AnimatedSection>

            {/* Headline */}
            <AnimatedSection delay={100}>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1] mb-6">
                Ship products faster
                <br />
                with{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-blue-400 to-brand-purple-400">
                  intelligent automation
                </span>
              </h1>
            </AnimatedSection>

            {/* Subheadline */}
            <AnimatedSection delay={200}>
              <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                The modern platform for teams that want to build, deploy, and scale
                without the complexity. Focus on code, not infrastructure.
              </p>
            </AnimatedSection>

            {/* CTAs */}
            <AnimatedSection delay={300}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/pricing"
                  className="gradient-btn px-8 py-4 rounded-xl text-base inline-flex items-center gap-2"
                >
                  Start Free Trial
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="px-8 py-4 rounded-xl text-base font-semibold text-white border-2 border-white/20 hover:bg-white/10 transition-all inline-flex items-center gap-2"
                >
                  <Play className="w-4 h-4" />
                  Book a Demo
                </Link>
              </div>
            </AnimatedSection>

            {/* Product Mockup */}
            <AnimatedSection delay={500} className="mt-16 lg:mt-20">
              <div className="relative mx-auto max-w-4xl">
                <div className="absolute -inset-4 bg-gradient-to-r from-brand-blue-600/20 to-brand-purple-600/20 rounded-2xl blur-2xl" />
                <div className="relative rounded-xl border border-white/10 bg-slate-900/80 backdrop-blur-sm overflow-hidden shadow-2xl">
                  {/* Window chrome */}
                  <div className="flex items-center gap-2 px-4 py-3 bg-slate-800/50 border-b border-white/5">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500/60" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                      <div className="w-3 h-3 rounded-full bg-green-500/60" />
                    </div>
                    <div className="flex-1 flex justify-center">
                      <div className="px-4 py-1 rounded-md bg-slate-700/50 text-xs text-slate-400 font-mono">
                        app.launchpad.dev/dashboard
                      </div>
                    </div>
                  </div>
                  {/* Mock UI */}
                  <div className="p-6 md:p-8">
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      {[
                        { label: "Deployments", value: "2,847", change: "+12%" },
                        { label: "Uptime", value: "99.99%", change: "SLA met" },
                        { label: "Avg Build", value: "34s", change: "-18%" },
                      ].map((stat) => (
                        <div key={stat.label} className="rounded-lg bg-slate-800/50 p-4 border border-white/5">
                          <p className="text-xs text-slate-500 mb-1">{stat.label}</p>
                          <p className="text-xl font-display font-bold text-white">{stat.value}</p>
                          <p className="text-xs text-brand-teal-400 mt-1">{stat.change}</p>
                        </div>
                      ))}
                    </div>
                    <div className="space-y-3">
                      {[85, 60, 95, 40].map((w, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-brand-teal-500" />
                          <div className="h-2 rounded-full bg-gradient-to-r from-brand-blue-600/40 to-brand-purple-600/30" style={{ width: `${w}%` }} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ════════ LOGO BAR ════════ */}
      <section className="py-14 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <p className="text-center text-sm font-medium text-slate-400 mb-8 tracking-wide uppercase">
              Trusted by 500+ teams worldwide
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
              {logos.map((name) => (
                <span
                  key={name}
                  className="text-xl font-display font-bold text-slate-300 tracking-tight select-none"
                >
                  {name}
                </span>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ════════ FEATURES GRID ════════ */}
      <section id="features" className="section-padding">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="text-sm font-semibold text-brand-blue-600 mb-3 tracking-wide uppercase">
              Features
            </p>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl lg:text-5xl text-slate-900 mb-4">
              Everything you need to ship
            </h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              A complete platform built for modern development teams. No more stitching tools together.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <AnimatedSection key={f.title} delay={i * 80}>
                <div className="glass-card rounded-2xl p-7 hover:shadow-xl hover:shadow-brand-blue-600/5 hover:-translate-y-1 transition-all duration-300 h-full">
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-5 shadow-lg shadow-brand-blue-600/20">
                    <f.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900 mb-2">
                    {f.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {f.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ FEATURE SHOWCASE ════════ */}
      <section className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-24 lg:space-y-32">
          {showcases.map((s, i) => (
            <AnimatedSection key={s.title}>
              <div className={`flex flex-col ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} items-center gap-12 lg:gap-20`}>
                {/* Image placeholder */}
                <div className="flex-1 w-full">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                    <div className="absolute -inset-1 bg-gradient-to-br from-brand-blue-600/20 to-brand-purple-600/20 rounded-2xl blur-xl" />
                    <div className="relative h-full rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 border border-slate-200 flex items-center justify-center">
                      <div className="w-3/4 space-y-4">
                        <div className="h-3 bg-slate-300 rounded-full w-full" />
                        <div className="h-3 bg-slate-300 rounded-full w-4/5" />
                        <div className="h-3 bg-slate-300 rounded-full w-3/5" />
                        <div className="mt-6 grid grid-cols-2 gap-3">
                          <div className="h-20 bg-gradient-to-br from-brand-blue-200 to-brand-blue-100 rounded-lg" />
                          <div className="h-20 bg-gradient-to-br from-brand-purple-200 to-brand-purple-100 rounded-lg" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Text */}
                <div className="flex-1">
                  <div className="w-10 h-1 gradient-primary rounded-full mb-6" />
                  <h3 className="font-display font-extrabold text-2xl md:text-3xl text-slate-900 mb-4">
                    {s.title}
                  </h3>
                  <p className="text-slate-500 leading-relaxed mb-6">
                    {s.description}
                  </p>
                  <ul className="space-y-3">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-3 text-sm text-slate-600">
                        <div className="w-5 h-5 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ════════ HOW IT WORKS ════════ */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="text-sm font-semibold text-brand-blue-600 mb-3 tracking-wide uppercase">
              How It Works
            </p>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl lg:text-5xl text-slate-900 mb-4">
              Up and running in 3 steps
            </h2>
          </AnimatedSection>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {/* Dotted line connector */}
            <div className="hidden md:block absolute top-16 left-[20%] right-[20%] border-t-2 border-dashed border-slate-200 z-0" />

            {steps.map((step, i) => (
              <AnimatedSection key={step.num} delay={i * 150} className="relative z-10 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-primary text-white font-display font-extrabold text-xl mb-6 shadow-lg shadow-brand-blue-600/20 mx-auto">
                  {step.num}
                </div>
                <h3 className="font-display font-bold text-xl text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ PRICING ════════ */}
      <section id="pricing" className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <p className="text-sm font-semibold text-brand-blue-600 mb-3 tracking-wide uppercase">
              Pricing
            </p>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl lg:text-5xl text-slate-900 mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-lg text-slate-500 max-w-xl mx-auto mb-8">
              Start free and scale as you grow. No hidden fees.
            </p>

            {/* Toggle */}
            <div className="inline-flex items-center gap-3 bg-white rounded-full p-1.5 border border-slate-200 shadow-sm">
              <button
                onClick={() => setAnnual(false)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  !annual ? "gradient-primary text-white shadow-md" : "text-slate-500 hover:text-slate-700"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setAnnual(true)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  annual ? "gradient-primary text-white shadow-md" : "text-slate-500 hover:text-slate-700"
                }`}
              >
                Annual
                <span className="ml-1.5 text-xs font-semibold text-brand-teal-500">-20%</span>
              </button>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <AnimatedSection key={plan.name} delay={i * 100}>
                <div
                  className={`relative rounded-2xl p-8 h-full flex flex-col ${
                    plan.highlighted
                      ? "bg-slate-900 text-white ring-2 ring-brand-blue-500 shadow-2xl shadow-brand-blue-600/10 scale-[1.02]"
                      : "bg-white border border-slate-200 shadow-sm"
                  }`}
                >
                  {plan.highlighted && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="gradient-primary text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="mb-6">
                    <h3 className={`font-display font-bold text-xl mb-1 ${plan.highlighted ? "text-white" : "text-slate-900"}`}>
                      {plan.name}
                    </h3>
                    <p className={`text-sm ${plan.highlighted ? "text-slate-400" : "text-slate-500"}`}>
                      {plan.description}
                    </p>
                  </div>

                  <div className="mb-6">
                    <span className={`font-display font-extrabold text-5xl ${plan.highlighted ? "text-white" : "text-slate-900"}`}>
                      ${annual ? plan.annualPrice : plan.monthlyPrice}
                    </span>
                    <span className={`text-sm ml-1 ${plan.highlighted ? "text-slate-400" : "text-slate-500"}`}>
                      /mo
                    </span>
                  </div>

                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm">
                        <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.highlighted ? "text-brand-teal-400" : "text-brand-blue-600"}`} />
                        <span className={plan.highlighted ? "text-slate-300" : "text-slate-600"}>
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={plan.name === "Enterprise" ? "/contact" : "/pricing"}
                    className={`block text-center py-3.5 rounded-xl font-semibold text-sm transition-all ${
                      plan.highlighted
                        ? "bg-white text-slate-900 hover:bg-slate-100 shadow-lg"
                        : "gradient-btn"
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ TESTIMONIALS ════════ */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="text-sm font-semibold text-brand-blue-600 mb-3 tracking-wide uppercase">
              Testimonials
            </p>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl lg:text-5xl text-slate-900">
              Loved by developers
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((t, i) => (
              <AnimatedSection key={t.name} delay={i * 100}>
                <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
                  <div className="flex gap-1 mb-5">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-6 flex-1">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white font-display font-bold text-sm">
                      {t.initials}
                    </div>
                    <div>
                      <p className="font-display font-semibold text-sm text-slate-900">
                        {t.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {t.title}, {t.company}
                      </p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ BLOG ════════ */}
      {posts.length > 0 && (
        <section className="section-padding bg-slate-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <AnimatedSection className="flex items-end justify-between mb-12">
              <div>
                <p className="text-sm font-semibold text-brand-blue-600 mb-3 tracking-wide uppercase">
                  Blog
                </p>
                <h2 className="font-display font-extrabold text-3xl md:text-4xl text-slate-900">
                  Latest from our blog
                </h2>
              </div>
              <Link
                to="/blog"
                className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-brand-blue-600 hover:text-brand-blue-700 transition-colors"
              >
                View all posts
                <ArrowRight className="w-4 h-4" />
              </Link>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {posts.map((post: any, idx: number) => (
                <AnimatedSection key={post.id} delay={idx * 100}>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
                  >
                    <div className="aspect-[16/10] bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden">
                      {post.thumbnail_url ? (
                        <img
                          src={post.thumbnail_url}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-brand-blue-100 to-brand-purple-100 flex items-center justify-center">
                          <Sparkles className="w-8 h-8 text-brand-blue-300" />
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      {post.category && (
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold gradient-primary text-white mb-3">
                          {post.category.name || post.category}
                        </span>
                      )}
                      <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-brand-blue-600 transition-colors line-clamp-2 mb-2">
                        {post.title}
                      </h3>
                      <p className="text-sm text-slate-500">
                        {new Date(post.created_at).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </Link>
                </AnimatedSection>
              ))}
            </div>

            <div className="md:hidden text-center mt-8">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue-600"
              >
                View all posts <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ════════ FAQ ════════ */}
      <section className="section-padding">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <p className="text-sm font-semibold text-brand-blue-600 mb-3 tracking-wide uppercase">
              FAQ
            </p>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl text-slate-900">
              Frequently asked questions
            </h2>
          </AnimatedSection>

          <AnimatedSection>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`faq-${i}`}
                  className="bg-white rounded-xl border border-slate-200 px-6 data-[state=open]:shadow-md transition-shadow"
                >
                  <AccordionTrigger className="text-left font-display font-semibold text-slate-900 hover:text-brand-blue-600 py-5 text-base">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-500 leading-relaxed pb-5 text-sm">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </AnimatedSection>
        </div>
      </section>

      {/* ════════ FINAL CTA ════════ */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 gradient-primary" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2240%22%20height%3D%2240%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Ccircle%20cx%3D%221%22%20cy%3D%221%22%20r%3D%221%22%20fill%3D%22rgba(255%2C255%2C255%2C0.07)%22%2F%3E%3C%2Fsvg%3E')] bg-[length:40px_40px]" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl lg:text-5xl text-white mb-6">
              Ready to launch?
            </h2>
            <p className="text-lg text-white/80 mb-10 max-w-xl mx-auto">
              Join 500+ teams already shipping faster. Start your free trial today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/pricing"
                className="px-8 py-4 rounded-xl bg-white text-slate-900 font-bold text-base hover:bg-slate-100 transition-all shadow-xl inline-flex items-center gap-2"
              >
                Start your free trial
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <p className="mt-5 text-sm text-white/60">
              No credit card required. Free plan available forever.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
