import React, { useState, useEffect } from "react";
import { FaShieldAlt, FaTools, FaLock, FaCode, FaCertificate } from "react-icons/fa";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer); 
  }, []);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      icon: <FaShieldAlt className="text-blue-400 text-2xl mr-3" />,
      question: "What is Ethical Hacking?",
      answer:
        "Ethical hacking is the practice of testing a system's security to identify and fix vulnerabilities before malicious hackers can exploit them.",
    },
    {
      icon: <FaTools className="text-green-400 text-2xl mr-3" />,
      question: "What tools do hackers commonly use?",
      answer:
        "Hackers use a wide range of tools, including Wireshark, Metasploit, Burp Suite, Nmap, and Kali Linux for testing and exploitation.",
    },
    {
      icon: <FaLock className="text-red-400 text-2xl mr-3" />,
      question: "How do I protect my system from hackers?",
      answer:
        "Use strong passwords, enable multi-factor authentication, update software regularly, and monitor for suspicious activity.",
    },
    {
      icon: <FaCode className="text-yellow-400 text-2xl mr-3" />,
      question: "What programming languages should I learn for hacking?",
      answer:
        "Languages like Python, JavaScript, Bash, SQL, and C++ are commonly used in penetration testing and hacking tasks.",
    },
    {
      icon: <FaCertificate className="text-purple-400 text-2xl mr-3" />,
      question: "Can I become a certified ethical hacker?",
      answer:
        "Yes, there are certifications like CEH (Certified Ethical Hacker) and OSCP (Offensive Security Certified Professional) to validate your skills.",
    },
  ];

  if (loading) {

    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-[#0c1445] via-[#1b3f7c] to-[#0c1445]">
        <div className="loader border-t-4 border-b-4 border-blue-500 w-12 h-12 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-[#0c1445] via-[#1b3f7c] to-[#0c1445] min-h-screen md:ml-72 text-white p-4 md:p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">FAQ</h1>
        <p className="text-center text-lg text-gray-300 mb-12">
          Find answers to frequently asked questions about ethical hacking, security, and more.
        </p>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`bg-[#1a1d2e] p-5 rounded-lg shadow-lg ${
                openIndex === index ? "border-l-4 border-blue-500" : ""
              }`}
            >
              <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() => toggleFAQ(index)}
              >
                <div className="flex items-center">
                  {faq.icon}
                  <h2 className="text-lg font-semibold">{faq.question}</h2>
                </div>
                <span
                  className={`text-blue-400 text-2xl transform transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : "rotate-0"
                  }`}
                >
                  {openIndex === index ? "−" : "+"}
                </span>
              </div>
              {openIndex === index && (
                <p className="mt-4 text-gray-300">{faq.answer}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
