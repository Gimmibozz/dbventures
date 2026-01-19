'use client';

import { useRef, useEffect, useState } from "react";
import { useScroll, useSpring, useTransform, type MotionValue, motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollImageSequenceProps {
    frameCount: number;
    imagePathPrefix: string; // e.g. "/sequence/frame_"
    imageExtension?: string; // e.g. "webp"
    children?: ((progress: MotionValue<number>) => React.ReactNode) | React.ReactNode;
}

export default function ScrollImageSequence({
    frameCount,
    imagePathPrefix,
    imageExtension = "webp",
    children,
}: ScrollImageSequenceProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loadedCount, setLoadedCount] = useState(0);

    // Scroll progress for the container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Smooth out the scroll progress
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    // Map progress (0-1) to frame index (0 to frameCount-1)
    const frameIndex = useTransform(smoothProgress, [0, 1], [0, frameCount - 1]);

    useEffect(() => {
        // Preload images
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            let loaded = 0;

            for (let i = 0; i < frameCount; i++) {
                const img = new Image();
                img.src = `${imagePathPrefix}${i}.${imageExtension}`;
                img.onload = () => {
                    loaded++;
                    setLoadedCount(loaded);
                };
                loadedImages.push(img);
            }
            setImages(loadedImages);
        };

        loadImages();
    }, [frameCount, imagePathPrefix, imageExtension]);

    useEffect(() => {
        // Render loop
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const render = () => {
            const index = Math.floor(frameIndex.get());
            const image = images[index];

            if (image && image.complete) {
                // Resize canvas to window size
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;

                // Draw image "contain" style
                const hRatio = canvas.width / image.width;
                const vRatio = canvas.height / image.height;
                const ratio = Math.max(hRatio, vRatio); // Use max for cover, min for contain. User asked for "contain" logic on mobile but "No visible edges" implies COVER or matching bg.
                // Re-reading: "No visible edges — everything floats in a void" + "Background color... #050505"
                // If the image bg matches the page bg, "contain" is safer to ensure whole object is seen.
                // User said: "Mobile logic: Use contain scaling".
                // Let's use `Math.min` for contain.

                const scale = Math.min(hRatio, vRatio);

                const centerShift_x = (canvas.width - image.width * scale) / 2;
                const centerShift_y = (canvas.height - image.height * scale) / 2;

                ctx.clearRect(0, 0, canvas.width, canvas.height);

                // Optional: Fill background to ensure seamlessness if needed, though body has it.
                // ctx.fillStyle = "#050505";
                // ctx.fillRect(0,0, canvas.width, canvas.height);

                ctx.drawImage(
                    image,
                    0,
                    0,
                    image.width,
                    image.height,
                    centerShift_x,
                    centerShift_y,
                    image.width * scale,
                    image.height * scale
                );
            }

            requestAnimationFrame(render);
        };

        const unsubscribe = frameIndex.on("change", () => {
            // Trigger render on change if we want reactive, 
            // but rAF loop is smoother for continuousspring movement.
            // Actually rAF loop is better.
        });

        const rAF = requestAnimationFrame(render);

        return () => {
            cancelAnimationFrame(rAF);
            unsubscribe();
        };
    }, [images, frameIndex]);

    const progressPercent = Math.round((loadedCount / frameCount) * 100);
    const isLoading = loadedCount < frameCount;

    return (
        <div ref={containerRef} className="h-[400vh] relative">
            {/* Canvas Layer */}
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="w-full h-full block"
                />
            </div>

            {/* Loading State */}
            {isLoading && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505] text-white/60">
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-white/60"
                                initial={{ width: 0 }}
                                animate={{ width: `${progressPercent}%` }}
                            />
                        </div>
                        <span className="text-xs font-mono tracking-widest">{progressPercent}%</span>
                    </div>
                </div>
            )}

            {/* Scroll to Explore (only visible via parent logic or internal?)
            User said: "Scroll to Explore" indicator: Visible at start, Gone by 10%.
            We can add it here or in page.
            Let's return just the canvas/container here and handle overlays in page for composition.
       */}
            <div className="absolute inset-0 z-10 pointer-events-none">
                {typeof children === 'function' ? children(smoothProgress) : children}
            </div>
        </div>
    );
}
