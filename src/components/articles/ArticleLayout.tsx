import React from 'react';
import { Calendar, Clock, ArrowLeft, Tag } from 'lucide-react';
import { Button } from '../ui/button';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Card } from '../ui/card';

export interface RelatedArticle {
  title: string;
  excerpt: string;
  slug: string;
}

interface ArticleLayoutProps {
  title: string;
  date: string;
  category: string;
  readTime: string;
  image: string;
  content: React.ReactNode;
  relatedArticles?: RelatedArticle[];
  onBack: () => void;
  onArticleClick: (slug: string) => void;
}

export function ArticleLayout({
  title,
  date,
  category,
  readTime,
  image,
  content,
  relatedArticles,
  onBack,
  onArticleClick,
}: ArticleLayoutProps) {
  const openWhatsApp = () => {
    window.open(
      "https://api.whatsapp.com/message/DSTM3QAEEC2IO1?autoload=1&app_absent=0",
      "_blank"
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors"
            aria-label="Back to blog"
          >
            <ArrowLeft className="h-5 w-5" />
            Back to Blog
          </button>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative h-[400px] bg-black">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      </div>

      {/* Article Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <article className="bg-white rounded-2xl shadow-lg p-8 md:p-12 -mt-32 relative z-10">
          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="bg-red-600 text-white px-4 py-1.5 rounded-full flex items-center gap-2">
              <Tag className="h-4 w-4" />
              {category}
            </span>
            <span className="flex items-center gap-2 text-gray-600">
              <Calendar className="h-4 w-4" />
              {date}
            </span>
            <span className="flex items-center gap-2 text-gray-600">
              <Clock className="h-4 w-4" />
              {readTime}
            </span>
          </div>

          {/* Title */}
          <h1 className="mb-8 text-3xl md:text-4xl lg:text-5xl">{title}</h1>

          {/* Content */}
          <div className="prose prose-lg max-w-none">{content}</div>

          {/* CTA Section */}
          <div className="mt-12 p-8 bg-red-600 rounded-xl text-white">
            <h3 className="mb-4 text-white text-xl font-semibold">Need Professional Service?</h3>
            <p className="mb-6 text-red-100">
              Our expert technicians are ready to help with all your vehicle maintenance and repair needs.
            </p>
            <Button
              type="button"
              onClick={openWhatsApp}
              className="bg-white text-red-600 hover:bg-gray-100 w-full md:w-auto"
              aria-label="Book appointment via WhatsApp"
            >
              Book Your Appointment
            </Button>
          </div>
        </article>

        {/* Related Articles */}
        {relatedArticles?.length ? (
          <div className="mt-12">
            <h3 className="mb-6 text-2xl font-semibold">Related Articles</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {relatedArticles.map((article) => (
                <Card
                  key={article.slug}
                  className="p-6 hover:shadow-xl transition-shadow cursor-pointer"
                  onClick={() => onArticleClick(article.slug)}
                  aria-label={`Read related article: ${article.title}`}
                >
                  <h4 className="mb-3 hover:text-red-600 transition-colors text-lg font-medium">
                    {article.title}
                  </h4>
                  <p className="text-gray-600">{article.excerpt}</p>
                </Card>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
