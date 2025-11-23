"use client";

import { motion } from "framer-motion";
import { Clock, Calendar, ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  category: string;
  readTime: number;
  publishedAt: string;
  featured?: boolean;
}

const newsArticles: NewsArticle[] = [
  {
    id: "1",
    title: "Marvel Studios Announces Phase 6 slate with surprising new projects",
    summary: "The Marvel Cinematic Universe reveals its ambitious plans for the next phase, including unexpected character debuts and timeline shifts.",
    category: "Marvel",
    readTime: 3,
    publishedAt: "2 hours ago",
    featured: true,
  },
  {
    id: "2",
    title: "Christopher Nolan's next film begins production with star-studded cast",
    summary: "The acclaimed director returns with another mind-bending thriller that promises to push boundaries of cinematic storytelling.",
    category: "Filmmaking",
    readTime: 5,
    publishedAt: "4 hours ago",
  },
  {
    id: "3",
    title: "Oscar predictions: Which films are leading the race for Best Picture?",
    summary: "Film critics and industry insiders weigh in on this year's most promising contenders for the Academy Awards.",
    category: "Awards",
    readTime: 4,
    publishedAt: "6 hours ago",
  },
];

export function NewsSection() {
  const featuredArticle = newsArticles.find(article => article.featured);
  const regularArticles = newsArticles.filter(article => !article.featured);

  return (
    <section className="py-16">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-2 h-8 bg-blue-500 rounded-full" />
              <h2 className="text-display text-3xl font-bold text-foreground">Latest News</h2>
            </div>
            <Button variant="ghost" className="text-primary hover:text-primary/80">
              View All Articles
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Featured Article */}
          {featuredArticle && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-2"
            >
              <div className="glass-morphism rounded-2xl p-8 hover:glass-morphism-hover apple-button-hover cursor-pointer group">
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center gap-1 bg-blue-500/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 text-sm font-medium px-3 py-1 rounded-full">
                    <Zap className="w-3 h-3" />
                    Featured
                  </span>
                  <span className="text-caption text-muted-foreground">
                    {featuredArticle.publishedAt}
                  </span>
                </div>

                <h3 className="text-title text-2xl font-bold text-foreground mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {featuredArticle.title}
                </h3>

                <p className="text-body text-muted-foreground mb-4 line-clamp-3">
                  {featuredArticle.summary}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-1 text-caption text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {featuredArticle.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-caption text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {featuredArticle.readTime} min read
                    </span>
                  </div>
                  <Button variant="ghost" size="sm" className="p-0 h-auto text-primary hover:text-primary/80">
                    Read More
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Regular Articles */}
          <div className="space-y-6">
            {regularArticles.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              >
                <div className="glass-morphism rounded-xl p-6 hover:glass-morphism-hover apple-button-hover cursor-pointer group">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-caption text-muted-foreground">
                      {article.publishedAt}
                    </span>
                    <span className="text-caption text-muted-foreground">•</span>
                    <span className="text-caption text-muted-foreground">
                      {article.category}
                    </span>
                  </div>

                  <h4 className="text-title font-semibold text-foreground mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                    {article.title}
                  </h4>

                  <p className="text-body text-sm text-muted-foreground mb-3 line-clamp-2">
                    {article.summary}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 text-caption text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {article.readTime} min
                    </span>
                    <Button variant="ghost" size="sm" className="p-0 h-auto text-primary hover:text-primary/80">
                      Read
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}