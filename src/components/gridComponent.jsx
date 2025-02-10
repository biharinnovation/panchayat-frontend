import React from "react";

const GridComponent = () => {
    const items = [
        "प्राइमरी स्कूल",
        "वैक्सीन विवरण",
        "अन्त्योदय कार्ड",
        "सरकारी नल",
        "अध्यापक",
        "भारतीय सेना",
        "ड्राइवर",
        "शिक्षा स्तर",
        "व्यवसाय सारणी",
        "जनसंख्या तथ्य",
        "दुधिया संपर्क",
        "मिस्त्री संपर्क",
        "वाहन सूची",
        "पशु विवरण",
        "प्रमाण पत्र",
        "विवाहित कन्या",
        "भूमि विवरण",
        "वार्ड जनसंख्या",
        "पूर्व प्रधान सूची",
        "जाति विवरण",
    ];

    return (
        <div className="d-flex justify-content-center align-items-center mt-5 mb-5 bg-light">
            <div className="container-fluid ">
                <div className="row g-1">
                    {items.map((item, index) => (
                        <div className="col-6 col-md-3" key={index}>
                            <div className="text-center border border-success  fw-bold py-2 px-3 rounded-2 hover-effect">
                                {item}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default GridComponent;
