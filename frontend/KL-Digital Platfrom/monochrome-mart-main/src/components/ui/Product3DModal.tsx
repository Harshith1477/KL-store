import { useEffect, useState, lazy, Suspense } from "react";
import { X } from "lucide-react";
import { ThreeDErrorBoundary } from "./ThreeDErrorBoundary";

const ModelViewer = lazy(() => import("./ModelViewer"));

interface Product3DModalProps {
    isOpen: boolean;
    onClose: () => void;
    productName: string;
    productImage?: string;
}

const COLOR_VARIANTS = [
    { name: "Nebula Purple", color: "hsl(264, 80%, 55%)", bgEnd: "#1a003a" },
    { name: "Cyber Pink", color: "hsl(320, 80%, 55%)", bgEnd: "#3a0022" },
    { name: "Void Black", color: "#222222", bgEnd: "#000000" },
    { name: "Acid Green", color: "hsl(140, 80%, 50%)", bgEnd: "#002b11" },
];

export default function Product3DModal({
    isOpen,
    onClose,
    productName,
    productImage,
}: Product3DModalProps) {
    const [mounted, setMounted] = useState(false);
    const [selectedVariant, setSelectedVariant] = useState(COLOR_VARIANTS[0]);

    // Handle mounting animation and locking body scroll
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
            // Small timeout to allow display: block to apply before adding opacity-100
            requestAnimationFrame(() => setMounted(true));
        } else {
            document.body.style.overflow = "unset";
            setMounted(false);
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    if (!isOpen && !mounted) return null;

    return (
        <div
            className={`fixed inset-0 z-[100] flex items-center justify-center transition-opacity duration-500 ease-in-out ${mounted ? "opacity-100" : "opacity-0"
                }`}
            style={{
                background: `linear-gradient(135deg, #050510 0%, ${selectedVariant.bgEnd} 100%)`,
            }}
        >
            {/* Dynamic ambient glow based on selected color */}
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full blur-[120px] pointer-events-none transition-colors duration-1000"
                style={{ background: selectedVariant.color, opacity: 0.15 }}
            />

            {/* Header / Close Button */}
            <div className="absolute top-0 left-0 right-0 p-6 md:p-10 flex justify-between items-center z-10 pointer-events-none">
                <div>
                    <h3 className="text-white font-display font-bold text-xl md:text-3xl tracking-tight">
                        {productName}
                    </h3>
                    <p className="text-gray-400 text-sm md:text-base mt-1 font-medium">
                        3D Interactive Viewer
                    </p>
                </div>
                <button
                    onClick={onClose}
                    className="pointer-events-auto h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md flex items-center justify-center transition-all hover:rotate-90 text-white"
                    aria-label="Close 3D Viewer"
                >
                    <X className="h-6 w-6" />
                </button>
            </div>

            {/* Control overlay (bottom) */}
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 pb-12 flex flex-col items-center gap-6 z-10 pointer-events-none">
                <div className="text-center">
                    <p className="text-white/60 text-sm font-medium mb-3 tracking-widest uppercase">
                        Select Colorway
                    </p>
                    <div className="flex gap-4 pointer-events-auto background-blur-md bg-black/20 p-2 rounded-full border border-white/10">
                        {COLOR_VARIANTS.map((variant) => (
                            <button
                                key={variant.name}
                                onClick={() => setSelectedVariant(variant)}
                                className={`w-10 h-10 md:w-12 md:h-12 rounded-full border-2 transition-all duration-300 ${selectedVariant.name === variant.name
                                    ? "border-white scale-110 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                                    : "border-transparent opacity-60 hover:opacity-100 hover:scale-105"
                                    }`}
                                style={{ backgroundColor: variant.color }}
                                aria-label={`Select ${variant.name}`}
                                title={variant.name}
                            />
                        ))}
                    </div>
                </div>

                <p className="text-white/40 text-xs text-center">
                    Drag to rotate • Scroll to zoom
                </p>
            </div>

            {/* 3D Canvas Container */}
            <div
                className={`relative w-full h-full transition-transform duration-700 ease-out ${mounted ? "scale-100" : "scale-90"
                    }`}
            >
                {/* We only render ModelViewer if mounted to avoid layout thrashing on initial load */}
                <ThreeDErrorBoundary
                    fallback={
                        <div className="flex items-center justify-center h-full text-white/50 text-sm flex-col gap-3">
                            <span className="text-4xl">🎮</span>
                            <p>3D view unavailable in this browser</p>
                        </div>
                    }
                >
                    <Suspense fallback={
                        <div className="flex items-center justify-center h-full">
                            <div className="w-10 h-10 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                        </div>
                    }>
                        {mounted && <ModelViewer key={selectedVariant.color} color={selectedVariant.color} imageUrl={productImage} />}
                    </Suspense>
                </ThreeDErrorBoundary>
            </div>
        </div>
    );
}
