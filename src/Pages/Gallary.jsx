import React, { useState, useEffect } from "react";

// Dummy image data
const dummyImages = [
    { url: "https://via.placeholder.com/600x400", tag: "all" },
    { url: "https://via.placeholder.com/600x400", tag: "important" },
    { url: "https://via.placeholder.com/600x400", tag: "forever" },
    { url: "https://via.placeholder.com/600x400", tag: "usually" },
    { url: "https://via.placeholder.com/600x400", tag: "important" },
    { url: "https://via.placeholder.com/600x400", tag: "forever" },
    { url: "https://via.placeholder.com/600x400", tag: "usually" },
    { url: "https://via.placeholder.com/600x400", tag: "all" },
];

const PhotoGallery = () => {
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedTab, setSelectedTab] = useState("all");

    useEffect(() => {
        setTimeout(() => {
            setImages(dummyImages);
            setLoading(false);
        }, 1000);
    }, []);

    const getFilteredImages = () => {
        return selectedTab === "all"
            ? images
            : images.filter((img) => img.tag === selectedTab);
    };

    return (
        <div className="max-w-4xl mx-auto text-center p-6">
            <h1 className="text-3xl font-bold text-green-600">PHOTO GALLERY</h1>
            <p className="text-gray-500 mb-6">
                Collection of important village council photos.
            </p>

            {/* Tabs */}
            <div className="flex justify-center space-x-3 mb-6">
                {["all", "important", "forever", "usually"].map((tab) => (
                    <button
                        key={tab}
                        className={`px-4 py-2 rounded-md transition ${
                            selectedTab === tab
                                ? "bg-green-600 text-white"
                                : "bg-gray-200 hover:bg-gray-300"
                        }`}
                        onClick={() => setSelectedTab(tab)}
                    >
                        {tab.toUpperCase()}
                    </button>
                ))}
            </div>

            {/* Image Grid */}
            {loading ? (
                <p className="text-gray-500 text-lg">Loading images...</p>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {getFilteredImages().map((img, index) => (
                        <div
                            key={index}
                            className="overflow-hidden rounded-lg shadow-md"
                        >
                            <img
                                src={img.url}
                                alt={`Gallery ${index}`}
                                className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
                            />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default PhotoGallery;
