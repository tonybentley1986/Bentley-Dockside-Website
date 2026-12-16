import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BLOG_ARTICLES } from '../../shared/siteContent.ts';
import type { BlogArticle } from '../../shared/siteContent.ts';
import { usePageMeta } from '../utils/formatters.ts';

export function BlogPage() {
  usePageMeta(
    'Muskoka Boating Journal & Buyer Guides | Bentley Dockside Blog',
    'Expert insights for boat buyers and owners covering engine hours, pre-owned boat inspections, market valuations, and boathouse brokerage strategy.',
  );

  const [selectedSlug, setSelectedSlug] = useState<string>(BLOG_ARTICLES[0].slug);
  const activeArticle: BlogArticle =
    BLOG_ARTICLES.find((a) => a.slug === selectedSlug) ?? BLOG_ARTICLES[0];

  return (
    <div className="bg-white">
      <section className="bg-[#F8F7F4] border-b border-[#E5E4DF] py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 max-w-3xl space-y-4">
          <p className="text-xs font-medium tracking-[0.1em] text-[#64748B]">Bentley Dockside Blog</p>
          <h1 className="text-3xl sm:text-5xl font-semibold text-[#111827] leading-[1.1]">
            Muskoka Boating Insights &amp; Market Guides
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
            Straightforward guidance on evaluating engine hours, inspecting pre-owned boats, and positioning your vessel for top resale value across Ontario’s lakes.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Article Selector List */}
          <aside className="lg:col-span-4 space-y-4">
            <p className="text-xs font-medium tracking-[0.08em] text-[#64748B]">Published Guides</p>
            <div className="divide-y divide-[#E5E4DF] border-y border-[#E5E4DF]">
              {BLOG_ARTICLES.map((article) => {
                const isSelected = article.slug === activeArticle.slug;
                return (
                  <button
                    key={article.slug}
                    type="button"
                    onClick={() => setSelectedSlug(article.slug)}
                    className={`w-full text-left py-5 px-3 transition-colors cursor-pointer ${
                      isSelected ? 'bg-[#F8F7F4]' : 'hover:bg-[#F8F7F4]/60'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs text-[#64748B]">
                      <span>{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                    </div>
                    <p
                      className={`mt-1.5 text-sm font-semibold leading-snug ${
                        isSelected ? 'text-[#0F223A]' : 'text-[#111827]'
                      }`}
                    >
                      {article.title}
                    </p>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Active Editorial Article */}
          <article className="lg:col-span-8 max-w-2xl space-y-6">
            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <span>{activeArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.date}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#111827] leading-tight">
              {activeArticle.title}
            </h2>
            <p className="text-base text-[#111827] font-medium leading-relaxed">
              {activeArticle.excerpt}
            </p>
            <div className="space-y-5 pt-2 border-t border-[#E5E4DF] text-[15px] sm:text-base text-[#475569] leading-[1.75]">
              {activeArticle.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-8 mt-8 border-t border-[#E5E4DF] flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/listings"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#0F223A] hover:underline"
              >
                <span>Browse Current Muskoka Inventory</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/valuation"
                className="text-sm text-[#475569] hover:text-[#0F223A] underline"
              >
                Request a Free Boat Valuation
              </Link>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
