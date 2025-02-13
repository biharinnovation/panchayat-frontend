import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const ContactUs = () => {
  return (
    <div className="container mt-5">
      <div className="row">
        {/* Left Section (col-7) - Contact Info */}
        <div className="col-md-7">
          <h2 className="text-warning fw-bold">Contact US!</h2>
          <p className="text-muted">
            वेब एप्लीकेशन में बदलाव के लिए और किसी भी सुझाव एवं शिकायत के लिए आप ग्राम पंचायत को संदेश भेज सकते हैं,
            जिसके लिए ग्राम पंचायत सदैव आभारी रहेगी! किसी अन्य जानकारी के लिए आप वेब एडमिन को कॉल व संदेश भी भेज सकते हैं।
            दिए व्हाट्सएप नंबर पर किसी भी प्रकार की जानकारी और सुझाव भेज सकते हैं। धन्यवाद!
          </p>
          <div className="mt-3">
            <p className="fw-bold"><span className="text-success">📞</span> +91 9761981955</p>
            <p className="fw-bold"><span className="text-warning">📧</span> ttech291222@gmail.com</p>
          </div>
        </div>

        {/* Right Section (col-5) - Form UI */}
        <div className="col-md-5">
          <div className="card border-warning">
            <div className="card-header bg-warning text-white text-center fw-bold">हमें लिखें</div>
            <div className="card-body">
              <form>
                <div className="mb-3">
                  <label className="form-label">पूरा नाम</label>
                  <input type="text" className="form-control" />
                </div>

                <div className="mb-3">
                  <label className="form-label">स्थान</label>
                  <input type="text" className="form-control" />
                </div>

                <div className="mb-3">
                  <label className="form-label">मोबाइल नं</label>
                  <input type="tel" className="form-control" />
                </div>

                <div className="mb-3">
                  <label className="form-label">सुझाव/समस्या/सवाल</label>
                  <textarea className="form-control" rows={3}></textarea>
                </div>

                <div className="d-flex justify-content-between">
                  <button type="button" className="btn btn-success">संदेश भेजें</button>
                  <button type="button" className="btn btn-warning">रद्द करें</button>
                  <button type="button" className="btn btn-danger">वापस</button>
                </div>
              </form>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ContactUs;
