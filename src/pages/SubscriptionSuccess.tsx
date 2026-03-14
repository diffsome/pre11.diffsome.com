import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CheckCircle, ArrowRight, Rocket, Book, Settings } from "lucide-react";
import { useVerifySubscriptionCheckout } from "@/core/hooks/useSubscription";

const SubscriptionSuccess = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const { mutate: verify } = useVerifySubscriptionCheckout();

  useEffect(() => {
    if (sessionId) {
      verify(sessionId);
    }
  }, [sessionId, verify]);

  const nextSteps = [
    { icon: Settings, title: "Set up your workspace", description: "Configure your team settings and connect your first repository.", link: "#" },
    { icon: Rocket, title: "Deploy your first project", description: "Follow our quick start guide to get your app live in minutes.", link: "#" },
    { icon: Book, title: "Explore documentation", description: "Learn about advanced features, integrations, and best practices.", link: "#" },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <section className="pt-32 pb-20 flex-1">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center mx-auto mb-8 shadow-xl shadow-brand-blue-600/20">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>

          <h1 className="font-display font-extrabold text-4xl md:text-5xl text-slate-900 mb-4">
            Welcome aboard!
          </h1>
          <p className="text-lg text-slate-500 max-w-lg mx-auto mb-12">
            Your subscription is active. You're ready to start shipping faster with LaunchPad.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {nextSteps.map((step, i) => (
              <div
                key={step.title}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-100 text-left hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center mb-4">
                  <step.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-display font-bold text-sm text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/my-subscriptions"
              className="gradient-btn px-8 py-3.5 rounded-xl text-sm inline-flex items-center gap-2"
            >
              View My Subscription <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/"
              className="px-8 py-3.5 rounded-xl text-sm font-semibold text-slate-600 border border-slate-200 hover:bg-slate-50 transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SubscriptionSuccess;
