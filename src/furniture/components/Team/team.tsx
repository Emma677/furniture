// import TeamCard from "./teamCard.tsx";
// import {team} from "./data/team.ts";
//
// const TeamSection = () => {
//     return (
//         <section className="px-6 md:px-16 py-20">
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//                 {team.map((member) => (
//                     <TeamCard key={member.name} {...member} />
//                 ))}
//             </div>
//         </section>
//     );
// };
//
// export default TeamSection;



import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react"; // arrow icons
import TeamCard from "./teamCard";
import { team } from "./data/team";

const TeamSection = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [cardsPerSlide, setCardsPerSlide] = useState(3);

    // Responsive logic
    useEffect(() => {
        const updateCardsPerSlide = () => {
            if (window.innerWidth < 640) setCardsPerSlide(1);
            else if (window.innerWidth < 768) setCardsPerSlide(2);
            else setCardsPerSlide(3);
        };
        updateCardsPerSlide();
        window.addEventListener("resize", updateCardsPerSlide);
        return () => window.removeEventListener("resize", updateCardsPerSlide);
    }, []);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + cardsPerSlide) % team.length);
    };

    const prevSlide = () => {
        setCurrentIndex(
            (prev) => (prev - cardsPerSlide + team.length) % team.length
        );
    };

    // Slice of cards to display
    const visibleCards = [];
    for (let i = 0; i < cardsPerSlide; i++) {
        visibleCards.push(team[(currentIndex + i) % team.length]);
    }

    return (
        <section className="px-6 md:px-16 py-20 relative">
            {/* Arrows */}
            <div className="absolute top-1/2 left-4 transform -translate-y-1/2 z-10 cursor-pointer">
                <ChevronLeft size={32} onClick={prevSlide} />
            </div>
            <div className="absolute top-1/2 right-4 transform -translate-y-1/2 z-10 cursor-pointer">
                <ChevronRight size={32} onClick={nextSlide} />
            </div>

            <div className="overflow-hidden">
                <motion.div
                    className="flex gap-6"
                    key={currentIndex}
                    initial={{ x: 300, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -300, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {visibleCards.map((member) => (
                        <div key={member.name} className="flex-1 min-w-[250px]">
                            <TeamCard {...member} />
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default TeamSection;
