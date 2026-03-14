import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useBlogPost } from "@/core/hooks/useBlog";
import { ArrowLeft, Calendar, Clock, Loader2 } from "lucide-react";

const BlogDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: post, isLoading } = useBlogPost(slug || "");

  if (isLoading) {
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

  if (!post) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center pt-20">
          <div className="text-center">
            <h1 className="font-display font-bold text-2xl text-slate-900 mb-3">Post not found</h1>
            <Link to="/blog" className="text-brand-blue-600 hover:text-brand-blue-700 text-sm font-medium">
              Back to blog
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const article = (post as any).data || post;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <article className="pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          {/* Back link */}
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-brand-blue-600 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to blog
          </Link>

          {/* Category */}
          {article.category && (
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold gradient-primary text-white mb-4">
              {article.category.name || article.category}
            </span>
          )}

          {/* Title */}
          <h1 className="font-display font-extrabold text-3xl md:text-4xl lg:text-5xl text-slate-900 leading-tight mb-6">
            {article.title}
          </h1>

          {/* Meta */}
          <div className="flex items-center gap-4 text-sm text-slate-500 mb-10 pb-10 border-b border-slate-100">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {new Date(article.created_at).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </div>
            {article.reading_time && (
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {article.reading_time} min read
              </div>
            )}
          </div>

          {/* Featured image */}
          {article.thumbnail_url && (
            <div className="rounded-2xl overflow-hidden mb-10">
              <img
                src={article.thumbnail_url}
                alt={article.title}
                className="w-full object-cover"
              />
            </div>
          )}

          {/* Content */}
          <div
            className="prose prose-lg max-w-none prose-headings:font-display prose-headings:font-bold prose-a:text-brand-blue-600 prose-a:no-underline hover:prose-a:underline"
            dangerouslySetInnerHTML={{ __html: article.content || article.body || "" }}
          />
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default BlogDetail;
