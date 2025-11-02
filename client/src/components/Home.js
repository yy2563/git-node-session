import React, { useState, useEffect } from 'react';
import './Home.css';
const Home = () => {
    const images = [
        "/166.jpg",
        "/177.jpg",
        "/21.jpg",
        "/20.jpg",
        "/178.jpg",
        "179.jpg",
        "/180.jpg",
        "/181.jpg",
        "/182.jpg",
        "/183.jpg",
        "/184.jpg",
        "/קינוח נוגט בכוסיות.jpg",
        "/מגש פירות ופטיפורים מעוצב.jpg",
        "/מגש מעוצב עם פטיפורים.jpg",
        "/טארט דובדבנים.jpg",



    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 2000);

        return () => clearInterval(interval); // לנקות את ה-interval כאשר הדף נטען מחדש
    }, []);

    return (
        <div className="home-container">
            <div className="image-slider">
                <img
                    src={images[currentIndex]}
                    alt={`Slide ${currentIndex}`}
                    className="slider-image"

                />
            </div>
            <div>
                <img src='/home/6.png' width="700px"></img>
            </div>

        </div>
    );
};

export default Home;