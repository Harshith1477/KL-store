import { useRef, useState, useCallback, useEffect } from "react";
import { Link } from "react-router-dom";
import { Product } from "@/data/products";
import { RotateCcw } from "lucide-react";

interface ProductCard3DProps {
    product: Product;
}

const ProductCard3D = ({ product }: ProductCard3DProps) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const glowRef = useRef<HTMLDivElement>(null);
    const [rotX, setRotX] = useState(0);
    const [rotY, setRotY] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const [hasDragged, setHasDragged] = useState(false);
    const [showHint, setShowHint] = useState(true);
    const dragStart = useRef({ x: 0, y: 0, rotX: 0, rotY: 0 });
    const animFrameRef = useRef<number>(0);
    const totalDelta = useRef(0);

    // Hide hint after 3 seconds
    useEffect(() => {
        const t = setTimeout(() => setShowHint(false), 3000);
        return () => clearTimeout(t);
    }, []);

    const applyTransform = useCallback((rX: number, rY: number) => {
        if (!cardRef.current) return;
        cardRef.current.style.transform = `rotateX(${rX}deg) rotateY(${rY}deg)`;

        // Move glow to follow tilt
        if (glowRef.current) {
            const xPct = 50 + rotY * 1.5;
            const yPct = 50 - rotX * 1.5;
            glowRef.current.style.background = `radial-gradient(circle at ${xPct}% ${yPct}%, hsl(264 80% 65% / 0.22) 0%, transparent 65%)`;
        }
    }, [rotY, rotX]);

    // ── Mouse handlers ──
    const onMouseDown = useCallback((e: React.MouseEvent) => {
        e.preventDefault();
        setIsDragging(true);
        setHasDragged(false);
        totalDelta.current = 0;
        dragStart.current = { x: e.clientX, y: e.clientY, rotX, rotY };
        if (cardRef.current) cardRef.current.classList.remove("is-idle");
    }, [rotX, rotY]);

    const onMouseMove = useCallback((e: MouseEvent) => {
        if (!isDragging) return;
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = requestAnimationFrame(() => {
            const dx = e.clientX - dragStart.current.x;
            const dy = e.clientY - dragStart.current.y;
            totalDelta.current = Math.abs(dx) + Math.abs(dy);
            const newRotY = dragStart.current.rotY + dx * 0.6;
            const newRotX = dragStart.current.rotX - dy * 0.6;
            setRotY(newRotY);
            setRotX(newRotX);
            applyTransform(newRotX, newRotY);
            if (totalDelta.current > 5) setHasDragged(true);
        });
    }, [isDragging, applyTransform]);

    const onMouseUp = useCallback(() => {
        if (!isDragging) return;
        setIsDragging(false);
        if (cardRef.current) cardRef.current.classList.add("is-idle");
        // Spring back to center
        setRotX(0);
        setRotY(0);
        applyTransform(0, 0);
    }, [isDragging, applyTransform]);

    // ── Touch handlers ──
    const onTouchStart = useCallback((e: React.TouchEvent) => {
        const t = e.touches[0];
        setIsDragging(true);
        setHasDragged(false);
        totalDelta.current = 0;
        dragStart.current = { x: t.clientX, y: t.clientY, rotX, rotY };
        if (cardRef.current) cardRef.current.classList.remove("is-idle");
    }, [rotX, rotY]);

    const onTouchMove = useCallback((e: TouchEvent) => {
        if (!isDragging) return;
        e.preventDefault();
        const t = e.touches[0];
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = requestAnimationFrame(() => {
            const dx = t.clientX - dragStart.current.x;
            const dy = t.clientY - dragStart.current.y;
            totalDelta.current = Math.abs(dx) + Math.abs(dy);
            const newRotY = dragStart.current.rotY + dx * 0.6;
            const newRotX = dragStart.current.rotX - dy * 0.6;
            setRotY(newRotY);
            setRotX(newRotX);
            applyTransform(newRotX, newRotY);
            if (totalDelta.current > 5) setHasDragged(true);
        });
    }, [isDragging, applyTransform]);

    const onTouchEnd = useCallback(() => {
        setIsDragging(false);
        if (cardRef.current) cardRef.current.classList.add("is-idle");
        setRotX(0);
        setRotY(0);
        applyTransform(0, 0);
    }, [applyTransform]);

    // Attach global listeners ONLY when dragging to prevent catastrophic performance drops
    useEffect(() => {
        if (!isDragging) return;
        window.addEventListener("mousemove", onMouseMove);
        window.addEventListener("mouseup", onMouseUp);
        return () => {
            window.removeEventListener("mousemove", onMouseMove);
            window.removeEventListener("mouseup", onMouseUp);
        };
    }, [isDragging, onMouseMove, onMouseUp]);

    useEffect(() => {
        const el = cardRef.current;
        if (!el) return;
        el.addEventListener("touchmove", onTouchMove, { passive: false });
        el.addEventListener("touchend", onTouchEnd);
        return () => {
            el.removeEventListener("touchmove", onTouchMove);
            el.removeEventListener("touchend", onTouchEnd);
        };
    }, [onTouchMove, onTouchEnd]);

    // Apply transform whenever rot changes via state (for spring-back)
    useEffect(() => {
        if (!isDragging) {
            applyTransform(rotX, rotY);
        }
    }, [rotX, rotY, isDragging, applyTransform]);

    const handleClick = useCallback((e: React.MouseEvent) => {
        if (hasDragged) e.preventDefault();
    }, [hasDragged]);

    return (
        <div className="scene-3d select-none">
            <div
                ref={cardRef}
                className="card-3d product-card-light is-idle group"
                onMouseDown={onMouseDown}
                onTouchStart={onTouchStart}
            >
                {/* Glow overlay */}
                <div ref={glowRef} className="card-glow" />

                {/* Product image */}
                <Link
                    to={`/products/${product.id}`}
                    onClick={handleClick}
                    draggable={false}
                >
                    <div className="relative aspect-square overflow-hidden bg-secondary/30">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover select-none pointer-events-none transition-transform duration-700 group-hover:scale-110"
                            draggable={false}
                            loading="lazy"
                        />
                        {/* Light ambient shadow instead of dark vignette */}
                        <div
                            className="absolute inset-0 pointer-events-none shadow-inner opacity-40"
                            style={{
                                background:
                                    "radial-gradient(circle at center, transparent 40%, hsl(0 0% 0% / 0.05) 100%)",
                            }}
                        />
                        {/* Rotate hint */}
                        {showHint && (
                            <div className="rotate-hint">
                                <RotateCcw
                                    size={9}
                                    style={{ display: "inline", marginRight: 4, verticalAlign: "middle" }}
                                />
                                Drag to rotate
                            </div>
                        )}
                    </div>

                    {/* Info */}
                    <div className="p-4 relative z-10">
                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1.5 font-bold">
                            {product.category}
                        </p>
                        <h3 className="font-display font-bold text-foreground text-sm leading-snug group-hover:text-accent transition-colors">
                            {product.name}
                        </h3>
                        <p className="mt-2 font-display font-extrabold text-accent">
                            ₹{product.price}
                        </p>
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default ProductCard3D;
