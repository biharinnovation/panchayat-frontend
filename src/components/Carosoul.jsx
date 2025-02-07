import React from "react";
import Slider from "react-slick";
import "./Carousel.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Custom Arrow Components
const NextArrow = ({ onClick }) => (
    <div className="arrow-next" onClick={onClick}>
        &#9654; {/* Right arrow symbol */}
    </div>
);

const PrevArrow = ({ onClick }) => (
    <div className="arrow-prev" onClick={onClick}>
        &#9664; {/* Left arrow symbol */}
    </div>
);

const Carousel = () => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,

        appendDots: (dots) => (
            <div>
                <ul style={{ margin: "0px", padding: "0px" }}>{dots}</ul>
            </div>
        ),

        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true,
                },
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    initialSlide: 1,
                },
            },
        ],
    };

    // Array of image URLs
    const images = [
        "https://media.geeksforgeeks.org/wp-content/uploads/20240307153443/GeeksforGeeks-Offline-Classes.webp",
        "https://media.geeksforgeeks.org/wp-content/uploads/20240307153531/GeeksforGeeks-Classroom-Program---DSA-For-Interview-Preparation-Course.webp",
        "https://media.geeksforgeeks.org/wp-content/uploads/20240307153605/School-programming.png",
        // Add more image URLs here
    ];

    setInterval(() => {
        // Move to the next slide
        document.querySelector(".arrow-next").click();
    }, 10000);

    return (
        <div className="full-width-carousel">
            <Slider {...settings}>
                {images.map((image, index) => (
                    <div className="full-width-slide" key={index}>
                        <img
                            src={image}
                            alt={`Slide ${index + 1}`}
                            className="slide-image"
                        />
                    </div>
                ))}
            </Slider>
        </div>
    );
};

export default Carousel;
