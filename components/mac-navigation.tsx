"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  Film,
  Home,
  TrendingUp,
  Bookmark,
  User,
  Search,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  active?: boolean;
}

const navigationItems: NavItem[] = [
  { id: "home", label: "Home", icon: Home, active: true },
  { id: "movies", label: "Movies", icon: Film },
  { id: "trending", label: "Trending", icon: TrendingUp },
  { id: "watchlist", label: "Watchlist", icon: Bookmark },
  { id: "profile", label: "Profile", icon: User },
];

interface MacNavigationProps {
  className?: string;
}

export function MacNavigation({ className }: MacNavigationProps) {
  const [activeItem, setActiveItem] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Desktop Navigation */}
      <nav className={cn("hidden lg:block", className)}>
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="glass-morphism rounded-2xl p-2 w-64"
        >
          <div className="space-y-1">
            {navigationItems.map((item) => {
              const isActive = activeItem === item.id;
              return (
                <motion.div
                  key={item.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    variant="ghost"
                    onClick={() => setActiveItem(item.id)}
                    className={cn(
                      "w-full justify-start h-12 rounded-xl transition-all duration-200",
                      isActive
                        ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                    )}
                  >
                    <item.icon className="w-5 h-5 mr-3" />
                    <span className="font-medium">{item.label}</span>
                  </Button>
                </motion.div>
              );
            })}
          </div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 pt-8 border-t border-border/50"
          >
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Quick search..."
                className="w-full pl-10 pr-4 py-2 h-10 rounded-lg bg-background/50 border border-border/30 focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/20 transition-all duration-200 text-sm"
              />
            </div>
          </motion.div>
        </motion.div>
      </nav>

      {/* Mobile Navigation Toggle */}
      <div className="lg:hidden">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="glass-morphism rounded-xl p-2"
        >
          {isMobileMenuOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </Button>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div className="fixed inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="fixed left-0 top-0 h-full w-64 glass-morphism border-r border-border/20"
            >
              <div className="p-4">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-xl font-bold text-foreground">Menu</h2>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 rounded-lg"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>

                <div className="space-y-2">
                  {navigationItems.map((item) => {
                    const isActive = activeItem === item.id;
                    return (
                      <Button
                        key={item.id}
                        variant="ghost"
                        onClick={() => {
                          setActiveItem(item.id);
                          setIsMobileMenuOpen(false);
                        }}
                        className={cn(
                          "w-full justify-start h-12 rounded-xl transition-all duration-200",
                          isActive
                            ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20"
                            : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                        )}
                      >
                        <item.icon className="w-5 h-5 mr-3" />
                        <span className="font-medium">{item.label}</span>
                      </Button>
                    );
                  })}
                </div>

                <div className="mt-8 pt-8 border-t border-border/50">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Quick search..."
                      className="w-full pl-10 pr-4 py-2 h-10 rounded-lg bg-background/50 border border-border/30 focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/20 transition-all duration-200 text-sm"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </>
  );
}