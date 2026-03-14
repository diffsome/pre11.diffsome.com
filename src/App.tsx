import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider, useAuth } from "@/core/providers/AuthProvider";
import { ChatBubble } from "@diffsome/react";
import "@diffsome/react/chat.css";
import { diffsome } from "@/core/lib/diffsome";
import { Toaster } from "@/components/ui/sonner";

import Index from "@/pages/Index";
import Subscriptions from "@/pages/Subscriptions";
import SubscriptionSuccess from "@/pages/SubscriptionSuccess";
import MySubscriptions from "@/pages/MySubscriptions";
import Blog from "@/pages/Blog";
import BlogDetail from "@/pages/BlogDetail";
import Contact from "@/pages/Contact";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import AuthCallback from "@/pages/AuthCallback";
import NotFound from "@/pages/NotFound";

const ChatBubbleWrapper = () => {
  const { token } = useAuth();
  return (
    <ChatBubble
      client={diffsome}
      title="LaunchPad Support"
      subtitle="How can we help?"
      primaryColor="#2563EB"
      position="bottom-right"
      memberToken={token || undefined}
      showLoginPrompt={true}
      loginUrl="/login"
    />
  );
};

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 1000 * 60 * 5,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/pricing" element={<Subscriptions />} />
            <Route path="/subscription/success" element={<SubscriptionSuccess />} />
            <Route path="/my-subscriptions" element={<MySubscriptions />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/auth/callback" element={<AuthCallback />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        <ChatBubbleWrapper />
        <Toaster />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
