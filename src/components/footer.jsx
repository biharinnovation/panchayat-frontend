import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const Footer = () => {
    return (
        <footer className="bg-dark text-light pt-4 pb-2 ">
            <Container>
                <Row>
                    {/* Left Section */}
                    <Col md={4} className=" text-start">
                        <h5>GPOS Ver 1.0.0</h5>
                        <p>Estd. 2020</p>
                        <p>
                            <strong>T Tech Pvt Ltd</strong>
                        </p>
                        <p>
                            <strong>Phone:</strong> +91 9761981955 <br />
                            <strong>Email:</strong> ttech291222@gmail.com
                        </p>
                        <p className="text-warning">
                            सीखने के वीडियो देखने के लिए नीचे दिए गए यूट्यूब
                            लिंक पर क्लिक करें....
                        </p>
                        <a href="/" className="text-danger fs-3">
                            <i className="bi bi-youtube"></i>
                        </a>
                    </Col>

                    {/* Useful Links */}
                    <Col md={2} className="text-start">
                        <h6>Useful Links</h6>
                        <ul className="list-unstyled">
                            <li>
                                <a href="/" className="text-light">
                                    मुख्य पृष्ठ
                                </a>
                            </li>
                            <li>
                                <a href="/" className="text-light">
                                    नागरिक लॉगिन
                                </a>
                            </li>
                            <li>
                                <a href="/" className="text-light">
                                    स्टाफ लॉगिन
                                </a>
                            </li>
                            <li>
                                <a href="/" className="text-light">
                                    रजिस्ट्रेशन
                                </a>
                            </li>
                            <li>
                                <a href="/" className="text-light">
                                    गैलरी
                                </a>
                            </li>
                            <li>
                                <a href="/" className="text-light">
                                    उद्देश्य
                                </a>
                            </li>
                        </ul>
                    </Col>

                    {/* Our Services */}
                    <Col md={3} className="text-start">
                        <h6>Our Services</h6>
                        <ul className="list-unstyled">
                            <li>
                                <a href="/" className="text-light">
                                    दस्तावेज़ लॉकर
                                </a>
                            </li>
                            <li>
                                <a href="/" className="text-light">
                                    प्रमाण पत्र
                                </a>
                            </li>
                            <li>
                                <a href="/" className="text-light">
                                    जनसंख्या विवरण
                                </a>
                            </li>
                            <li>
                                <a href="/" className="text-light">
                                    नागरिक खोज
                                </a>
                            </li>
                        </ul>
                    </Col>

                    {/* Other Services */}
                    <Col md={3} className="text-start">
                        <h6>Other Services</h6>
                        <ul className="list-unstyled">
                            <li>
                                <a href="/" className="text-light">
                                    सेवा की शर्तें
                                </a>
                            </li>
                            <li>
                                <a href="/" className="text-light">
                                    गोपनीयता नीति
                                </a>
                            </li>
                            <li>
                                <a href="/" className="text-light">
                                    वेबसाइट पॉलिसी
                                </a>
                            </li>
                            <li>
                                <a href="/" className="text-light">
                                    संपर्क
                                </a>
                            </li>
                            <li>
                                <a href="/" className="text-light">
                                    प्रवाह संचित्र
                                </a>
                            </li>
                        </ul>
                    </Col>
                </Row>

                <hr className="bg-light" />

                <Row className="text-center">
                    <Col>
                        <p>
                            © Copyright <strong>Gram Panchayat.</strong> All
                            Rights Reserved
                        </p>
                        <p>
                            Designed and Developed by{" "}
                            <strong>T Tech Pvt Ltd</strong>
                        </p>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};

export default Footer;
