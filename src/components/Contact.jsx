import React from "react";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

import "../styles/Contact.css";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const subject = form.subject.value;
    const message = form.message.value;

    const mailtoLink = `mailto:shraddhaj492@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )}`;

    window.location.href = mailtoLink;
    form.reset();
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container">

        <div className="contact-heading text-center">
          <span>GET IN TOUCH</span>
          <h2>Let's Work <strong>Together</strong></h2>
          <p>Have a project or opportunity? Feel free to contact me.</p>
        </div>

        <div className="row mt-5">

          <div className="col-lg-5 mb-4">
            <div className="contact-info">

              <h3>Let's Talk!</h3>

              <p>
                I'm always interested in discussing new projects,
                creative ideas and opportunities.
              </p>

              <div className="contact-info-item">
                <div><FaEnvelope /></div>
                <section>
                  <h5>Email</h5>
                  <a href="mailto:shraddhaj492@gmail.com">
                    shraddhaj492@gmail.com
                  </a>
                </section>
              </div>

              <div className="contact-info-item">
                <div><FaPhone /></div>
                <section>
                  <h5>Phone</h5>
                  <a href="tel:+918792505577">
                    +91 8792505577
                  </a>
                </section>
              </div>

              <div className="contact-info-item">
                <div><FaMapMarkerAlt /></div>
                <section>
                  <h5>Location</h5>
                  <p>Basavakalyan, Karnataka, India</p>
                </section>
              </div>

            </div>
          </div>

          <div className="col-lg-7">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="row">

                <div className="col-md-6 mb-3">
                  <label>Your Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Your Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div className="col-12 mb-3">
                  <label>Subject</label>
                  <input
                    type="text"
                    name="subject"
                    placeholder="Enter subject"
                    required
                  />
                </div>

                <div className="col-12 mb-3">
                  <label>Your Message</label>
                  <textarea
                    name="message"
                    rows="5"
                    placeholder="Write your message..."
                    required
                  ></textarea>
                </div>

                <div className="col-12">
                  <button type="submit" className="contact-submit-btn">
                    Send Message <FaPaperPlane />
                  </button>
                </div>

              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;