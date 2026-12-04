import { Search } from "lucide-react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";

const HeroSection = () => {
  return (
    <section className="relative min-h-[400px] overflow-hidden rounded-2xl sm:h-[400px]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://source.unsplash.com/1600x900/?school,students,education')`,
        }}
      >
        <div className="absolute inset-0 bg-hero-overlay/90" />
      </div>

      <div className="relative flex min-h-[400px] flex-col items-center justify-center px-4 py-8 text-center text-primary-foreground sm:h-full sm:px-6 sm:py-0">
        <h1 className="mb-4 text-3xl font-bold sm:text-4xl md:text-5xl">
          Welcome to Our School Blog
        </h1>
        <p className="mb-6 max-w-2xl text-base opacity-95 sm:mb-8 sm:text-lg">
          Stay updated with the latest news and articles from our school community.
        </p>

        <div className="mb-5 w-full max-w-xl sm:mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search articles..."
              className="pl-12 h-12 bg-white text-foreground"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-6">
          <Button variant="secondary" className="bg-white/90 text-foreground hover:bg-white">
            Read More
          </Button>
          <Button variant="outline" className="border-white/50 bg-white text-hero-cta-foreground hover:bg-white/90">
            Subscribe
          </Button>
        </div>

        <div className="flex flex-wrap gap-2 justify-center">
          <Badge variant="secondary" className="bg-white/20 text-white hover:bg-white/30 cursor-pointer">
            Latest
          </Badge>
          <Badge variant="secondary" className="bg-white/20 text-white hover:bg-white/30 cursor-pointer">
            Popular
          </Badge>
          <Badge variant="secondary" className="bg-white/20 text-white hover:bg-white/30 cursor-pointer">
            Upcoming
          </Badge>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
