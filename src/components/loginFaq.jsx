import React, { useState } from "react";

const LoginFAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "लॉग इन कैसे करें?",
      answer:
        "\u092A\u094D\u0930\u094B\u092B\u093E\u0907\u0932 \u092E\u0947\u0902 \u092A\u094D\u0930\u0935\u0947\u0936 \u0915\u0948\u0938\u0947 \u0915\u0930\u0947\u0902: \u0906\u092A \u0906\u0927\u093E\u0930 \u0915\u093E\u0930\u094D\u0921 \u0914\u0930 \u092A\u093E\u0938\u0935\u0930\u094D\u0921 \u0915\u0940 \u092E\u0926\u0926 \u0938\u0947 \u0906\u092A \u0932\u0949\u0917 \u0907\u0928 \u0915\u0930 \u0938\u0915\u0924\u0947 \u0939\u0948\u0902! \u091C\u094B \u0906\u092A\u0915\u0947 \u092A\u093E\u0938 \u0939\u0948! \u0905\u0917\u0930 \u0906\u092A\u0915\u0947 \u092A\u093E\u0938 \u092A\u093E\u0938\u0935\u0930\u094D\u0921 \u0928\u0939\u0940\u0902 \u0939\u0948 \u0924\u094B \u0906\u092A \u092A\u0902\u091A\u093E\u092F\u0924 \u0938\u0939\u093E\u092F\u0915 \u0938\u0947 \u0932\u0947 \u0938\u0915\u0924\u0947 \u0939\u0948!",
    },
    {
      question: "फायदे और नुकसान?",
      answer:
        "\u0930\u093F\u091C\u093F\u0938\u094D\u091F\u094D\u0930\u0947\u0936\u0928 \u0939\u094B\u0928\u0947 \u0915\u0947 \u092C\u093E\u0926 \u092E\u0939\u0924\u094D\u0935\u092A\u0942\u0930\u094D\u0923 \u092B\u093E\u092F\u0926\u0947: \u0917\u094D\u0930\u093E\u092E \u092A\u0902\u091A\u093E\u092F\u0924 \u0915\u0947 \u0915\u093F\u0938\u0940 \u092D\u0940 \u092A\u094D\u0930\u092E\u093E\u0923\u092A\u0924\u094D\u0930 \u0915\u0940 \u092A\u094D\u0930\u0924\u093F\u0932\u093F\u092A\u093F \u0905\u092A\u0928\u0947 \u0918\u0930 \u092F\u093E \u0915\u093F\u0938\u0940 \u092D\u0940 \u0915\u0902\u092A\u094D\u092F\u0942\u091F\u0930 \u0935\u093E\u0932\u0947 \u0938\u0947 \u0928\u093F\u0915\u0932\u0938 \u0938\u0915\u0924\u0947 \u0939\u0948 \u0914\u0930 ...",
    },
  ];

  return (
    <div className="container mx-auto p-4">
      <div className="grid grid-cols-12 gap-4">
        {/* Login Form - col-4 */}
        <div className="col-span-4 bg-gray-100 p-4 rounded-lg">
          <h2 className="text-xl font-bold text-blue-600 mb-2">जनता लॉग इन</h2>
          <input type="text" placeholder="आधार संख्या" className="border p-2 w-full mb-2" />
          <input type="password" placeholder="पासवर्ड" className="border p-2 w-full mb-2" />
          <input type="text" placeholder="कैपचा कोड" className="border p-2 w-full mb-2" />
          <button className="bg-green-600 text-white p-2 w-full rounded">लॉग इन</button>
          <button className="bg-blue-600 text-white p-2 w-full rounded mt-2">न्यू रजिस्ट्रेशन</button>
        </div>

        {/* FAQ Section - col-8 */}
        <div className="col-span-8">
          {faqs.map((faq, index) => (
            <div key={index} className="mb-2">
              <button
                className="w-full text-left p-2 bg-blue-100"
                onClick={() => toggleFAQ(index)}
              >
                {faq.question}
              </button>
              {openIndex === index && <p className="p-2 bg-white">{faq.answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoginFAQ;
