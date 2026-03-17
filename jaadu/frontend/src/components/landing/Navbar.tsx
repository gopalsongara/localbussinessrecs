import { MapPin } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "../ui/button";

export function LandingNavbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="container flex h-16 items-center gap-6">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-primary/90 to-primary">
            <MapPin className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="text-sm sm:text-base">Local Business Recs</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
          <a href="#features" className="hover:text-foreground transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="hover:text-foreground transition-colors">
            How it works
          </a>
          <a href="#discover" className="hover:text-foreground transition-colors">
            Discover
          </a>
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <Button variant="ghost" asChild className="hidden sm:inline-flex text-sm">
            <Link to="/login">Login</Link>
          </Button>
          <Button asChild className="text-sm rounded-full px-5">
            <Link to="/signup">Get Started</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

