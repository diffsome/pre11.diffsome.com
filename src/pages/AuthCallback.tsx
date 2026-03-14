import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "@/core/providers/AuthProvider";
import { Loader2 } from "lucide-react";

const AuthCallback = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { handleGoogleCallback, handleSocialCallback } = useAuth();
  const [error, setError] = useState("");

  useEffect(() => {
    const process = async () => {
      const code = searchParams.get("code");
      const token = searchParams.get("token");
      const userParam = searchParams.get("user");

      if (token && userParam) {
        try {
          const user = JSON.parse(decodeURIComponent(userParam));
          handleSocialCallback(token, user);
          navigate("/");
          return;
        } catch {
          setError("Invalid callback data.");
          return;
        }
      }

      if (code) {
        const result = await handleGoogleCallback(code);
        if (result.success) {
          navigate("/");
        } else {
          setError(result.message);
        }
        return;
      }

      setError("Missing authentication parameters.");
    };

    process();
  }, []);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error}</p>
          <a href="/login" className="text-brand-blue-600 font-medium text-sm">Back to login</a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-center">
        <Loader2 className="w-8 h-8 text-brand-blue-600 animate-spin mx-auto mb-4" />
        <p className="text-slate-500 text-sm">Completing sign in...</p>
      </div>
    </div>
  );
};

export default AuthCallback;
