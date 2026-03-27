import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, Menu, X, Search, Sparkles, User, ChevronDown } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import { CATEGORIES } from "@/data/products";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const { totalItems } = useCart();
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchCategory, setSearchCategory] = useState("all");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/home?search=${encodeURIComponent(searchQuery.trim())}`);
      setTimeout(() => {
        const el = document.getElementById("all-products");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
      setSearchQuery("");
      setMobileOpen(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
      <div className="page-container flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <Link to="/home" className="flex items-center gap-2 shrink-0">
          <img src="/kl-store-logo.png" alt="KL Store Logo" className="h-8 w-auto object-contain" />
          <span className="font-display text-2xl font-bold tracking-tighter">KL Store</span>
        </Link>

        {/* Desktop Nav & Search */}
        <div className="hidden md:flex items-center gap-6 flex-1 justify-center">
          <div className="flex items-center gap-6 mr-6">
            <Link to="/home" className="text-sm font-bold text-muted-foreground hover:text-foreground transition-colors">
              Home
            </Link>

            {/* ✨ Categories Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors outline-none cursor-pointer">
                Categories <ChevronDown className="h-3 w-3 opacity-70" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="start">
                <div className="max-h-[300px] overflow-y-auto">
                  {CATEGORIES.map((category) => (
                    <DropdownMenuItem
                      key={category.id}
                      className="cursor-pointer"
                      onClick={() => {
                        if (category.id === "all") {
                          navigate("/home");
                        } else {
                          navigate(`/home?category=${encodeURIComponent(category.id)}`);
                        }
                        setTimeout(() => {
                          const el = document.getElementById("all-products");
                          if (el) el.scrollIntoView({ behavior: "smooth" });
                        }, 100);
                      }}
                    >
                      <span className="mr-2 text-base">{category.icon}</span>
                      <span>{category.label}</span>
                    </DropdownMenuItem>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            <button
              onClick={() => {
                navigate("/");
                setTimeout(() => {
                  const el = document.getElementById("all-products");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }}
              className="text-sm font-bold text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              Store
            </button>

            {/* ✨ Featured Products Button */}
            <Link
              to="/featured"
              className="relative inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-bold text-white overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-purple-500/40"
              style={{
                background: "linear-gradient(135deg, hsl(264 70% 55%), hsl(300 70% 55%))",
                boxShadow: "0 4px 14px hsl(264 80% 55% / 0.3)",
              }}
            >
              {/* Pulsing dot indicator */}
              <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-pink-300 border border-white animate-pulse" />
              <Sparkles className="h-3.5 w-3.5 relative z-10" />
              <span className="relative z-10">Featured</span>
            </Link>
          </div>

          <form onSubmit={handleSearch} className="relative w-full max-w-sm group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-accent transition-colors" />
            <input
              type="text"
              placeholder="Find essentials..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-secondary/40 border border-transparent rounded-full text-xs focus:bg-white focus:border-border focus:ring-4 focus:ring-accent/5 transition-all outline-none"
            />
          </form>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-5">
          <Link
            to={user ? "/profile" : "/login"}
            className="p-2 hover:bg-secondary/50 rounded-full transition-colors flex items-center justify-center text-muted-foreground hover:text-foreground"
            title={user ? "Profile" : "Login"}
          >
            <User className="h-5 w-5" />
          </Link>

          <Link to="/cart" className="relative p-2 hover:bg-secondary/50 rounded-full transition-colors hidden sm:flex text-muted-foreground hover:text-foreground">
            <ShoppingBag className="h-5 w-5" />
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 h-4 w-4 rounded-full bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 md:hidden hover:bg-secondary/50 rounded-full transition-colors text-muted-foreground"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-white animate-in slide-in-from-top duration-300">
          <div className="page-container py-6 flex flex-col gap-6">
            <form onSubmit={handleSearch} className="relative w-full group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-accent transition-colors" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-secondary/40 border border-transparent rounded-xl text-sm focus:bg-white focus:border-border transition-all outline-none"
              />
            </form>

            <div className="flex flex-col gap-2">
              <Link
                to="/home"
                onClick={() => setMobileOpen(false)}
                className="text-base font-bold p-3 hover:bg-secondary/50 rounded-xl transition-colors"
              >
                Home
              </Link>
              <button
                onClick={() => {
                  setMobileOpen(false);
                  navigate("/home");
                  setTimeout(() => {
                    const el = document.getElementById("all-products");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }}
                className="text-base font-bold p-3 hover:bg-secondary/50 rounded-xl transition-colors text-left"
              >
                All Products
              </button>

              {/* Mobile Categories Mini-Grid */}
              <div className="px-3 py-2">
                <p className="text-xs font-bold text-muted-foreground mb-3 uppercase tracking-wider">Top Categories</p>
                <div className="grid grid-cols-2 gap-2">
                  {CATEGORIES.slice(1, 7).map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setMobileOpen(false);
                        navigate(`/home?category=${encodeURIComponent(cat.id)}`);
                        setTimeout(() => {
                          const el = document.getElementById("all-products");
                          if (el) el.scrollIntoView({ behavior: "smooth" });
                        }, 100);
                      }}
                      className="text-sm p-2 hover:bg-secondary/50 rounded-lg transition-colors flex items-center gap-2 border border-border bg-gray-50/50 text-left w-full cursor-pointer"
                    >
                      <span>{cat.icon}</span>
                      <span className="truncate font-medium text-gray-700">{cat.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              {/* Mobile Featured Button */}
              <Link
                to="/featured"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-2 p-3 rounded-xl text-white font-bold transition-all"
                style={{
                  background: "linear-gradient(135deg, hsl(264 70% 55%), hsl(300 70% 55%))",
                }}
              >
                <Sparkles className="h-4 w-4" />
                Featured Products
              </Link>
              <Link
                to="/cart"
                onClick={() => setMobileOpen(false)}
                className="text-base font-bold p-3 hover:bg-secondary/50 rounded-xl transition-colors"
              >
                Cart
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
