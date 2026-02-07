import React, { useState } from 'react';
import { galleryImages, categories } from '../data/galleryData';
import './GalleryPage.css';

const GalleryPage = () => {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredImages = activeCategory === "All"
        ? galleryImages
        : galleryImages.filter(img => img.category === activeCategory);

    return (
        <div className="gallery-page">
            <div className="gallery-header">
                <div className="container">
                    <h1>School Gallery</h1>
                    <p>Glimpses of life at TAW School</p>
                </div>
            </div>

            <div className="container section">
                <div className="gallery-filters">
                    {categories.map(category => (
                        <button
                            key={category}
                            className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="gallery-grid">
                    {filteredImages.map(image => (
                        <div key={image.id} className="gallery-item">
                            <img src={image.url} alt={image.title} loading="lazy" />
                            <div className="gallery-caption">
                                <h3>{image.title}</h3>
                                <span>{image.category}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default GalleryPage;
