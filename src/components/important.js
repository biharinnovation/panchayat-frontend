import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const InformationBoard = () => {
  return (
    <div className="container my-5">
      <h3 className="text-center mb-4 mt-5">
        ग्राम पंचायत के दिन-प्रतिदिन होने वाली कुछ मुख्य जानकारी की सूची
        प्रदर्शित की जा रही है! ज्यादा जानकारी के लिए ग्राम पंचायत कार्यालय से
        संपर्क करें!.
      </h3>
      <div className="row">
        {/* Notice Board */}
        <div className="col-md-4 mb-4">
          <div className="card border-primary">
            <div className="card-header bg-primary text-white text-center">
              <h5>सूचना पट</h5>
            </div>
            <div className="card-body">
              <div style={{ overflow: "hidden", height: "200px" }}>
                <div style={{ animation: "scroll 10s linear infinite" }}>
                  <p>
                    <span className="badge bg-danger me-2">NEW</span>
                    सभी ग्रामवासियों को सूचित किया जाता है कि अगर किसी नागरिक की
                    कोई शिकायत/अनुमोदन/सुझाव है तो कृपया पंचायत घर में जाकर जरूर
                    रजिस्टर करा दें ताकि उनको अगली बैठक में सम्मिलित किया जा
                    सके। ग्राम पंचायत में आपके सुझाव और शिकायत बहुमूल्य है!
                    धन्यवाद।
                  </p>
                  <p>
                    <span className="badge bg-danger me-2">NEW</span>
                    ग्राम पंचायत कार्यालय खुलने का समय सुबह।
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feedback/Review */}
        <div className="col-md-4 mb-4">
          <div className="card border-success">
            <div className="card-header bg-success text-white text-center">
              <h5>समीक्षा/राय...</h5>
            </div>
            <div className="card-body">
              <div style={{ overflow: "hidden", height: "200px" }}>
                <div style={{ animation: "scroll 10s linear infinite" }}>
                  <p>
                    <strong>Choudhary</strong>{" "}
                    <span className="text-success">👍</span>
                  </p>
                  <p>
                    क्या आप हमारे लिए एक व्यक्तिगत वेबसाइट बना सकते हैं? कृपया
                    संपर्क करें! कैफे, बीबीनगर
                  </p>
                  <hr />
                  <p>
                    बहुत ही अच्छी और सुंदर पहल ऐसा हर गाँव में होना चाहिए!
                    प्रधान जी, कनौज। <span className="text-success">👍</span>
                  </p>
                  <hr />
                  <p>
                    हमारी गाँव की वेबसाइट भी तैयार करो प्रधान जी!{" "}
                    <span className="text-danger">👎</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="col-md-4 mb-4">
          <div className="card border-success">
            <div className="card-header bg-success text-white text-center">
              <h5>विकलांग नागरिक</h5>
            </div>
            <div className="card-body mt-3">
              <div>
                <div>
                  <ul className="list-group list-group-flush">
                    <li className="list-group-item">
                      कुल पेशा – <span className="text-danger">3</span>
                    </li>
                    <li className="list-group-item">
                      मनरेगा कार्ड सं. – <span className="text-danger">77</span>
                    </li>
                    <li className="list-group-item">
                      श्रमिक कार्ड सं. – <span className="text-danger">80</span>
                    </li>
                    <li className="list-group-item">
                      आयुष्मान कार्ड सं. –{" "}
                      <span className="text-danger">47</span>
                    </li>
                    <li className="list-group-item">
                      राशन कार्ड सं. – <span className="text-danger">205</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes scroll {
            0% { transform: translateY(100%); }
            100% { transform: translateY(-100%); }
          }
        `}
      </style>
    </div>
  );
};

export default InformationBoard;
