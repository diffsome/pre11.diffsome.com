import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <div className="flex-1 flex items-center justify-center pt-20">
        <div className="text-center px-6">
          <p className="font-display font-extrabold text-8xl gradient-text mb-4">404</p>
          <h1 className="font-display font-bold text-2xl text-slate-900 mb-3">
            Page not found
          </h1>
          <p className="text-slate-500 mb-8 max-w-sm mx-auto">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <Link
            to="/"
            className="gradient-btn px-6 py-3 rounded-xl text-sm"
          >
            Back to Home
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default NotFound;
