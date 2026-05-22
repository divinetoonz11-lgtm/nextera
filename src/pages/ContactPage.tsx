import React from "react";
import "../App.css";
import "../Contact.css";

function ContactPage() {
  return (
    <div className="inner-page">

      {/* HERO SECTION */}
      <div className="inner-hero">

        <h1>Contact Nextera Global</h1>

        <p>
          Global digital infrastructure company based in the United Kingdom.
          Connect with our international AI, Blockchain and Web3 technology team.
        </p>

      </div>

      {/* CONTACT INFO */}
      <div className="content-section">

        <div className="content-card">

          <h2>United Kingdom Office</h2>

          <p>
            London, United Kingdom
          </p>

          <p>
            International Blockchain & AI Operations
          </p>

        </div>

        <div className="content-card">

          <h2>Email Support</h2>

          <p>
            support@nexteraglobal.co.in
          </p>

          <p>
            business@nexteraglobal.co.in
          </p>

        </div>

        <div className="content-card">

          <h2>Global Contact</h2>

          <p>
            +44 20 7946 0958
          </p>

          <p>
            24/7 International Digital Support
          </p>

        </div>

      </div>

      {/* CONTACT FORM */}
      <div className="contact-form-section">

        <div className="contact-form-box">

          <h2>Send Your Query</h2>

          <p>
            Fill the form below and our support team will contact you shortly.
          </p>

          <form className="contact-form">

            {/* FULL NAME */}
            <input
              type="text"
              placeholder="Full Name"
              required
            />

            {/* EMAIL */}
            <input
              type="email"
              placeholder="Email Address"
              required
            />

            {/* PHONE */}
            <input
              type="tel"
              placeholder="Phone Number"
            />

            {/* COMPANY */}
            <input
              type="text"
              placeholder="Country / Company Name"
            />

            {/* QUERY TYPE */}
            <select required>

              <option value="">
                Select Query Type
              </option>

              <option>
                AI Technology
              </option>

              <option>
                Blockchain Infrastructure
              </option>

              <option>
                BNB Smart Chain
              </option>

              <option>
                Web3 Ecosystem
              </option>

              <option>
                Wallet Integration
              </option>

              <option>
                Business Partnership
              </option>

              <option>
                Enterprise Solutions
              </option>

              <option>
                Other Query
              </option>

            </select>

            {/* MESSAGE */}
            <textarea
              rows={7}
              placeholder="Write Your Query Here..."
              required
            ></textarea>

            {/* BUTTON */}
            <button type="submit">
              Submit Query
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default ContactPage;