import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { heroSlides } from "./heroData";

const intervalTime = 10000;

export default function Hero() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % heroSlides.length);
        }, intervalTime);

        return () => clearInterval(interval);
    }, []);

    const slide = heroSlides[index];

    return (
        <section className="min-h-[80vh] grid grid-cols-1 md:grid-cols-2 items-stretch">

            {/* Image column */}
            <div className="flex items-center justify-center">
                <motion.img
                    src={slide.image}
                    className="w-full max-w-md h-full object-contain"
                />
            </div>

            {/* Text column */}
            <motion.div
                className="bg-gray-700/20 h-full flex flex-col justify-center p-8 md:p-16"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
            >
                <h1 className="text-4xl md:text-6xl font-bold text-black">
                    {slide.title}
                </h1>

                <p className="mt-4 text-gray-500 max-w-md">
                    {slide.subtitle}
                </p>
            </motion.div>

        </section>

    );
}
