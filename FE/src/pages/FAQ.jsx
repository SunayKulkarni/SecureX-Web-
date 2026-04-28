import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [expandedId, setExpandedId] = useState(null);

  const faqItems = [
    {
      id: 1,
      question: 'What is SecureWipe?',
      answer: 'SecureWipe is a certified data sanitization platform that allows you to securely wipe drives using industry-standard methods. Every sanitization generates a digital certificate you can verify anytime, ensuring compliance with NIST SP 800-88 Rev. 1 standards.',
    },
    {
      id: 2,
      question: 'Is SecureWipe NIST compliant?',
      answer: 'Yes! SecureWipe is 100% NIST SP 800-88 Rev. 1 compliant. Our platform uses verified wipe methods and provides cryptographic verification for every sanitization operation.',
    },
    {
      id: 3,
      question: 'How do digital certificates work?',
      answer: 'Each wipe operation generates a unique digital certificate containing device information, wipe method, passes, date, and an SHA-256 hash. You can verify this certificate at any time using our verification portal or by uploading the certificate file.',
    },
    {
      id: 4,
      question: 'What platforms are supported?',
      answer: 'SecureWipe supports Windows 10+, Ubuntu Linux 20.04+, and Android devices. We provide native applications for each platform with full feature parity.',
    },
    {
      id: 5,
      question: 'How do I verify a certificate?',
      answer: 'You can verify a certificate two ways: enter your certificate ID directly in our online verification tool, or upload the JSON certificate file. Both methods provide instant verification status.',
    },
    {
      id: 6,
      question: 'Can I export my wipe history?',
      answer: 'Yes! Your dashboard shows all wipe history with device names, methods, and dates. You can export detailed audit reports for compliance purposes directly from your dashboard.',
    },
    {
      id: 7,
      question: 'Is my data secure?',
      answer: 'Absolutely. We use industry-leading encryption and secure servers. Your product key authenticates all communications, and we never store unencrypted data. All data is encrypted at rest and in transit.',
    },
    {
      id: 8,
      question: 'What should I do if I lose my product key?',
      answer: 'You can always find your product key in your SecureWipe dashboard. Simply log in with your email and password to view and copy your unique product key.',
    },
  ];

  const toggleExpanded = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="page-container">
      <div className="container">
        <div className="page-header text-center">
          <h1>Frequently Asked Questions</h1>
          <p>Find answers to common questions about SecureWipe</p>
        </div>

        <div className="faq-wrap">
          <div className="accordion">
            {faqItems.map((item) => (
              <div key={item.id} className="accordion-item">
                <button
                  className="accordion-header"
                  onClick={() => toggleExpanded(item.id)}
                >
                  <span>{item.question}</span>
                  <div className={`accordion-icon ${expandedId === item.id ? 'active' : ''}`}>
                    <ChevronDown size={20} />
                  </div>
                </button>
                <div className={`accordion-content ${expandedId === item.id ? 'active' : ''}`}>
                  <p>{item.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Help Section */}
        <div className="faq-wrap section-tight">
          <div className="card help-card">
            <h2 className="card-title">Still have questions?</h2>
            <p className="text-secondary">
              Can't find the answer you're looking for? Please contact our support team.
            </p>
            <a href="mailto:support@securewipe.example.com" className="btn btn-primary">
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
