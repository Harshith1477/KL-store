import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
    ShoppingBag, Star, ArrowRight, Sparkles, Check,
    RotateCcw, ShieldCheck, Truck, RefreshCw, ChevronRight, ChevronLeft
} from "lucide-react";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import ModelViewer, { ModelViewerHandle } from "@/components/ui/ModelViewer";

const featuredShoes = products.filter((p) => p.featured);

const COLOR_VARIANTS = [
    { name: "Nebula Purple", hex: "#7c3aed", bg: "from-[#0d0020] to-[#1a003a]" },
    { name: "Cyber Pink", hex: "#db2777", bg: "from-[#1a0010] to-[#3a0020]" },
    { name: "Midnight", hex: "#1e293b", bg: "from-[#000000] to-[#0d1420]" },
    { name: "Acid Green", hex: "#16a34a", bg: "from-[#001a0a] to-[#002b11]" },
    { name: "Ocean Blue", hex: "#0284c7", bg: "from-[#00101f] to-[#001f3a]" },
];

const MOCK_REVIEWS = [
    { name: "Arjun M.", rating: 5, date: "Jan 2026", text: "Absolutely stunning craftsmanship. The carbon fiber plate gives an incredible energy return. Worth every rupee." },
    { name: "Priya S.", rating: 5, date: "Feb 2026", text: "These are conversation starters in themselves. Got compliments all day. The cushioning is unreal." },
    { name: "Reza K.", rating: 4, date: "Feb 2026", text: "Style is 10/10. Runs slightly narrow — go half a size up. Otherwise perfect." },
    { name: "Sneha T.", rating: 5, date: "Mar 2026", text: "The reflective detailing under club lights is jaw-dropping. Best premium sneaker I've owned." },
];

function StarRow({ rating, size = 4 }: { rating: number; size?: number }) {
    return (
        <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
                <Star
                    key={s}
                    className={`h-${size} w-${size} ${s <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                />
            ))}
        </div>
    );
}

export default function FeaturedShowcase() {
    const { addToCart } = useCart();
    const [selectedProduct, setSelectedProduct] = useState(featuredShoes[0]);
    const [selectedColor, setSelectedColor] = useState(COLOR_VARIANTS[0]);
    const [added, setAdded] = useState(false);
    const viewerRef = useRef<ModelViewerHandle>(null);

    const handleAdd = () => {
        addToCart(selectedProduct);
        setAdded(true);
        setTimeout(() => setAdded(false), 2200);
    };

    const avgRating = (MOCK_REVIEWS.reduce((s, r) => s + r.rating, 0) / MOCK_REVIEWS.length).toFixed(1);

    return (
        <div className="min-h-screen bg-white">

            {/* ── Hero banner ── */}
            <div
                className="relative overflow-hidden py-10 md:py-14 text-center"
                style={{ background: "linear-gradient(135deg, #0f0020 0%, #1a003e 45%, #0a0a1a 100%)" }}
            >
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: "radial-gradient(ellipse 60% 70% at 50% 50%, hsl(264 80% 40% / 0.3) 0%, transparent 70%)" }}
                />
                <div className="relative z-10">
                    <p className="text-xs uppercase tracking-[0.4em] text-purple-300 mb-3 font-semibold">Exclusive Collection</p>
                    <h1
                        className="font-display font-black text-white leading-tight mb-3"
                        style={{ fontSize: "clamp(2rem, 6vw, 4rem)", letterSpacing: "-0.03em" }}
                    >
                        Featured{" "}
                        <span style={{
                            background: "linear-gradient(135deg, hsl(264 80% 70%), hsl(300 70% 65%), hsl(220 80% 65%))",
                            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                        }}>
                            Products
                        </span>
                    </h1>
                    <p className="text-purple-200 text-sm max-w-md mx-auto">
                        Hand-selected drops. Limited edition. Extraordinary craftsmanship.
                    </p>
                </div>
            </div>

            {/* ── Product selector tabs ── */}
            {featuredShoes.length > 1 && (
                <div className="bg-gray-50 border-b border-gray-100">
                    <div className="page-container">
                        <div className="flex overflow-x-auto gap-2 py-3 scrollbar-hide">
                            {featuredShoes.map((shoe) => (
                                <button
                                    key={shoe.id}
                                    onClick={() => setSelectedProduct(shoe)}
                                    className={`flex items-center gap-2 whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 flex-shrink-0 ${selectedProduct.id === shoe.id
                                            ? "bg-purple-600 text-white shadow-lg shadow-purple-200"
                                            : "bg-white text-gray-600 border border-gray-200 hover:border-purple-300 hover:text-purple-600"
                                        }`}
                                >
                                    <Sparkles className="h-3.5 w-3.5" />
                                    {shoe.name}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* ── Main two-column layout ── */}
            <div className="page-container py-10 md:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

                    {/* ── LEFT: 3D Viewer ── */}
                    <div className="sticky top-24">
                        {/* Canvas wrapper */}
                        <div
                            className="relative rounded-3xl overflow-hidden"
                            style={{
                                height: "min(60vh, 560px)",
                                background: `linear-gradient(135deg, #050510 0%, ${selectedColor.hex}22 100%)`,
                                border: `1px solid ${selectedColor.hex}40`,
                                boxShadow: `0 0 60px ${selectedColor.hex}25, 0 30px 60px rgba(0,0,0,0.3)`,
                            }}
                        >
                            {/* Glow orb */}
                            <div
                                className="absolute inset-0 pointer-events-none"
                                style={{
                                    background: `radial-gradient(ellipse 60% 50% at 50% 80%, ${selectedColor.hex}20 0%, transparent 70%)`,
                                }}
                            />

                            <ModelViewer
                                ref={viewerRef}
                                color={selectedColor.hex}
                            />

                            {/* Reset View button */}
                            <button
                                onClick={() => viewerRef.current?.resetView()}
                                className="absolute top-4 right-4 h-9 w-9 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-all hover:scale-110"
                                title="Reset view"
                            >
                                <RotateCcw className="h-4 w-4" />
                            </button>

                            {/* Instructions badge */}
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-full bg-black/30 backdrop-blur-md text-white/60 text-xs font-medium">
                                Drag to rotate · Scroll to zoom
                            </div>
                        </div>

                        {/* Color Selector */}
                        <div className="mt-5">
                            <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-3">
                                Colorway — <span className="text-gray-700">{selectedColor.name}</span>
                            </p>
                            <div className="flex gap-3 flex-wrap">
                                {COLOR_VARIANTS.map((c) => (
                                    <button
                                        key={c.name}
                                        onClick={() => setSelectedColor(c)}
                                        className={`w-9 h-9 rounded-full border-2 transition-all duration-300 ${selectedColor.name === c.name
                                                ? "border-gray-800 scale-110 shadow-lg ring-2 ring-offset-2 ring-gray-400"
                                                : "border-transparent opacity-70 hover:opacity-100 hover:scale-105"
                                            }`}
                                        style={{ backgroundColor: c.hex }}
                                        title={c.name}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Trust Badges */}
                        <div className="mt-5 grid grid-cols-3 gap-3">
                            {[
                                { icon: <Truck className="h-4 w-4" />, label: "Free Delivery" },
                                { icon: <RefreshCw className="h-4 w-4" />, label: "30-Day Returns" },
                                { icon: <ShieldCheck className="h-4 w-4" />, label: "Authentic" },
                            ].map(({ icon, label }) => (
                                <div
                                    key={label}
                                    className="flex flex-col items-center gap-1.5 px-2 py-3 rounded-xl bg-gray-50 border border-gray-100 text-center"
                                >
                                    <span className="text-purple-500">{icon}</span>
                                    <span className="text-[11px] font-semibold text-gray-500">{label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ── RIGHT: Product Details ── */}
                    <div className="flex flex-col gap-6">
                        {/* Category & badge */}
                        <div className="flex items-center gap-3 flex-wrap">
                            <span
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest"
                                style={{
                                    background: `${selectedColor.hex}12`,
                                    border: `1px solid ${selectedColor.hex}30`,
                                    color: selectedColor.hex,
                                }}
                            >
                                <Sparkles className="h-3 w-3" />
                                Featured Drop
                            </span>
                            <span className="text-[11px] uppercase tracking-widest font-bold text-gray-400">
                                {selectedProduct.category}
                            </span>
                        </div>

                        {/* Name */}
                        <h2
                            className="font-display font-extrabold text-gray-900 leading-tight"
                            style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", letterSpacing: "-0.02em" }}
                        >
                            {selectedProduct.name}
                        </h2>

                        {/* Rating summary */}
                        <div className="flex items-center gap-3">
                            <StarRow rating={5} size={4} />
                            <span className="text-sm font-bold text-gray-800">{avgRating}</span>
                            <span className="text-sm text-gray-400">· {MOCK_REVIEWS.length} reviews</span>
                        </div>

                        {/* Price */}
                        <div className="flex items-baseline gap-3 flex-wrap">
                            <span
                                className="text-4xl font-extrabold font-display"
                                style={{
                                    background: `linear-gradient(135deg, ${selectedColor.hex}, hsl(300 70% 55%))`,
                                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                                }}
                            >
                                ₹{selectedProduct.price.toLocaleString()}
                            </span>
                            <span className="text-base text-gray-400 line-through font-medium">
                                ₹{Math.round(selectedProduct.price * 1.3).toLocaleString()}
                            </span>
                            <span className="text-xs font-bold bg-green-50 text-green-700 border border-green-200 rounded-full px-3 py-1">
                                23% OFF
                            </span>
                        </div>

                        {/* Description */}
                        <p className="text-[15px] text-gray-500 leading-relaxed">
                            {selectedProduct.description}
                        </p>

                        {/* Size selector */}
                        <div>
                            <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-3">
                                Select Size (UK)
                            </p>
                            <div className="flex gap-2 flex-wrap">
                                {[6, 7, 7.5, 8, 8.5, 9, 10, 11].map((sz) => (
                                    <button
                                        key={sz}
                                        className="w-12 h-12 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:border-purple-400 hover:text-purple-600 hover:bg-purple-50 transition-all"
                                    >
                                        {sz}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* CTAs */}
                        <div className="flex gap-3 flex-wrap">
                            <button
                                onClick={handleAdd}
                                className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl font-bold text-sm text-white transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
                                style={
                                    added
                                        ? { background: "linear-gradient(135deg, #16a34a, #15803d)", boxShadow: "0 8px 24px rgba(22,163,74,0.35)" }
                                        : { background: `linear-gradient(135deg, ${selectedColor.hex}, hsl(300 70% 55%))`, boxShadow: `0 8px 24px ${selectedColor.hex}50` }
                                }
                            >
                                {added ? <><Check className="h-4 w-4" /> Added!</> : <><ShoppingBag className="h-4 w-4" /> Add to Cart</>}
                            </button>

                            <Link
                                to={`/products/${selectedProduct.id}`}
                                className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl font-bold text-sm transition-all duration-300 hover:-translate-y-0.5 border bg-white text-gray-700 hover:text-purple-600 hover:border-purple-300"
                            >
                                View Details <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>

                        {/* Specs highlight */}
                        <div className="border-t border-gray-100 pt-5">
                            <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-3">
                                Highlights
                            </p>
                            <ul className="space-y-2 text-sm text-gray-600">
                                {[
                                    "Carbon fibre plate for maximum energy return",
                                    "Breathable mesh upper with reinforced overlays",
                                    "Triple-layer responsive foam midsole",
                                    "Reflective wave detailing for nighttime visibility",
                                ].map((f) => (
                                    <li key={f} className="flex items-start gap-2">
                                        <span className="mt-1 h-2 w-2 rounded-full flex-shrink-0" style={{ background: selectedColor.hex }} />
                                        {f}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* ── Reviews Section ── */}
                <div className="mt-16 md:mt-24 border-t border-gray-100 pt-12">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                        <div>
                            <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-2">
                                What People Say
                            </p>
                            <h3 className="font-display text-2xl md:text-3xl font-bold text-gray-900">
                                Customer Reviews
                            </h3>
                        </div>
                        {/* Summary stat */}
                        <div className="flex items-center gap-4 px-6 py-4 bg-gray-50 rounded-2xl border border-gray-100">
                            <div className="text-center">
                                <p className="text-5xl font-black text-gray-900 leading-none">{avgRating}</p>
                                <StarRow rating={5} size={4} />
                                <p className="text-xs text-gray-400 mt-1">{MOCK_REVIEWS.length} reviews</p>
                            </div>
                            <div className="w-px h-12 bg-gray-200" />
                            <div className="space-y-1.5">
                                {[5, 4, 3].map((stars) => {
                                    const count = MOCK_REVIEWS.filter((r) => r.rating === stars).length;
                                    const pct = Math.round((count / MOCK_REVIEWS.length) * 100);
                                    return (
                                        <div key={stars} className="flex items-center gap-2">
                                            <span className="text-xs text-gray-500 w-3">{stars}</span>
                                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                            <div className="w-24 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                                                <div className="h-full rounded-full bg-yellow-400" style={{ width: `${pct}%` }} />
                                            </div>
                                            <span className="text-xs text-gray-400">{pct}%</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Review cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {MOCK_REVIEWS.map((rev, i) => (
                            <div
                                key={i}
                                className="p-6 rounded-2xl bg-white border border-gray-100 hover:border-purple-200 hover:shadow-md transition-all duration-300"
                            >
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex items-center gap-3">
                                        <div
                                            className="h-10 w-10 rounded-full flex items-center justify-center font-bold text-sm text-white"
                                            style={{ background: `linear-gradient(135deg, ${selectedColor.hex}, hsl(300 70% 55%))` }}
                                        >
                                            {rev.name[0]}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-gray-900">{rev.name}</p>
                                            <p className="text-xs text-gray-400">{rev.date}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1 bg-green-50 px-2 py-1 rounded-full">
                                        <ShieldCheck className="h-3 w-3 text-green-600" />
                                        <span className="text-[10px] font-bold text-green-600">Verified</span>
                                    </div>
                                </div>
                                <StarRow rating={rev.rating} size={3} />
                                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{rev.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Bottom CTA ── */}
            <div
                className="relative overflow-hidden mt-12"
                style={{ background: "linear-gradient(135deg, #0d0020 0%, #1a003a 50%, #0a0a1a 100%)" }}
            >
                <div className="page-container relative z-10 text-center py-16 md:py-20">
                    <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
                        Explore the Full Collection
                    </h2>
                    <p className="text-purple-200 mb-8 max-w-md mx-auto text-[15px] leading-relaxed">
                        Discover all our premium footwear and lifestyle products.
                    </p>
                    <Link
                        to="/products"
                        className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-bold text-base text-white transition-all duration-300 hover:-translate-y-1"
                        style={{ background: "linear-gradient(135deg, hsl(264 70% 60%), hsl(300 70% 60%))", boxShadow: "0 12px 30px hsl(264 80% 50% / 0.4)" }}
                    >
                        Shop All Products <ArrowRight className="h-5 w-5" />
                    </Link>
                </div>
            </div>
        </div>
    );
}
