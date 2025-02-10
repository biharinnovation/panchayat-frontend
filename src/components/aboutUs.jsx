import React from "react";

const AboutUs = () => {
    return (
        <section className="container-fluid py-5">
            <div className="row align-items-center">
                {/* Left Side: Image */}
                <div className="col-md-6">
                    <img
                        src="https://via.placeholder.com/500"
                        alt="About Us"
                        className="img-fluid rounded"
                    />
                </div>

                {/* Right Side: Content */}
                <div className="col-md-6">
                    <h2 className="text-primary">About Us</h2>
                    <p className="text-muted">
                        We are a passionate team dedicated to providing the best
                        services. Our mission is to deliver top-notch solutions
                        tailored to our customers' needs.
                    </p>
                    <p>
                        With years of experience, we specialize in offering
                        innovative solutions to help businesses grow and thrive.
                        Join us on our journey towards excellence.
                    </p>
                    <a href="/" className="btn btn-primary mt-3">
                        Learn More
                    </a>
                </div>
            </div>
        </section>
    );
};

export default AboutUs;
