import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Check, X, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Free",
    monthlyPrice: 0,
    annualPrice: 0,
    description: "For individuals and side projects",
    cta: "Get Started",
    ctaLink: "/register",
    highlighted: false,
  },
  {
    name: "Pro",
    monthlyPrice: 29,
    annualPrice: 23,
    description: "For growing teams shipping fast",
    cta: "Start Free Trial",
    ctaLink: "/register",
    highlighted: true,
  },
  {
    name: "Enterprise",
    monthlyPrice: 99,
    annualPrice: 79,
    description: "For organizations at scale",
    cta: "Contact Sales",
    ctaLink: "/contact",
    highlighted: false,
  },
];

const featureCategories = [
  {
    category: "Core",
    features: [
      { name: "Projects", free: "1", pro: "Unlimited", enterprise: "Unlimited" },
      { name: "Build minutes / month", free: "500", pro: "5,000", enterprise: "Unlimited" },
      { name: "Team members", free: "1", pro: "10", enterprise: "Unlimited" },
      { name: "Deployments / day", free: "5", pro: "Unlimited", enterprise: "Unlimited" },
    ],
  },
  {
    category: "Features",
    features: [
      { name: "Preview environments", free: false, pro: true, enterprise: true },
      { name: "Custom domains", free: false, pro: true, enterprise: true },
      { name: "AI code review", free: false, pro: true, enterprise: true },
      { name: "Advanced analytics", free: false, pro: true, enterprise: true },
      { name: "API access", free: false, pro: true, enterprise: true },
      { name: "Webhooks", free: false, pro: true, enterprise: true },
    ],
  },
  {
    category: "Security & Compliance",
    features: [
      { name: "SSL certificates", free: true, pro: true, enterprise: true },
      { name: "DDoS protection", free: true, pro: true, enterprise: true },
      { name: "SSO / SAML", free: false, pro: false, enterprise: true },
      { name: "Audit logs", free: false, pro: false, enterprise: true },
      { name: "SOC 2 report", free: false, pro: false, enterprise: true },
      { name: "Custom data retention", free: false, pro: false, enterprise: true },
    ],
  },
  {
    category: "Support",
    features: [
      { name: "Community support", free: true, pro: true, enterprise: true },
      { name: "Email support", free: false, pro: true, enterprise: true },
      { name: "Priority support", free: false, pro: false, enterprise: true },
      { name: "Dedicated success manager", free: false, pro: false, enterprise: true },
      { name: "SLA guarantee", free: false, pro: false, enterprise: true },
    ],
  },
];

const Subscriptions = () => {
  const [annual, setAnnual] = useState(false);

  const renderCell = (value: boolean | string) => {
    if (typeof value === "string") {
      return <span className="text-sm font-medium text-slate-700">{value}</span>;
    }
    return value ? (
      <Check className="w-5 h-5 text-brand-blue-600 mx-auto" />
    ) : (
      <X className="w-5 h-5 text-slate-300 mx-auto" />
    );
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl text-slate-900 mb-4">
            Simple, transparent pricing
          </h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto mb-8">
            Start free. Upgrade when you need more power. Cancel anytime.
          </p>

          <div className="inline-flex items-center gap-3 bg-white rounded-full p-1.5 border border-slate-200 shadow-sm">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                !annual ? "gradient-primary text-white shadow-md" : "text-slate-500"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                annual ? "gradient-primary text-white shadow-md" : "text-slate-500"
              }`}
            >
              Annual <span className="text-xs text-brand-teal-500 font-semibold ml-1">-20%</span>
            </button>
          </div>
        </div>
      </section>

      {/* Plan cards */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl p-8 flex flex-col ${
                  plan.highlighted
                    ? "bg-slate-900 text-white ring-2 ring-brand-blue-500 shadow-2xl scale-[1.02]"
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
                <h3 className={`font-display font-bold text-xl mb-1 ${plan.highlighted ? "text-white" : "text-slate-900"}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-6 ${plan.highlighted ? "text-slate-400" : "text-slate-500"}`}>
                  {plan.description}
                </p>
                <div className="mb-8">
                  <span className={`font-display font-extrabold text-5xl ${plan.highlighted ? "text-white" : "text-slate-900"}`}>
                    ${annual ? plan.annualPrice : plan.monthlyPrice}
                  </span>
                  <span className={`text-sm ml-1 ${plan.highlighted ? "text-slate-400" : "text-slate-500"}`}>/mo</span>
                </div>
                <Link
                  to={plan.ctaLink}
                  className={`block text-center py-3.5 rounded-xl font-semibold text-sm transition-all ${
                    plan.highlighted
                      ? "bg-white text-slate-900 hover:bg-slate-100 shadow-lg"
                      : "gradient-btn"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature comparison */}
      <section className="section-padding bg-slate-50">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <h2 className="font-display font-extrabold text-3xl text-slate-900 text-center mb-12">
            Compare all features
          </h2>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            {/* Header */}
            <div className="grid grid-cols-4 gap-0 border-b border-slate-200 bg-slate-50">
              <div className="p-6" />
              {plans.map((p) => (
                <div key={p.name} className="p-6 text-center">
                  <p className="font-display font-bold text-slate-900">{p.name}</p>
                </div>
              ))}
            </div>

            {featureCategories.map((cat) => (
              <div key={cat.category}>
                <div className="px-6 py-4 bg-slate-50/50 border-b border-slate-100">
                  <p className="font-display font-semibold text-sm text-slate-900 uppercase tracking-wide">
                    {cat.category}
                  </p>
                </div>
                {cat.features.map((f, i) => (
                  <div
                    key={f.name}
                    className={`grid grid-cols-4 gap-0 ${i < cat.features.length - 1 ? "border-b border-slate-100" : ""}`}
                  >
                    <div className="p-4 px-6 text-sm text-slate-600">{f.name}</div>
                    <div className="p-4 text-center">{renderCell(f.free)}</div>
                    <div className="p-4 text-center">{renderCell(f.pro)}</div>
                    <div className="p-4 text-center">{renderCell(f.enterprise)}</div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-display font-extrabold text-3xl text-slate-900 mb-4">
            Still have questions?
          </h2>
          <p className="text-slate-500 mb-8">
            Talk to our team to find the perfect plan for your needs.
          </p>
          <Link
            to="/contact"
            className="gradient-btn px-8 py-4 rounded-xl text-base inline-flex items-center gap-2"
          >
            Contact Sales <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Subscriptions;
