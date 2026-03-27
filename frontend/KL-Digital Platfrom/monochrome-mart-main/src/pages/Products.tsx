import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import ProductCard3D from "@/components/ProductCard3D";
import { Search, SlidersHorizontal } from "lucide-react";
import { products as defaultProducts } from "@/data/products";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlSearchQuery = searchParams.get("search") || "";
  const urlCategoryQuery = searchParams.get("category") || "all";

  const [searchTerm, setSearchTerm] = useState(urlSearchQuery);
  const [debouncedSearch, setDebouncedSearch] = useState(urlSearchQuery);
  const [category, setCategory] = useState(urlCategoryQuery);
  const [priceRange, setPriceRange] = useState("all");

  // Sync state with URL params when they change (from Global Search or Navbar Dropdown)
  useEffect(() => {
    setSearchTerm(urlSearchQuery);
    setDebouncedSearch(urlSearchQuery);
    setCategory(urlCategoryQuery);
  }, [urlSearchQuery, urlCategoryQuery]);

  // Local debounce search input
  useEffect(() => {
    if (searchTerm === urlSearchQuery) return; // Prevent double trigger if synced from URL
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      // Optionally update URL for local search too
      if (searchTerm) {
        setSearchParams({ search: searchTerm }, { replace: true });
      } else {
        searchParams.delete("search");
        setSearchParams(searchParams, { replace: true });
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm, urlSearchQuery, setSearchParams, searchParams]);

  const { data: products, isLoading, error } = useQuery({
    queryKey: ["products", debouncedSearch, priceRange, category],
    queryFn: async () => {
      let query = supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: true });

      if (debouncedSearch) {
        query = query.ilike('name', `%${debouncedSearch}%`);
      }

      if (category && category !== "all") {
        query = query.eq('category', category);
      }

      if (priceRange !== "all") {
        const [min, max] = priceRange.split("-").map(Number);
        if (max) {
          query = query.gte('price', min).lte('price', max);
        } else {
          query = query.gte('price', min);
        }
      }

      try {
        const { data, error } = await query;
        if (error) throw error;

        // CRITICAL FIX: Merge Supabase data with our fresh local images 
        // because the database still has the old AI-generated image URLs.
        if (data) {
          const mergedData = data.map(dbProduct => {
            const localMatch = defaultProducts.find(p => p.id === dbProduct.id);
            if (localMatch) {
              return { ...dbProduct, image: localMatch.image };
            }
            return dbProduct;
          });
          return mergedData;
        }

        return [];
      } catch (err) {
        console.warn("Supabase fetch failed. Falling back to local data.", err);
        // Fallback to local filtering
        let localData = [...defaultProducts];

        if (debouncedSearch) {
          localData = localData.filter(p => p.name.toLowerCase().includes(debouncedSearch.toLowerCase()));
        }

        if (category && category !== "all") {
          localData = localData.filter(p => p.category === category);
        }

        if (priceRange !== "all") {
          const [min, max] = priceRange.split("-").map(Number);
          localData = localData.filter(p => p.price >= min && (!max || p.price <= max));
        }

        return localData;
      }
    },
  });

  if (error) {
    console.error("Critical error in Products page:", error);
  }

  return (
    <div
      className="min-h-screen fade-in"
      style={{
        background:
          "radial-gradient(ellipse 60% 40% at 50% -10%, hsl(264 70% 94%) 0%, transparent 80%), white",
      }}
    >
      <div className="page-container py-16">
        {/* Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground mb-3 font-medium">
              Collection
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              All{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, hsl(264 65% 55%), hsl(220 70% 50%))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Products
              </span>
            </h1>
          </div>

          {/* Search & Filter UI */}
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative group w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-accent transition-colors" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all placeholder:text-muted-foreground/60 shadow-sm"
              />
            </div>

            <div className="relative group w-full sm:w-48">
              <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-accent transition-colors pointer-events-none" />
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-border rounded-full text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all text-foreground font-medium shadow-sm cursor-pointer"
              >
                <option value="all">All Prices</option>
                <option value="0-5000">Under ₹5000</option>
                <option value="5000-10000">₹5000 - ₹10000</option>
                <option value="10000-20000">₹10000 - ₹20000</option>
                <option value="20000-1000000">Above ₹20000</option>
              </select>
            </div>
          </div>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="flex justify-center py-24">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-accent"></div>
          </div>
        ) : products?.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-muted-foreground">No products found matching your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products?.map((product: any) => (
              <ProductCard3D key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
