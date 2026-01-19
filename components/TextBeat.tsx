'use client';

import { motion, useTransform, MotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

interface TextBeatProps {
    children: React.ReactNode;
    progress: MotionValue<number>;
    start: number;
    end: number;
    alignment?: "left" | "center" | "right";
    className?: string;
}

export default function TextBeat({
    children,
    progress,
    start,
    end,
    alignment = "center",
    className,
}: TextBeatProps) {
    // Fade in over first 10% of the range
    // Hold
    // Fade out over last 10% of the range
    const opacity = useTransform(
        progress,
        [start, start + 0.1, end - 0.1, end],
        [0, 1, 1, 0]
    );

    // Y movement: Enter from 20px down, Exit to 20px up
    const y = useTransform(
        progress,
        [start, start + 0.1, end - 0.1, end],
        [20, 0, 0, -20]
    );

    const alignClass = {
        left: "text-left items-start",
        center: "text-center items-center",
        right: "text-right items-end",
    }[alignment];

    return (
        <motion.div
            style={{ opacity, y }}
            className={cn(
                "fixed inset-0 pointer-events-none flex flex-col justify-center px-6 md:px-24",
                alignClass,
                className
            )}
        >
            <div className="max-w-4xl w-full">
                {children}
            </div>
        </motion.div>
    );
}
