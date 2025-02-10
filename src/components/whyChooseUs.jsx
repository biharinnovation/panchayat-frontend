import React from "react";
import { FaCheckCircle } from "react-icons/fa";

const WhyChooseUs = () => {
    return (
        <section className="py-5 why-choose-us">
            <div className="container-fluid text-center">
                <h2 className="text-primary fw-bold mb-4">Why Choose Us?</h2>
                <p className="text-muted">
                    We are committed to providing the best services with
                    quality, innovation, and reliability.
                </p>

                <div className="row mt-4">
                    {/* Feature 1 */}
                    <div className="col-md-4 mb-4">
                        <div className="card feature-card">
                            <div className="icon">
                                <FaCheckCircle size={50} />
                            </div>
                            <h4 className="fw-bold mt-3">High Quality</h4>
                            <p>
                                We deliver top-notch services with a focus on
                                excellence and customer satisfaction.
                            </p>
                        </div>
                    </div>

                    {/* Feature 2 */}
                    <div className="col-md-4 mb-4">
                        <div className="card feature-card">
                            <div className="icon">
                                <FaCheckCircle size={50} />
                            </div>
                            <h4 className="fw-bold mt-3">Expert Team</h4>
                            <p>
                                Our experienced professionals ensure that you
                                receive the best solutions.
                            </p>
                        </div>
                    </div>

                    {/* Feature 3 */}
                    <div className="col-md-4 mb-4">
                        <div className="card feature-card">
                            <div className="icon">
                                <FaCheckCircle size={50} />
                            </div>
                            <h4 className="fw-bold mt-3">24/7 Support</h4>
                            <p>
                                We are available around the clock to assist you
                                whenever you need us.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
