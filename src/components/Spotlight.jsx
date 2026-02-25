import React, { useEffect, useState } from "react";
import { Search } from "lucide-react";
import useWindowStore from "#store/window.js";

const Spotlight = ({ isOpen, setIsOpen }) => {
    const [query, setQuery] = useState("");
    const { openWindow } = useWindowStore();

    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "k") {
                e.preventDefault();
                setIsOpen((prev) => !prev);
            }
            if (e.key === "Escape") {
                setIsOpen(false);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [setIsOpen]);

    // Combine search items: Apps, folders, projects
    const searchableItems = [
        { name: "Terminal", type: "app", action: () => openWindow("terminal") },
        { name: "Safari (Browser)", type: "app", action: () => openWindow("safari") },
        { name: "Finder", type: "app", action: () => openWindow("finder") },
        { name: "Photos", type: "app", action: () => openWindow("photos") },
        { name: "Resume", type: "file", action: () => openWindow("resume") },
        { name: "Messages", type: "app", action: () => openWindow("contact") },
    ];



    const filteredItems = query.trim() === "" ? [] : searchableItems.filter(item => item.name.toLowerCase().includes(query.toLowerCase()));

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}>
            <div className="bg-white/70 backdrop-blur-2xl w-[600px] rounded-2xl shadow-2xl border border-white/20 overflow-hidden flex flex-col"
                onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center px-4 py-3 border-b border-gray-300 gap-3">
                    <Search className="w-6 h-6 text-gray-500" />
                    <input
                        autoFocus
                        type="text"
                        className="w-full bg-transparent text-2xl outline-none placeholder-gray-400 font-light"
                        placeholder="Spotlight Search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </div>
                {filteredItems.length > 0 && (
                    <div className="p-2 max-h-[400px] overflow-y-auto">
                        {filteredItems.map((item, idx) => (
                            <div key={idx}
                                className="px-4 py-2 hover:bg-blue-500 hover:text-white rounded-lg cursor-pointer flex justify-between items-center group transition-colors"
                                onClick={() => {
                                    item.action();
                                    setIsOpen(false);
                                    setQuery("");
                                }}>
                                <span className="font-medium text-lg">{item.name}</span>
                                <span className="text-sm text-gray-500 group-hover:text-blue-200 uppercase tracking-widest">{item.type}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Spotlight;
