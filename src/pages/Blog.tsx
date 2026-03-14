import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useBlog, useBlogCategories } from "@/core/hooks/useBlog";
import { Sparkles, Loader2, ArrowRight } from "lucide-react";

const Blog = () => {
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState<string | undefined>();
  const { data: blogData, isLoading } = useBlog({ page, perPage: 9, category });
  const { data: categories } = useBlogCategories();

  const posts = blogData?.data ?? [];
  const meta = blogData?.meta;
  const cats = Array.isArray(categories) ? categories : [];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <section className="pt-32 pb-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold text-brand-blue-600 mb-3 uppercase tracking-wide">Blog</p>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl text-slate-900 mb-4">
            Insights & Updates
          </h1>
          <p className="text-lg text-slate-500 max-w-lg mx-auto">
            Stay up to date with the latest product updates, engineering deep-dives, and industry insights.
          </p>
        </div>
      </section>

      {/* Category filter */}
      {cats.length > 0 && (
        <section className="border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex items-center gap-2 py-4 overflow-x-auto">
              <button
                onClick={() => { setCategory(undefined); setPage(1); }}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  !category ? "gradient-primary text-white shadow-md" : "text-slate-500 hover:bg-slate-100"
                }`}
              >
                All
              </button>
              {cats.map((cat: any) => (
                <button
                  key={cat.id || cat.slug || cat}
                  onClick={() => { setCategory(cat.slug || cat); setPage(1); }}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    category === (cat.slug || cat) ? "gradient-primary text-white shadow-md" : "text-slate-500 hover:bg-slate-100"
                  }`}
                >
                  {cat.name || cat}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Posts */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {isLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-8 h-8 text-brand-blue-600 animate-spin" />
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-slate-400">No posts found.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {posts.map((post: any) => (
                  <Link
                    key={post.id}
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
                      <p className="text-sm text-slate-500 line-clamp-2 mb-3">
                        {post.excerpt || post.summary || ""}
                      </p>
                      <p className="text-xs text-slate-400">
                        {new Date(post.created_at).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Pagination */}
              {meta && meta.last_page > 1 && (
                <div className="flex items-center justify-center gap-2 mt-12">
                  {Array.from({ length: meta.last_page }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`w-10 h-10 rounded-xl text-sm font-medium transition-all ${
                        p === page ? "gradient-primary text-white shadow-md" : "text-slate-500 hover:bg-slate-100"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
