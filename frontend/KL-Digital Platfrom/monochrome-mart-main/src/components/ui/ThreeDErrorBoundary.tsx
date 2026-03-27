import React from "react";

interface ErrorBoundaryState {
    hasError: boolean;
    error?: Error;
}

export class ThreeDErrorBoundary extends React.Component<
    { children: React.ReactNode; fallback?: React.ReactNode },
    ErrorBoundaryState
> {
    constructor(props: { children: React.ReactNode; fallback?: React.ReactNode }) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, info: React.ErrorInfo) {
        console.error("3D Viewer Error:", error, info);
    }

    render() {
        if (this.state.hasError) {
            return (
                this.props.fallback ?? (
                    <div className="flex items-center justify-center h-full text-white/60 text-sm">
                        3D viewer unavailable
                    </div>
                )
            );
        }
        return this.props.children;
    }
}
