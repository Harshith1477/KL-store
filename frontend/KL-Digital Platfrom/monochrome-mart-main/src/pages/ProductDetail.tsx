import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ShoppingBag, Check } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { products as defaultProducts } from "@/data/products";

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const { data: product, isLoading, error } = useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      try {
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .eq("id", id)
          .single();

        if (error) throw error;

        // CRITICAL FIX: Merge Supabase data with our fresh local images 
        if (data) {
          const localMatch = defaultProducts.find(p => p.id === data.id);
          if (localMatch) {
            return { ...data, image: localMatch.image };
          }
        }
        return data;
      } catch (err) {
        console.warn("Supabase fetch failed. Falling back to local item data.", err);
        const localMatch = defaultProducts.find(p => p.id === id);
        if (localMatch) return localMatch;
        throw err;
      }
    },
  });

  if (isLoading) {
    return (
      <div className="page-container py-24 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="page-container py-24 text-center">
        <p className="text-muted-foreground">Product not found.</p>
        <Link to="/home" className="text-accent underline mt-4 inline-block">Back to store</Link>
      </div>
    );
  }

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div
      className="min-h-screen fade-in"
      style={{
        background: "radial-gradient(ellipse 60% 40% at 50% -10%, hsl(264 70% 94%) 0%, transparent 80%), white"
      }}
    >
      <div className="page-container py-12">
        <Link to="/home" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 font-medium">
          <ArrowLeft className="h-4 w-4" /> Back to store
        </Link>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="aspect-square rounded-2xl overflow-hidden bg-white border border-border scene-3d group shadow-sm">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 font-bold">{product.category}</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight">{product.name}</h1>
            <p className="font-display text-3xl font-extrabold text-accent mt-4">₹{product.price}</p>
            <p className="mt-8 text-muted-foreground leading-relaxed text-lg">{product.description}</p>

            <button
              onClick={handleAdd}
              disabled={added}
              className={`mt-10 inline-flex items-center justify-center gap-2 px-10 py-4 font-bold rounded-full transition-all duration-300 disabled:opacity-70 w-fit text-white ${added
                  ? "bg-green-600 shadow-[0_10px_25px_-5px_rgba(22,163,74,0.4)]"
                  : "bg-accent shadow-[0_10px_25px_-5px_rgba(139,92,246,0.2)] hover:shadow-xl hover:-translate-y-1"
                }`}
            >
              {added ? (
                <><Check className="h-4 w-4" /> Added to cart</>
              ) : (
                <><ShoppingBag className="h-4 w-4" /> Add to Cart</>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
