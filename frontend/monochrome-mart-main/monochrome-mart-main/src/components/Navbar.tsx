import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, Menu, X, Search, Sparkles } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

const Navbar = () => {
    const { totalItems } = useCart();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const navigate = useNavigate();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
            setSearchQuery("");
            setMobileOpen(false);
        }
    };

    return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
            <div className="page-container flex items-center justify-between h-16 md:h-20">
                {/* Logo */}
                <Link to="/" className="font-display text-2xl font-bold tracking-tighter shrink-0">
                    MONO<span className="text-accent">.</span>
                </Link>

                {/* Desktop Nav & Search */}
                <div className="hidden md:flex items-center gap-8 flex-1 justify-center">
                    <div className="flex items-center gap-6 mr-8">
                        <Link to="/" className="text-sm font-bold text-muted-foreground hover:text-foreground transition-colors">
                            Home
                        </Link>
                        <Link to="/products" className="text-sm font-bold text-muted-foreground hover:text-foreground transition-colors">
                            Store
                        </Link>
                        {/* Featured Products Button */}
                        <Link to="/featured" className="nav-featured-btn">
                            <div className="nav-featured-btn-pulse" />
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>Featured</span>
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
                <div className="flex items-center gap-5">
                    <Link to="/cart" className="relative p-2 hover:bg-secondary/50 rounded-full transition-colors">
                        <ShoppingBag className="h-5 w-5" />
                        {totalItems > 0 && (
                            <span className="absolute top-0 right-0 h-4 w-4 rounded-full bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center">
                                {totalItems}
                            </span>
                        )}
                    </Link>

                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="p-2 md:hidden hover:bg-secondary/50 rounded-full transition-colors"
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
                                to="/"
                                onClick={() => setMobileOpen(false)}
                                className="text-base font-bold p-3 hover:bg-secondary/50 rounded-xl transition-colors"
                            >
                                Home
                            </Link>
                            <Link
                                to="/products"
                                onClick={() => setMobileOpen(false)}
                                className="text-base font-bold p-3 hover:bg-secondary/50 rounded-xl transition-colors"
                            >
                                All Products
                            </Link>
                            {/* Mobile: Featured Products Button */}
                            <Link
                                to="/featured"
                                onClick={() => setMobileOpen(false)}
                                className="nav-featured-btn mx-0 justify-start"
                                style={{ borderRadius: "0.75rem" }}
                            >
                                <Sparkles className="h-4 w-4" />
                                <span>Featured Products</span>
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
