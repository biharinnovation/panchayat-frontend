import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const faqs = [
        {
            question: "What is your return policy?",
            answer: "You can return any item within 30 days of purchase.",
        },
        {
            question: "Do you offer international shipping?",
            answer: "Yes, we ship worldwide with applicable shipping charges.",
        },
        {
            question: "How can I track my order?",
            answer: "You will receive a tracking number via email once your order is shipped.",
        },
    ];

    return (
        <div className="container-fluid my-5">
            <h2 className="text-center mb-4 fw-bold">
                Frequently Asked Questions
            </h2>
            <div className="accordion" id="faqAccordion">
                {faqs.map((faq, index) => (
                    <div
                        className="accordion-item border rounded mb-3 shadow-sm"
                        key={index}
                    >
                        <h5 className="accordion-header">
                            <button
                                className="w-100 d-flex justify-content-between align-items-center  bg-light p-3 border-0"
                                type="button"
                                onClick={() => toggleFAQ(index)}
                            >
                                {faq.question}
                                {openIndex === index ? (
                                    <Minus size={20} />
                                ) : (
                                    <Plus size={20} />
                                )}
                            </button>
                        </h5>
                        <AnimatePresence>
                            {openIndex === index && (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="p-3 border-top bg-white">
                                        {faq.answer}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FAQ;
