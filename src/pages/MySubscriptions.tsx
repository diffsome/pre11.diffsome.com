import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/core/providers/AuthProvider";
import { useMySubscriptions, useCancelSubscription } from "@/core/hooks/useSubscription";
import { CreditCard, ArrowRight, AlertCircle, Loader2 } from "lucide-react";

const MySubscriptions = () => {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { data: subscriptions, isLoading } = useMySubscriptions(isAuthenticated);
  const { mutate: cancel, isPending: cancelling } = useCancelSubscription();

  if (authLoading) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-brand-blue-600 animate-spin" />
        </div>
        <Footer />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center pt-20">
          <div className="text-center max-w-md mx-auto px-6">
            <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="w-8 h-8 text-slate-400" />
            </div>
            <h1 className="font-display font-bold text-2xl text-slate-900 mb-3">
              Sign in required
            </h1>
            <p className="text-slate-500 mb-6">
              Please log in to manage your subscriptions.
            </p>
            <Link to="/login" className="gradient-btn px-6 py-3 rounded-xl text-sm inline-flex items-center gap-2">
              Sign In <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const subs = Array.isArray(subscriptions) ? subscriptions : subscriptions?.data ?? [];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <section className="pt-32 pb-20 flex-1">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <h1 className="font-display font-extrabold text-3xl md:text-4xl text-slate-900 mb-2">
            My Subscriptions
          </h1>
          <p className="text-slate-500 mb-10">
            Manage your active plans and billing.
          </p>

          {isLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-8 h-8 text-brand-blue-600 animate-spin" />
            </div>
          ) : subs.length === 0 ? (
            <div className="text-center py-20 bg-slate-50 rounded-2xl border border-slate-100">
              <CreditCard className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h2 className="font-display font-bold text-xl text-slate-900 mb-2">
                No active subscriptions
              </h2>
              <p className="text-slate-500 mb-6">
                Choose a plan to get started with LaunchPad.
              </p>
              <Link to="/pricing" className="gradient-btn px-6 py-3 rounded-xl text-sm inline-flex items-center gap-2">
                View Plans <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {subs.map((sub: any) => (
                <div
                  key={sub.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-display font-bold text-lg text-slate-900">
                        {sub.plan?.name || sub.product?.name || "Subscription"}
                      </h3>
                      <p className="text-sm text-slate-500">
                        Status:{" "}
                        <span className={`font-medium ${sub.status === "active" ? "text-brand-teal-600" : "text-amber-600"}`}>
                          {sub.status}
                        </span>
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-display font-bold text-2xl text-slate-900">
                        ${sub.plan?.price || sub.amount || "0"}
                      </p>
                      <p className="text-xs text-slate-500">/{sub.interval || "month"}</p>
                    </div>
                  </div>

                  {sub.current_period_end && (
                    <p className="text-sm text-slate-500 mb-4">
                      Next billing: {new Date(sub.current_period_end).toLocaleDateString()}
                    </p>
                  )}

                  {sub.status === "active" && (
                    <button
                      onClick={() => cancel({ id: sub.id })}
                      disabled={cancelling}
                      className="text-sm text-red-500 hover:text-red-600 font-medium transition-colors"
                    >
                      {cancelling ? "Cancelling..." : "Cancel subscription"}
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MySubscriptions;
