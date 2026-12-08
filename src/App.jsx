
import React from "react";
import ImageCard from "./components/ImageCard";
import "./App.css";

function App() {

    const images = [
        {
            id: 1,
            url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600",
            title: "Mountain View",
            description: "Beautiful mountain landscape."
        },
        {
            id: 2,
            url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600",
            title: "Nature",
            description: "Peaceful nature scenery."
        },
        {
            id: 3,
            url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600",
            title: "Beach",
            description: "Beautiful beach and ocean."
        },
        {
            id: 4,
            url: "https://images.unsplash.com/photo-1511497584788-876760111969?w=600",
            title: "Forest",
            description: "Green forest surrounded by trees."
        },
        {
            id: 5,
            url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600",
            title: "Mountains",
            description: "Snow-covered mountain peaks."
        },
        {
            id: 6,
            url: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600",
            title: "Sunrise",
            description: "Beautiful morning sunrise."
        }
    ];

    return (
        <>
            <div className="gallery-container">

                <h1>Image Gallery</h1>

                <p className="subtitle">
                    Explore beautiful moments of nature
                </p>

                <div className="gallery-grid">

                    {images.map((image) => (
                        <ImageCard
                            key={image.id}
                            image={image}
                        />
                    ))}

                </div>

            </div>
        </>
    );
}

export default App;
