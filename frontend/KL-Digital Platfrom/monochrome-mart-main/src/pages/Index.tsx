import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { products, CATEGORIES } from "@/data/products";
import ProductCard3D from "@/components/ProductCard3D";
import Products from "./Products";

// Get only the featured products
const featuredProducts = products.filter((p) => p.featured);

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* ── Hero Banner (Premium SaaS Style) ── */}
      <div className="relative overflow-hidden bg-[#fafafa] pt-20 pb-28 md:pt-36 md:pb-48 border-b border-purple-100/30">

        {/* ── Soft Immersive Background Elements ── */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          {/* Top Ambient Glow (Lavender) */}
          <div className="absolute -top-[15%] left-1/2 -translate-x-1/2 w-[80vw] h-[600px] bg-[#f3e8ff] blur-[100px] rounded-full opacity-90" />

          {/* Side Subtle Highlights (Purple & Light Blue) */}
          <div className="absolute top-[20%] -left-[10%] w-[500px] h-[500px] bg-[#f5d0fe] blur-[130px] rounded-full opacity-60" />
          <div className="absolute top-[30%] -right-[15%] w-[600px] h-[600px] bg-[#e0e7ff] blur-[140px] rounded-full opacity-70" />

          {/* Core Text Protector (Pure White Glow Center) */}
          <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[500px] bg-white blur-[90px] rounded-full opacity-95" />

          {/* Very Subtle Noise/Texture Overlay (Optional Depth) */}
          <div className="absolute inset-0 bg-noise opacity-[0.015] mix-blend-overlay" />
        </div>

        <div className="page-container relative z-10 text-center">
          <p className="text-xs md:text-sm font-bold tracking-[0.2em] text-purple-600 uppercase mb-4 animate-fade-in">
            Welcome to KL Store
          </p>
          <h1
            className="font-display font-extrabold text-gray-900 leading-[1.1] mb-6 max-w-4xl mx-auto"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", letterSpacing: "-0.02em" }}
          >
            Curated Essentials for the{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{
                background: "linear-gradient(135deg, hsl(264 70% 55%), hsl(300 70% 55%))",
                WebkitBackgroundClip: "text",
              }}
            >
              Modern Lifestyle
            </span>
          </h1>
          <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Discover a premium selection of hand-picked products. From the latest electronics to everyday fashion, find everything you need in one place.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => {
                const el = document.getElementById("all-products");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full sm:w-auto px-8 py-4 bg-gray-900 text-white rounded-full font-bold shadow-xl shadow-gray-900/20 hover:shadow-gray-900/30 hover:-translate-y-0.5 transition-all text-sm sm:text-base flex items-center justify-center gap-2"
            >
              Shop All Products <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/featured"
              className="w-full sm:w-auto px-8 py-4 bg-white text-gray-900 border border-gray-200 rounded-full font-bold shadow-sm hover:border-gray-300 hover:bg-gray-50 transition-all text-sm sm:text-base flex items-center justify-center gap-2"
            >
              View 3D Showcase <Sparkles className="h-4 w-4 text-purple-600" />
            </Link>
          </div>
        </div>
      </div>

      {/* ── Featured Products Grid ── */}
      <div className="page-container py-20 pb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-2">Our Best</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900">Featured Products</h2>
          </div>
          <button
            onClick={() => {
              const el = document.getElementById("all-products");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-sm font-bold text-purple-600 hover:text-purple-700 flex items-center gap-1 group transition-colors cursor-pointer"
          >
            See everything <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard3D key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* ── Top Categories Quick Links ── */}
      <div className="bg-gray-50 border-t border-gray-100 py-20 pb-0">
        <div className="page-container">
          <h2 className="font-display text-2xl font-bold text-center text-gray-900 mb-12">
            Top Categories
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {CATEGORIES.slice(1, 13).map((category) => (
              <Link
                key={category.id}
                to={`/?category=${encodeURIComponent(category.id)}`}
                onClick={() => {
                  setTimeout(() => {
                    const el = document.getElementById("all-products");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }}
                className="group flex flex-col items-center gap-3 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-purple-200 hover:-translate-y-1 transition-all"
              >
                <span className="text-3xl group-hover:scale-110 transition-transform origin-bottom">{category.icon}</span>
                <span className="text-xs font-bold text-gray-600 text-center uppercase tracking-wide group-hover:text-purple-600 transition-colors">
                  {category.label.split('&')[0].trim()}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ── All Products Section (Merged) ── */}
      <div id="all-products">
        <Products />
      </div>
    </div>
  );
};

export default Index;
