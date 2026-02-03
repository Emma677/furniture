import { Search, Menu, X } from "lucide-react";
import { useState } from "react";

const NavBar = () => {
    const [open, setOpen] = useState(false);

    return (
        <nav className="border-b border-gray-200 md:border-none">
            {/* Top bar */}
            <div className="flex px-6 py-3 justify-between items-center">
                <h1 className="text-2xl font-bold md:font-normal">
                    KlinFurniture
                </h1>


                <div className="w-full max-w-lg hidden md:flex">
                    <div className="flex items-center border-b border-gray-800 py-2 w-full">
                        <input
                            type="text"
                            placeholder="Search furniture and accessories"
                            className="flex-1 bg-transparent outline-none text-gray-800 placeholder-gray-500"
                        />
                        <Search className="text-gray-600" size={20} />
                    </div>
                </div>


                <div className="hidden md:flex items-center gap-4">
                    <button className="uppercase">Sign In</button>
                    <button className="px-3 py-1 uppercase bg-black text-white font-semibold rounded-sm">
                        Sign up now
                    </button>
                </div>

                {/* Mobile menu button */}
                <button
                    className="md:hidden"
                    onClick={() => setOpen(!open)}
                >
                    {open ? <X size={26} /> : <Menu size={26} />}
                </button>
            </div>

            {/* Mobile menu */}
            {open && (
                <div className="md:hidden px-6 pb-4 space-y-4">
                    {/* Mobile search */}
                    <div className="flex items-center border-b border-gray-800 py-2">
                        <input
                            type="text"
                            placeholder="Search furniture and accessories"
                            className="flex-1 bg-transparent outline-none text-gray-800 placeholder-gray-500"
                        />
                        <Search className="text-gray-600" size={20} />
                    </div>

                    {/* Mobile actions */}
                    <div className="flex flex-col gap-3">
                        <button className="uppercase text-left">Sign In</button>
                        <button className="uppercase bg-black text-white py-2 rounded-sm">
                            Sign up now
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default NavBar;
