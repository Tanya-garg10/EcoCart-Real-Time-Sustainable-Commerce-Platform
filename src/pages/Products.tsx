import { motion } from "framer-motion";
import { useState } from "react";
import { ShieldCheck, Leaf, Search, Filter, Star, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import EcoScoreRing from "@/components/EcoScoreRing";
import { usePathwayQuery } from "@/hooks/usePathway";

const categories = ["All", "Kitchen", "Fashion", "Home", "Personal Care", "Food"];

interface Product {
  id: number;
  name: string;
  artisan: string;
  score: number;
  price: string;
  category: string;
  rating: number;
  inStock?: boolean;
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.05, duration: 0.4, ease: "easeOut" as const },
  }),
};

export default function Products() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  // Fetch products from backend - Dynamic data!
  const { data: productsData, isLoading, error } = usePathwayQuery<{
    success: boolean;
    data: Product[];
    total: number;
  }>(`/api/products?category=${activeCategory}&search=${search}`, {
    refetchInterval: 5000, // Auto-refresh every 5 seconds
  });

  const products = productsData?.data || [];

  return (
    <div className="min-h-screen pt-16">
      <div className="container px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">
            Eco-Products
            {productsData && (
              <span className="text-lg text-muted-foreground ml-3">
                ({productsData.total} products)
              </span>
            )}
          </h1>
          <p className="text-muted-foreground">
            Browse verified sustainable products from trusted artisans.
            <span className="ml-2 text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
              Live Data
            </span>
          </p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline" className="gap-2 shrink-0">
            <Filter className="w-4 h-4" /> Filters
          </Button>
        </div>

        {/* Category chips */}
        <div className="flex gap-2 flex-wrap mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-accent"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <span className="ml-3 text-muted-foreground">Loading products...</span>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-20">
            <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-lg inline-block">
              Error loading products: {error.message}
            </div>
          </div>
        )}

        {/* Product grid */}
        {!isLoading && !error && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p, i) => (
              <motion.div
                key={p.id}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={i}
                className="bg-card border rounded-2xl overflow-hidden eco-card-hover group cursor-pointer"
              >
                <div className="h-44 bg-accent flex items-center justify-center relative">
                  <Leaf className="w-14 h-14 text-primary/15" />
                  <div className="absolute top-3 right-3">
                    <EcoScoreRing score={p.score} size={50} strokeWidth={4} />
                  </div>
                  <span className="absolute bottom-3 left-3 bg-card/90 backdrop-blur-sm text-xs px-2.5 py-1 rounded-full font-medium text-foreground">
                    {p.category}
                  </span>
                  {p.inStock === false && (
                    <span className="absolute top-3 left-3 bg-destructive text-destructive-foreground text-xs px-2.5 py-1 rounded-full font-medium">
                      Out of Stock
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-display font-semibold">{p.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{p.artisan}</p>
                  <div className="flex items-center gap-1 mt-2">
                    <Star className="w-3.5 h-3.5 fill-secondary text-secondary" />
                    <span className="text-sm font-medium">{p.rating}</span>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-3 border-t">
                    <span className="text-lg font-bold">{p.price}</span>
                    <div className="flex items-center gap-1 text-xs text-primary font-medium">
                      <ShieldCheck className="w-3.5 h-3.5" /> Verified
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {!isLoading && !error && products.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            <Leaf className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No products found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
