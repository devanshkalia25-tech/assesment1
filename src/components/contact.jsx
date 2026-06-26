import { useState } from "react";
import "../style/contacts.css";

const Contact = () => {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });
  const [touched, setTouched] = useState({ name: false, email: false, message: false });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateField = (name, value) => {
    let errorMsg = "";
    if (name === "name") {
      if (!value.trim()) {
        errorMsg = "Your name is required.";
      } else if (value.trim().length < 2) {
        errorMsg = "Name must be at least 2 characters.";
      }
    } else if (name === "email") {
      if (!value.trim()) {
        errorMsg = "Email address is required.";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        errorMsg = "Please enter a valid email address.";
      }
    } else if (name === "message") {
      if (!value.trim()) {
        errorMsg = "Message cannot be empty.";
      } else if (value.trim().length < 10) {
        errorMsg = "Message must be at least 10 characters.";
      }
    }
    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
    return errorMsg === "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mark all fields as touched
    setTouched({ name: true, email: true, message: true });
    
    const isNameValid = validateField("name", formState.name);
    const isEmailValid = validateField("email", formState.email);
    const isMessageValid = validateField("message", formState.message);
    
    if (!isNameValid || !isEmailValid || !isMessageValid) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      setIsSubmitting(false);
      setFormState({ name: "", email: "", message: "" });
      setTouched({ name: false, email: false, message: false });
      setErrors({ name: "", email: "", message: "" });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1200);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      validateField(name, value);
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    validateField(name, value);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <h2 className="section-title">Get In <span>Touch</span></h2>
        <p className="section-sub">Let's discuss opportunities, collaborations, or projects</p>

        <div className="contact-grid">
          {/* Left Side: Contact Info Cards */}
          <div className="contact-info-column fade-up">
            <h3 className="column-title">Contact Information</h3>
            <p className="column-intro">
              Feel free to reach out if you're looking for a developer, have questions about my work, or just want to say hi!
            </p>

            <div className="contact-cards-list">
              <div className="contact-detail-card">
                <div className="detail-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div className="detail-text">
                  <span className="detail-label">Email Me</span>
                  <a href="mailto:devanshkalia@example.com" className="detail-value">devanshkalia@example.com</a>
                </div>
              </div>

              <div className="contact-detail-card">
                <div className="detail-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                </div>
                <div className="detail-text">
                  <span className="detail-label">Education Hub</span>
                  <span className="detail-value">Uka Tarsadia University, Bardoli, Gujarat</span>
                </div>
              </div>

              <div className="contact-detail-card">
                <div className="detail-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </div>
                <div className="detail-text">
                  <span className="detail-label">Social Connections</span>
                  <div className="social-links-row">
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-pill">GitHub</a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-pill">LinkedIn</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Message Form */}
          <div className="contact-form-column fade-up delay-1">
            <div className="form-wrapper">
              <h3 className="column-title">Send a Message</h3>
              
              {isSubmitted ? (
                <div className="form-success-alert">
                  <div className="success-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <h4 className="success-title">Message Sent!</h4>
                  <p className="success-message">Thank you, Devansh will get back to you as soon as possible.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form" noValidate>
                  <div className={`input-group ${touched.name && errors.name ? "has-error" : ""}`}>
                    <label htmlFor="name">Your Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Devansh Kalia"
                      value={formState.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                    {touched.name && errors.name && (
                      <span className="error-message">{errors.name}</span>
                    )}
                  </div>

                  <div className={`input-group ${touched.email && errors.email ? "has-error" : ""}`}>
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="you@example.com"
                      value={formState.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                    {touched.email && errors.email && (
                      <span className="error-message">{errors.email}</span>
                    )}
                  </div>

                  <div className={`input-group ${touched.message && errors.message ? "has-error" : ""}`}>
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      placeholder="Hi Devansh, I would love to collaborate on..."
                      value={formState.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    ></textarea>
                    {touched.message && errors.message && (
                      <span className="error-message">{errors.message}</span>
                    )}
                  </div>

                  <button 
                    type="submit" 
                    disabled={isSubmitting} 
                    className="btn btn-primary form-submit-btn"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                    {!isSubmitting && (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="22" y1="2" x2="11" y2="13" />
                        <polygon points="22 2 15 22 11 13 2 9 22 2" />
                      </svg>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
