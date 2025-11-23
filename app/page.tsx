"use client";

import { MacHeader } from "@/components/mac-header";
import { HeroSection } from "@/components/hero-section";
import { FeaturedFilms } from "@/components/film-card";
import { NewsSection } from "@/components/news-section";

// Sample film data
const featuredFilms = [
  {
    title: "Dune: Part Two",
    year: 2024,
    rating: 8.8,
    poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=300&h=450&fit=crop",
    genre: "Sci-Fi",
  },
  {
    title: "Oppenheimer",
    year: 2023,
    rating: 8.4,
    poster: "https://images.unsplash.com/photo-1578912277944-2e4a3d7b5b22?w=300&h=450&fit=crop",
    genre: "Biography",
  },
  {
    title: "The Batman",
    year: 2022,
    rating: 7.9,
    poster: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=300&h=450&fit=crop",
    genre: "Action",
  },
  {
    title: "Everything Everywhere",
    year: 2022,
    rating: 8.0,
    poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=300&h=450&fit=crop",
    genre: "Sci-Fi",
  },
  {
    title: "Top Gun: Maverick",
    year: 2022,
    rating: 8.3,
    poster: "https://images.unsplash.com/photo-1440404653325-ab127d2abc1b?w=300&h=450&fit=crop",
    genre: "Action",
  },
  {
    title: "Spider-Man: No Way",
    year: 2021,
    rating: 8.2,
    poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=300&h=450&fit=crop",
    genre: "Superhero",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <MacHeader />

      <main>
        <HeroSection />

        <div className="container mx-auto px-6 py-16">
          <FeaturedFilms films={featuredFilms} />
        </div>

        <NewsSection />

        {/* Features Section */}
        <section className="py-16 bg-gradient-to-br from-blue-50/50 to-purple-50/50 dark:from-blue-900/10 dark:to-purple-900/10">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-display text-3xl font-bold text-foreground mb-4">
                Why Choose FilmPulse AI?
              </h2>
              <p className="text-body text-xl text-muted-foreground max-w-2xl mx-auto">
                Experience the future of film discovery with our AI-powered platform
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="glass-morphism rounded-2xl p-6 text-center">
                <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🎬</span>
                </div>
                <h3 className="text-title font-semibold text-lg text-foreground mb-2">
                  Latest Trailers
                </h3>
                <p className="text-body text-muted-foreground">
                  Watch HD trailers for upcoming and blockbuster movies
                </p>
              </div>

              <div className="glass-morphism rounded-2xl p-6 text-center">
                <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🤖</span>
                </div>
                <h3 className="text-title font-semibold text-lg text-foreground mb-2">
                  AI Recommendations
                </h3>
                <p className="text-body text-muted-foreground">
                  Personalized movie suggestions based on your preferences
                </p>
              </div>

              <div className="glass-morphism rounded-2xl p-6 text-center">
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📰</span>
                </div>
                <h3 className="text-title font-semibold text-lg text-foreground mb-2">
                  Film News
                </h3>
                <p className="text-body text-muted-foreground">
                  Stay updated with the latest news from the film industry
                </p>
              </div>

              <div className="glass-morphism rounded-2xl p-6 text-center">
                <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">⭐</span>
                </div>
                <h3 className="text-title font-semibold text-lg text-foreground mb-2">
                  Reviews & Ratings
                </h3>
                <p className="text-body text-muted-foreground">
                  Read and write reviews for your favorite movies
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
