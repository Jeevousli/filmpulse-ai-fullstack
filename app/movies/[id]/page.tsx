"use client";

import { motion } from "framer-motion";
import { useParams } from "next/navigation";
import {
  Star,
  Calendar,
  Clock,
  Play,
  Plus,
  Heart,
  Share2,
  ArrowLeft,
  User,
  ThumbsUp,
  MessageCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MacHeader } from "@/components/mac-header";
import Link from "next/link";

// Sample movie data - in a real app this would come from an API
const movieData = {
  title: "Dune: Part Two",
  year: 2024,
  rating: 8.8,
  duration: "2h 46min",
  genre: ["Sci-Fi", "Adventure", "Drama"],
  director: "Denis Villeneuve",
  cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson", "Javier Bardem"],
  synopsis: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the known universe, Paul endeavors to prevent a terrible future only he can foresee.",
  poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop",
  backdrop: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=1200&h=400&fit=crop",
  trailerUrl: "https://www.youtube.com/watch?v=Way9Dexny3w",
  reviews: [
    {
      id: 1,
      author: "Sarah Johnson",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b332c71d?w=40&h=40&fit=crop&crop=face",
      rating: 9,
      date: "2 days ago",
      content: "Absolutely stunning cinematography and a worthy sequel to the first film. Denis Villeneuve has created a masterpiece.",
      likes: 42,
      comments: 8
    },
    {
      id: 2,
      author: "Mike Chen",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
      rating: 8,
      date: "1 week ago",
      content: "Great expansion of the Dune universe. The scale of this movie is breathtaking and the performances are outstanding.",
      likes: 28,
      comments: 5
    }
  ],
  similarMovies: [
    {
      title: "Blade Runner 2049",
      year: 2017,
      rating: 8.0,
      poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=200&h=300&fit=crop"
    },
    {
      title: "Interstellar",
      year: 2014,
      rating: 8.6,
      poster: "https://images.unsplash.com/photo-1578912277944-2e4a3d7b5b22?w=200&h=300&fit=crop"
    },
    {
      title: "The Martian",
      year: 2015,
      rating: 8.0,
      poster: "https://images.unsplash.com/photo-1440404653325-ab127d2abc1b?w=200&h=300&fit=crop"
    }
  ]
};

export default function MovieDetailPage() {
  const params = useParams();

  return (
    <div className="min-h-screen bg-background">
      <MacHeader />

      {/* Backdrop Hero Section */}
      <div className="relative h-[60vh] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={movieData.backdrop}
            alt={movieData.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        </div>

        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 container mx-auto px-6 pt-24"
        >
          <Link href="/">
            <Button
              variant="ghost"
              className="glass-morphism text-white hover:text-white/80 border-white/20"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
        </motion.div>

        {/* Movie Title Overlay */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="absolute bottom-8 left-0 right-0"
        >
          <div className="container mx-auto px-6">
            <h1 className="text-display text-5xl md:text-7xl font-bold text-white mb-4">
              {movieData.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-white/80">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {movieData.year}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {movieData.duration}
              </span>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="font-semibold text-white">{movieData.rating}</span>
                <span>/10</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Movie Details */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Synopsis */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h2 className="text-title text-2xl font-bold text-foreground mb-4">Synopsis</h2>
              <p className="text-body text-muted-foreground leading-relaxed">
                {movieData.synopsis}
              </p>
            </motion.div>

            {/* Cast & Crew */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              <div>
                <h3 className="text-title text-xl font-bold text-foreground mb-4">Director</h3>
                <div className="glass-morphism rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-blue-500 text-white">
                        <User className="w-5 h-5" />
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-foreground">{movieData.director}</p>
                      <p className="text-sm text-muted-foreground">Director</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-title text-xl font-bold text-foreground mb-4">Cast</h3>
                <div className="glass-morphism rounded-xl p-4">
                  <div className="space-y-3">
                    {movieData.cast.slice(0, 3).map((actor, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className="bg-purple-500 text-white">
                            <User className="w-5 h-5" />
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-foreground">{actor}</p>
                          <p className="text-sm text-muted-foreground">Actor</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Reviews */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <h2 className="text-title text-2xl font-bold text-foreground mb-6">Reviews</h2>
              <div className="space-y-4">
                {movieData.reviews.map((review) => (
                  <div key={review.id} className="glass-morphism rounded-xl p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={review.avatar} />
                          <AvatarFallback>
                            <User className="w-5 h-5" />
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-foreground">{review.author}</p>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span>{review.date}</span>
                            <span>•</span>
                            <div className="flex items-center gap-1">
                              <Star className="w-3 h-3 text-yellow-400 fill-current" />
                              <span>{review.rating}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="text-body text-muted-foreground mb-4">{review.content}</p>
                    <div className="flex items-center gap-4">
                      <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                        <ThumbsUp className="w-4 h-4 mr-2" />
                        {review.likes}
                      </Button>
                      <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                        <MessageCircle className="w-4 h-4 mr-2" />
                        {review.comments}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Poster and Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="sticky top-24"
            >
              <div className="glass-morphism rounded-2xl p-6">
                <img
                  src={movieData.poster}
                  alt={movieData.title}
                  className="w-full rounded-xl mb-6"
                />

                <div className="space-y-3">
                  <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white apple-button-hover">
                    <Play className="w-4 h-4 mr-2" />
                    Watch Trailer
                  </Button>
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" className="apple-button-hover">
                      <Plus className="w-4 h-4 mr-2" />
                      Watchlist
                    </Button>
                    <Button variant="outline" className="apple-button-hover">
                      <Heart className="w-4 h-4 mr-2" />
                      Favorite
                    </Button>
                  </div>
                  <Button variant="outline" className="w-full apple-button-hover">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </div>

                {/* Genres */}
                <div className="mt-6 pt-6 border-t border-border/50">
                  <h3 className="text-title font-semibold text-foreground mb-3">Genres</h3>
                  <div className="flex flex-wrap gap-2">
                    {movieData.genre.map((genre) => (
                      <Badge key={genre} variant="secondary" className="rounded-full">
                        {genre}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Similar Movies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-16"
        >
          <h2 className="text-title text-2xl font-bold text-foreground mb-6">Similar Movies</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {movieData.similarMovies.map((movie, index) => (
              <div
                key={index}
                className="glass-morphism rounded-xl overflow-hidden hover:glass-morphism-hover apple-button-hover cursor-pointer group"
              >
                <div className="aspect-[2/3] relative">
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Play className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="p-3">
                  <h4 className="font-medium text-foreground text-sm line-clamp-2 mb-1">
                    {movie.title}
                  </h4>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{movie.year}</span>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-yellow-400 fill-current" />
                      <span className="text-xs text-muted-foreground">{movie.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}