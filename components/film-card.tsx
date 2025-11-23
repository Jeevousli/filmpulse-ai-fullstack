"use client";

import { motion } from "framer-motion";
import { Star, Play, Plus, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FilmCardProps {
  title: string;
  year: number;
  rating: number;
  poster: string;
  genre: string;
  index?: number;
}

export function FilmCard({ title, year, rating, poster, genre, index = 0 }: FilmCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative glass-morphism rounded-2xl overflow-hidden hover:glass-morphism-hover apple-button-hover cursor-pointer"
    >
      <div className="aspect-[2/3] relative overflow-hidden">
        <img
          src={poster}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-0.3 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center gap-2 mb-2">
              <Button size="sm" className="bg-blue-500 hover:bg-blue-600 text-white rounded-full px-4">
                <Play className="w-3 h-3 mr-1" />
                Trailer
              </Button>
              <Button size="sm" variant="secondary" className="bg-white/20 hover:bg-white/30 text-white rounded-full px-3">
                <Plus className="w-3 h-3" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="text-title font-semibold text-lg text-foreground leading-tight line-clamp-2">
              {title}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-caption text-muted-foreground flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {year}
              </span>
              <span className="text-caption text-muted-foreground">•</span>
              <span className="text-caption text-muted-foreground">{genre}</span>
            </div>
          </div>
          <div className="flex items-center gap-1 bg-yellow-500/20 rounded-lg px-2 py-1">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <span className="text-sm font-semibold text-foreground">{rating.toFixed(1)}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

interface FeaturedFilmsProps {
  films: FilmCardProps[];
}

export function FeaturedFilms({ films }: FeaturedFilmsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mb-12"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-display text-3xl font-bold text-foreground">Featured Films</h2>
        <Button variant="ghost" className="text-primary hover:text-primary/80">
          View All
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {films.map((film, index) => (
          <FilmCard key={`${film.title}-${film.year}`} {...film} index={index} />
        ))}
      </div>
    </motion.div>
  );
}