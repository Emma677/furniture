import React from "react";
import { motion } from "framer-motion";

const itemVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
};

const ExplorePage = () => {
    return (
        <div className="flex flex-col gap-24 px-6 md:px-16 py-20">

            {/* 1️⃣ First item */}
            <motion.div
                className="flex flex-col md:flex-row items-center gap-8"
                variants={itemVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.6 }}
            >
                <div className="md:w-1/2 overflow-hidden rounded-2xl">
                    <motion.img
                        src="/chair1.jpg"
                        alt=""
                        className="h-80 w-full object-cover"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.4 }}
                    />
                </div>

                <div className="md:w-1/2">
                    <h1 className="font-bold md:text-4xl text-2xl py-3">
                        Explore our new furniture collection
                    </h1>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    </p>
                </div>
            </motion.div>

            {/* 2️⃣ Second item (image right) */}
            <motion.div
                className="flex flex-col md:flex-row-reverse items-center gap-8"
                variants={itemVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{  once: false, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.1 }}
            >
                <div className="md:w-1/2 overflow-hidden rounded-2xl">
                    <motion.img
                        src="/chair2.jpg"
                        alt=""
                        className="h-80 w-80 rounded-full mr-10 object-cover"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.4 }}
                    />
                </div>

                <div className="md:w-1/2">
                    <h1 className="font-bold md:text-4xl text-2xl py-3">
                        Modern designs that fit your space
                    </h1>
                    <p>
                        Accusamus culpa cumque deserunt magni nulla odio.
                    </p>
                </div>
            </motion.div>

            {/* 3️⃣ Third item */}
            <motion.div
                className="flex flex-col md:flex-row items-center gap-8"
                variants={itemVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{  once: false, amount: 0.3}}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                <div className="md:w-1/2 overflow-hidden rounded-2xl">
                    <motion.img
                        src="/chair4.jpg"
                        alt=""
                        className="h-80 w-80 ml-40 rounded-full object-cover"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.4 }}
                    />
                </div>

                <div className="md:w-1/2">
                    <h1 className="font-bold md:text-4xl text-2xl py-3">
                        Comfort meets elegance
                    </h1>
                    <p>
                        Suscipit reprehenderit veritatis. Clean, modern, timeless.
                    </p>
                </div>
            </motion.div>

        </div>
    );
};

export default ExplorePage;
